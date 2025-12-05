# Trustmate Handover Document

## Quick Customization Guide

### 1. Change Brand Color

The primary brand color is `#1E8072`. To change it:

**File**: `apps/web/tailwind.config.ts`
```typescript
colors: {
  primary: "#YOUR_COLOR_HERE",
}
```

### 2. Upload Logo

1. Place your logo file in `apps/web/public/logo.png`
2. Update references in:
   - `apps/web/app/layout.tsx`
   - `apps/web/app/page.tsx`

### 3. Configure Stripe

1. Get your Stripe keys from https://dashboard.stripe.com
2. Add to `.env`:
```
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 4. Configure Email (SendGrid)

1. Get API key from https://sendgrid.com
2. Add to `.env`:
```
SENDGRID_API_KEY=SG...
EMAIL_FROM=noreply@yourdomain.com
```

## Deployment Checklist

- [ ] Update environment variables in production
- [ ] Configure DNS for your domain
- [ ] Setup SSL certificates
- [ ] Configure Stripe webhooks
- [ ] Setup email templates
- [ ] Run database migrations
- [ ] Test authentication flow
- [ ] Test payment flow

## AWS Cost Estimates

### Small (Startup)
- EKS: ~$75/month
- RDS (db.t3.micro): ~$15/month
- ElastiCache (cache.t3.micro): ~$12/month
- S3: ~$5/month
- **Total: ~$107/month**

### Medium (Growing)
- EKS: ~$150/month
- RDS (db.t3.small): ~$30/month
- ElastiCache (cache.t3.small): ~$25/month
- S3: ~$20/month
- **Total: ~$225/month**

### Large (Scale)
- EKS: ~$300/month
- RDS (db.m5.large): ~$150/month
- ElastiCache (cache.m5.large): ~$100/month
- S3: ~$50/month
- **Total: ~$600/month**

## Support

For questions or issues, refer to:
- README.md for setup instructions
- API documentation at `/api/docs` (when running)
- Prisma schema at `packages/database/prisma/schema.prisma`

## Admin Credentials (Development)

After seeding the database:
- Email: admin@trustmate.com
- Password: admin123

**IMPORTANT**: Change these in production!
