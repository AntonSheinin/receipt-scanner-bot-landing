# Deployment Guide - Static Landing Page

This guide will help you deploy your Hebrew receipt scanning Telegram bot static landing page.

## Simplified Deployment for Static Landing Page

Since this is a static landing page, deployment is much simpler - no database or session management is required!

## Step-by-Step Deployment Instructions

### 1. Optional Environment Variable

For optimal performance, set this environment variable in your deployment platform:

#### NODE_ENV (Recommended)
```
Variable Name: NODE_ENV
Variable Value: production
```
**Why this helps:**
- Enables production optimizations
- Disables development-only features  
- Improves performance and security

### 2. Optional PayPal Configuration

If you want payment/donation functionality, you can add:
```
Variable Name: PAYPAL_CLIENT_ID
Variable Value: your-paypal-client-id

Variable Name: PAYPAL_CLIENT_SECRET  
Variable Value: your-paypal-client-secret
```

**Note:** PayPal features will be automatically disabled if these are not provided - the site will work perfectly without them.

### 3. Build Your Application

Before deploying, make sure your application is built:
```bash
npm run build
```

This creates the production files needed for deployment.

### 4. Verify Deployment Readiness

Run the deployment check to ensure everything is configured correctly:
```bash
node deploy-check.js
```

This script will verify:
- ✅ Build artifacts are generated
- ✅ Configuration is optimized for production
- ✅ Static content is ready to serve

### 5. Deploy

Once the deployment check passes, use your platform's deploy button or deployment command.

## Example Environment Variable Values

Use `.env.example` as a reference for the correct format:

```bash
NODE_ENV="production"
PAYPAL_CLIENT_ID="optional-paypal-client-id"
PAYPAL_CLIENT_SECRET="optional-paypal-client-secret"
```

## Troubleshooting

### If deployment still fails:
1. Check deployment logs for specific error messages
2. Verify all environment variables are correctly set
3. Ensure DATABASE_URL connection string is valid and accessible
4. Run `node deploy-check.js` to identify remaining issues

### Common Issues:
- **Build errors**: Run `npm run build` locally to identify build issues
- **Static assets not loading**: Ensure build artifacts are generated correctly

## Support

If you continue to have issues:
1. Check the deployment logs for specific error messages
2. Ensure build artifacts are generated with `npm run build`
3. Verify NODE_ENV is set to "production" for optimal performance
4. Try redeploying after making the changes

Your static landing page should deploy successfully with minimal configuration required!