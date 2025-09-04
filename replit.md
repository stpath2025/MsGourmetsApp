# Overview

This is a full-stack e-commerce application for MS Gourmets, an artisanal cookie business based in Valenciennes, France. The application provides a complete online shopping experience with features including product browsing, shopping cart management, secure checkout with Stripe payments, user authentication via Replit Auth, and order management. The application is built as a modern React frontend with an Express backend, utilizing TypeScript throughout for type safety.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client is built with React 18 using TypeScript and follows a component-based architecture. The application uses Wouter for lightweight client-side routing and TanStack Query for server state management and caching. The UI is built with shadcn/ui components based on Radix UI primitives, styled with Tailwind CSS using a custom French bakery-inspired color palette. The frontend implements a responsive design pattern with mobile-first considerations and includes a comprehensive cart management system with React Context.

## Backend Architecture
The server is built with Express.js in TypeScript using ES modules. It follows a layered architecture with separate concerns for routing, data storage, and external service integration. The application implements RESTful API endpoints for all major features including authentication, products, categories, cart operations, and order management. Session management is handled through PostgreSQL-backed sessions, and the server includes comprehensive error handling and request logging middleware.

## Data Storage Solutions
The application uses PostgreSQL as the primary database with Drizzle ORM for type-safe database operations. The database connection is managed through Neon's serverless PostgreSQL service. The schema includes tables for users, products, categories, orders, cart items, and session storage. Database migrations are handled through Drizzle Kit, and the schema is shared between client and server using a monorepo structure.

## Authentication and Authorization
Authentication is implemented using Replit's OpenID Connect authentication system. The application uses Passport.js with the OpenID Client strategy for handling OAuth flows. Session management is backed by PostgreSQL using connect-pg-simple for session storage. User profiles are automatically created and updated during the authentication process, with support for Stripe customer ID association for payment processing.

## Payment Processing
Payment processing is handled through Stripe integration on both client and server sides. The client uses Stripe.js and React Stripe.js for secure payment form handling, while the server manages payment intent creation and webhook processing. The application supports both delivery and pickup options with dynamic pricing calculations.

# External Dependencies

## Third-Party Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Stripe**: Payment processing and subscription management
- **Replit Auth**: OpenID Connect authentication provider
- **Font Awesome**: Icon library for UI elements
- **Google Fonts**: Typography (Playfair Display, Inter, and other font families)

## Key Libraries and Frameworks
- **Frontend**: React 18, TypeScript, Wouter (routing), TanStack Query (state management), shadcn/ui (UI components), Tailwind CSS (styling)
- **Backend**: Express.js, TypeScript, Passport.js (authentication), Drizzle ORM (database), Stripe Node.js SDK
- **Database**: PostgreSQL with Drizzle ORM and Drizzle Kit for migrations
- **Development**: Vite (build tool), ESBuild (production builds), TSX (development server)

## Build and Development Tools
The application uses Vite for development and build processes, with ESBuild for optimized production builds. TypeScript compilation is handled through TSX for development and standard TSC for type checking. The project includes Replit-specific plugins for development environment integration and error handling overlays.