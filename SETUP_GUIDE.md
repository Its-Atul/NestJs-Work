# Quick Setup Guide

## Prerequisites Installation

### 1. Install Node.js
```bash
# Visit https://nodejs.org and download Node.js 18+ or use nvm:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20
nvm use 20
```

### 2. Install PostgreSQL
```bash
# macOS
brew install postgresql@16

# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# Or use Docker (recommended for development)
docker run -d \
  --name postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=nestjs_crud \
  -p 5432:5432 \
  postgres:16-alpine
```

### 3. Install Docker (Optional but Recommended)
```bash
# Visit https://docs.docker.com/get-docker/
# Or use package manager
```

---

## Quick Start (Docker - Easiest)

```bash
# 1. Clone/navigate to project
cd nestjs-crud

# 2. Start everything with one command
docker-compose up -d

# 3. View logs
docker-compose logs -f

# 4. Access the app
# Frontend: http://localhost
# Backend: http://localhost:3000/api/v1
# API Docs: http://localhost:3000/api/docs

# 5. Stop everything
docker-compose down
```

---

## Manual Setup (Local Development)

### Backend Setup

```bash
# 1. Navigate to backend
cd backend

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env

# Edit .env with your settings
nano .env

# 4. Start PostgreSQL (if not using Docker)
# Make sure PostgreSQL is running on port 5432

# 5. Start development server
npm run start:dev

# Backend will be available at http://localhost:3000
```

### Frontend Setup

```bash
# 1. Open new terminal and navigate to frontend
cd frontend

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env

# Edit .env (usually defaults are fine for development)
nano .env

# 4. Start development server
npm run dev

# Frontend will be available at http://localhost:5173
```

---

## Testing the Application

### 1. Register a User

Open your browser to http://localhost:5173

1. Click "Register"
2. Fill in the form:
   - Email: test@example.com
   - First Name: Test
   - Last Name: User
   - Password: Password123!
3. Click "Register"

You'll be automatically logged in!

### 2. Create a Product

1. After logging in, click "Add Product"
2. Fill in the form:
   - Name: Wireless Headphones
   - Description: High-quality noise-canceling headphones
   - Price: 99.99
   - Stock: 50
   - Category: Electronics
   - Tags: wireless, audio, bluetooth
3. Click "Save"

### 3. View API Documentation

Visit http://localhost:3000/api/docs to see the interactive Swagger documentation.

---

## Common Commands

### Backend

```bash
cd backend

# Start development server
npm run start:dev

# Run tests
npm run test

# Run e2e tests
npm run test:e2e

# Build for production
npm run build

# Start production server
npm run start:prod

# Database migrations
npm run migration:generate -- src/migrations/MigrationName
npm run migration:run
npm run migration:revert
```

### Frontend

```bash
cd frontend

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Docker

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f [service-name]

# Stop all services
docker-compose down

# Rebuild containers
docker-compose up -d --build

# Remove volumes (database data)
docker-compose down -v
```

---

## Troubleshooting

### Port Already in Use

If you get "port already in use" errors:

```bash
# Find process using port 3000 (backend)
lsof -i :3000
kill -9 <PID>

# Find process using port 5173 (frontend)
lsof -i :5173
kill -9 <PID>

# Find process using port 5432 (PostgreSQL)
lsof -i :5432
kill -9 <PID>
```

### Database Connection Failed

```bash
# Check if PostgreSQL is running
docker ps | grep postgres

# Restart PostgreSQL container
docker restart postgres

# Check PostgreSQL logs
docker logs postgres

# Connect to database manually
docker exec -it postgres psql -U postgres -d nestjs_crud
```

### Module Not Found Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear npm cache
npm cache clean --force
```

### Frontend Can't Connect to Backend

1. Check if backend is running: http://localhost:3000/api/v1/health
2. Check CORS settings in backend `.env`
3. Check `VITE_API_URL` in frontend `.env`
4. Check browser console for errors

---

## Environment Variables Reference

### Backend (.env)

```env
# Server
NODE_ENV=development
PORT=3000
API_PREFIX=api/v1

# Database
DB_HOST=localhost          # Use 'postgres' if running in Docker
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=nestjs_crud

# JWT
JWT_SECRET=change-this-to-a-secure-random-string
JWT_EXPIRATION=1d

# CORS
CORS_ORIGIN=http://localhost:5173

# Logging
LOG_LEVEL=debug

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=10
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000/api/v1
```

---

## Production Deployment Checklist

### Before Deployment

- [ ] Change `JWT_SECRET` to a strong random string
- [ ] Set `NODE_ENV=production`
- [ ] Use strong database password
- [ ] Enable SSL/HTTPS
- [ ] Configure proper CORS origins
- [ ] Set up error monitoring (Sentry, etc.)
- [ ] Set up logging aggregation
- [ ] Enable rate limiting
- [ ] Run security audit: `npm audit`
- [ ] Set up automated backups for database
- [ ] Configure environment-specific configs
- [ ] Set up CI/CD pipeline
- [ ] Add health check endpoints
- [ ] Configure firewall rules
- [ ] Set up monitoring and alerts

### Build Commands

```bash
# Backend
cd backend
npm run build
npm run start:prod

# Frontend
cd frontend
npm run build
# Serve dist/ folder with nginx or static server
```

### Using Docker in Production

```bash
# Build and start
docker-compose -f docker-compose.yml up -d

# Scale services
docker-compose up -d --scale backend=3

# View logs
docker-compose logs -f

# Update services
docker-compose pull
docker-compose up -d
```

---

## Next Steps

1. ✅ Read [NESTJS_MASTERY_GUIDE.md](./NESTJS_MASTERY_GUIDE.md) for in-depth NestJS concepts
2. ✅ Explore the codebase structure
3. ✅ Try modifying existing modules
4. ✅ Add new features (e.g., Categories module)
5. ✅ Write tests for new features
6. ✅ Deploy to a cloud provider

---

## Getting Help

- NestJS Documentation: https://docs.nestjs.com
- React Documentation: https://react.dev
- TypeORM Documentation: https://typeorm.io
- PostgreSQL Documentation: https://www.postgresql.org/docs

---

## Tips for Learning

1. **Start Small**: Begin by understanding one module at a time
2. **Read the Code**: Follow the data flow from controller → service → repository
3. **Modify Examples**: Change existing features to understand how they work
4. **Break Things**: Don't be afraid to experiment and see what errors you get
5. **Use Debugger**: Set breakpoints in VS Code to step through code
6. **Read Logs**: The logging interceptor shows you what's happening
7. **Check Swagger**: Use the API docs to test endpoints
8. **Write Tests**: Tests are great documentation and learning tools

Happy coding!
