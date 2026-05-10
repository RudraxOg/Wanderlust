# Airbnb Clone - Full Stack Application

A full-stack Airbnb clone built with React, Express.js, MongoDB, and modern web technologies. This application allows users to create listings, browse properties, and manage bookings.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Frontend Structure](#frontend-structure)
4. [Backend Structure](#backend-structure)
5. [Version Management](#version-management)
6. [Scripts & Commands](#scripts--commands)
7. [Installation & Setup](#installation--setup)
8. [Environment Variables](#environment-variables)

---

## Project Overview

This project is a two-tier web application:
- **Frontend**: React + Vite + Tailwind CSS for a modern, responsive UI
- **Backend**: Express.js + MongoDB + JWT for secure API endpoints

The application manages:
- User authentication and authorization
- Property listings creation and management
- Booking system for users
- Image uploads via Cloudinary
- User profiles and preferences

---

## System Architecture

```
┌─────────────────┐         ┌──────────────────┐         ┌──────────────┐
│                 │         │                  │         │              │
│   React App     │◄───────►│   Express API    │◄───────►│  MongoDB     │
│   (Frontend)    │  HTTP   │   (Backend)      │ Mongoose│  Database    │
│                 │         │                  │         │              │
└─────────────────┘         ├──────────────────┤         └──────────────┘
                            │  JWT Auth        │
                            │  Cloudinary API  │
                            │  Multer Upload   │
                            └──────────────────┘
```

---

## Frontend Structure

### Location: `/frontend`

### Package Details
- **Version**: 0.0.0
- **Type**: ES Module
- **Framework**: React 19.2.0
- **Build Tool**: Vite 7.3.1
- **Styling**: Tailwind CSS 3.4.19

### Frontend File Structure

```
frontend/
├── src/
│   ├── App.jsx                 # Main App component with routing
│   ├── main.jsx               # Entry point for React application
│   ├── App.css                # App styling
│   ├── index.css              # Global styles
│   │
│   ├── components/            # Reusable React components
│   │   ├── Navbar.jsx         # Navigation bar component
│   │   ├── Navbar.css         # Navbar styling
│   │   └── cards.jsx          # Card component for listings display
│   │
│   ├── context/               # React Context API for state management
│   │   ├── AuthContext.jsx    # Authentication context (user login state)
│   │   ├── ListingContext.jsx # Listings context (property data)
│   │   └── User.Context.jsx   # User profile context (user info)
│   │
│   ├── pages/                 # Page components (full page views)
│   │   ├── Home.jsx           # Landing/home page
│   │   ├── Login.jsx          # User login page
│   │   ├── Signup.jsx         # User registration page
│   │   ├── ListingDetails.jsx # Detailed view of single property
│   │   ├── ListingPage1.jsx   # Listing creation - Step 1 (Location)
│   │   ├── ListingPage2.jsx   # Listing creation - Step 2 (Details)
│   │   ├── ListingPage3.jsx   # Listing creation - Step 3 (Images/Review)
│   │   ├── MyListings.jsx     # User's created listings page
│   │   ├── MyBookings.jsx     # User's bookings page
│   │   ├── AddListing.jsx     # Add new listing entry point
│   │   ├── EditListing.jsx    # Edit existing listing page
│   │   └── lugin.jsx          # (Duplicate/Legacy - can be removed)
│   │
│   ├── styles/                # Component-specific CSS files
│   │   ├── ListingDetails.css # Styling for listing details page
│   │   └── MyBookings.css     # Styling for bookings page
│   │
│   ├── assets/                # Static assets (images, icons, etc.)
│   │
│   ├── index.html             # HTML template
│   ├── vite.config.js         # Vite build configuration
│   ├── tailwind.config.js     # Tailwind CSS configuration
│   ├── postcss.config.js      # PostCSS configuration
│   └── eslint.config.js       # ESLint configuration
│
└── package.json               # Frontend dependencies & scripts

```

### Frontend Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.2.0 | UI framework |
| react-dom | ^19.2.0 | React DOM rendering |
| react-router-dom | ^7.13.1 | Client-side routing |
| axios | ^1.13.6 | HTTP client for API calls |
| react-icons | ^5.5.0 | Icon library |
| three | ^0.183.2 | 3D graphics library |
| tailwindcss | ^3.4.19 | Utility-first CSS framework |
| vite | ^7.3.1 | Development server & bundler |
| eslint | ^9.39.1 | Code linting |

### Frontend File Purposes

| File | Purpose | Key Functionality |
|------|---------|-------------------|
| App.jsx | Main app router | Handles all routes, protected routes, loading state |
| Navbar.jsx | Navigation component | Login/logout buttons, navigation links |
| cards.jsx | Reusable card component | Display property cards in listings |
| AuthContext.jsx | Auth state management | Manages authentication state |
| User.Context.jsx | User profile state | Manages logged-in user data |
| ListingContext.jsx | Listings state | Manages all property listings data |
| Home.jsx | Home page | Landing page with featured listings |
| Login.jsx | Login form | User authentication |
| Signup.jsx | Registration form | New user account creation |
| ListingPage1/2/3.jsx | Multi-step listing creation | Guides users through property creation |
| AddListing.jsx | Listing entry point | Routes to multi-step creation flow |
| MyListings.jsx | User listings dashboard | Shows user's created properties |
| MyBookings.jsx | Bookings dashboard | Shows user's reservations |
| ListingDetails.jsx | Property details view | Full property information & booking |

---

## Backend Structure

### Location: `/backend`

### Package Details
- **Version**: 1.0.0
- **Main Entry**: index.js
- **Node Runtime**: ES Modules
- **Author**: OgRudra
- **License**: ISC

### Backend File Structure

```
backend/
├── index.js                   # Main server file - Express setup & startup
│
├── config/                    # Configuration files
│   ├── db.js                 # MongoDB connection configuration
│   ├── cloudinary.js         # Cloudinary image upload configuration
│   └── token.js              # JWT token configuration
│
├── controllers/               # Business logic for routes
│   ├── auth.controller.js    # Authentication logic (login, signup, logout)
│   ├── user.controller.js    # User profile operations
│   ├── listing.controller.js # Listing CRUD operations
│   └── booking.controller.js # Booking management logic
│
├── models/                    # MongoDB Mongoose schemas
│   ├── user.model.js         # User schema (email, password, profile)
│   ├── listing.model.js      # Listing schema (property details)
│   └── booking.model.js      # Booking schema (reservations)
│
├── routes/                    # API endpoint definitions
│   ├── routes.auth.js        # /api/auth routes
│   ├── user.route.js         # /api/user routes
│   ├── listing.routes.js     # /api/listing routes
│   └── booking.routes.js     # /api/bookings routes
│
├── Middleware/                # Express middleware functions
│   ├── isAuth.js             # JWT authentication middleware
│   └── multer.js             # File upload middleware (image processing)
│
├── public/                    # Static files (if any)
│
├── package.json              # Backend dependencies & scripts
└── test-cloudinary-config.js # Cloudinary configuration test file

```

### Backend Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^5.2.1 | JavaScript web framework |
| mongoose | ^9.2.3 | MongoDB ODM (Object Data Mapping) |
| jsonwebtoken | ^9.0.3 | JWT token generation & validation |
| bcryptjs | ^3.0.3 | Password hashing & encryption |
| cors | ^2.8.6 | Cross-Origin Resource Sharing |
| cookie-parser | ^1.4.7 | Parse HTTP cookies |
| multer | ^2.1.1 | File upload handling middleware |
| cloudinary | ^2.9.0 | Cloud image storage & management |
| dotenv | ^17.3.1 | Environment variable management |
| nodemon | ^3.1.14 | Auto-restart server on file changes |

### Backend File Purposes

| File | Purpose | Key Functionality |
|------|---------|-------------------|
| index.js | Server entry point | Express setup, middleware, route mounting, server startup |
| db.js | Database configuration | MongoDB connection with Mongoose |
| cloudinary.js | Image upload config | Cloudinary SDK initialization |
| token.js | JWT configuration | Token creation & validation settings |
| auth.controller.js | Authentication logic | Register, login, logout, token generation |
| user.controller.js | User operations | Get profile, update profile, delete account |
| listing.controller.js | Listing operations | Create, read, update, delete properties |
| booking.controller.js | Booking operations | Create booking, get bookings, cancel bookings |
| user.model.js | User schema | Fields: username, email, password, profile |
| listing.model.js | Listing schema | Fields: title, description, price, images, owner |
| booking.model.js | Booking schema | Fields: property, user, dates, status |
| isAuth.js | Auth middleware | Verifies JWT token in requests |
| multer.js | Upload middleware | Handles image file uploads before Cloudinary |

#### Route Endpoints

| Route | Method | Controller | Purpose |
|-------|--------|-----------|---------|
| `/api/auth/register` | POST | auth.controller | Register new user |
| `/api/auth/login` | POST | auth.controller | User login |
| `/api/auth/logout` | GET | auth.controller | User logout |
| `/api/user/profile` | GET | user.controller | Get user profile |
| `/api/user/update` | PUT | user.controller | Update user info |
| `/api/listing/create` | POST | listing.controller | Create new listing |
| `/api/listing/all` | GET | listing.controller | Get all listings |
| `/api/listing/:id` | GET | listing.controller | Get single listing |
| `/api/listing/:id/update` | PUT | listing.controller | Update listing |
| `/api/listing/:id/delete` | DELETE | listing.controller | Delete listing |
| `/api/bookings/create` | POST | booking.controller | Create booking |
| `/api/bookings/my` | GET | booking.controller | Get user's bookings |
| `/api/bookings/:id/cancel` | PUT | booking.controller | Cancel booking |

---

## Version Management

### Frontend Version: `0.0.0`
- Development version
- Not yet released to production
- Changes tracked in git

### Backend Version: `1.0.0`
- Initial stable release
- Production-ready
- Changes tracked in git

### Git Workflow

```
Main Branch (Production)
    ↓
Development Branch (Development)
    ↓
Feature Branches (feature/*, bugfix/*)
    
Commit Pattern:
- feat: New feature
- fix: Bug fix
- docs: Documentation
- style: Code style
- refactor: Code refactoring
- chore: Maintenance
```

### Version Bumping Strategy

| Version Part | When to Bump | Example |
|--------------|-------------|---------|
| MAJOR | Breaking changes | v1.0.0 → v2.0.0 |
| MINOR | New features (backward compatible) | v1.0.0 → v1.1.0 |
| PATCH | Bug fixes | v1.0.0 → v1.0.1 |

---

## Scripts & Commands

### Frontend Scripts

Located in `frontend/package.json`:

```bash
# Development server with hot reload (Vite)
npm run dev
# Runs on http://localhost:5173

# Production build (optimized bundle)
npm run build
# Creates dist/ folder with optimized code

# Lint code (ESLint)
npm run lint
# Checks code quality and style

# Preview production build locally
npm run preview
# Preview the built application before deployment
```

### Backend Scripts

Located in `backend/package.json`:

```bash
# Development server with auto-restart (Nodemon)
npm run dev
# Runs on http://localhost:8080
# Auto-restarts on file changes
```

### Root Scripts

Located in root `package.json`:

```bash
# Dependencies
npm install
# Installs all dependencies (also runs in backend/ and frontend/)
```

### Combined Development Workflow

```bash
# Terminal 1: Start Backend Server
cd backend
npm run dev

# Terminal 2: Start Frontend Dev Server
cd frontend
npm run dev

# Terminal 3: Run linting (Optional)
cd frontend
npm run lint
```

### Build & Deployment

```bash
# Frontend - Build for production
cd frontend
npm run build

# Backend - Run in production
cd backend
npm install --production
node index.js
```

---

## Installation & Setup

### Prerequisites
- Node.js 16+ installed
- MongoDB database (local or Atlas)
- Cloudinary account for image storage

### Step 1: Clone & Install

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd frontend
npm install
```

### Step 2: Environment Configuration

Create `.env` in `backend/`:

```env
# Server
PORT=8080
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/airbnb
# OR for MongoDB Atlas:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/airbnb

# JWT
JWT_SECRET=your_secret_key_here
JWT_EXPIRY=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# CORS
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174,http://localhost:5175
```

### Step 3: Start Development

```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm run dev
```

Visit: http://localhost:5173

---

## Environment Variables

### Backend `.env` Variables

| Variable | Type | Description | Example |
|----------|------|-------------|---------|
| PORT | Number | Server port | 8080 |
| NODE_ENV | String | Environment mode | development/production |
| MONGODB_URI | String | Database connection | mongodb://localhost:27017/airbnb |
| JWT_SECRET | String | Token signing secret | super_secret_key |
| JWT_EXPIRY | String | Token expiration time | 7d, 24h |
| CLOUDINARY_CLOUD_NAME | String | Cloudinary cloud name | your-cloud |
| CLOUDINARY_API_KEY | String | Cloudinary API key | numeric_key |
| CLOUDINARY_API_SECRET | String | Cloudinary API secret | secret_key |

### Frontend Configuration

- API Base URL: `http://localhost:8080` (configured in axios instances)
- Dev Server Port: `5173` (configured in vite.config.js)
- Build Output: `dist/` folder

---

## API Flow Overview

```
User Action (Frontend)
    ↓
React Component dispatches axios request
    ↓
Frontend sends HTTP request to Backend API
    ↓
Express Route Handler receives request
    ↓
Middleware (isAuth, multer) processes request
    ↓
Controller executes business logic
    ↓
Model queries/updates MongoDB
    ↓
Response sent back to Frontend
    ↓
Frontend updates UI with new data
```

---

## State Management Flow

```
Frontend Context Hierarchy:
├── UserDataContext (User.Context.jsx)
│   └── Stores: userData, isLoading, error
│   └── Used by: App, Protected Routes
│
├── AuthContext (AuthContext.jsx)
│   └── Stores: isAuthenticated, user
│   └── Used by: Login, Signup, Navbar
│
└── ListingContext (ListingContext.jsx)
    └── Stores: listings, selectedListing
    └── Used by: Home, MyListings, ListingDetails
```

---

## Troubleshooting

### Backend Issues

| Issue | Solution |
|-------|----------|
| Port 8080 in use | Change PORT in .env |
| MongoDB connection fails | Check MONGODB_URI in .env |
| Cloudinary errors | Verify API credentials |
| CORS errors | Check ALLOWED_ORIGINS |

### Frontend Issues

| Issue | Solution |
|-------|----------|
| API calls fail | Ensure backend is running |
| Port 5173 in use | Vite will auto-increment port |
| Build fails | Run `npm run lint` to find issues |
| Context undefined | Verify context providers wrap components |

---

## Performance Optimization

### Frontend
- Code-splitting with React Lazy
- Image optimization with Cloudinary
- CSS minification with Tailwind
- Bundle analysis with Vite

### Backend
- Database indexing on MongoDB
- API response caching
- Pagination for large datasets
- Efficient multer file handling

---

## Security Considerations

✅ **Implemented**
- JWT token-based authentication
- Password hashing with bcryptjs
- CORS protection
- HttpOnly cookies for tokens
- Input validation via Mongoose schemas

⚠️ **To Add**
- Rate limiting on API endpoints
- HTTPS in production
- Environment variable validation
- SQL injection prevention (using Mongoose)
- XSS protection with sanitization

---

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m "feat: your feature description"`
3. Push to branch: `git push origin feature/your-feature`
4. Open a pull request

---

## License

ISC License - See `backend/package.json`

---

## Contact & Support

- **Author**: OgRudra
- **Project**: Airbnb Clone Full Stack Application
- **Last Updated**: March 2026

---

## Quick Reference

### File Hierarchy Summary
```
Root (/)
├── Frontend (React 19 + Vite)
│   ├── Components (Reusable UI)
│   ├── Pages (Full Page Views)
│   └── Context (State Management)
│
├── Backend (Express + MongoDB)
│   ├── Controllers (Business Logic)
│   ├── Routes (API Endpoints)
│   ├── Models (Database Schemas)
│   └── Middleware (Request Processing)
│
└── Shared Assets & Configuration
```

### Key Technologies
- **Frontend**: React 19, Vite, Tailwind CSS, React Router
- **Backend**: Express 5, MongoDB, JWT, Cloudinary
- **Authentication**: JWT (JSON Web Tokens)
- **File Storage**: Cloudinary CDN
- **Database**: MongoDB with Mongoose ODM

### Development Commands Cheatsheet
```bash
# Start both servers (from root, use 2 terminals)
cd backend && npm run dev      # Terminal 1
cd frontend && npm run dev     # Terminal 2

# Build for production
npm run build

# Lint code
npm run lint

# Database: ensure MongoDB is running locally or connect to Atlas
```
# Wanderlust
