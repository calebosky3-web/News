# Achek News / Blog Platform

## Overview

Achek News is a mobile-first, multi-language news and blog platform built for African audiences. The platform enables users to publish news articles, blog posts, biographies, and business promotions. It features a freemium content model (1 free post per user, paid for additional posts), AI-powered content moderation and SEO optimization, and comprehensive multi-language support (English, Yoruba, Hausa, Igbo, Igala).

The application is designed as a full-stack TypeScript application with a React frontend and Express backend, featuring real-time analytics, payment integration, and a robust admin panel for content management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing with support for dynamic routes (posts, categories, biographies).

**State Management**: TanStack Query (React Query) for server state management, caching, and data synchronization. Local state managed with React hooks.

**UI Components**: Radix UI primitives with shadcn/ui component library built on Tailwind CSS. The design system uses CSS variables for theming with light/dark mode support.

**Styling**: Tailwind CSS with custom configuration supporting mobile-first responsive design. Custom CSS variables enable dynamic theming and multi-language typography support.

**Internationalization**: Custom i18n system with support for 5 languages (English, Yoruba, Hausa, Igbo, Igala). Context-based language switching with localStorage persistence.

**Analytics**: Google Analytics 4 integration for page view tracking and custom event tracking throughout the application.

### Backend Architecture

**Framework**: Express.js with TypeScript running on Node.js.

**Database ORM**: Drizzle ORM with PostgreSQL (Neon serverless) for type-safe database operations. Schema-first approach with automated migrations.

**Session Management**: Express-session with connect-pg-simple for PostgreSQL-backed session storage. Required for authentication state persistence.

**Authentication**: Session-based authentication system with support for email/password and OAuth (Google). Email verification required for content submission.

**API Design**: RESTful API endpoints with consistent error handling and response formatting. Request validation using Zod schemas.

**AI Services**: Integration with OpenAI GPT-5 for content analysis, moderation, SEO optimization, and automatic tag/category suggestions. AI flags spam, toxic content, and low-quality submissions.

### Data Storage Solutions

**Primary Database**: PostgreSQL via Neon serverless connection pooling. Schema includes:
- Users (with role-based access control)
- Posts (with status workflow: pending → approved/rejected)
- Comments (with AI moderation)
- Biographies (structured profiles with custom fields)
- Categories/Subcategories (hierarchical organization)
- Languages (dynamic language management)
- Payments (transaction tracking)
- Site Settings (dynamic configuration)

**Session Storage**: PostgreSQL-backed sessions table for authentication state.

**Schema Patterns**: Drizzle schema with relations, timestamps, and UUID primary keys. Soft deletes and audit trails on critical entities.

### Authentication & Authorization

**Strategy**: Session-based authentication using express-session with secure HTTP-only cookies.

**User Roles**: Two-tier system (user, admin) with role-based middleware protection for admin routes.

**Email Verification**: Required workflow before users can submit posts, comment, or like content.

**OAuth Integration**: Google OAuth support for simplified registration/login.

**Security**: CSRF protection via session secrets, secure cookies in production, password hashing (implementation pending).

### External Dependencies

**Payment Gateway**: Flutterwave integration for processing paid posts and featured content. Webhook support for payment verification and status updates.

**Email Service**: Nodemailer with SMTP configuration for transactional emails (verification, approval notifications, password resets).

**AI Service**: OpenAI API (GPT-5) for content analysis, moderation, SEO generation, and FAQ creation for biographies.

**Analytics**: Google Analytics 4 for user behavior tracking and engagement metrics.

**Database**: Neon serverless PostgreSQL with WebSocket support for connection pooling.

**CDN/Assets**: Support for external image hosting via URLs (featured images, profile pictures, biography media).

**SEO Services**: Custom sitemap generation, robots.txt management, and Open Graph meta tag support for social sharing.