# Complete Project Structure

## Overview

This document explains every file and folder in the project, helping you understand the complete architecture.

```
nestjs-crud/
├── backend/                              # NestJS Backend Application
│   ├── src/
│   │   ├── main.ts                       # Application entry point - bootstraps NestJS
│   │   ├── app.module.ts                 # Root module - imports all feature modules
│   │   ├── app.controller.ts             # Root controller - health check endpoint
│   │   ├── app.service.ts                # Root service - basic app services
│   │   │
│   │   ├── config/                       # Configuration files
│   │   │   └── database.config.ts        # TypeORM database configuration
│   │   │
│   │   ├── common/                       # Shared utilities used across modules
│   │   │   ├── decorators/               # Custom decorators
│   │   │   │   ├── current-user.decorator.ts    # Extract current user from request
│   │   │   │   └── public.decorator.ts          # Mark routes as public (no auth)
│   │   │   │
│   │   │   ├── filters/                  # Exception filters
│   │   │   │   └── http-exception.filter.ts     # Global error handler
│   │   │   │
│   │   │   ├── guards/                   # Route guards (authorization)
│   │   │   │
│   │   │   ├── interceptors/             # Request/Response interceptors
│   │   │   │   ├── logging.interceptor.ts       # Logs all requests/responses
│   │   │   │   └── transform.interceptor.ts     # Wraps responses in standard format
│   │   │   │
│   │   │   ├── pipes/                    # Validation pipes
│   │   │   └── dto/                      # Shared DTOs
│   │   │
│   │   └── modules/                      # Feature modules
│   │       │
│   │       ├── auth/                     # Authentication module
│   │       │   ├── dto/
│   │       │   │   └── login.dto.ts      # Login credentials DTO
│   │       │   ├── strategies/
│   │       │   │   ├── jwt.strategy.ts   # JWT authentication strategy
│   │       │   │   └── local.strategy.ts # Local (email/password) strategy
│   │       │   ├── guards/
│   │       │   │   ├── jwt-auth.guard.ts         # JWT guard for protected routes
│   │       │   │   └── local-auth.guard.ts       # Local auth guard for login
│   │       │   ├── auth.controller.ts    # Auth endpoints (login, register, profile)
│   │       │   ├── auth.service.ts       # Auth business logic
│   │       │   └── auth.module.ts        # Auth module definition
│   │       │
│   │       ├── users/                    # Users module
│   │       │   ├── dto/
│   │       │   │   ├── create-user.dto.ts        # Create user validation
│   │       │   │   ├── update-user.dto.ts        # Update user validation
│   │       │   │   └── user-response.dto.ts      # User response format
│   │       │   ├── entities/
│   │       │   │   └── user.entity.ts            # User database entity
│   │       │   ├── users.controller.ts   # User CRUD endpoints
│   │       │   ├── users.service.ts      # User business logic
│   │       │   └── users.module.ts       # Users module definition
│   │       │
│   │       └── products/                 # Products module
│   │           ├── dto/
│   │           │   ├── create-product.dto.ts     # Create product validation
│   │           │   └── update-product.dto.ts     # Update product validation
│   │           ├── entities/
│   │           │   └── product.entity.ts         # Product database entity
│   │           ├── products.controller.ts        # Product CRUD endpoints
│   │           ├── products.service.ts           # Product business logic
│   │           ├── products.service.spec.ts      # Unit tests for service
│   │           └── products.module.ts            # Products module definition
│   │
│   ├── test/                             # E2E tests
│   │   ├── app.e2e-spec.ts              # End-to-end tests for all endpoints
│   │   └── jest-e2e.json                # Jest configuration for E2E tests
│   │
│   ├── logs/                             # Log files (created at runtime)
│   │   ├── error.log                    # Error logs
│   │   └── combined.log                 # All logs
│   │
│   ├── dist/                             # Compiled JavaScript (created on build)
│   │
│   ├── node_modules/                     # Dependencies
│   │
│   ├── .env                              # Environment variables (create from .env.example)
│   ├── .env.example                      # Example environment variables
│   ├── .gitignore                        # Git ignore rules
│   ├── Dockerfile                        # Docker container definition
│   ├── nest-cli.json                     # NestJS CLI configuration
│   ├── package.json                      # Dependencies and scripts
│   ├── tsconfig.json                     # TypeScript configuration
│   └── README.md                         # Backend documentation
│
├── frontend/                             # React Frontend Application
│   ├── src/
│   │   ├── components/                   # Reusable React components
│   │   │   ├── Navbar.tsx               # Navigation bar component
│   │   │   └── ProductForm.tsx          # Product create/edit form
│   │   │
│   │   ├── pages/                        # Page components (routes)
│   │   │   ├── LoginPage.tsx            # Login/register page
│   │   │   └── ProductsPage.tsx         # Products list and management
│   │   │
│   │   ├── services/                     # API service layer
│   │   │   ├── api.ts                   # Axios instance with interceptors
│   │   │   ├── auth.service.ts          # Auth API calls
│   │   │   └── products.service.ts      # Products API calls
│   │   │
│   │   ├── store/                        # State management
│   │   │   └── authStore.ts             # Zustand store for authentication
│   │   │
│   │   ├── types/                        # TypeScript interfaces
│   │   │   └── index.ts                 # All type definitions
│   │   │
│   │   ├── styles/                       # CSS styles
│   │   │   └── index.css                # Global styles
│   │   │
│   │   ├── App.tsx                       # Root component with routes
│   │   └── main.tsx                      # Application entry point
│   │
│   ├── public/                           # Static assets
│   │
│   ├── dist/                             # Production build (created on build)
│   │
│   ├── node_modules/                     # Dependencies
│   │
│   ├── .env                              # Environment variables (create from .env.example)
│   ├── .env.example                      # Example environment variables
│   ├── Dockerfile                        # Docker container definition
│   ├── nginx.conf                        # Nginx configuration for production
│   ├── index.html                        # HTML entry point
│   ├── package.json                      # Dependencies and scripts
│   ├── tsconfig.json                     # TypeScript configuration
│   ├── tsconfig.node.json               # TypeScript config for Vite
│   └── vite.config.ts                   # Vite bundler configuration
│
├── docker-compose.yml                    # Docker Compose for all services
├── .prettierrc                           # Code formatting rules
├── README.md                             # Main project documentation
├── SETUP_GUIDE.md                        # Quick setup instructions
├── NESTJS_MASTERY_GUIDE.md              # Complete NestJS learning guide
└── PROJECT_STRUCTURE.md                  # This file!
```

---

## File Purposes Explained

### Backend Key Files

#### `src/main.ts`
- Application bootstrap file
- Configures global pipes, filters, interceptors
- Sets up Swagger documentation
- Applies security middleware (helmet, CORS)
- Starts the HTTP server

#### `src/app.module.ts`
- Root module that imports all feature modules
- Configures global modules (Config, Database, Throttler, Winston)
- Provides global guards (ThrottlerGuard for rate limiting)

#### `src/config/database.config.ts`
- TypeORM configuration
- Database connection settings
- Entity and migration paths
- Development vs production settings

#### Common Utilities

**Decorators:**
- `@CurrentUser()`: Extract authenticated user from request
- `@Public()`: Mark routes that don't require authentication

**Filters:**
- `HttpExceptionFilter`: Catch and format all exceptions consistently

**Interceptors:**
- `LoggingInterceptor`: Log every request and response
- `TransformInterceptor`: Wrap all responses in standard format

#### Auth Module

**Strategies:**
- `JwtStrategy`: Validates JWT tokens and extracts user data
- `LocalStrategy`: Validates email/password for login

**Guards:**
- `JwtAuthGuard`: Protects routes requiring authentication
- `LocalAuthGuard`: Used on login endpoint

**Services:**
- Validates user credentials
- Generates JWT tokens
- Manages authentication state

#### Users Module

**Entity:**
- Defines User table schema
- Password hashing with bcrypt
- Timestamps (createdAt, updatedAt)

**DTOs:**
- Validate incoming data
- Define API request/response shapes
- Include Swagger documentation

**Service:**
- CRUD operations for users
- Password validation
- User lookup by email

#### Products Module

**Entity:**
- Defines Product table schema
- Price stored as decimal
- Tags as array
- Availability flag

**Service:**
- CRUD operations
- Pagination support
- Search and filtering
- Stock management

**Controller:**
- Public routes for viewing products
- Protected routes for modifications
- Query parameters for pagination/search

### Frontend Key Files

#### `src/main.tsx`
- Application entry point
- Renders React app to DOM

#### `src/App.tsx`
- Root component
- Defines all routes
- Wraps app with providers

#### Services

**`api.ts`:**
- Axios instance configuration
- Request interceptor (adds JWT token)
- Response interceptor (handles 401 errors)

**`auth.service.ts`:**
- Login/register API calls
- Token management
- Profile fetching

**`products.service.ts`:**
- All product-related API calls
- Type-safe with TypeScript

#### Store

**`authStore.ts`:**
- Zustand state management
- Persists auth state to localStorage
- Login/logout/register actions

#### Components

**`Navbar.tsx`:**
- Navigation menu
- Shows user info when logged in
- Logout button

**`ProductForm.tsx`:**
- Modal form for create/edit
- Form validation
- Handles both create and update

#### Pages

**`LoginPage.tsx`:**
- Login form
- Error handling
- Redirects on success

**`ProductsPage.tsx`:**
- Product list with table
- Search functionality
- Pagination
- CRUD operations

---

## Data Flow Examples

### User Registration Flow

```
1. User fills form → LoginPage.tsx
2. Form submits → authStore.register()
3. Store calls → authService.register()
4. API request → POST /api/v1/auth/register
5. Request interceptor adds headers → api.ts
6. Backend receives → AuthController.register()
7. Controller calls → AuthService + UsersService
8. User saved to DB → UserEntity via TypeORM
9. JWT token generated → AuthService
10. Response returned with token
11. Response interceptor processes → api.ts
12. Token saved to localStorage → authStore
13. User redirected to products page
```

### Product Creation Flow

```
1. User clicks "Add Product" → ProductsPage.tsx
2. Modal opens → ProductForm.tsx
3. Form submits → productsService.create()
4. API request → POST /api/v1/products
5. Request interceptor adds JWT → api.ts
6. Backend receives → ProductsController.create()
7. JwtAuthGuard validates token
8. ValidationPipe validates DTO
9. Controller calls → ProductsService.create()
10. Product saved to DB → ProductEntity
11. Response wrapped → TransformInterceptor
12. Frontend receives response
13. Modal closes, list refreshes
```

### Authentication Guard Flow

```
1. User tries to access protected route
2. JwtAuthGuard.canActivate() executes
3. Check if route has @Public() decorator
4. If public → allow access
5. If not public → validate JWT
6. Extract token from Authorization header
7. JwtStrategy.validate() executes
8. Decode and verify token
9. Look up user in database
10. If valid → attach user to request
11. If invalid → throw 401 Unauthorized
```

---

## Module Dependencies

### Backend Module Graph

```
AppModule
├── ConfigModule (Global)
├── TypeOrmModule (Global)
├── ThrottlerModule (Global)
├── WinstonModule (Global)
├── AuthModule
│   ├── UsersModule
│   ├── PassportModule
│   └── JwtModule
├── UsersModule
│   └── TypeOrmModule.forFeature([User])
└── ProductsModule
    └── TypeOrmModule.forFeature([Product])
```

### Frontend Component Tree

```
App
├── Navbar
│   └── useAuthStore
└── Routes
    ├── LoginPage
    │   └── useAuthStore
    └── ProductsPage
        ├── useAuthStore
        ├── productsService
        └── ProductForm
            └── productsService
```

---

## Database Schema

### Users Table

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  firstName VARCHAR NOT NULL,
  lastName VARCHAR NOT NULL,
  password VARCHAR NOT NULL,
  isActive BOOLEAN DEFAULT true,
  roles VARCHAR[] DEFAULT '{user}',
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);
```

### Products Table

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY,
  name VARCHAR NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock INTEGER DEFAULT 0,
  category VARCHAR,
  isAvailable BOOLEAN DEFAULT true,
  tags TEXT,
  imageUrl VARCHAR,
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);
```

---

## API Request/Response Examples

### POST /api/v1/auth/register

**Request:**
```json
{
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "password": "Password123!"
}
```

**Response:**
```json
{
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "uuid",
      "email": "john@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "roles": ["user"]
    }
  },
  "statusCode": 201,
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### GET /api/v1/products?page=1&limit=10&search=headphones

**Response:**
```json
{
  "data": {
    "data": [
      {
        "id": "uuid",
        "name": "Wireless Headphones",
        "description": "High-quality headphones",
        "price": 99.99,
        "stock": 50,
        "category": "Electronics",
        "isAvailable": true,
        "tags": ["wireless", "audio"],
        "imageUrl": "http://...",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "total": 1,
    "page": 1,
    "limit": 10
  },
  "statusCode": 200,
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Understanding the Architecture

### Why This Structure?

1. **Modularity**: Each feature is self-contained
2. **Scalability**: Easy to add new modules
3. **Maintainability**: Clear separation of concerns
4. **Testability**: Each layer can be tested independently
5. **Reusability**: Common utilities are shared
6. **Type Safety**: TypeScript throughout
7. **Documentation**: Swagger auto-generates docs

### Best Practices Applied

1. **Controllers**: Thin, only handle HTTP
2. **Services**: Fat, contain business logic
3. **Entities**: Represent database tables
4. **DTOs**: Validate and transform data
5. **Guards**: Handle authorization
6. **Interceptors**: Handle cross-cutting concerns
7. **Filters**: Handle errors globally
8. **Decorators**: Simplify common patterns

---

This structure follows NestJS best practices and industry standards for building scalable, maintainable applications!
