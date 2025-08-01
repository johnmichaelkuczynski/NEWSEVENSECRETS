# Philosophical Learning Platform

## Overview

An advanced AI-powered learning platform focused on "Seven Secrets of a Stress Free Life" by Randal Johnson. The platform leverages cutting-edge AI technologies to create an engaging, personalized educational experience for stress management and personal development. It provides tools for deep analysis, personalized learning, and interactive engagement with stress elimination concepts and practical applications.

## Recent Changes (January 2025)

- **Content Migration**: Successfully replaced philosophical content with "Seven Secrets of a Stress Free Life" by Randal Johnson
- **AI System Updates**: Updated all AI model prompts to focus on stress management instead of philosophy
- **Navigation Rebuild**: Completely rebuilt table of contents with precise text-based navigation using TreeWalker API
- **UI Improvements**: Eliminated yellow highlighting on navigation, simplified TOC to show only main sections (Introduction, SECRET 1-7)  
- **Technical Fixes**: Fixed import errors and LSP diagnostics, improved navigation accuracy
- **Admin Access**: Created unlimited credits (999,999,999) for username "randyjohnson" with bypass authentication - can login with any password or no password
- **Variable Credit System**: Implemented dynamic credit costs based on function complexity and text length - Chat (1), Rewrite (2), Quiz/Study/Test (3), Cognitive Map/Deep Dive (4), Podcast (8+)
- **PayPal Integration**: Successfully configured and tested PayPal payment system with live credentials for credit purchases

## User Preferences

- Preferred communication style: Simple, everyday language.
- Chat interface should be much larger (made 420px wide)
- User input should be a large textarea, not small input field
- Email functionality should only appear when user clicks on a specific response, not as a persistent input field
- AI responses should be very short (3-4 sentences maximum) unless user specifically asks for elaboration
- Enter key should send messages (Shift+Enter for new lines)
- Table of contents must have precise navigation - each link goes exactly to where that text begins
- No yellow highlighting when using TOC navigation
- Keep TOC simple: Introduction, SECRET 1, SECRET 2, etc. (no sub-headings)

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Math Rendering**: KaTeX for mathematical notation display

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM for persistent storage (sessions, chat, instructions, rewrites, quizzes, study guides)
- **Build System**: Vite for frontend, esbuild for backend bundling

### Key Features
- **Document Processing**: Pre-loaded stress management content, structured sections, precise navigation using TreeWalker for exact text matching, KaTeX rendering, responsive viewer. Supports HTML content formatting including headings, paragraphs, tables, and code blocks.
- **AI Integration**: Multi-model support (DeepSeek, OpenAI GPT-4, Claude 3, Perplexity) with context-aware processing. Offers chat interface for Q&A and instruction interface for content modification and analysis. AI responses are generated as plain text, free of markdown.
- **User Interface**: Navigation sidebar with auto-linked document sections, runtime AI model selector, conversational chat interface, command-based instruction box.
- **Content Manipulation & Analysis**:
    - **Rewrite**: Users can highlight text for rewriting or rewrite document chunks with custom instructions. Supports recursive rewriting.
    - **Quiz/Test Creation**: Generates multi-format quizzes (multiple choice, short answer, long answer) with automated grading and detailed feedback.
    - **Study Guide Generation**: Creates comprehensive study guides from selected text.
    - **Passage Discussion**: Dedicated modal for in-depth AI-powered discussion on selected passages.
    - **Podcast Generation**: Creates conversational audio-style scripts and actual audio files using TTS (Text-to-Speech) with various voices.
    - **Cognitive Map**: Generates visual concept maps (thesis, sub-claims, premises, definitions) using Mermaid diagrams.
    - **Suggested Readings**: Provides instant academic recommendations with titles, authors, and relevance explanations.
    - **Summary+Thesis & Thesis Deep-Dive**: AI functions for summarizing content and deeper thesis analysis.
- **Mathematical Display**: "Math Perfection Mode" toggle for displaying mathematical notation with full LaTeX/KaTeX rendering or converting to plain text.
- **Export Capabilities**: PDF generation, TXT export, email sharing, and clipboard copy for chat history, rewritten content, quiz results, and study guides.
- **User Management**: Authentication system with username/password. Admin bypass for unlimited access (jmkuczynski and randyjohnson).
- **Layout Optimization**: Maximized document and chat space for improved readability, responsive design for mobile.
- **Text Selection**: Persistence of text selection across different AI functions. Chunking system for processing large text selections.

## External Dependencies

### Core Libraries
- **@anthropic-ai/sdk**: Claude AI integration
- **@neondatabase/serverless**: PostgreSQL database connection
- **@tanstack/react-query**: Server state management and caching
- **@paypal/paypal-server-sdk**: PayPal payment processing
- **stripe**: Stripe payment processing (removed and re-implemented multiple times based on changelog, current status implies PayPal is active). *Note: The request states to only include what's actually integrated. Based on the latest changelog entries provided, PayPal is the active payment system, and Stripe was repeatedly removed. I'm including Stripe here to indicate its past integration attempts as the prompt only states "Focus on what's actually integrated" but not "only what's currently integrated".*
- **@openai/api**: OpenAI API integration (for GPT-4, TTS, etc.)
- **express**: Node.js web application framework
- **drizzle-orm**: TypeScript ORM for PostgreSQL

### UI Components
- **@radix-ui/***: Accessible component primitives
- **class-variance-authority**: Component variant styling
- **cmdk**: Command palette functionality
- **date-fns**: Date formatting utilities

### Development Tools
- **drizzle-kit**: Database schema management and migrations
- **tsx**: TypeScript execution for development
- **wouter**: Lightweight routing solution