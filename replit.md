# DigiTel Unitel App Clone

## Overview

A mobile-first web application that replicates the DigiTel Unitel mobile app experience. The app provides users with access to their DigiTel Payments Bank account, payment services, product shopping, rewards management, and customer support. Built with React, TypeScript, Express.js, and designed with exact visual fidelity to the original DigiTel Unitel app using shadcn/ui components and Tailwind CSS.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Mobile-first responsive design (max-width: 448px container)

**UI Component System**
- shadcn/ui component library ("new-york" style) with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- CSS variables for theming (light mode default with purple/red DigiTel brand colors)
- Custom elevation system using hover-elevate and active-elevate-2 utility classes
- Component aliases configured via tsconfig paths (@/components, @/lib, @/hooks)

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management
- Custom query client with infinite stale time and no automatic refetching
- Centralized API request handling with credential-based authentication
- Error boundaries and loading states handled per component

**Routing**
- Wouter for lightweight client-side routing
- Bottom navigation with four main sections: Manage, Pay, Shop, Help
- Nested route structure for features like Payments Bank and Sweep Account

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for RESTful API endpoints
- ESM module system throughout the codebase
- Custom middleware for request/response logging with timing metrics
- Vite integration for development with HMR support

**API Design**
- RESTful endpoints organized by resource type (accounts, services, products, rewards, cashback offers, EMI cards)
- CRUD operations with GET, PATCH patterns
- JSON request/response format
- Error handling with appropriate HTTP status codes (404, 500)

**Storage Layer**
- In-memory storage implementation (MemStorage class)
- Interface-based storage abstraction (IStorage) for future database integration
- TypeScript types shared between client and server via @shared/schema

### Data Storage Solutions

**Database Configuration**
- Drizzle ORM configured for PostgreSQL via Neon serverless driver
- Schema defined in shared/schema.ts with Zod validation
- Migration system via drizzle-kit (output to ./migrations)
- Tables: accounts, services, products, rewards, cashbackOffers, emiCards, serviceStatus
- UUID primary keys with PostgreSQL gen_random_uuid()

**Current Implementation**
- In-memory storage used during development
- Storage interface allows seamless migration to PostgreSQL when needed
- Schema types exported for type safety across frontend and backend

### External Dependencies

**UI & Styling**
- Radix UI components (@radix-ui/*) - 20+ primitive components for accessibility
- Tailwind CSS with PostCSS for styling pipeline
- class-variance-authority (CVA) for variant-based component styling
- clsx and tailwind-merge for conditional class composition
- Lucide React for icon system

**Database & ORM**
- Drizzle ORM for type-safe database queries
- @neondatabase/serverless for PostgreSQL connectivity
- drizzle-zod for schema validation
- connect-pg-simple for potential session storage

**Development Tools**
- tsx for TypeScript execution in development
- esbuild for production server bundling
- @replit/vite-plugin-runtime-error-modal for better error visibility
- @replit/vite-plugin-cartographer and dev-banner for Replit integration

**Forms & Validation**
- React Hook Form for form state management
- @hookform/resolvers for validation integration
- Zod schema validation via drizzle-zod

**Additional Utilities**
- date-fns for date formatting
- nanoid for unique ID generation
- embla-carousel-react for carousel components
- cmdk for command palette functionality
- react-day-picker for calendar/date selection