# 🏠 Airbnb Project - Onboarding Guide

Welcome to the Airbnb clone project! This guide will help you understand the project structure, architecture, and get up to speed quickly.

---

## 📋 Project Overview

**Technology Stack:**
- **Frontend**: React + Vite, Tailwind CSS, React Router
- **Backend**: Node.js + Express, MongoDB, Cloudinary (image storage)
- **Authentication**: JWT tokens with bcryptjs password hashing
- **State Management**: React Context API

**Languages**: JavaScript (Node.js), JavaScript/JSX (React)

**Key Features:**
- User authentication and profiles
- Property listing with multi-step forms
- Image upload to Cloudinary
- Booking system with date management
- Protected routes and authorization

---

## 🏗️ Architecture Overview

### 3-Tier Architecture

```
┌─────────────────────────────────────────┐
│  Frontend (React + Vite)                │
│  - Pages, Components, Context           │
│  - Client-side routing & auth checks    │
└──────────────┬──────────────────────────┘
               │ API Calls (fetch/axios)
┌──────────────▼──────────────────────────┐
│  Backend (Express.js)                   │
│  - Routes, Controllers, Middleware      │
│  - Authentication & Authorization       │
│  - Cloudinary integration               │
└──────────────┬──────────────────────────┘
               │ Database operations
┌──────────────▼──────────────────────────┐
│  Database (MongoDB)                     │
│  - Users, Listings, Bookings            │
└─────────────────────────────────────────┘
```

### Key Layers

| Layer | Purpose | Key Files |
|-------|---------|-----------|
| **Authentication** | JWT tokens, user login/register | `auth.controller.js`, `isAuth.js`, `token.js` |
| **Listings** | Property CRUD operations | `listing.controller.js`, `listing.model.js` |
| **Bookings** | Reservation management | `booking.controller.js`, `booking.model.js` |
| **User Management** | Profile operations | `user.controller.js`, `user.model.js` |
| **File Handling** | Image uploads | `multer.js`, `cloudinary.js` |

---

## 📁 Project Structure

```
Airbnb/
├── backend/
│   ├── config/
│   │   ├── cloudinary.js       # Cloudinary setup
│   │   ├── db.js               # MongoDB connection
│   │   └── token.js            # JWT configuration
│   ├── controllers/            # Business logic
│   │   ├── auth.controller.js
│   │   ├── booking.controller.js
│   │   ├── listing.controller.js
│   │   └── user.controller.js
│   ├── models/                 # Database schemas
│   │   ├── user.model.js
│   │   ├── listing.model.js
│   │   └── booking.model.js
│   ├── Middleware/
│   │   ├── isAuth.js           # Auth middleware
│   │   └── multer.js           # File upload handling
│   ├── routes/                 # API endpoints
│   │   ├── routes.auth.js
│   │   ├── listing.routes.js
│   │   ├── booking.routes.js
│   │   └── user.route.js
│   ├── index.js                # Server entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── cards.jsx
│   │   │   └── Hyperspeed.jsx
│   │   ├── pages/              # Route pages
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── AddListing.jsx
│   │   │   ├── EditListing.jsx
│   │   │   ├── ListingDetails.jsx
│   │   │   ├── ListingPage1/2/3.jsx  # Multi-step forms
│   │   │   └── ...
│   │   ├── context/            # Global state
│   │   │   ├── AuthContext.jsx
│   │   │   ├── ListingContext.jsx
│   │   │   └── User.Context.jsx
│   │   ├── styles/             # CSS files
│   │   ├── App.jsx             # Root component
│   │   └── main.jsx            # Entry point
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── config/                     # Root config (if any)
├── package.json
└── README.md
```

---

## 🔑 Key Concepts

### 1. **Authentication Flow**
- User registers/logs in → JWT token created
- Token stored in localStorage (frontend)
- Token sent in `Authorization` header with each request
- Backend validates via `isAuth.js` middleware
- Protected routes check `userData` in React Context

```
Browser → POST /api/auth/register → Server validates & creates JWT
← Returns token & user data
Browser stores token → Subsequent requests include Authorization header
```

### 2. **State Management (React Context)**
- **AuthContext**: Manages user login/logout state
- **ListingContext**: Manages listing data and CRUD operations
- **User.Context**: Manages user profile information
- No Redux required — simple Context API

```jsx
// Usage in components
const { userData, logout } = useContext(AuthContext);
const { listings, addListing } = useContext(ListingContext);
```

### 3. **Multi-Step Listing Form**
Properties are created through 3 pages:
1. **ListingPage1.jsx** - Location & Basic Info
2. **ListingPage2.jsx** - Details & Amenities
3. **ListingPage3.jsx** - Images & Upload

Data accumulates in Context, final POST on last step.

### 4. **File Upload (Cloudinary)**
- Frontend: `multer.js` middleware handles file parsing
- Backend: Sends to Cloudinary cloud storage
- Response: Returns secure image URLs
- No local file storage needed

```
Browser → Form with image file → Express/multer → Cloudinary
← Image URL returned → Saved to MongoDB
```

### 5. **Protected Routes**
Frontend-level protection (client-side):
```jsx
{userData ? <Dashboard /> : <Login />}
```

Backend-level protection (server-side):
```javascript
router.get('/protected', isAuth, controllerFunction);
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- Cloudinary account
- Git

### Environment Setup

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd Airbnb
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Create .env file
   cat > .env << EOF
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/airbnb
   JWT_SECRET=your_secret_key_here
   CLOUDINARY_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   EOF
   
   # Important: Run this first in index.js!
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

4. **Verify Setup**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5000
   - Try registering a test account

---

## 📚 Learning Path

### Phase 1: Understanding the Code (1-2 hours)
1. Read [PROJECT_ANALYSIS.md](../PROJECT_ANALYSIS.md)
2. Explore the file structure above
3. Review database schemas in `backend/models/`

### Phase 2: Backend Fundamentals (2-3 hours)
1. Start with `backend/index.js` - server setup
2. Review `config/db.js` - MongoDB connection
3. Check `routes/` folder - understand API structure
4. Trace one controller (e.g., `auth.controller.js`)

### Phase 3: Frontend Fundamentals (2-3 hours)
1. Start with `frontend/src/main.jsx` - React entry
2. Review `App.jsx` - routing setup
3. Check `context/` - state management
4. Trace one page (e.g., `Login.jsx`)

### Phase 4: Feature Deep-Dive (2-3 hours)
- Choose a feature: Auth, Listings, or Bookings
- Trace it end-to-end: Frontend → Backend → Database
- Make a small modification to test understanding

### Phase 5: Ready to Contribute! (30 mins)
- Set up a local branch
- Tackle your first issue
- Submit a pull request

---

## ⚙️ Common Commands

```bash
# Backend
cd backend
npm install          # Install dependencies
npm start            # Start server (watches for changes)
npm run test         # Run tests (if configured)

# Frontend
cd frontend
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Database
# MongoDB should be running:
mongod               # Start MongoDB (if local)
```

---

## 🐛 Known Issues & Solutions

### Issue: Cloudinary upload failing
**Solution**: Check credentials in `.env` file match your Cloudinary dashboard

### Issue: JWT authentication errors
**Solution**: Ensure `dotenv.config()` is the **first line** in `backend/index.js`

### Issue: CORS errors
**Solution**: Backend should have CORS middleware configured for frontend URL

### Issue: Image URLs broken after upload
**Solution**: Verify Cloudinary API credentials are correct in `backend/config/cloudinary.js`

---

## 🔍 Code Reading Tips

### Trace a Feature End-to-End

1. **Start at the UI**: Find the relevant page in `frontend/pages/`
2. **Check the Context**: See where state comes from in `frontend/context/`
3. **Find the API Call**: Look for `fetch()` or `axios()` in the page
4. **Find the Route**: Match API path in `backend/routes/`
5. **Find the Controller**: Follow the route to controller function
6. **Check the Model**: See how data is saved in `backend/models/`
7. **Trace Back Up**: Return data flows back through same path

### Example: Creating a Listing
```
frontend/pages/AddListing.jsx
  → uses ListingContext.addListing()
    → calls API POST /api/listings
      → backend/routes/listing.routes.js handles it
        → calls listing.controller.createListing()
          → uses Listing.create() from model
            → saves to MongoDB
              → returns listing object back to frontend
                → context updates
                  → component re-renders
```

---

## 📖 Documentation Files

- **[PROJECT_ANALYSIS.md](../PROJECT_ANALYSIS.md)** - Detailed technical analysis
- **[README.md](../README.md)** - Project overview
- **[CLOUDINARY_FIX_CHECKLIST.md](../CLOUDINARY_FIX_CHECKLIST.md)** - Image upload setup
- **Backend models** - See `backend/models/` for data schemas
- **API Routes** - See `backend/routes/` for endpoint documentation

---

## 👥 Getting Help

- **Code Questions**: Ask in team chat with relevant file paths
- **MongoDB Issues**: Check connection string in `.env`
- **Frontend Styling**: Check `tailwind.config.js` and component CSS files
- **Authentication Problems**: Check JWT middleware in `backend/Middleware/isAuth.js`

---

## ✅ Your Checklist

- [ ] I've read this entire onboarding guide
- [ ] I've reviewed the project structure
- [ ] I've set up the environment (.env files)
- [ ] Frontend loads at http://localhost:5173
- [ ] Backend starts at http://localhost:5000
- [ ] I can register a test account
- [ ] I can create a test listing
- [ ] I understand the authentication flow
- [ ] I can trace a feature end-to-end
- [ ] I'm ready to contribute!

---

## 🎯 Next Steps

1. Pick a simple feature or bug to work on
2. Create a branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Test thoroughly
5. Submit a pull request
6. Get code reviewed

---

**Last Updated**: May 1, 2026
**Onboarding Tool**: Understand-Anything + AI Analysis
