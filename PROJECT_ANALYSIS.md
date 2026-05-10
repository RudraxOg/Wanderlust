# Airbnb Clone - Project Architecture & Analysis

**Version**: 1.0.0  
**Type**: Full-Stack Web Application  
**Status**: In Development  

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Project Structure & Organization](#project-structure--organization)
4. [Technology Stack](#technology-stack)
5. [Backend Architecture](#backend-architecture)
6. [Frontend Architecture](#frontend-architecture)
7. [Database Models & Relationships](#database-models--relationships)
8. [API Endpoints](#api-endpoints)
9. [Authentication & Security](#authentication--security)
10. [File Upload & Storage](#file-upload--storage)
11. [State Management](#state-management)
12. [Important Configuration Files](#important-configuration-files)
13. [Development Workflow](#development-workflow)
14. [Known Issues & Fixes](#known-issues--fixes)

---

## Project Overview

This is a **two-tier full-stack Airbnb clone** that enables users to:

- **Create & Manage Listings**: Users can create property listings with multiple images
- **Browse Properties**: Search and view available properties with detailed information
- **Book Properties**: Make reservations with check-in/check-out dates
- **User Authentication**: Secure login/signup with JWT tokens
- **Image Management**: Upload images to Cloudinary for cloud storage
- **User Profiles**: Manage personal information and preferences

### Key Features

- ✅ User Registration & Authentication (JWT-based)
- ✅ Multi-step Listing Creation Flow
- ✅ Image Upload to Cloudinary
- ✅ Booking Management System
- ✅ Responsive UI with Tailwind CSS
- ✅ Real-time Data with React Context
- ✅ Secure API with Middleware Authentication

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER (React)                        │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │ Browser │ Components │ Contexts │ Pages │ Styles       │    │
│  │ (Vite)  │ (Reusable) │ (Redux)  │ (SPAs)│(Tailwind)    │    │
│  └─────────────────────────────────────────────────────────┘    │
│                    HTTP/HTTPS (Axios)                           │
│                          ↓ ↑                                    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│              API LAYER (Express.js Server)                      │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │ Routes  │ Controllers │ Middleware │ Validators         │    │
│  │ (Auth)  │ (Logic)     │ (JWT, File)│ (Business Rules)   │    │
│  └─────────────────────────────────────────────────────────┘    │
│                    Mongoose ORM                                 │
│                          ↓ ↑                                    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│          DATA & SERVICES LAYER                                  │
│  ┌──────────────────┐      ┌──────────────────┐                │
│  │ MongoDB Database │      │ Cloudinary CDN   │                │
│  │ (User, Listing,  │      │ (Image Storage   │                │
│  │  Booking Models) │      │  & Optimization) │                │
│  └──────────────────┘      └──────────────────┘                │
└─────────────────────────────────────────────────────────────────┘
```

---

## Project Structure & Organization

```
Airbnb/
├── README.md                              # Project documentation
├── CLOUDINARY_FIX_STATUS.md              # Cloudinary configuration notes
├── CLOUDINARY_FIX_CHECKLIST.md           # Setup checklist
├── package.json                           # Root dependencies
│
├── backend/                               # Express.js API Server
│   ├── index.js                          # Server entry point
│   ├── package.json                      # Backend dependencies
│   │
│   ├── config/                           # Configuration files
│   │   ├── db.js                         # MongoDB connection
│   │   ├── cloudinary.js                 # Cloudinary setup
│   │   ├── token.js                      # JWT token generation
│   │   └── models/                       # Data models directory
│   │
│   ├── models/                           # Mongoose schemas
│   │   ├── user.model.js                # User schema (name, email, password, listings, bookings)
│   │   ├── listing.model.js             # Listing schema (property details, images)
│   │   └── booking.model.js             # Booking schema (reservations)
│   │
│   ├── controllers/                      # Business logic handlers
│   │   ├── auth.controller.js           # Signup, Login, Logout logic
│   │   ├── user.controller.js           # User profile operations
│   │   ├── listing.controller.js        # Create, Read, Update, Delete listings
│   │   └── booking.controller.js        # Booking operations
│   │
│   ├── routes/                          # API endpoint definitions
│   │   ├── routes.auth.js               # /api/auth endpoints
│   │   ├── user.route.js                # /api/user endpoints
│   │   ├── listing.routes.js            # /api/listing endpoints
│   │   └── booking.routes.js            # /api/bookings endpoints
│   │
│   ├── Middleware/                      # Express middleware (note: capital M)
│   │   ├── isAuth.js                    # JWT authentication middleware
│   │   └── multer.js                    # File upload handler
│   │
│   └── public/                          # Temporary file storage for uploads
│       └── [uploaded files]             # Before Cloudinary transfer
│
├── frontend/                              # React + Vite Application
│   ├── index.html                       # HTML entry point
│   ├── package.json                     # Frontend dependencies
│   ├── vite.config.js                   # Vite build configuration
│   ├── tailwind.config.js               # Tailwind CSS setup
│   ├── postcss.config.js                # PostCSS configuration
│   │
│   └── src/                             # Source code
│       ├── main.jsx                     # React app entry point
│       ├── App.jsx                      # Main app component with routing
│       ├── App.css                      # Global app styles
│       ├── index.css                    # Global styles
│       │
│       ├── components/                  # Reusable React components
│       │   ├── Navbar.jsx               # Navigation bar
│       │   ├── Navbar.css               # Navbar styling
│       │   ├── cards.jsx                # Listing card component
│       │   └── Hyperspeed.jsx           # Special animation component
│       │
│       ├── context/                     # React Context (Global State)
│       │   ├── AuthContext.jsx          # Server URL & loading states
│       │   ├── ListingContext.jsx       # Listings data state
│       │   └── User.Context.jsx         # User profile data state
│       │
│       ├── pages/                       # Full page components
│       │   ├── Home.jsx                 # Landing page
│       │   ├── Login.jsx                # Login page
│       │   ├── Signup.jsx               # Registration page
│       │   ├── AddListing.jsx           # Listing entry point
│       │   ├── ListingPage1.jsx         # Multi-step: Location info
│       │   ├── ListingPage2.jsx         # Multi-step: Details
│       │   ├── ListingPage3.jsx         # Multi-step: Images & Review
│       │   ├── ListingDetails.jsx       # Single property details
│       │   ├── EditListing.jsx          # Edit existing listing
│       │   ├── MyListings.jsx           # User's created listings
│       │   └── MyBookings.jsx           # User's reservations
│       │
│       ├── styles/                      # Component-specific CSS
│       │   ├── ListingDetails.css       # Listing detail page styles
│       │   └── MyBookings.css           # Bookings page styles
│       │
│       ├── assets/                      # Images, fonts, icons
│       ├── api/                         # API client functions
│       ├── services/                    # Business logic services
│       ├── lib/                         # Utility functions
│       ├── hooks/                       # Custom React hooks
│       ├── config/                      # Configuration files
│       └── public/                      # Static files
```

---

## Technology Stack

### Backend

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| **Runtime** | Node.js | Latest | JavaScript runtime |
| **Framework** | Express.js | ^5.2.1 | Web server & routing |
| **Database** | MongoDB | - | NoSQL database |
| **ODM** | Mongoose | ^9.2.3 | MongoDB object modeling |
| **Authentication** | JWT | ^9.0.3 | Token-based auth |
| **Password Hashing** | bcryptjs | ^3.0.3 | Secure password storage |
| **File Upload** | Multer | ^2.1.1 | Form file handling |
| **Cloud Storage** | Cloudinary | ^2.9.0 | Image CDN & storage |
| **CORS** | cors | ^2.8.6 | Cross-origin requests |
| **Cookies** | cookie-parser | ^1.4.7 | Cookie handling |
| **Environment** | dotenv | ^17.3.1 | Environment variables |
| **Dev Tools** | Nodemon | ^3.1.14 | Auto-reload on changes |

### Frontend

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| **Framework** | React | ^19.2.0 | UI library |
| **Build Tool** | Vite | ^7.3.1 | Fast build & dev server |
| **Styling** | Tailwind CSS | ^3.4.19 | Utility-first CSS |
| **Router** | React Router | ^7.13.1 | Client-side routing |
| **HTTP Client** | Axios | ^1.13.6 | API requests |
| **Icons** | React Icons | ^5.5.0 | Icon library |
| **3D Graphics** | Three.js | ^0.183.2 | 3D visualizations |
| **CSS Processing** | PostCSS | ^8.5.6 | CSS transformation |
| **Linter** | ESLint | ^9.39.1 | Code quality |

---

## Backend Architecture

### 1. Server Configuration (index.js)

**Initialization Order** (Critical):
```
1. Load environment variables (dotenv.config()) ← MUST BE FIRST
2. Import Express & middleware
3. Connect to MongoDB
4. Setup CORS with allowed origins
5. Initialize request parsers
6. Mount routes
7. Start server
```

**CORS Configuration**:
- Allowed origins: `http://localhost:5173` (dev), `5174`, `5175` (alternate ports)
- Credentials enabled for cookie-based authentication

**Routes Mounting**:
```
/api/auth      → Authentication (signup, login, logout)
/api/user      → User profile operations
/api/listing   → Property listing CRUD
/api/bookings  → Booking management
```

### 2. Database Connection (config/db.js)

- **Driver**: Mongoose (MongoDB ODM)
- **Connection**: `process.env.MONGODB_URL`
- **Error Handling**: Throws error if connection fails (prevents server start)

### 3. Cloudinary Integration (config/cloudinary.js)

**Process**:
1. Initialize on first use (lazy loading)
2. Configure with API credentials from environment
3. Upload file → Secure URL
4. Delete temporary local file
5. Return secure URL for database storage

**Key Features**:
- ✅ Automatic image optimization
- ✅ Global CDN distribution
- ✅ Prevents server disk overflow
- ✅ Configuration validation logging

### 4. JWT Token Generation (config/token.js)

- Creates JWT tokens with userId payload
- Sets expiration (typically 7 days)
- Used for both signup and login flows

---

## Frontend Architecture

### 1. Entry Point (main.jsx)

**Initialization Sequence**:
```jsx
1. Create React root
2. Wrap with StrictMode (development checks)
3. Setup BrowserRouter (React Router v7)
4. Initialize Context Providers:
   - AuthProvider (server URL, loading states)
   - ListingProvider (all listings data)
   - UserDataProvider (user profile data)
5. Render App component
```

**Provider Hierarchy** (outer to inner):
```
BrowserRouter
  └─ AuthProvider
      └─ ListingProvider
          └─ UserDataProvider
              └─ App
```

### 2. Main App Component (App.jsx)

**Routing Strategy**:
- **Public Routes**: Home, Login, Signup, Listing Details
- **Protected Routes**: Listing creation, My Listings, My Bookings, Edit Listing
- **Protection**: Redirects to `/login` if `userData` is missing

**Route Table**:

| Path | Component | Protection | Purpose |
|------|-----------|-----------|---------|
| `/` | Home | None | Landing page |
| `/login` | Login | None | User login |
| `/signup` | SignUp | None | User registration |
| `/listing/:id` | ListingDetails | None | View property details |
| `/listing/page1` | ListingPage1 | Auth | Step 1 - Location |
| `/listing/page2` | ListingPage2 | Auth | Step 2 - Details |
| `/listing/page3` | ListingPage3 | Auth | Step 3 - Images |
| `/listings/:id/edit` | EditListing | Auth | Edit property |
| `/my-listings` | MyListings | Auth | User's properties |
| `/my-bookings` | MyBookings | Auth | User's reservations |
| `/add-listing` | AddListing | Auth | Listing entry point |

### 3. Context API for State Management

#### AuthContext
**Purpose**: Server configuration and loading states  
**State**:
```javascript
{
  serverUrl: "http://localhost:8080",
  loading: false,
  error: null,
  success: null
}
```

#### ListingContext
**Purpose**: All property listings data  
**State**: Array of listing objects with full details

#### UserContext (User.Context.jsx)
**Purpose**: Authenticated user profile data  
**State**:
```javascript
{
  userData: {
    id: string,
    name: string,
    email: string,
    listings: [array of listing IDs],
    bookings: [array of booking IDs]
  },
  isLoading: boolean
}
```

---

## Database Models & Relationships

### User Model

**Schema Structure**:
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  listings: [ObjectId] → refs Listing,
  bookings: [ObjectId] → refs Booking,
  timestamps: {
    createdAt: Date,
    updatedAt: Date
  }
}
```

**Relationships**:
- One-to-Many with Listings (1 user → many properties)
- One-to-Many with Bookings (1 user → many reservations)

### Listing Model

**Schema Structure**:
```javascript
{
  title: String (required),
  description: String (required),
  rent: Number (required),           // Price per night
  city: String (required),
  landMark: String (required),       // Nearby landmark
  category: String (required),        // Property type
  host: ObjectId → ref User (required),
  image1: String (required),          // Cloudinary URL
  image2: String (required),          // Cloudinary URL
  image3: String (required),          // Cloudinary URL
  isBooked: Boolean (default: false),
  bookings: [ObjectId] → refs Booking,
  timestamps: {
    createdAt: Date,
    updatedAt: Date
  }
}
```

**Relationships**:
- Many-to-One with User (belongs to host)
- One-to-Many with Bookings (1 property → many reservations)

### Booking Model

**Schema Structure**:
```javascript
{
  author: ObjectId → ref User (required),    // Guest
  listing: ObjectId → ref Listing (required), // Property
  checkin: Date (required),
  checkout: Date (required),
  guests: Number (required, min: 1, default: 1),
  status: String (enum: ["pending", "confirmed", "cancelled"], default: "pending"),
  totalPrice: Number (default: 0),           // rent * nights
  timestamps: {
    createdAt: Date,
    updatedAt: Date
  }
}
```

**Relationships**:
- Many-to-One with User (belongs to guest)
- Many-to-One with Listing (belongs to property)

### Entity Relationship Diagram

```
┌─────────────┐         ┌──────────────┐         ┌──────────────┐
│   User      │         │   Listing    │         │   Booking    │
├─────────────┤         ├──────────────┤         ├──────────────┤
│ id (PK)     │         │ id (PK)      │         │ id (PK)      │
│ name        │         │ title        │         │ author (FK)  │
│ email       │         │ description  │         │ listing (FK) │
│ password    │         │ rent         │         │ checkin      │
│ listings[]  │◄────────┤ host (FK)    │         │ checkout     │
│ bookings[]  │         │ image1-3     │         │ guests       │
│             │         │ isBooked     │         │ status       │
│             │         │ bookings[]   │◄────────┤ totalPrice   │
└─────────────┘         └──────────────┘         └──────────────┘
      ▲                                                   ▲
      │─────────────────────────────────────────────────│
      (1 user = many bookings as author)
```

---

## API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Body | Response | Auth Required |
|--------|----------|------|----------|---------------|
| POST | `/signup` | `{name, email, password}` | User object + JWT cookie | ❌ No |
| POST | `/login` | `{email, password}` | User object + JWT cookie | ❌ No |
| POST | `/logout` | - | `{message: "Logged out"}` | ❌ No |

### User Routes (`/api/user`)

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| GET | `/profile` | Get user profile | ✅ Yes |
| PUT | `/profile` | Update user info | ✅ Yes |
| GET | `/listings` | Get user's listings | ✅ Yes |
| GET | `/bookings` | Get user's bookings | ✅ Yes |

### Listing Routes (`/api/listing`)

| Method | Endpoint | Purpose | Body/Files | Auth Required |
|--------|----------|---------|-----------|---------------|
| POST | `/add` | Create listing | Form-data + 3 images | ✅ Yes |
| GET | `/all` | Get all listings | - | ❌ No |
| GET | `/:id` | Get single listing | - | ❌ No |
| GET | `/my-listings` | User's listings | - | ✅ Yes |
| PUT | `/:id` | Update listing | Form-data | ✅ Yes |
| DELETE | `/:id` | Delete listing | - | ✅ Yes |

**Add Listing Middleware Chain**:
```
POST /api/listing/add
  ↓
isAuth (verify JWT token)
  ↓
upload.fields() (handle 3 image fields)
  ↓
addListing controller (business logic)
```

### Booking Routes (`/api/bookings`)

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| POST | `/create` | Create booking | ✅ Yes |
| GET | `/my-bookings` | Get user's bookings | ✅ Yes |
| GET | `/:id` | Get booking details | ✅ Yes |
| PUT | `/:id/confirm` | Confirm booking | ✅ Yes |
| PUT | `/:id/cancel` | Cancel booking | ✅ Yes |

---

## Authentication & Security

### JWT Authentication Flow

```
1. User Signup/Login
   └─ Verify email & password
   └─ Hash password with bcryptjs
   └─ Generate JWT token with userId
   └─ Set JWT in HTTP-only cookie

2. Protected API Request
   └─ Browser sends cookie automatically
   └─ isAuth middleware extracts token
   └─ Verify token signature & expiration
   └─ Extract userId from token
   └─ Attach to req.userId for controller use

3. Token Expiration
   └─ Typically 7 days from creation
   └─ Expired tokens rejected with 401 status
   └─ User redirected to login page
```

### Password Security

- **Hashing Algorithm**: bcryptjs with salt rounds = 10
- **Storage**: Only hashed passwords stored (never plaintext)
- **Comparison**: Constant-time comparison prevents timing attacks

### Cookie Configuration

```javascript
{
  httpOnly: true,              // Cannot access via JavaScript
  secure: (production only),   // HTTPS only in production
  sameSite: "lax",             // CSRF protection
  maxAge: 7 * 24 * 3600 * 1000 // 7 days
}
```

### Middleware Protection Chain

```javascript
// Example: Add listing requires:
isAuth middleware → verify JWT
  ↓ (attaches req.userId)
upload.fields() → process files
  ↓ (attaches req.files)
addListing controller → use req.userId to verify ownership
```

---

## File Upload & Storage

### Upload Process Flow

```
1. User selects 3 images (Frontend)
   ↓
2. Form-data sent to /api/listing/add (Frontend)
   ↓
3. Multer middleware receives files
   ↓ Stores temporarily in ./public/ folder
   ↓
4. Controller receives req.files with paths
   ↓
5. uploadOnCloudinary() processes each file
   ├─ Initialize Cloudinary (lazy)
   ├─ Upload file to Cloudinary
   ├─ Get secure_url from response
   └─ Delete local temporary file
   ↓
6. Save Cloudinary URLs to MongoDB
   ↓
7. Return response with listing data
```

### Cloudinary Integration

**Configuration**:
```javascript
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
})
```

**Benefits**:
- ✅ Images stored on global CDN
- ✅ Automatic optimization
- ✅ Server disk space saved
- ✅ Permanent, reliable URLs
- ✅ No local file management needed

**Environment Variables Required**:
```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Multer Configuration

```javascript
storage: multer.diskStorage({
  destination: "./public",           // Save to public folder
  filename: `${Date.now()}-${originalname}` // Unique names
})
```

**Limitations**:
- Max file size can be configured
- Supports multiple file fields
- Temporary storage only (cleared after Cloudinary upload)

---

## State Management

### Context API Architecture

**Why Context API?**
- ✅ Built-in to React (no external deps)
- ✅ Avoids prop drilling
- ✅ Global state accessible anywhere
- ✅ Simple to understand and maintain

**Context Hierarchy**:

```jsx
AuthProvider
├─ Provides: serverUrl, loading, error, success
├─ Usage: API base URL, loading spinners
│
ListingProvider
├─ Provides: listings array, listing operations
├─ Usage: Display all properties, search
│
UserDataProvider (innermost)
├─ Provides: userData, isLoading
├─ Usage: Protect routes, display user info
└─ Fetches user on app load
```

### Data Flow Example

```
User clicks "My Listings" button
  ↓
Route guards check UserContext.userData
  ↓ If userData exists, render page
  ↓ If null, redirect to login
  ↓
Page component useContext(ListingContext)
  ↓
Filters listings where host === userData.id
  ↓
Display filtered listings
```

---

## Important Configuration Files

### Backend Configuration

**1. `.env` (Environment Variables)**
```
PORT=8080
MONGODB_URL=mongodb+srv://user:pass@cluster.mongodb.net/dbname
JWT_SECRET=your_secret_key_here
NODE_ENV=development

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# CORS Origins
CORS_ORIGIN=http://localhost:5173
```

**2. `backend/package.json`**
```json
{
  "type": "module",        // ES modules
  "scripts": {
    "dev": "nodemon index.js"  // Auto-reload on changes
  }
}
```

### Frontend Configuration

**1. `vite.config.js`**
```javascript
{
  plugins: [react()],  // React Fast Refresh support
  // HMR enabled by default
}
```

**2. `tailwind.config.js`**
```javascript
{
  content: ["./src/**/*.{js,jsx}"],  // Scan for class names
  theme: { extend: {} },              // Custom theme extends
  plugins: []
}
```

**3. `postcss.config.js`**
```javascript
{
  plugins: {
    tailwindcss: {},    // Process Tailwind directives
    autoprefixer: {}    // Add vendor prefixes
  }
}
```

### Frontend Environment

**`.env` (Frontend)**
```
VITE_API_URL=http://localhost:8080
# Vite prefixes with VITE_ automatically
# Access via import.meta.env.VITE_API_URL
```

---

## Development Workflow

### Backend Development

**Starting the Server**:
```bash
cd backend
npm install      # Install dependencies
npm run dev      # Start with nodemon (auto-reload)
```

**Default Port**: `http://localhost:8080`

**Features**:
- Nodemon watches for file changes
- Auto-restarts server on save
- Console logs API requests

### Frontend Development

**Starting the Dev Server**:
```bash
cd frontend
npm install      # Install dependencies
npm run dev      # Start Vite dev server
```

**Default Port**: `http://localhost:5173`

**Features**:
- Hot Module Replacement (HMR)
- Fast refresh on component changes
- Instant style updates

### Build for Production

**Backend**:
- No build step needed (Node.js runs directly)
- Set `NODE_ENV=production`

**Frontend**:
```bash
npm run build    # Creates optimized bundle
npm run preview  # Preview production build
```

### Development Workflow

```
1. Make changes to frontend/src
   ↓ (Vite detects and HMR updates browser)
   
2. Make changes to backend
   ↓ (Nodemon detects and restarts server)
   
3. Frontend sends API request to http://localhost:8080
   ↓ (CORS allows cross-origin requests)
   
4. Backend authenticates and processes
   ↓ (Returns JSON response)
   
5. Frontend updates UI with new data
```

---

## Known Issues & Fixes

### ✅ Cloudinary Configuration Issue (RESOLVED)

**Problem**: Environment variables not loading before Cloudinary initialization

**Root Cause**: Import order in `index.js` caused dotenv to load after cloudinary was imported

**Solution**: Moved `dotenv.config()` to the very first line of `index.js`

**Evidence**: See `CLOUDINARY_FIX_STATUS.md` for detailed explanation

### ⚠️ File Organization Notes

**Inconsistency**: Middleware folder is capitalized (`Middleware/`) while others are lowercase

**Impact**: Minor - requires exact case-sensitive imports on Linux/macOS

**Recommendation**: Rename to lowercase `middleware/` for consistency across systems

### ⚠️ Duplicate/Legacy Files

**Note**: `frontend/src/pages/lugin.jsx` appears to be a typo/duplicate of `Login.jsx`

**Recommendation**: Remove or verify purpose before production

---

## Quick Reference Guide

### Key File Locations

| Purpose | File Path |
|---------|-----------|
| Server entry | `backend/index.js` |
| DB connection | `backend/config/db.js` |
| JWT generation | `backend/config/token.js` |
| Upload handler | `backend/config/cloudinary.js` |
| Auth middleware | `backend/Middleware/isAuth.js` |
| File upload | `backend/Middleware/multer.js` |
| React entry | `frontend/src/main.jsx` |
| Routes setup | `frontend/src/App.jsx` |
| Auth context | `frontend/src/context/AuthContext.jsx` |
| Vite config | `frontend/vite.config.js` |
| Tailwind config | `frontend/tailwind.config.js` |

### Important Models

| Model | Location | Primary Keys |
|-------|----------|--------------|
| User | `backend/models/user.model.js` | id, email |
| Listing | `backend/models/listing.model.js` | id, host |
| Booking | `backend/models/booking.model.js` | id, author, listing |

### Development Commands

```bash
# Backend
cd backend && npm run dev        # Start server with auto-reload

# Frontend
cd frontend && npm run dev       # Start Vite dev server
cd frontend && npm run build     # Build for production
cd frontend && npm run lint      # Check code quality

# Root level
npm install                      # Install root dependencies
```

---

## Recommended Next Steps for Onboarding

1. **Environment Setup**: Create `.env` files with required variables
2. **Database**: Setup MongoDB Atlas cluster and connection string
3. **Cloudinary**: Create account and get API credentials
4. **Backend Start**: Run `npm run dev` in backend folder
5. **Frontend Start**: Run `npm run dev` in frontend folder
6. **Test Signup**: Create test user and verify authentication
7. **Test Upload**: Create listing and verify Cloudinary integration
8. **Test Booking**: Complete booking flow end-to-end

---

**Document Generated**: May 1, 2026  
**Project Version**: 1.0.0  
**Status**: Development - Ready for Onboarding
