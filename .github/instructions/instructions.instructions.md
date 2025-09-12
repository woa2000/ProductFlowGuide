---
applyTo: '**'
---
# Overview

This is a CRM/marketing automation platform designed for B2B companies to manage accounts, contacts, signals, events, and marketing automations. The application provides features for lead qualification, event management, LGPD compliance, and analytics reporting. It's built as a full-stack TypeScript application with a React frontend and Express backend, featuring a modern UI inspired by Mercado Livre's design system.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Radix UI components with shadcn/ui styling system
- **Styling**: Tailwind CSS with a custom design system inspired by Mercado Livre (yellow branding, specific color tokens)
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for client-side routing
- **Forms**: React Hook Form with Zod validation

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful APIs with structured route organization
- **Database Layer**: Drizzle ORM for type-safe database operations
- **Storage**: Abstract storage interface allowing for multiple implementations (in-memory for development, database for production)
- **Validation**: Shared Zod schemas between frontend and backend

## Database Design
- **ORM**: Drizzle with PostgreSQL dialect
- **Schema**: Organized around core entities: Users, Accounts, Contacts, Signals, Events, Templates, and Automation Sequences
- **Key Features**: LGPD compliance fields, contact deduplication, event management with invitations
- **Relationships**: Proper foreign key relationships between accounts, contacts, and related entities

## Component Architecture
- **Design System**: Custom shadcn/ui components with Mercado Livre-inspired color palette
- **Layout**: Sidebar-based navigation with responsive design
- **Modular Components**: Reusable KPI cards, timeline items, modals, and form components
- **Data Display**: Tables, charts (Recharts), and dashboard widgets

## Development Patterns
- **Type Safety**: Full TypeScript coverage with shared types between client and server
- **Validation**: Unified Zod schemas for API contracts and form validation
- **Error Handling**: Centralized error handling with toast notifications
- **Code Organization**: Clear separation between client, server, and shared code

## Key Features
- **Account Management**: CNPJ-based company profiles with ICP classification
- **Contact Management**: Deduplication logic and LGPD consent tracking
- **Signal Processing**: Lead intelligence and trigger-based automations
- **Event Management**: Event creation, invitations, and performance tracking
- **LGPD Compliance**: Consent management and data privacy controls
- **Analytics**: ROI tracking, NPS monitoring, and funnel analysis

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL for production deployment
- **Drizzle Kit**: Database migrations and schema management
- **Connect PG Simple**: PostgreSQL session store

## UI and Styling
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon system for consistent iconography
- **Recharts**: Chart library for analytics and reporting dashboards

## Development Tools
- **Vite**: Fast build tool with HMR for development
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Production bundling for server-side code
- **Replit**: Development environment integration

## Validation and Forms
- **Zod**: Schema validation for both client and server
- **React Hook Form**: Form state management with performance optimization
- **Hookform/Resolvers**: Integration between React Hook Form and Zod

## Data Fetching
- **TanStack Query**: Server state management with caching and synchronization
- **Date-fns**: Date manipulation and formatting with Portuguese locale support

## Development Dependencies
- **TSX**: TypeScript execution for development server
- **PostCSS**: CSS processing pipeline
- **Autoprefixer**: CSS vendor prefixing