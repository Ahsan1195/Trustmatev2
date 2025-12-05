# Deploying Trustmate to Render - Complete Guide

This guide will walk you through deploying your Trustmate application to Render.com, a modern cloud platform that makes deployment simple.

## Why Render?

✅ **Easy Setup** - Deploy with one click from GitHub  
✅ **Auto-Deploy** - Automatic deployments on every git push  
✅ **Free Tier** - PostgreSQL and basic services available for free  
✅ **Simple Pricing** - Starting from $7/month for production services  
✅ **Managed Services** - PostgreSQL, Redis included  

## Prerequisites

- [ ] GitHub account with your code pushed
- [ ] Render account (sign up at https://render.com)

## Quick Deploy (Recommended)

### Option 1: Deploy with Blueprint (Easiest!)

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Ready for Render deployment"
   git push origin main
   ```

2. **Click the Deploy Button**
   
   Click this button to deploy everything automatically:
   
   [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)
   
   Or manually:
   - Go to https://dashboard.render.com/select-repo
   - Select your GitHub repository
   - Render will detect `render.yaml` and set everything up automatically!

3. **Wait for deployment**
   - Render will create PostgreSQL, Redis, API, and Web services
   - Initial deployment takes ~5-10 minutes

4. **Setup Database Schema**
   
   After deployment, you need to push the Prisma schema:
   
   ```bash
   # Get your DATABASE_URL from Render dashboard
   export DATABASE_URL="postgresql://..."
   
   cd packages/database
   pnpm db:push
   ```

5. **Done!** 🎉
   
   Your app will be live at:
   - Web: `https://trustmate-web.onrender.com`
   - API: `https://trustmate-api.onrender.com`

## Manual Setup (Step-by-Step)

If you prefer manual setup or need more control:

### Step 1: Create PostgreSQL Database

1. Go to https://dashboard.render.com/new/database
2. Configure:
   - **Name**: `trustmate-postgres`
   - **Database**: `trustmate`
   - **User**: `trustmate`
   - **Region**: Choose closest to you
   - **Plan**: Free or Starter ($7/mo)
3. Click **Create Database**
4. Copy the **Internal Database URL** (starts with `postgresql://`)

### Step 2: Create Redis Instance

1. Go to https://dashboard.render.com/new/redis
2. Configure:
   - **Name**: `trustmate-redis`
   - **Region**: Same as database
   - **Plan**: Free or Starter ($7/mo)
3. Click **Create Redis**
4. Copy the **Internal Redis URL**

### Step 3: Deploy API Backend

1. Go to https://dashboard.render.com/select-repo
2. Select your repository
3. Configure:
   - **Name**: `trustmate-api`
   - **Environment**: Docker
   - **Region**: Same as database
   - **Branch**: main
   - **Dockerfile Path**: `./apps/api/Dockerfile`
   - **Docker Build Context**: `.` (root)

4. **Add Environment Variables**:
   ```
   DATABASE_URL=<paste from Step 1>
   REDIS_URL=<paste from Step 2>
   JWT_SECRET=<generate strong random string>
   NODE_ENV=production
   PORT=10000
   ```

5. Click **Create Web Service**

### Step 4: Deploy Web Frontend

1. Go to https://dashboard.render.com/select-repo
2. Select your repository again
3. Configure:
   - **Name**: `trustmate-web`
   - **Environment**: Docker
   - **Region**: Same as others
   - **Branch**: main
   - **Dockerfile Path**: `./apps/web/Dockerfile`
   - **Docker Build Context**: `.` (root)

4. **Add Environment Variables**:
   ```
   NEXT_PUBLIC_API_URL=https://trustmate-api.onrender.com
   NODE_ENV=production
   ```

5. Click **Create Web Service**

### Step 5: Initialize Database

Once the API is deployed:

```bash
# On your local machine
export DATABASE_URL="<your-production-database-url>"
cd packages/database
pnpm db:push
```

### Step 6: Test Your Deployment

1. Visit `https://trustmate-web.onrender.com`
2. Create a test account
3. Verify everything works!

## Configuration Options

### Environment Variables

**API Service:**
```env
DATABASE_URL=postgresql://...         # From Render PostgreSQL
REDIS_URL=redis://...                 # From Render Redis
JWT_SECRET=your-super-secret-key      # Generate with: openssl rand -base64 32
NODE_ENV=production
PORT=10000                            # Render default port

# Optional: Email
SENDGRID_API_KEY=SG...
EMAIL_FROM=noreply@trustmate.com

# Optional: Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Optional: Storage
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
S3_BUCKET=trustmate-uploads
```

**Web Service:**
```env
NEXT_PUBLIC_API_URL=https://trustmate-api.onrender.com
NODE_ENV=production
```

### Custom Domain

1. Go to your Web service settings
2. Click **Custom Domains**
3. Add your domain (e.g., `trustmate.com`)
4. Update your DNS records as instructed
5. Render automatically provisions SSL certificates!

## Troubleshooting

### Build Fails

**Problem**: Docker build fails  
**Solution**: 
- Check build logs in Render dashboard
- Ensure Dockerfile paths are correct
- Verify all dependencies are in package.json

### Database Connection Error

**Problem**: API can't connect to database  
**Solution**:
- Use the **Internal Database URL** (not External)
- Ensure DATABASE_URL format is correct
- Check that all services are in the same region

### API Not Responding

**Problem**: 502 Bad Gateway  
**Solution**:
- Check API logs in Render dashboard
- Verify PORT environment variable is set to 10000
- Ensure health check endpoint exists

### Slow Free Tier Services

**Problem**: Services spin down after 15 minutes of inactivity  
**Solution**:
- Upgrade to **Starter plan** ($7/mo per service)
- Or use a service like [UptimeRobot](https://uptimerobot.com/) to ping every 5 minutes

## Cost Breakdown

### Free Tier
- PostgreSQL: Free (90 days, then $7/mo)
- Redis: Free (90 days, then $7/mo)  
- Web Services: Free (with spin-down)
- **Total**: Free for 90 days, then ~$14/mo

### Starter Tier (Recommended)
- PostgreSQL: $7/mo
- Redis: $7/mo
- API Service: $7/mo
- Web Service: $7/mo
- **Total**: $28/mo

### Pro Tier
- PostgreSQL: $20/mo (4GB RAM)
- Redis: $10/mo (512MB)
- API Service: $25/mo (2GB RAM)
- Web Service: $25/mo (2GB RAM)
- **Total**: $80/mo

## Monitoring & Logs

### View Logs
```bash
# In Render dashboard:
1. Select your service
2. Click "Logs" tab
3. View real-time streaming logs
```

### Setup Alerts
1. Go to service settings
2. Enable **Deploy Notifications**
3. Add email or Slack webhook

### Metrics
- CPU usage
- Memory usage
- Request count
- Response time

All available in Render dashboard!

## Continuous Deployment

Render automatically deploys when you push to GitHub:

```bash
git add .
git commit -m "Update feature"
git push origin main
```

Render will:
1. Detect the push
2. Build new Docker images
3. Run health checks
4. Deploy with zero downtime!

## Database Backups

Render automatically backs up PostgreSQL daily (on paid plans).

### Manual Backup
```bash
# Download backup
render db-backup trustmate-postgres

# Or via pg_dump
pg_dump $DATABASE_URL > backup.sql
```

### Restore Backup
```bash
psql $DATABASE_URL < backup.sql
```

## Scaling

### Horizontal Scaling
1. Go to service settings
2. Increase **Instance Count**
3. Render load-balances automatically

### Vertical Scaling
1. Go to service settings
2. Upgrade **Instance Type** (more RAM/CPU)

## Security Best Practices

- [ ] Use strong JWT_SECRET (32+ characters)
- [ ] Enable HTTPS only (automatic on Render)
- [ ] Set up environment variables (never commit secrets)
- [ ] Enable database connection pooling
- [ ] Use Render's internal URLs for service-to-service communication
- [ ] Set up IP allowlisting if needed
- [ ] Enable 2FA on your Render account

## Performance Tips

1. **Use Internal URLs**: Services in same region communicate faster
2. **Enable Caching**: Redis is configured for you
3. **Optimize Images**: Use Docker multi-stage builds (already done!)
4. **Database Indexes**: Review and add appropriate indexes
5. **Connection Pooling**: Configure in Prisma

## Migration from Vercel/Heroku

Already on another platform? Easy migration:

1. Create new Render services (steps above)
2. Copy environment variables
3. Update DNS to point to Render
4. Test thoroughly
5. Deprecate old services

## Support & Resources

- **Render Docs**: https://render.com/docs
- **Status Page**: https://status.render.com
- **Community**: https://community.render.com
- **Support**: support@render.com

## Next Steps After Deployment

1. ✅ Configure custom domain
2. ✅ Setup monitoring and alerts
3. ✅ Enable database backups
4. ✅ Configure email service (SendGrid)
5. ✅ Setup Stripe for payments
6. ✅ Add analytics (Google Analytics, Mixpanel)
7. ✅ Performance testing
8. ✅ Security audit

---

**Congratulations! 🎉** Your Trustmate application is now live on Render!

Need help? Check the troubleshooting section or contact Render support.
