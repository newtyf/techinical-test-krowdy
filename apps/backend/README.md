# Backend Server

This backend server provides both GraphQL API endpoints and serves the React frontend application.

## Features

- GraphQL API with Apollo Server
- Static file serving for React application
- Health check endpoint
- Client-side routing support

## Scripts

- `npm run build` - Builds the backend and frontend applications
- `npm run build:frontend` - Builds only the frontend React application
- `npm run start` - Starts the production server
- `npm run dev` - Starts the development server with hot reload (backend only)
- `npm run dev:full` - Builds frontend and starts development server
- `npm run seed` - Seeds the database

## Development Workflow

1. **Full Development Mode**: Run `npm run dev:full` to build the frontend and start the backend in development mode
2. **Backend Only**: Run `npm run dev` if you only need to work on the backend
3. **Production Build**: Run `npm run build` to create production builds of both applications

## Static File Serving

The server automatically serves the React application from `../frontend/dist` and handles client-side routing by serving `index.html` for all non-API routes.

## API Endpoints

- `GET /health` - Health check
- `POST /graphql` - GraphQL endpoint

All other routes serve the React application for client-side routing.
