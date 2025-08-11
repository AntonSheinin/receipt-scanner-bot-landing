#!/usr/bin/env node

/**
 * Production deployment verification script
 * Checks that all required environment variables and build artifacts are present
 */

import fs from 'fs';
import path from 'path';

const requiredEnvVars = ['DATABASE_URL', 'PORT'];
const optionalEnvVars = ['PAYPAL_CLIENT_ID', 'PAYPAL_CLIENT_SECRET'];
const buildArtifacts = ['dist/index.js'];

console.log('🔍 Verifying deployment readiness...\n');

// Check environment variables
console.log('📋 Environment Variables:');
const missingRequired = requiredEnvVars.filter(env => !process.env[env]);
const missingOptional = optionalEnvVars.filter(env => !process.env[env]);

if (missingRequired.length > 0) {
  console.error(`❌ Missing required environment variables: ${missingRequired.join(', ')}`);
  console.error('   Please configure these in your deployment settings.');
  process.exit(1);
}

console.log('✅ All required environment variables are set');

if (missingOptional.length > 0) {
  console.warn(`⚠️  Missing optional environment variables: ${missingOptional.join(', ')}`);
  console.warn('   PayPal functionality will be disabled');
}

// Check build artifacts
console.log('\n📦 Build Artifacts:');
const missingArtifacts = buildArtifacts.filter(artifact => !fs.existsSync(artifact));

if (missingArtifacts.length > 0) {
  console.error(`❌ Missing build artifacts: ${missingArtifacts.join(', ')}`);
  console.error('   Run "npm run build" first');
  process.exit(1);
}

console.log('✅ All build artifacts are present');

// Check Node.js version
console.log('\n🔧 Runtime Environment:');
console.log(`✅ Node.js version: ${process.version}`);
console.log(`✅ NODE_ENV: ${process.env.NODE_ENV || 'not set (will default to development)'}`);

console.log('\n🚀 Deployment verification complete! Ready to deploy.');