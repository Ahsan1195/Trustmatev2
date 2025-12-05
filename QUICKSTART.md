# Quick Start Guide - Running Trustmate Locally

## Prerequisites

Ensure you have installed:
- ✅ Node.js 18+ ([Download](https://nodejs.org))
- ✅ Docker Desktop ([Download](https://www.docker.com/products/docker-desktop))
- ✅ Git

## Step 1: Install Dependencies

Open PowerShell in the project directory and run:

```powershell
# Install pnpm globally (if not installed)
npm install -g pnpm

# Install all project dependencies
pnpm install
```

This will install all dependencies for the monorepo (web, api, and shared packages).

## Step 2: Start Docker Services

Start the required services (PostgreSQL, Redis, Elasticsearch, MinIO):

```powershell
docker-compose up -d
```

Wait ~10 seconds for services to fully start.

## Step 3: Setup Database

Generate Prisma client and push schema to database:

```powershell
# Navigate to database package
cd packages/database

# Generate Prisma client
pnpm db:generate

# Push schema to database
pnpm db:push

# Return to root
cd ../..
```

## Step 4: Configure Environment

Create a `.env` file in the root directory:

```powershell
# Copy example env file
cp .env.example .env
```

The default values in `.env.example` are already configured for local development!

## Step 5: Start Development Servers

### Option A: Automated (Recommended)

```powershell
./start-dev.ps1
```

This starts both API and Web servers automatically.

### Option B: Manual (Two Terminals)

**Terminal 1 - API Server:**
```powershell
cd apps/api
pnpm dev
```

**Terminal 2 - Web Server:**
```powershell
cd apps/web
pnpm dev
```

## Step 6: Access the Application

Once both servers are running:

- 🌐 **Web App**: http://localhost:3000
- 🔌 **API**: http://localhost:3001
- 🗄️ **PostgreSQL**: localhost:5432
- 🔴 **Redis**: localhost:6379
- 🔍 **Elasticsearch**: http://localhost:9200
- 📦 **MinIO Console**: http://localhost:9001

## Running Tests

### Unit Tests

```powershell
# Run all tests
pnpm test

# Run tests for specific package
cd apps/api
pnpm test

cd apps/web
pnpm test
```

### Linting

```powershell
# Lint all packages
pnpm lint

# Lint specific package
cd apps/api
pnpm lint
```

### Type Checking

```powershell
# Check TypeScript types
pnpm build
```

## Testing the Application

### 1. Create a User Account
1. Go to http://localhost:3000
2. Click "Sign Up"
3. Enter email and password
4. Click "Create Account"

### 2. Login
1. Go to http://localhost:3000/login
2. Enter your credentials
3. Click "Sign In"

### 3. Create a Business
Use the API directly or create a UI form:

```powershell
# Using curl
curl -X POST http://localhost:3001/businesses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Test Business",
    "slug": "test-business",
    "description": "A test business",
    "categories": ["restaurant"]
  }'
```

### 4. Submit a Review
1. Navigate to a business page
2. Write a review
3. Submit

### 5. View Reviews
1. Go to business profile page
2. See all reviews listed

## Troubleshooting

### Port Already in Use
```powershell
# Find and kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Find and kill process on port 3001
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

### Docker Services Not Starting
```powershell
# Stop all containers
docker-compose down

# Remove volumes and restart
docker-compose down -v
docker-compose up -d
```

### Database Connection Error
```powershell
# Check if PostgreSQL is running
docker ps

# View PostgreSQL logs
docker-compose logs postgres

# Restart PostgreSQL
docker-compose restart postgres
```

### Prisma Client Not Found
```powershell
cd packages/database
pnpm db:generate
cd ../..
```

### Module Not Found Errors
```powershell
# Clean install
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```

## Stopping the Application

### Stop Development Servers
Press `Ctrl+C` in each terminal running the servers.

### Stop Docker Services
```powershell
docker-compose down
```

### Stop Docker Services and Remove Data
```powershell
docker-compose down -v
```

## Database Management

### View Database
```powershell
# Open Prisma Studio (GUI for database)
cd packages/database
pnpm prisma studio
```

This opens a web interface at http://localhost:5555 to view and edit database records.

### Reset Database
```powershell
cd packages/database
pnpm prisma db push --force-reset
```

### Create Database Backup
```powershell
docker exec trustmate-postgres-1 pg_dump -U trustmate trustmate > backup.sql
```

### Restore Database
```powershell
docker exec -i trustmate-postgres-1 psql -U trustmate trustmate < backup.sql
```

## API Testing with Postman/Insomnia

### Import Collection
1. Open Postman/Insomnia
2. Create new request collection
3. Add these endpoints:

**Auth:**
- POST http://localhost:3001/auth/register
- POST http://localhost:3001/auth/login
- GET http://localhost:3001/auth/profile

**Businesses:**
- GET http://localhost:3001/businesses
- GET http://localhost:3001/businesses/:slug
- POST http://localhost:3001/businesses

**Reviews:**
- GET http://localhost:3001/reviews/business/:businessId
- POST http://localhost:3001/reviews
- PATCH http://localhost:3001/reviews/:id

## Next Steps

1. ✅ Run the application locally
2. ✅ Test all features
3. ✅ Make customizations (colors, logo, etc.)
4. ✅ Deploy to Vercel (see DEPLOY_VERCEL.md)

## Quick Reference Commands

```powershell
# Install dependencies
pnpm install

# Start Docker services
docker-compose up -d

# Generate Prisma client
cd packages/database && pnpm db:generate

# Start development
./start-dev.ps1

# Run tests
pnpm test

# Lint code
pnpm lint

# Build for production
pnpm build

# Stop Docker
docker-compose down
```

---

**Need Help?** Check README.md or INSTALL.md for more details!
