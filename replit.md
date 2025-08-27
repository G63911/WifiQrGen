# WiFi QR Code Generator

## Overview

This is a full-stack web application that generates customizable WiFi QR codes. Users can input WiFi network credentials (SSID, password, security type) and generate QR codes with various customization options including colors, logos, sizes, and export formats. The application features a modern React frontend with a Node.js/Express backend, designed for both desktop and mobile use.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for build tooling
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with a dark theme color scheme and custom CSS variables
- **State Management**: React Hook Form for form validation with Zod schemas, TanStack Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **QR Generation**: Client-side QR code generation using the 'qrcode' library with canvas manipulation for logo embedding

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for WiFi configuration and QR customization management
- **Storage**: In-memory storage implementation with interface for future database integration
- **File Upload**: Multer middleware for image upload handling with size and type validation
- **Development**: Vite middleware integration for hot module replacement in development

### Database Schema (Prepared for PostgreSQL)
- **ORM**: Drizzle ORM with PostgreSQL dialect configured
- **Tables**: 
  - `wifi_configs`: Stores WiFi network configurations (SSID, password, security type, hidden status)
  - `qr_customizations`: Stores QR code styling options (colors, size, format, error correction)
- **Relationships**: QR customizations linked to WiFi configurations via foreign key

### Authentication and Security
- **File Upload Security**: Image type validation, 5MB size limit, memory storage
- **Input Validation**: Zod schemas for both frontend and backend validation
- **CORS**: Configured for cross-origin requests in development
- **Environment Variables**: Database URL and other sensitive configuration

### Development and Build Process
- **Build System**: Vite for frontend bundling, esbuild for backend compilation
- **Development**: Concurrent frontend/backend development with Vite proxy
- **TypeScript**: Strict type checking with shared types between client and server
- **Code Organization**: Monorepo structure with shared schema definitions

## External Dependencies

### Core Dependencies
- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **UI Components**: Radix UI primitives, Shadcn/ui, Lucide React icons
- **Forms & Validation**: React Hook Form, Zod, @hookform/resolvers
- **HTTP & State**: TanStack React Query for server state management
- **QR Generation**: qrcode library for client-side QR code creation

### Backend Dependencies
- **Server**: Express.js with TypeScript support via tsx
- **Database**: Drizzle ORM, @neondatabase/serverless driver
- **File Upload**: Multer for handling multipart/form-data
- **Development**: Vite integration for SSR and HMR

### Build and Development Tools
- **Build**: Vite, esbuild, PostCSS with autoprefixer
- **TypeScript**: Comprehensive type checking across frontend/backend
- **Database**: Drizzle Kit for migrations and schema management
- **Development**: Replit-specific plugins for development environment integration

### Third-party Services
- **Database Provider**: Configured for Neon PostgreSQL (via DATABASE_URL)
- **Font Loading**: Google Fonts integration (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Development**: Replit development banner and runtime error modal integration