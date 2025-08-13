# Overview

This is a web application for Receipt Scanner Bot - a Hebrew Telegram bot that scans receipts and provides smart insights about expenses. The project uses a full-stack architecture with React frontend, Express.js backend, and PostgreSQL database with Drizzle ORM. The application is built with modern web technologies including TypeScript, Tailwind CSS, and shadcn/ui components.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript for the client-side application
- **Vite** as the build tool and development server with hot module replacement
- **Wouter** for client-side routing (lightweight alternative to React Router)
- **TanStack Query** for server state management and API data fetching
- **Tailwind CSS** with custom CSS variables for theming and responsive design
- **shadcn/ui** component library providing pre-built accessible UI components
- **React Hook Form** with Zod validation for form handling

## Backend Architecture
- **Express.js** server with TypeScript for API endpoints
- **ESM modules** (type: "module") for modern JavaScript imports
- Custom middleware for request logging and error handling
- Modular route registration system with placeholder for API endpoints
- Development-only Vite integration for hot reloading

## Static Content Serving
- Static landing page with no database requirements
- In-memory storage for development/testing if needed
- Content served directly from built frontend assets

## Development & Build System
- **tsx** for development server with TypeScript execution
- **esbuild** for production server bundling
- Separate build processes for client (Vite) and server (esbuild)
- Path aliases configured for clean imports (@, @shared, @assets)
- TypeScript strict mode with comprehensive type checking

## Internationalization
- Hebrew language support with RTL (right-to-left) text direction
- Noto Sans Hebrew font for proper Hebrew typography
- Localized meta tags and content structure

# Deployment Configuration

## Production Environment Variables

### Required Environment Variables
- `PORT` - Server port (automatically set by Replit deployment, defaults to 5000)
- `NODE_ENV` - Must be set to "production" for Cloud Run deployment (required by platform)

### Optional Environment Variables (for PayPal integration)
- `PAYPAL_CLIENT_ID` - PayPal API client ID for payment processing
- `PAYPAL_CLIENT_SECRET` - PayPal API client secret for payment processing

Note: PayPal functionality will be gracefully disabled if credentials are not provided.

## Build Process
1. Frontend build: `vite build` - Compiles React app to `dist/` directory
2. Backend build: `esbuild server/index.ts` - Bundles server to `dist/index.js`
3. Production start: `node dist/index.js` with `NODE_ENV=production`

## Deployment Verification
- Run `node deploy-check.js` to verify deployment readiness
- Checks for required environment variables and build artifacts
- Validates runtime environment configuration

## Recent Changes (August 13, 2025)
- Updated deployment configuration to address Cloud Run deployment failures
- Created `.env.example` file with proper environment variable documentation
- Enhanced deployment documentation with specific Cloud Run troubleshooting
- Made NODE_ENV=production a required (not recommended) environment variable
- Updated deploy-check.js script to properly validate Cloud Run requirements
- Clarified that SESSION_SECRET is not currently needed (sessions not implemented)
- Removed incorrect SESSION_SECRET requirement from deployment docs
- **Fixed deployment readiness validation for Cloud Run platform**

# External Dependencies

## Database & ORM
- **@neondatabase/serverless** - Serverless PostgreSQL database hosting
- **drizzle-orm** - TypeScript ORM for database operations
- **drizzle-kit** - Database migration and schema management tools

## UI & Styling
- **@radix-ui/** - Comprehensive set of accessible UI primitives
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Component variant management
- **lucide-react** - Icon library for UI components

## Form & Data Handling
- **react-hook-form** - Form state management and validation
- **@hookform/resolvers** - Form validation resolvers
- **zod** - Runtime type validation and schema definition
- **date-fns** - Date manipulation and formatting utilities

## Development Tools
- **@replit/vite-plugin-runtime-error-modal** - Enhanced error reporting in development
- **@replit/vite-plugin-cartographer** - Replit-specific development tooling
- **autoprefixer** - CSS vendor prefix automation

## Server Dependencies
- **connect-pg-simple** - PostgreSQL session store for Express
- **nanoid** - Unique ID generation for sessions and entities