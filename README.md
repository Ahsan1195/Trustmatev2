# Trustmate - Review Marketplace SaaS

A production-ready review marketplace platform similar to Trustpilot, built with Next.js, NestJS, PostgreSQL, and TypeScript.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

## Features

- **User Authentication**: JWT-based auth with refresh tokens
- **Business Management**: Create, claim, and manage business profiles
- **Review System**: Write, edit, and moderate reviews
- **Multi-tenancy**: SaaS architecture with role-based access control
- **Search**: Full-text search for businesses and reviews
- **Responsive UI**: Mobile-first design with Tailwind CSS

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Primary Color: `#1E8072`

### Backend
- NestJS
- Prisma ORM
- PostgreSQL
- Redis
- JWT Authentication

### Infrastructure
- Docker & Docker Compose
- Kubernetes
- Terraform (AWS)
- Render / Vercel
- GitHub Actions CI/CD

## Quick Start

### Prerequisites
- Node.js 18+
- pnpm 9+
- Docker & Docker Compose

### Local Development

**One-command setup:**
```bash
./setup.ps1
./start-dev.ps1
```

**Or manual setup:**
```bash
# 1. Install dependencies
pnpm install

# 2. Start infrastructure services
docker-compose up -d

# 3. Setup database
cd packages/database
pnpm db:generate
pnpm db:push
cd ../..

# 4. Start development servers
# Terminal 1 - API
cd apps/api && pnpm dev

# Terminal 2 - Web
cd apps/web && pnpm dev
```

**Access the application:**
- Web: http://localhost:3000
- API: http://localhost:3001

For detailed instructions, see [QUICKSTART.md](QUICKSTART.md)

## Deployment

### Deploy to Render (Recommended)

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

See [DEPLOY_RENDER.md](DEPLOY_RENDER.md) for complete guide.

### Deploy to Vercel

See [DEPLOY_VERCEL.md](DEPLOY_VERCEL.md) for complete guide.

### Deploy with Docker

```bash
docker-compose up --build
```

### Deploy to Kubernetes

```bash
./deploy.sh production
```

## Project Structure

```
trustmate/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # NestJS backend
├── packages/
│   ├── database/     # Prisma schema & client
│   ├── types/        # Shared TypeScript types
│   ├── ui/           # Shared UI components
│   └── config/       # Shared configs
├── k8s/              # Kubernetes manifests
├── terraform/        # Infrastructure as code
├── render.yaml       # Render.com blueprint
└── docker-compose.yml
```

## Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Get started in 5 minutes
- **[INSTALL.md](INSTALL.md)** - Detailed installation guide
- **[DEPLOY_RENDER.md](DEPLOY_RENDER.md)** - Deploy to Render
- **[DEPLOY_VERCEL.md](DEPLOY_VERCEL.md)** - Deploy to Vercel
- **[HANDOVER.md](HANDOVER.md)** - Customization guide

## Environment Variables

See `.env.example` for all required environment variables.

Key variables:
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: Secret for JWT tokens
- `NEXT_PUBLIC_API_URL`: API endpoint for frontend
- `REDIS_URL`: Redis connection string

## Testing

```bash
# Run all tests
pnpm test

# Run specific tests
./run-tests.ps1 -Scope api
./run-tests.ps1 -Scope web

# Run linting
pnpm lint
```

## API Documentation

API runs on port 3001. Key endpoints:

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login
- `GET /auth/profile` - Get user profile (authenticated)
- `GET /businesses` - List businesses
- `GET /businesses/:slug` - Get business details
- `POST /businesses` - Create business (authenticated)
- `POST /reviews` - Create review (authenticated)
- `GET /reviews/business/:businessId` - Get reviews for business

## Deployment Costs

### Render
- **Free Tier**: Free (with limits)
- **Starter**: ~$28/month
- **Pro**: ~$80/month

### Vercel
- **Hobby**: ~$5/month (database only)
- **Pro**: ~$55/month

See deployment guides for detailed pricing.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For issues or questions:
- Check the [QUICKSTART.md](QUICKSTART.md)
- Review [INSTALL.md](INSTALL.md)
- See deployment guides

## License

MIT

---

Built with ❤️ using Next.js and NestJS
