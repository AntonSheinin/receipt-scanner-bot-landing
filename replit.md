# Overview

This is a web application for a Hebrew Telegram bot that scans receipts and provides smart insights about expenses. The project uses a full-stack architecture with React frontend, Express.js backend, and PostgreSQL database with Drizzle ORM. The application is built with modern web technologies including TypeScript, Tailwind CSS, and shadcn/ui components.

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

## Data Storage
- **PostgreSQL** database using Neon serverless hosting
- **Drizzle ORM** for type-safe database operations and migrations
- Database schema defined in shared directory for type consistency
- Simple user table with username/password authentication structure
- In-memory storage fallback for development/testing

## Authentication & Session Management
- Basic user authentication system with username/password
- **connect-pg-simple** for PostgreSQL-backed session storage
- Shared schema validation using Zod for type safety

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
- `DATABASE_URL` - PostgreSQL database connection string (provided by Neon)
- `SESSION_SECRET` - Secret key for session encryption (use a random 32+ character string)
- `PORT` - Server port (automatically set by Replit deployment, defaults to 5000)
- `NODE_ENV` - Should be set to "production" for deployment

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

## Recent Changes (August 11, 2025)
- Added production environment variable validation
- Implemented graceful error handling for missing PayPal credentials
- Fixed PayPal client initialization to prevent module-level failures
- Added deployment verification script
- Improved error messages with actionable guidance for missing configurations
- Added SESSION_SECRET as required environment variable for session management
- Enhanced deployment error messages with specific configuration guidance
- Updated environment validation to include NODE_ENV production mode warning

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