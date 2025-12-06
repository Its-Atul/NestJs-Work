# Production-Level NestJS CRUD Application

A full-stack CRUD application built with NestJS (backend) and React (frontend), demonstrating production-ready patterns and best practices.

## Features

### Backend (NestJS)
- ✅ **Modular Architecture**: Well-organized feature modules
- ✅ **TypeORM Integration**: PostgreSQL database with TypeORM
- ✅ **JWT Authentication**: Secure authentication with Passport
- ✅ **Validation**: Request validation with class-validator
- ✅ **Error Handling**: Global exception filters
- ✅ **Logging**: Winston logger with file and console transports
- ✅ **API Documentation**: Swagger/OpenAPI documentation
- ✅ **Security**: Helmet, CORS, rate limiting
- ✅ **Interceptors**: Transform and logging interceptors
- ✅ **Guards**: JWT authentication guards
- ✅ **DTOs**: Strong typing for all inputs/outputs

### Frontend (React)
- ✅ **TypeScript**: Full type safety
- ✅ **React Router**: Client-side routing
- ✅ **Zustand**: State management
- ✅ **Axios**: HTTP client with interceptors
- ✅ **Form Validation**: React Hook Form
- ✅ **Responsive Design**: Mobile-friendly UI

## Project Structure

```
nestjs-crud/
├── backend/                    # NestJS backend
│   ├── src/
│   │   ├── main.ts            # Application entry point
│   │   ├── app.module.ts      # Root module
│   │   ├── config/            # Configuration
│   │   ├── common/            # Shared utilities
│   │   │   ├── decorators/
│   │   │   ├── filters/
│   │   │   ├── guards/
│   │   │   ├── interceptors/
│   │   │   └── pipes/
│   │   └── modules/           # Feature modules
│   │       ├── auth/
│   │       ├── users/
│   │       └── products/
│   ├── test/                  # E2E tests
│   └── Dockerfile
├── frontend/                  # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── store/
│   │   └── types/
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
├── README.md
└── NESTJS_MASTERY_GUIDE.md   # Complete NestJS guide
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+
- Docker and Docker Compose (optional)

### Installation

#### Option 1: Docker (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd nestjs-crud
```

2. Start all services with Docker Compose:
```bash
docker-compose up -d
```

3. Access the applications:
   - Frontend: http://localhost
   - Backend API: http://localhost:3000/api/v1
   - API Documentation: http://localhost:3000/api/docs

#### Option 2: Local Development

**Backend Setup:**

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update database credentials in `.env`

5. Start PostgreSQL (if not using Docker):
```bash
# Using Docker for PostgreSQL only
docker run -d \
  --name postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=nestjs_crud \
  -p 5432:5432 \
  postgres:16-alpine
```

6. Start the development server:
```bash
npm run start:dev
```

**Frontend Setup:**

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

5. Open http://localhost:5173

## API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/profile` - Get current user profile

### Users

- `GET /api/v1/users` - Get all users (requires authentication)
- `GET /api/v1/users/:id` - Get user by ID
- `PATCH /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user

### Products

- `GET /api/v1/products` - Get all products (public)
- `GET /api/v1/products/:id` - Get product by ID
- `POST /api/v1/products` - Create product (requires authentication)
- `PATCH /api/v1/products/:id` - Update product (requires authentication)
- `DELETE /api/v1/products/:id` - Delete product (requires authentication)
- `PATCH /api/v1/products/:id/stock` - Update product stock

## Testing

### Backend Tests

```bash
cd backend

# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

### Frontend Tests

```bash
cd frontend

# Run tests
npm run test
```

## Database Migrations

### Generate Migration

```bash
cd backend
npm run migration:generate -- src/migrations/MigrationName
```

### Run Migrations

```bash
npm run migration:run
```

### Revert Migration

```bash
npm run migration:revert
```

## Environment Variables

### Backend (.env)

```env
NODE_ENV=development
PORT=3000
API_PREFIX=api/v1

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=nestjs_crud

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRATION=1d

# CORS
CORS_ORIGIN=http://localhost:5173

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=10
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000/api/v1
```

## Production Deployment

### Using Docker

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Manual Deployment

**Backend:**

```bash
cd backend
npm run build
npm run start:prod
```

**Frontend:**

```bash
cd frontend
npm run build
# Serve the dist folder with nginx or any static server
```

## API Documentation

The API documentation is automatically generated using Swagger and available at:

- Development: http://localhost:3000/api/docs
- Production: https://your-domain.com/api/docs

## Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: Throttle requests
- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt for password security
- **Validation**: Input validation on all endpoints
- **SQL Injection Prevention**: TypeORM parameterized queries

## Performance Optimizations

- **Compression**: Response compression
- **Caching**: Static asset caching
- **Database Indexing**: Optimized queries
- **Pagination**: List endpoints support pagination
- **Lazy Loading**: Module lazy loading
- **Docker Multi-stage Builds**: Optimized images

## Best Practices Implemented

### Backend

1. **Separation of Concerns**: Controllers handle routing, services contain business logic
2. **Dependency Injection**: Proper DI throughout the application
3. **DTOs**: Data validation and transformation
4. **Error Handling**: Centralized error handling
5. **Logging**: Structured logging with Winston
6. **Testing**: Unit and E2E tests
7. **Type Safety**: Full TypeScript support
8. **Documentation**: Swagger API documentation

### Frontend

1. **Component Organization**: Reusable components
2. **State Management**: Centralized state with Zustand
3. **Type Safety**: TypeScript interfaces
4. **Error Handling**: Axios interceptors
5. **Code Splitting**: Route-based code splitting
6. **Responsive Design**: Mobile-first approach

## Learning Resources

- [NESTJS_MASTERY_GUIDE.md](./NESTJS_MASTERY_GUIDE.md) - Complete guide to mastering NestJS
- [NestJS Official Documentation](https://docs.nestjs.com)
- [TypeORM Documentation](https://typeorm.io)
- [React Documentation](https://react.dev)

## Troubleshooting

### Database Connection Issues

```bash
# Check if PostgreSQL is running
docker ps | grep postgres

# View PostgreSQL logs
docker logs nestjs-crud-db

# Connect to database
docker exec -it nestjs-crud-db psql -U postgres -d nestjs_crud
```

### Backend Issues

```bash
# View backend logs
docker logs nestjs-crud-backend

# Restart backend
docker-compose restart backend
```

### Frontend Issues

```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For questions or support, please open an issue in the repository.

---

**Built with:**
- [NestJS](https://nestjs.com) - A progressive Node.js framework
- [React](https://react.dev) - A JavaScript library for building user interfaces
- [TypeORM](https://typeorm.io) - ORM for TypeScript and JavaScript
- [PostgreSQL](https://www.postgresql.org) - Open source database
- [Docker](https://www.docker.com) - Containerization platform
