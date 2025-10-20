# Nurlan Mammadli - Frontend Developer Portfolio

## Overview

This is a personal portfolio website for Nurlan Mammadli, a Frontend Developer specializing in React, Next.js, and TypeScript. The application showcases professional experience, technical skills, education, and contact information through a modern, single-page portfolio design. Built with a focus on clean aesthetics and developer-first design principles, the portfolio emphasizes technical sophistication while maintaining excellent performance.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast HMR and optimized production builds
- **Wouter** for client-side routing (lightweight alternative to React Router)
- **TanStack Query** (React Query) for state management and data fetching

**UI Component Strategy**
- **Shadcn/ui** component library using Radix UI primitives for accessible, unstyled components
- Component library configured in "new-york" style variant
- All UI components located in `client/src/components/ui/`
- Custom components follow the Radix UI pattern with compound component composition

**Styling Approach**
- **Tailwind CSS** for utility-first styling with custom configuration
- CSS variables for theming support (light/dark mode)
- Design system defined in `design_guidelines.md` specifying:
  - Color palette with HSL values
  - Typography hierarchy using Inter and JetBrains Mono fonts
  - Spacing primitives based on Tailwind's 4px scale
  - Responsive grid systems
- Custom CSS elevate utilities for hover/active states (`hover-elevate`, `active-elevate-2`)

**State & Form Management**
- React Hook Form with Zod resolvers for form validation
- Custom hooks pattern for reusable logic (e.g., `use-mobile.tsx`, `use-toast.ts`)

### Backend Architecture

**Server Framework**
- **Express.js** running on Node.js with ESM modules
- TypeScript for type safety across server code
- Middleware-based request/response pipeline with custom logging

**API Design**
- RESTful API structure with `/api` prefix convention
- Routes registered through `server/routes.ts`
- JSON-based request/response format
- Custom error handling middleware for consistent error responses

**Storage Layer**
- Abstracted storage interface (`IStorage`) allowing multiple implementations
- In-memory storage implementation (`MemStorage`) as default
- Database-ready architecture with Drizzle ORM configured for PostgreSQL
- Schema definitions in `shared/schema.ts` using Drizzle's type-safe schema builder

### Data Storage Solutions

**ORM & Database**
- **Drizzle ORM** for type-safe database operations
- **PostgreSQL** configured as the target database (via `@neondatabase/serverless`)
- Schema-first approach with Zod integration for runtime validation
- Migration management through `drizzle-kit`

**Current Schema**
- Users table with UUID primary keys, username, and password fields
- Extensible schema design allowing easy addition of portfolio-specific data models

### Authentication & Authorization

**Current State**
- Basic user schema established with username/password fields
- No active authentication implementation in the codebase
- Session management infrastructure available (express-session with PostgreSQL store via `connect-pg-simple`)

**Design Considerations**
- Infrastructure supports session-based authentication
- Cookie-based session management prepared for implementation
- User storage interface ready for authentication flows

### Development & Production Configuration

**Build Process**
- Development: `tsx` for TypeScript execution with hot reload via Vite
- Production: `esbuild` for server bundling, Vite for client bundling
- Separate build outputs: `dist/public` for client, `dist` for server

**Environment Management**
- Environment-specific configuration through `NODE_ENV`
- Database connection via `DATABASE_URL` environment variable
- Replit-specific plugins for development tooling

**Path Aliases**
- `@/*` → `client/src/*` for client-side imports
- `@shared/*` → `shared/*` for shared code between client/server
- `@assets/*` → `attached_assets/*` for static assets

## External Dependencies

### UI & Component Libraries
- **Radix UI** - Comprehensive set of unstyled, accessible component primitives (accordion, dialog, dropdown, popover, tabs, toast, etc.)
- **Shadcn/ui** - Pre-configured component library built on Radix UI
- **React Icons** - Icon library (specifically using Simple Icons for brand logos)
- **Lucide React** - Icon set for UI elements
- **CMDK** - Command menu component
- **Embla Carousel** - Carousel/slider component
- **Vaul** - Drawer component library

### Form & Validation
- **React Hook Form** - Form state management
- **Zod** - Schema validation library
- **@hookform/resolvers** - Integration between React Hook Form and Zod

### Data Fetching & State
- **TanStack Query (React Query)** - Server state management and data synchronization
- Custom query client configuration with credential handling

### Database & ORM
- **Drizzle ORM** - TypeScript ORM for SQL databases
- **Drizzle Zod** - Zod schema generation from Drizzle schemas
- **@neondatabase/serverless** - PostgreSQL driver for Neon serverless databases
- **connect-pg-simple** - PostgreSQL session store for Express

### Styling & Utilities
- **Tailwind CSS** - Utility-first CSS framework with PostCSS
- **class-variance-authority** - Utility for creating variant-based component styles
- **clsx** & **tailwind-merge** - Utility functions for conditional className handling
- **date-fns** - Date utility library

### Development Tools (Replit-specific)
- **@replit/vite-plugin-runtime-error-modal** - Enhanced error reporting in development
- **@replit/vite-plugin-cartographer** - Development tooling
- **@replit/vite-plugin-dev-banner** - Development mode indicators

### Build & Development
- **Vite** - Build tool and development server
- **@vitejs/plugin-react** - React plugin for Vite
- **TypeScript** - Type system and compiler
- **tsx** - TypeScript execution for development
- **esbuild** - JavaScript bundler for production server code

### Font Loading
- **Google Fonts** - Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter (loaded via CDN in `index.html`)