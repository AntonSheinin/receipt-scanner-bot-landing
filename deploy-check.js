#!/usr/bin/env node

/**
 * Deployment Readiness Check
 * Validates environment variables and build artifacts for production deployment
 */

import { existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🚀 Deployment Readiness Check\n');

let hasErrors = false;
let hasWarnings = false;

// Check recommended environment variables for static landing page
console.log('📋 Checking recommended environment variables...');
const recommendedEnvVars = [
  {
    name: 'NODE_ENV',
    description: 'Environment mode (should be "production" for deployment)',
    expectedValue: 'production'
  }
];

recommendedEnvVars.forEach(({ name, description, expectedValue }) => {
  const value = process.env[name];
  if (!value) {
    console.warn(`⚠️  Recommended: ${name} - ${description}`);
    hasWarnings = true;
  } else if (expectedValue && value !== expectedValue) {
    console.warn(`⚠️  Warning: ${name} is "${value}", expected "${expectedValue}"`);
    hasWarnings = true;
  } else {
    console.log(`✅ ${name} is configured`);
  }
});

console.log('ℹ️  Static landing page requires no database configuration');

// Check optional environment variables
console.log('\n📋 Checking optional environment variables...');
const optionalEnvVars = [
  {
    name: 'PAYPAL_CLIENT_ID',
    description: 'PayPal API client ID (required for payment features)'
  },
  {
    name: 'PAYPAL_CLIENT_SECRET',
    description: 'PayPal API client secret (required for payment features)'
  }
];

let paypalConfigured = true;
optionalEnvVars.forEach(({ name, description }) => {
  const value = process.env[name];
  if (!value) {
    console.warn(`⚠️  Optional: ${name} - ${description}`);
    paypalConfigured = false;
  } else {
    console.log(`✅ ${name} is configured`);
  }
});

if (!paypalConfigured) {
  console.log('ℹ️  PayPal payment features will be disabled without credentials');
}

// Check build artifacts
console.log('\n📋 Checking build artifacts...');
const buildArtifacts = [
  {
    path: 'dist',
    description: 'Build output directory'
  },
  {
    path: 'dist/index.js',
    description: 'Server bundle'
  },
  {
    path: 'dist/public',
    description: 'Frontend public directory'
  },
  {
    path: 'dist/public/assets',
    description: 'Frontend assets directory'
  },
  {
    path: 'dist/public/index.html',
    description: 'Frontend HTML entry point'
  }
];

buildArtifacts.forEach(({ path, description }) => {
  const fullPath = join(__dirname, path);
  if (existsSync(fullPath)) {
    console.log(`✅ ${description} exists`);
  } else {
    console.error(`❌ Missing: ${description} at ${path}`);
    console.error('   Run "npm run build" to generate build artifacts');
    hasErrors = true;
  }
});

// Summary
console.log('\n📊 Summary');
if (hasErrors) {
  console.error('❌ Deployment NOT ready - fix errors above');
  console.error('\n🔧 Quick fix commands:');
  console.error('1. Run "npm run build" to generate build artifacts');
  console.error('2. Optionally set NODE_ENV=production for optimal performance');
  console.error('3. Re-run this check with "node deploy-check.js"');
  process.exit(1);
} else if (hasWarnings) {
  console.warn('⚠️  Static landing page ready for deployment with recommendations');
  console.log('✅ All critical requirements met for static content serving');
  console.log('ℹ️  Consider setting NODE_ENV=production for optimal performance');
  process.exit(0);
} else {
  console.log('✅ Static landing page deployment ready - all checks passed!');
  console.log('\n🚀 Next steps:');
  console.log('1. Deploy using your platform\'s deployment button');
  console.log('2. Your static content will be served efficiently');
  console.log('3. Test your landing page functionality');
  process.exit(0);
}