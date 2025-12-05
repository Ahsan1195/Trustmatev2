# Installation Instructions

## Prerequisites

Before running the setup, ensure you have:

1. **Node.js 18+** installed
   - Download from: https://nodejs.org
   - Verify: `node --version`

2. **Docker Desktop** installed and running
   - Download from: https://www.docker.com/products/docker-desktop

## Installation Steps

### Option 1: Automated Setup (Recommended)

Run the setup script in PowerShell:

```powershell
./setup.ps1
```

This will:
- Check Node.js and pnpm installation
- Install all dependencies
- Generate Prisma client
- Create .env file

### Option 2: Manual Setup

```powershell
# 1. Install pnpm (if not already installed)
npm install -g pnpm

# 2. Install dependencies
pnpm install

# 3. Generate Prisma client
cd packages/database
pnpm db:generate
cd ../..

# 4. Create environment file
cp .env.example .env
```

## Running the Application

### Quick Start

```powershell
./start-dev.ps1
```

This will:
- Start Docker services (PostgreSQL, Redis, Elasticsearch, MinIO)
- Push database schema
- Start API server (port 3001)
- Start Web server (port 3000)

### Manual Start

```powershell
# Terminal 1: Start Docker services
docker-compose up -d

# Terminal 2: Push database schema
cd packages/database
pnpm db:push
cd ../..

# Terminal 3: Start API
cd apps/api
pnpm dev

# Terminal 4: Start Web
cd apps/web
pnpm dev
```

## Access the Application

- **Web UI**: http://localhost:3000
- **API**: http://localhost:3001
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379
- **Elasticsearch**: localhost:9200
- **MinIO Console**: http://localhost:9001

## Troubleshooting

### "node is not recognized"
- Install Node.js from https://nodejs.org
- Restart your terminal after installation

### "pnpm is not recognized"
- Run: `npm install -g pnpm`
- Restart your terminal

### "Docker daemon is not running"
- Start Docker Desktop
- Wait for it to fully start before running setup

### Port already in use
- Check if another application is using ports 3000, 3001, 5432, 6379, or 9200
- Stop the conflicting application or change ports in docker-compose.yml

## Next Steps

After installation:
1. Edit `.env` file with your configuration
2. Configure Stripe keys (optional)
3. Configure SendGrid/SES for emails (optional)
4. Access the web UI and create your first account
