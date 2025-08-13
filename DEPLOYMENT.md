# Deployment Guide - Static Landing Page

This guide will help you deploy your Hebrew receipt scanning Telegram bot static landing page.

## Simplified Deployment for Static Landing Page

Since this is a static landing page, deployment is much simpler - no database or session management is required!

## Step-by-Step Deployment Instructions

### 1. REQUIRED: Set Environment Variables in Your Deployment Platform

To resolve the Cloud Run deployment error, you **must** set these environment variables in your deployment platform:

#### Essential Variables for Deployment Success
```
Variable Name: NODE_ENV
Variable Value: production
```

**Critical:** Cloud Run requires NODE_ENV=production to be explicitly set for optimal deployment.

#### Optional PayPal Configuration
If you want payment/donation functionality, you can also add:
```
Variable Name: PAYPAL_CLIENT_ID
Variable Value: your-paypal-client-id

Variable Name: PAYPAL_CLIENT_SECRET  
Variable Value: your-paypal-client-secret
```

**Note:** PayPal features will be automatically disabled if these are not provided - the site will work perfectly without them.

### 2. How to Set Environment Variables in Replit Deployment

1. Go to your Replit deployment dashboard
2. Navigate to "Environment Variables" or "Secrets" section
3. Add each variable with its exact name and value
4. Save the configuration
5. Redeploy your application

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

### Cloud Run Deployment Errors

#### Error: "Missing NODE_ENV environment variable"
**Solution:** Set NODE_ENV=production in your deployment platform's environment variables

#### Error: "runtime configuration error prevents startup"
**Solution:** Ensure NODE_ENV is set to "production" in environment variables

#### Error: "Application expects production environment settings"
**Solution:** Verify NODE_ENV=production is properly configured in your deployment platform

### If deployment still fails:
1. Check deployment logs for specific error messages
2. Verify all environment variables are correctly set in the deployment platform
3. Run `node deploy-check.js` locally to identify configuration issues
4. Ensure you've clicked "Deploy" after setting environment variables

### Common Issues:
- **Build errors**: Run `npm run build` locally to identify build issues
- **Static assets not loading**: Ensure build artifacts are generated correctly
- **Environment variables not working**: Double-check variable names are exact (case-sensitive)
- **PayPal errors**: Either provide valid PayPal credentials or leave them unset (features will disable gracefully)

## Support

If you continue to have issues:
1. Check the deployment logs for specific error messages
2. Ensure build artifacts are generated with `npm run build`
3. Verify NODE_ENV is set to "production" for optimal performance
4. Try redeploying after making the changes

Your static landing page should deploy successfully with minimal configuration required!