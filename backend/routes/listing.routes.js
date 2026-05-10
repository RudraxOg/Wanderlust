import express from "express";

// FIXED: Corrected import paths - Changed 'middleware' to 'Middleware' (capital M)
// This ensures the imports match the folder structure exactly
import isAuth from "../Middleware/isAuth.js";

// FIXED: Corrected import path - Changed 'middleware' to 'Middleware' (capital M)
// This imports the multer configuration that handles file uploads
import upload from "../Middleware/multer.js";

// FIXED: Corrected controller import path - Changed 'listingController.js' to 'listing.controller.js'
// This imports the controller functions that handle listing operations
import { addListing, getListing, getMyListings, getSingleListing, updateListing, deleteListing } from "../controllers/listing.controller.js"; // IMPORTED getMyListings, getSingleListing, updateListing, deleteListing

const listingRouter = express.Router();

// CONCEPT: MIDDLEWARE CHAIN EXPLANATION
// When a request hits the "/add" endpoint, it flows through middlewares left to right:
// 
// Step 1 (isAuth middleware): 
//   - Verifies the user is logged in by checking JWT token in cookies
//   - Attaches req.userId to the request if authentication succeeds
//   - Calls next() to pass control to the next middleware
//
// Step 2 (upload.fields middleware):
//   - Accepts form-data containing exactly 3 image fields (image1, image2, image3)
//   - Multer processes each file and stores it in ./public folder
//   - Attaches req.files object containing file information (size, path, mimetype, etc.)
//   - Calls next() to pass control to the controller
//
// Step 3 (addListing controller):
//   - Now has access to req.userId (from isAuth), req.body (form text fields), and req.files (images)
//   - Uploads images to Cloudinary cloud storage
//   - Saves the listing to MongoDB with Cloudinary URLs
//   - Returns the success response to the client

listingRouter.post(
  "/add",
  isAuth, // STEP 1: Check if user is authenticated
  upload.fields([ // STEP 2: Handle file uploads with these exact field names
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 }
  ]),
  addListing // STEP 3: Run the controller logic
);

// NEW: Route to get current user's listings only
listingRouter.get("/my-listings", isAuth, getMyListings);

listingRouter.get("/get", getListing); // FIXED: Cleaned up the GET route

// NEW: Route to get a single listing by ID (Show/Detail page)
listingRouter.get("/:id", getSingleListing);

// NEW: Route to update a listing (PUT route)
// Middleware chain: isAuth -> upload.fields -> updateListing
listingRouter.put(
  "/:id",
  isAuth,
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 }
  ]),
  updateListing
);

// NEW: Route to delete a listing (DELETE route)
listingRouter.delete("/:id", isAuth, deleteListing);
  
export default listingRouter; // FIXED: Only one default export at the bottom