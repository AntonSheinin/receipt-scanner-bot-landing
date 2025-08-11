# Deployment Guide

This guide will help you fix the deployment errors and successfully deploy your Hebrew receipt scanning Telegram bot application.

## Current Deployment Issues

Your deployment failed with these specific errors:
- **Missing required environment variable DATABASE_URL** causing application startup failure
- **Missing SESSION_SECRET environment variable** for session management
- **NODE_ENV not set to production** in deployment environment

## Step-by-Step Fix Instructions

### 1. Set Required Environment Variables

In your deployment platform settings, add these environment variables:

#### DATABASE_URL
```
Variable Name: DATABASE_URL
Variable Value: your-postgresql-connection-string
```
**How to get this value:**
- If using Neon: Go to your Neon dashboard → Select your database → Copy the connection string
- Format: `postgresql://username:password@host:port/database`

#### SESSION_SECRET
```
Variable Name: SESSION_SECRET  
Variable Value: your-random-32-character-secret-key
```
**How to generate this value:**
- Use any random string generator with 32+ characters
- Command line: `openssl rand -base64 32`
- Online generator or create your own secure random string

#### NODE_ENV
```
Variable Name: NODE_ENV
Variable Value: production
```

### 2. Optional Environment Variables (for PayPal features)

If you want payment functionality, also add:
```
Variable Name: PAYPAL_CLIENT_ID
Variable Value: your-paypal-client-id

Variable Name: PAYPAL_CLIENT_SECRET  
Variable Value: your-paypal-client-secret
```

**Note:** PayPal features will be automatically disabled if these are not provided.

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
- ✅ All required environment variables are set
- ✅ Build artifacts are generated
- ✅ Configuration is ready for production

### 5. Deploy

Once the deployment check passes, use your platform's deploy button or deployment command.

## Example Environment Variable Values

Use `.env.example` as a reference for the correct format:

```bash
DATABASE_URL="postgresql://user:password@host:5432/database"
SESSION_SECRET="super-secret-random-string-min-32-chars"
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
- **Database connection failed**: Check DATABASE_URL format and network accessibility
- **Session errors**: Verify SESSION_SECRET is set and has sufficient length
- **Build errors**: Run `npm run build` locally to identify build issues

## Support

If you continue to have issues:
1. Check the deployment logs for specific error messages
2. Verify your database connection string is correct
3. Ensure all environment variables are saved in your deployment settings
4. Try redeploying after making the changes

The application will start successfully once all required environment variables are properly configured.