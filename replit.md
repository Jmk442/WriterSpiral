# Spiral Author - AI-Powered Memoir Writing Platform

## Overview

Spiral Author is a comprehensive memoir writing and editing platform that combines traditional word processing capabilities with modern AI-powered features. The application provides users with tools for structured memoir creation, including chapter management, AI-assisted rewriting, version control, and usage tracking with subscription-based limitations.

The platform is designed as a full-stack web application that enables users to write, organize, and refine their life stories through an intuitive interface with professional-grade editing tools.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessibility and consistency
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Rich Text Editing**: Quill.js integration for advanced text editing capabilities
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for robust form management

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for REST API endpoints
- **Language**: TypeScript for full-stack type safety
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL configured through Neon serverless database
- **Session Management**: Express sessions with PostgreSQL session store
- **Build System**: Vite for development and ESBuild for production bundling

### Data Storage Solutions
- **Primary Database**: PostgreSQL with four main tables:
  - Users: Authentication and subscription management
  - Chapters: Individual memoir sections with metadata
  - Versions: Document version control and backup system
  - Usage: Monthly usage tracking for subscription limits
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Session Storage**: PostgreSQL-backed session store for user authentication

### Authentication and Authorization
- **Session-based Authentication**: Server-side sessions with secure cookie management
- **User Management**: Simple username/password authentication with plan-based access control
- **Authorization**: Subscription tier validation for feature access (free vs premium plans)
- **Usage Tracking**: Real-time monitoring of AI rewrites and version saves against plan limits

### External Service Integrations
- **AI Processing**: OpenAI GPT integration for content rewriting and enhancement
- **Database Hosting**: Neon PostgreSQL serverless database for scalable data storage
- **CDN Integration**: Quill.js loaded from CDN for rich text editing capabilities
- **Font Services**: Google Fonts integration for typography consistency

### Key Architectural Decisions

**Monorepo Structure**: Shared TypeScript types and schemas between client and server ensure type safety across the entire application stack, reducing runtime errors and improving developer experience.

**Memory Storage Fallback**: In-memory storage implementation provides development flexibility and serves as a backup when database connections are unavailable, ensuring application reliability.

**Component-Based UI**: shadcn/ui component system provides consistent design patterns while maintaining flexibility for customization and theming.

**Query-Based State Management**: TanStack Query handles server state, caching, and synchronization, reducing boilerplate code and improving user experience through optimistic updates.

**Usage-Based Subscription Model**: Built-in usage tracking and limit enforcement supports freemium business model with clear upgrade paths for users.