// CONCEPT EXPLANATION:
// This utility handles uploading files from your local server to Cloudinary cloud storage.
// Process: Local File → Upload to Cloudinary → Get Secure URL → Delete Local File → Return URL
//
// Benefits of Cloudinary:
// - Files are stored on a CDN (Content Delivery Network) globally
// - Your server storage doesn't get filled up
// - Files are automatically optimized for web delivery
// - URLs are permanent and reliable

import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

// FIXED: Variable to track if Cloudinary has been configured
let isCloudinaryConfigured = false;

// FUNCTION: Initialize Cloudinary configuration (called lazily on first use)
const initializeCloudinary = () => {
  // Only configure once
  if (isCloudinaryConfigured) {
    return;
  }

  // STEP 1: CONFIGURE CLOUDINARY CREDENTIALS
  // Configure Cloudinary with environment variables
  // At this point, dotenv.config() has already been called in index.js
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });

  isCloudinaryConfigured = true;

  // VERIFICATION LOGGING - Check if Cloudinary is configured correctly
  console.log("🔍 Cloudinary Configuration Status:");
  console.log("✓ Cloud Name loaded:", !!process.env.CLOUDINARY_CLOUD_NAME ? "Yes" : "❌ NO");
  console.log("✓ API Key loaded:", !!process.env.CLOUDINARY_API_KEY ? "Yes" : "❌ NO");
  console.log("✓ API Secret loaded:", !!process.env.CLOUDINARY_API_SECRET ? "Yes" : "❌ NO");

  if (process.env.CLOUDINARY_CLOUD_NAME) {
    console.log("  Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
  }
};

export const uploadOnCloudinary = async (filepath) => {
  try {
    // IMPORTANT: Initialize Cloudinary on first use
    // This ensures environment variables are already loaded
    initializeCloudinary();

    // STEP 2: VALIDATE FILEPATH
    // Check if a filepath was actually provided before attempting an upload
    // This prevents errors if someone calls the function without a path
    if (!filepath) {
      console.error("❌ No file path provided to uploadOnCloudinary");
      return null;
    }

    console.log("🚀 Starting Cloudinary upload for file:", filepath);

    // STEP 3: UPLOAD TO CLOUDINARY
    // Send the file to Cloudinary servers
    // resource_type: "auto" tells Cloudinary to auto-detect if it's an image, video, or raw file
    const uploadResult = await cloudinary.uploader.upload(filepath, {
      resource_type: "auto" // Auto-detect file type (image, video, raw document, etc.)
    });

    console.log("✅ File uploaded successfully to Cloudinary");
    console.log("   Secure URL:", uploadResult.secure_url);

    // STEP 4: DELETE LOCAL FILE AFTER SUCCESSFUL UPLOAD
    // Clean up the local file from ./public folder to save server storage space
    // This prevents your server disk from running out of space
    fs.unlinkSync(filepath);
    console.log("✅ Local file cleaned up");

    // Return the entire response object so the controller can access:
    // - uploadResult.secure_url (HTTPS URL for the image)
    // - uploadResult.public_id (unique identifier on Cloudinary)
    // - uploadResult.url (HTTP URL for the image)
    return uploadResult; 

  } catch (error) {
    console.error("❌ Cloudinary upload failed!");
    
    // STEP 5: ERROR HANDLING - DELETE LOCAL FILE EVEN IF UPLOAD FAILS
    // If upload to Cloudinary fails, we still need to clean up the local file
    // Check if file exists before trying to delete (prevents another error)
    if (fs.existsSync(filepath)) {
      fs.unlinkSync(filepath);
      console.log("✅ Local file cleaned up after error");
    }
    
    // DETAILED ERROR LOGGING - Debug Cloudinary API errors
    console.error("Error message:", error.message);
    console.error("Error code:", error.http_code);
    console.error("Error status:", error.status);
    
    // Log the full response object for debugging
    if (error.error) {
      console.error("Cloudinary API error:", error.error);
    }
    
    // Check if credentials are the issue
    if (error.message && error.message.includes("Invalid")) {
      console.error("⚠️ Authentication issue - Check your Cloudinary credentials");
      console.error("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
      console.error("API Key:", process.env.CLOUDINARY_API_KEY);
      console.error("API Secret is set:", !!process.env.CLOUDINARY_API_SECRET);
    }
    
    return null; // Return null so controller knows upload failed
  }
};