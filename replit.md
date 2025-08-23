# Overview

This is a modern full-stack web application built as a portfolio website for "Injamul Hoque", showcasing web development, design, and digital marketing services. The application features a clean, responsive design with sections for projects, blog posts, and contact functionality. It's built using a React frontend with an Express.js backend, leveraging modern web technologies and design patterns.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Comprehensive design system built with shadcn/ui components and Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming and dark mode support
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Theme System**: Custom theme provider supporting dark/light modes with localStorage persistence

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API endpoints for projects, blog posts, and contact submissions
- **Data Storage**: In-memory storage implementation with interface for easy database migration
- **Development Setup**: Hot module replacement with Vite integration for development
- **Static Assets**: Serves the built React application in production

## Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL with schema-first approach
- **Schema**: Well-defined database schema with tables for users, projects, blog posts, and contact submissions
- **Validation**: Zod schemas for runtime type validation and API request/response validation
- **Storage Interface**: Abstracted storage layer allowing for easy switching between in-memory and database implementations

## Development & Build System
- **Build Tool**: Vite for fast development and optimized production builds
- **TypeScript**: Full TypeScript configuration with path mapping for clean imports
- **Code Quality**: ESBuild for fast backend compilation and bundling
- **Asset Management**: Organized asset structure with proper path resolution

# External Dependencies

## Database
- **PostgreSQL**: Primary database using Neon serverless PostgreSQL
- **Drizzle Kit**: Database migrations and schema management
- **Connection**: Environment-based DATABASE_URL configuration

## UI & Design
- **Radix UI**: Accessible component primitives for complex UI components
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Inter font family for typography

## Development Tools
- **Replit Integration**: Configured for Replit development environment with cartographer and error overlay plugins
- **Vite Plugins**: Runtime error modal and development enhancements
- **TypeScript**: Strict type checking with modern ES modules support

## Utilities & Libraries
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management and validation
- **Zod**: Schema validation for type safety
- **Date-fns**: Date manipulation and formatting
- **Class Variance Authority**: Type-safe variant API for component styling
- **CLSX**: Conditional class name utility