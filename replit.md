# Digital Twin AI Assistant

## Overview

This is a full-stack web application built with React, Express, and PostgreSQL that serves as a digital twin AI assistant. The application provides intelligent chat capabilities, scheduling assistance, knowledge base exploration, social media integration, and payment processing. It's designed to help users manage their digital presence and automate various tasks through conversational AI.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with custom configuration for development and production
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom theme variables
- **State Management**: TanStack Query (React Query) for server state
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Hookform Resolvers

### Backend Architecture
- **Runtime**: Node.js with TypeScript (ESM modules)
- **Framework**: Express.js with custom middleware for logging and error handling
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **AI Integration**: OpenAI GPT-4o for conversational AI
- **Development**: Hot reload with tsx for development server

### Database Schema
The application uses a PostgreSQL database with the following core tables:
- `users`: User profiles with authentication data
- `messages`: Chat history with AI interaction metadata
- `social_stats`: Social media metrics (followers, connections, stars)
- `knowledge_items`: Knowledge base entries with categorization
- `recent_activity`: Activity tracking across platforms
- `calendar_slots`: Scheduling and availability management

## Key Components

### Chat Interface
- Real-time conversational AI using OpenAI GPT-4o
- Intent recognition for different user requests (schedule, knowledge, connect, general, payment)
- Dynamic UI component generation based on AI responses
- Message persistence with metadata for context retention

### Knowledge Explorer
- Categorized knowledge base with search capabilities
- Integration support for Obsidian, Zotero, and GitHub
- Connection tracking between knowledge items
- Category-based organization (AI/ML, Web Dev, Crypto, etc.)

### Social Integration
- Multi-platform social media statistics tracking
- Support for YouTube, Twitter, LinkedIn, and GitHub
- Automated activity monitoring and reporting
- Follower and engagement metrics display

### Payment Processing
- Support for both traditional card payments and cryptocurrency
- Payment intent creation and tracking
- Integration-ready architecture for Stripe and crypto wallets

### Scheduling System
- Calendar integration with availability management
- AI-powered scheduling suggestions
- Meeting type categorization (meeting, focus time, breaks)

## Data Flow

1. **User Interaction**: Users interact through the chat interface
2. **Intent Analysis**: AI processes messages to determine user intent
3. **Context Gathering**: System retrieves relevant data (social stats, knowledge, calendar)
4. **AI Response Generation**: OpenAI generates contextual responses with optional UI components
5. **Data Persistence**: Messages and interactions are stored for context
6. **UI Updates**: React components update based on AI responses and data changes

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL connection
- **drizzle-orm**: Type-safe SQL query builder
- **openai**: Official OpenAI API client
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Accessible UI component primitives

### Development Dependencies
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production
- **vite**: Frontend build tool with HMR
- **@replit/vite-plugin-***: Replit-specific development plugins

## Deployment Strategy

### Development Environment
- Replit-hosted with automatic environment setup
- Hot module replacement for rapid development
- Integrated PostgreSQL database provisioning
- Development server runs on port 5000

### Production Build
- Frontend: Vite builds optimized React bundle to `dist/public`
- Backend: esbuild bundles Express server to `dist/index.js`
- Database: Drizzle migrations applied via `npm run db:push`
- Deployment: Autoscale deployment target on Replit

### Environment Configuration
- `DATABASE_URL`: PostgreSQL connection string (auto-provisioned)
- `OPENAI_API_KEY`: OpenAI API authentication
- `NODE_ENV`: Environment detection for conditional features

## Changelog

```
Changelog:
- June 18, 2025. Initial setup
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```