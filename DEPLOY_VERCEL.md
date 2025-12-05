# Deploying Trustmate to Vercel - Step by Step Guide

This guide will walk you through deploying the Trustmate application to Vercel, including the frontend, backend API, and database setup.

## Prerequisites

Before you begin, ensure you have:
- [ ] A GitHub account
- [ ] A Vercel account (sign up at https://vercel.com)
- [ ] A database provider account (we'll use Railway or Supabase)
- [ ] Stripe account (optional, for payments)
- [ ] SendGrid account (optional, for emails)

## Part 1: Prepare Your Repository

### Step 1: Push Code to GitHub

```bash
# Initialize git (if not already done)
cd e:/Personal/Gravity/trustmate
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Trustmate SaaS"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/trustmate.git
git branch -M main
git push -u origin main
```

### Step 2: Update Configuration Files

Create a `vercel.json` in the root directory:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "apps/web/package.json",
      "use": "@vercel/next"
    },
    {
      "src": "apps/api/package.json",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "apps/api/src/main.ts"
    },
    {
      "src": "/(.*)",
      "dest": "apps/web/$1"
    }
  ]
}
```

## Part 2: Setup Database (Railway)

### Step 1: Create Railway Account
1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project"

### Step 2: Provision PostgreSQL
1. Click "Provision PostgreSQL"
2. Wait for deployment to complete
3. Click on the PostgreSQL service
4. Go to "Connect" tab
5. Copy the **DATABASE_URL** (it looks like: `postgresql://user:pass@host:port/db`)

### Step 3: Setup Redis (Optional but Recommended)
1. In Railway, click "New" → "Database" → "Add Redis"
2. Copy the **REDIS_URL**

## Part 3: Deploy Backend API to Vercel

### Step 1: Create Vercel Project for API

1. Go to https://vercel.com/dashboard
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Other
   - **Root Directory**: `apps/api`
   - **Build Command**: `cd ../.. && pnpm install && cd apps/api && pnpm build`
   - **Output Directory**: `dist`
   - **Install Command**: `pnpm install`

### Step 2: Configure Environment Variables

In Vercel project settings → Environment Variables, add:

```
DATABASE_URL=postgresql://user:pass@host:port/db
JWT_SECRET=your-super-secret-jwt-key-change-this
REDIS_URL=redis://default:password@host:port
NODE_ENV=production
```

### Step 3: Deploy API
1. Click "Deploy"
2. Wait for deployment to complete
3. Copy the deployment URL (e.g., `https://trustmate-api.vercel.app`)

### Step 4: Setup Database Schema

After API deployment, you need to push the Prisma schema:

```bash
# On your local machine
export DATABASE_URL="postgresql://user:pass@host:port/db"
cd packages/database
pnpm db:push
```

## Part 4: Deploy Frontend to Vercel

### Step 1: Create Vercel Project for Web

1. In Vercel dashboard, click "Add New..." → "Project"
2. Import the same GitHub repository
3. Configure the project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `apps/web`
   - **Build Command**: `cd ../.. && pnpm install && cd apps/web && pnpm build`
   - **Output Directory**: `.next`
   - **Install Command**: `pnpm install`

### Step 2: Configure Environment Variables

In Vercel project settings → Environment Variables, add:

```
NEXT_PUBLIC_API_URL=https://trustmate-api.vercel.app
```

### Step 3: Deploy Web
1. Click "Deploy"
2. Wait for deployment to complete
3. Your app will be live at `https://trustmate-web.vercel.app`

## Part 5: Configure Custom Domain (Optional)

### Step 1: Add Domain in Vercel
1. Go to your Web project → Settings → Domains
2. Add your custom domain (e.g., `trustmate.com`)
3. Follow Vercel's DNS configuration instructions

### Step 2: Update API URL
1. Update the `NEXT_PUBLIC_API_URL` environment variable
2. Set up a subdomain for API (e.g., `api.trustmate.com`)
3. Point it to your API Vercel deployment

## Part 6: Configure Additional Services

### Stripe (Payment Processing)

1. Get your Stripe keys from https://dashboard.stripe.com
2. Add to API environment variables:
   ```
   STRIPE_SECRET_KEY=sk_live_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```
3. Configure Stripe webhook URL: `https://your-api-url.vercel.app/api/webhooks/stripe`

### SendGrid (Email Service)

1. Get API key from https://sendgrid.com
2. Add to API environment variables:
   ```
   SENDGRID_API_KEY=SG...
   EMAIL_FROM=noreply@trustmate.com
   ```

### Elasticsearch (Optional)

For production search, consider:
- **Elastic Cloud**: https://cloud.elastic.co
- **Bonsai**: https://bonsai.io
- Or use PostgreSQL full-text search (already configured)

## Part 7: Post-Deployment Tasks

### Step 1: Test the Application
1. Visit your deployed web URL
2. Create a test account
3. Create a test business
4. Submit a test review
5. Verify email notifications work

### Step 2: Setup Monitoring
1. Enable Vercel Analytics in project settings
2. Setup error tracking (Sentry):
   - Create account at https://sentry.io
   - Add DSN to environment variables
   - Install Sentry SDK (already configured in code)

### Step 3: Configure CORS
Update API CORS settings in `apps/api/src/main.ts` to allow your frontend domain.

## Part 8: Continuous Deployment

Vercel automatically deploys on every push to `main` branch:

1. Make changes locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your changes"
   git push origin main
   ```
3. Vercel automatically builds and deploys

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify build commands are correct

### Database Connection Issues
- Verify DATABASE_URL is correct
- Check if Railway database is running
- Ensure Prisma schema is pushed

### API Not Responding
- Check API deployment logs
- Verify environment variables are set
- Test API endpoint directly: `https://your-api.vercel.app/health`

### CORS Errors
- Update CORS configuration in `apps/api/src/main.ts`
- Add your frontend domain to allowed origins

## Cost Estimates

### Free Tier (Hobby)
- Vercel: Free (2 projects)
- Railway: $5/month (PostgreSQL + Redis)
- **Total: ~$5/month**

### Production Tier
- Vercel Pro: $20/month
- Railway: $20/month (larger database)
- Stripe: Pay as you go
- SendGrid: $15/month (40k emails)
- **Total: ~$55/month**

## Security Checklist

- [ ] Change all default passwords
- [ ] Use strong JWT_SECRET
- [ ] Enable HTTPS only
- [ ] Configure rate limiting
- [ ] Setup CSP headers
- [ ] Enable Vercel password protection (during beta)
- [ ] Review and update CORS settings
- [ ] Setup database backups on Railway

## Next Steps

1. **Customize branding**: Update colors, logo, and copy
2. **Setup analytics**: Google Analytics, Mixpanel, etc.
3. **Configure SEO**: Meta tags, sitemaps, robots.txt
4. **Add monitoring**: Uptime monitoring, error tracking
5. **Create documentation**: User guides, API docs
6. **Plan scaling**: Monitor usage and upgrade as needed

## Support Resources

- Vercel Documentation: https://vercel.com/docs
- Railway Documentation: https://docs.railway.app
- Prisma Documentation: https://www.prisma.io/docs
- Next.js Documentation: https://nextjs.org/docs
- NestJS Documentation: https://docs.nestjs.com

---

**Congratulations!** 🎉 Your Trustmate application is now live on Vercel!

For questions or issues, refer to the main README.md or create an issue in your GitHub repository.
