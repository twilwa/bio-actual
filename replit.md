# DigitalTwin - AI-Powered Personal Assistant

## Overview

DigitalTwin is a full-stack web application that serves as an AI-powered digital twin for users. It provides intelligent scheduling, knowledge base management, social network integration, and payment processing capabilities. The application combines modern React frontend components with an Express.js backend and PostgreSQL database for a comprehensive personal assistant experience.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack Query (React Query) for server state
- **Build Tool**: Vite with custom configuration for development and production
- **UI Components**: Comprehensive shadcn/ui component system with Radix UI primitives

### Backend Architecture
- **Runtime**: Node.js 20 with TypeScript
- **Framework**: Express.js with custom middleware
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon serverless PostgreSQL
- **AI Integration**: OpenAI GPT-4o for chat responses and generative UI
- **Session Management**: Express sessions with PostgreSQL store

### Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon serverless
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Migration System**: Drizzle Kit for database schema management
- **Connection Pooling**: Neon serverless connection pooling with WebSocket support

## Key Components

### Database Schema
The application uses a comprehensive PostgreSQL schema with the following main tables:

1. **Users Table**: Stores user profiles with social wallet integration
2. **Messages Table**: Chat history with AI assistant including generative UI metadata
3. **Social Connections Table**: Integration with YouTube, Twitter, LinkedIn, GitHub
4. **Knowledge Items Table**: Personal knowledge base from Obsidian, Zotero, GitHub
5. **Meetings Table**: Calendar and scheduling management

### AI Chat System
- **Primary Model**: OpenAI GPT-4o for conversational AI
- **Generative UI**: Dynamic UI components based on chat context (calendar, knowledge, social, payment)
- **Context Awareness**: Utilizes user profile, social connections, and knowledge items for personalized responses
- **Message Persistence**: All conversations stored with metadata for context continuity

### Social Integration Architecture
The system supports multiple social platforms:
- **YouTube**: Follower tracking and content management
- **Twitter**: Social network analysis and engagement
- **LinkedIn**: Professional network connections
- **GitHub**: Repository integration and code analysis

### Knowledge Management System
- **Multi-source Integration**: Obsidian vault, Zotero library, GitHub repositories
- **Categorization**: AI/ML, Web Development, Crypto categories with tagging
- **Search and Discovery**: Full-text search across knowledge items
- **Connection Tracking**: Inter-knowledge item relationships

## Data Flow

1. **User Interaction**: Frontend React components capture user input
2. **API Communication**: TanStack Query manages API calls to Express backend
3. **AI Processing**: OpenAI integration generates contextual responses
4. **Database Operations**: Drizzle ORM handles all database interactions
5. **Real-time Updates**: WebSocket support for live data synchronization
6. **Response Generation**: AI responses include both text and generative UI components

## External Dependencies

### Core Infrastructure
- **Database**: Neon PostgreSQL serverless
- **AI Services**: OpenAI GPT-4o API
- **Development**: Replit environment with Node.js 20

### Payment Integration (Planned)
- **Traditional Payments**: Stripe integration for subscription management
- **Crypto Payments**: Dynamic.xyz for Web3 wallet connections
- **Wallet Integration**: Particle Connect for multi-chain support

### Social API Integration (Planned)
- **GitHub API**: Repository and contribution data
- **LinkedIn API**: Professional network insights
- **YouTube API**: Channel and subscriber analytics
- **Twitter API**: Social media engagement metrics

## Deployment Strategy

### Development Environment
- **Platform**: Replit with Node.js 20 module
- **Database**: PostgreSQL 16 module with automatic provisioning
- **Hot Reload**: Vite development server with HMR
- **Process Management**: Concurrent frontend and backend development

### Production Deployment
- **Target**: Replit Autoscale deployment
- **Build Process**: Vite frontend build + esbuild backend bundling
- **Port Configuration**: Port 5000 mapped to external port 80
- **Environment Variables**: DATABASE_URL for PostgreSQL connection

### Database Management
- **Schema Updates**: `npm run db:push` for schema synchronization
- **Migrations**: Drizzle Kit migration system in `/migrations` directory
- **Connection Management**: Neon serverless with WebSocket constructor for compatibility

## Changelog

```
Changelog:
- June 18, 2025. Initial setup
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```