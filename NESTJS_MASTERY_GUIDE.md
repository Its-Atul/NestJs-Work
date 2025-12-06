# NestJS Mastery Guide - Production-Level CRUD Application

## Table of Contents
1. [Introduction to NestJS](#introduction)
2. [Core Concepts](#core-concepts)
3. [Architecture Overview](#architecture)
4. [Modules Deep Dive](#modules)
5. [Controllers and Routing](#controllers)
6. [Services and Business Logic](#services)
7. [Database Integration with TypeORM](#database)
8. [Authentication & Authorization](#auth)
9. [Validation and DTOs](#validation)
10. [Error Handling](#error-handling)
11. [Interceptors](#interceptors)
12. [Guards](#guards)
13. [Pipes](#pipes)
14. [Decorators](#decorators)
15. [Testing](#testing)
16. [Production Best Practices](#best-practices)

---

## Introduction to NestJS {#introduction}

NestJS is a progressive Node.js framework for building efficient, reliable, and scalable server-side applications. It uses TypeScript by default and combines elements of OOP (Object-Oriented Programming), FP (Functional Programming), and FRP (Functional Reactive Programming).

### Why NestJS?

1. **TypeScript First**: Full TypeScript support with strong typing
2. **Architecture**: Built on top of Express (or Fastify) with a modular architecture
3. **Dependency Injection**: Powerful DI container for managing dependencies
4. **Scalability**: Perfect for building large-scale enterprise applications
5. **Testing**: Built-in support for testing with Jest
6. **Documentation**: Automatic API documentation with Swagger

---

## Core Concepts {#core-concepts}

### 1. Modules

Modules are the fundamental building blocks of NestJS applications. Every application has at least one root module.

```typescript
// Example: app.module.ts
@Module({
  imports: [UsersModule, ProductsModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

**Key Points:**
- `imports`: Other modules that this module depends on
- `controllers`: Controllers defined in this module
- `providers`: Services/providers that will be instantiated by DI
- `exports`: Providers to make available to other modules

### 2. Controllers

Controllers handle incoming requests and return responses to the client.

```typescript
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }
}
```

**Routing Decorators:**
- `@Get()`, `@Post()`, `@Put()`, `@Patch()`, `@Delete()`
- `@Param()`: Extract route parameters
- `@Query()`: Extract query parameters
- `@Body()`: Extract request body
- `@Headers()`: Extract headers

### 3. Providers/Services

Providers contain business logic and can be injected as dependencies.

```typescript
@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async findAll(): Promise<Product[]> {
    return this.productRepository.find();
  }
}
```

**Key Points:**
- Use `@Injectable()` decorator
- Inject dependencies through constructor
- Implement business logic here, not in controllers

---

## Architecture Overview {#architecture}

### Project Structure

```
backend/
├── src/
│   ├── main.ts                 # Application entry point
│   ├── app.module.ts           # Root module
│   ├── config/                 # Configuration files
│   │   └── database.config.ts
│   ├── common/                 # Shared utilities
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── pipes/
│   └── modules/                # Feature modules
│       ├── auth/
│       ├── users/
│       └── products/
├── test/                       # E2E tests
├── tsconfig.json
└── package.json
```

### Module Organization

Each feature module should follow this structure:

```
products/
├── dto/
│   ├── create-product.dto.ts
│   └── update-product.dto.ts
├── entities/
│   └── product.entity.ts
├── products.controller.ts
├── products.service.ts
├── products.module.ts
└── products.service.spec.ts
```

---

## Database Integration with TypeORM {#database}

### Entity Definition

```typescript
@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

**Important Decorators:**
- `@Entity()`: Mark class as database entity
- `@PrimaryGeneratedColumn()`: Auto-generated primary key
- `@Column()`: Define a column
- `@CreateDateColumn()`: Auto-populate creation timestamp
- `@UpdateDateColumn()`: Auto-populate update timestamp
- `@ManyToOne()`, `@OneToMany()`, `@ManyToMany()`: Relationships

### Repository Pattern

```typescript
@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create(createProductDto);
    return this.productRepository.save(product);
  }

  async findAll(): Promise<Product[]> {
    return this.productRepository.find({
      where: { isActive: true },
      order: { createdAt: 'DESC' },
    });
  }
}
```

**Common Repository Methods:**
- `create()`: Create entity instance
- `save()`: Save entity to database
- `find()`: Find multiple entities
- `findOne()`: Find single entity
- `update()`: Update entity
- `delete()`: Delete entity
- `remove()`: Remove entity instance

---

## Authentication & Authorization {#auth}

### JWT Strategy

```typescript
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get<string>('JWT_SECRET'),
    });
  }

  async validate(payload: JwtPayload) {
    const user = await this.usersService.findByEmail(payload.email);
    if (!user) {
      throw new UnauthorizedException();
    }
    return user;
  }
}
```

### Guards

```typescript
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    // Check if route is public
    const isPublic = this.reflector.get('isPublic', context.getHandler());
    if (isPublic) return true;

    return super.canActivate(context);
  }
}
```

### Usage

```typescript
@Controller('products')
@UseGuards(JwtAuthGuard)
export class ProductsController {
  @Get()
  @Public()  // Public route
  findAll() {}

  @Post()
  // Protected route (requires authentication)
  create(@Body() dto: CreateProductDto) {}
}
```

---

## Validation and DTOs {#validation}

### Data Transfer Objects (DTOs)

DTOs define the shape of data and include validation rules.

```typescript
export class CreateProductDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  category?: string;
}
```

**Common Validators:**
- `@IsString()`, `@IsNumber()`, `@IsBoolean()`, `@IsArray()`
- `@IsEmail()`, `@IsUrl()`, `@IsUUID()`
- `@IsNotEmpty()`, `@IsOptional()`
- `@Min()`, `@Max()`, `@MinLength()`, `@MaxLength()`
- `@Matches()`: Regex validation

### Global Validation Pipe

```typescript
// main.ts
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,              // Strip non-whitelisted properties
    forbidNonWhitelisted: true,   // Throw error for non-whitelisted
    transform: true,              // Auto-transform to DTO types
  }),
);
```

---

## Error Handling {#error-handling}

### Exception Filters

```typescript
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status = exception instanceof HttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: exception.message,
    });
  }
}
```

**Built-in HTTP Exceptions:**
- `BadRequestException` (400)
- `UnauthorizedException` (401)
- `NotFoundException` (404)
- `ConflictException` (409)
- `InternalServerErrorException` (500)

---

## Interceptors {#interceptors}

### Transform Interceptor

Wrap all responses in a consistent format:

```typescript
@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map(data => ({
        data,
        statusCode: context.switchToHttp().getResponse().statusCode,
        timestamp: new Date().toISOString(),
      })),
    );
  }
}
```

### Logging Interceptor

Log all requests and responses:

```typescript
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const now = Date.now();

    return next.handle().pipe(
      tap(() => {
        const delay = Date.now() - now;
        console.log(`${request.method} ${request.url} - ${delay}ms`);
      }),
    );
  }
}
```

---

## Decorators {#decorators}

### Custom Parameter Decorators

```typescript
export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);

// Usage
@Get('profile')
getProfile(@CurrentUser() user: User) {
  return user;
}
```

### Custom Route Decorators

```typescript
export const Public = () => SetMetadata('isPublic', true);

// Usage
@Get()
@Public()
findAll() {}
```

---

## Testing {#testing}

### Unit Testing

```typescript
describe('ProductsService', () => {
  let service: ProductsService;
  let repository: Repository<Product>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: getRepositoryToken(Product),
          useValue: {
            find: jest.fn(),
            findOne: jest.fn(),
            save: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
    repository = module.get<Repository<Product>>(getRepositoryToken(Product));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all products', async () => {
    const products = [{ id: '1', name: 'Product 1' }];
    jest.spyOn(repository, 'find').mockResolvedValue(products);

    expect(await service.findAll()).toBe(products);
  });
});
```

### E2E Testing

```typescript
describe('Products (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/products (GET)', () => {
    return request(app.getHttpServer())
      .get('/products')
      .expect(200)
      .expect((res) => {
        expect(res.body.data).toBeInstanceOf(Array);
      });
  });

  afterAll(async () => {
    await app.close();
  });
});
```

---

## Production Best Practices {#best-practices}

### 1. Configuration Management

Use `@nestjs/config` for environment variables:

```typescript
ConfigModule.forRoot({
  isGlobal: true,
  envFilePath: '.env',
})
```

### 2. Security

```typescript
// main.ts
app.use(helmet());                    // Security headers
app.enableCors();                     // CORS
app.use(compression());               // Compression
```

### 3. Rate Limiting

```typescript
ThrottlerModule.forRoot({
  ttl: 60,
  limit: 10,
})
```

### 4. Logging

Use structured logging with Winston:

```typescript
WinstonModule.forRoot({
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
  ],
})
```

### 5. API Documentation

Use Swagger for automatic documentation:

```typescript
const config = new DocumentBuilder()
  .setTitle('API Documentation')
  .setVersion('1.0')
  .addBearerAuth()
  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api/docs', app, document);
```

### 6. Database Best Practices

- Use transactions for critical operations
- Implement proper indexing
- Use migrations for schema changes
- Never run `synchronize: true` in production
- Use connection pooling

### 7. Error Handling

- Use custom exception filters
- Log errors properly
- Return consistent error responses
- Never expose sensitive information in errors

### 8. Performance

- Use caching where appropriate
- Implement pagination for list endpoints
- Use database queries efficiently (avoid N+1 problems)
- Use async/await properly
- Implement compression

### 9. Code Organization

- Follow single responsibility principle
- Keep controllers thin, services fat
- Use DTOs for all inputs/outputs
- Implement proper validation
- Use dependency injection

### 10. Deployment

- Use environment variables
- Implement health checks
- Use Docker for containerization
- Implement proper monitoring and logging
- Use PM2 or similar for process management

---

## Advanced Topics

### Microservices

NestJS supports microservices architecture:

```typescript
const app = await NestFactory.createMicroservice(AppModule, {
  transport: Transport.TCP,
  options: { port: 3001 },
});
```

### GraphQL

NestJS has first-class GraphQL support:

```typescript
GraphQLModule.forRoot({
  autoSchemaFile: 'schema.gql',
  playground: true,
})
```

### WebSockets

Real-time communication:

```typescript
@WebSocketGateway()
export class EventsGateway {
  @SubscribeMessage('message')
  handleMessage(client: any, payload: any): string {
    return 'Hello world!';
  }
}
```

### CQRS

Command Query Responsibility Segregation:

```typescript
export class CreateProductCommand {
  constructor(public readonly dto: CreateProductDto) {}
}

@CommandHandler(CreateProductCommand)
export class CreateProductHandler {
  execute(command: CreateProductCommand) {
    // Handle command
  }
}
```

---

## Conclusion

This guide covers the essential concepts and patterns for building production-level applications with NestJS. The included codebase demonstrates these concepts in a real-world CRUD application with:

- ✅ Modular architecture
- ✅ TypeORM database integration
- ✅ JWT authentication
- ✅ Validation and error handling
- ✅ API documentation with Swagger
- ✅ Logging and monitoring
- ✅ Security best practices
- ✅ Production-ready configuration

Continue exploring the codebase and experiment with these concepts to achieve mastery in NestJS!
