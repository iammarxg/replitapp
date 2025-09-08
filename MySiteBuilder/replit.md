# Portfolio Website

## Overview

This is a modern portfolio website built with a full-stack architecture featuring a React frontend and Express.js backend. The application showcases personal information, projects, resume details, and includes a contact form functionality. It's designed as a single-page application with smooth scrolling navigation and responsive design.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Uses Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: Radix UI primitives with custom styling via shadcn/ui component library
- **Styling**: Tailwind CSS with CSS variables for theming, configured for dark mode
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Request Logging**: Custom middleware for API request/response logging
- **Development**: Vite integration for hot module replacement in development

### Data Storage Solutions
- **Database**: PostgreSQL configured with Drizzle ORM
- **Connection**: Neon Database serverless PostgreSQL connection
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for development/testing
- **Models**: User management and contact form submissions

### Component Architecture
- **Design System**: Comprehensive UI component library based on Radix UI
- **Page Structure**: Modular section-based components (Hero, About, Projects, Resume, Contact)
- **Responsive Design**: Mobile-first approach with responsive navigation and layouts
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Development Workflow
- **Type Safety**: Full TypeScript coverage across frontend, backend, and shared schemas
- **Code Quality**: ESLint and Prettier configuration for consistent code style
- **Path Mapping**: Organized import aliases for clean code organization
- **Hot Reloading**: Vite-powered development with instant updates

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting for production data storage
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect

### UI and Styling
- **Radix UI**: Accessible, unstyled UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind

### Development Tools
- **Vite**: Modern build tool with fast HMR and optimized production builds
- **TanStack Query**: Powerful data synchronization for React applications
- **React Hook Form**: Performant forms library with easy validation
- **Zod**: TypeScript-first schema validation library

### Fonts and Assets
- **Google Fonts**: Inter font family for modern typography
- **Unsplash**: External image service for placeholder profile and project images

### Replit Integration
- **Replit Plugins**: Custom Vite plugins for Replit-specific development features
- **Runtime Error Overlay**: Development error handling and debugging tools