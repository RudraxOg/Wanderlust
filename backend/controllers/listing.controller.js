import { uploadOnCloudinary } from "../config/cloudinary.js";
// FIXED: Import models at the top for better error handling and clarity
import Listing from "../models/listing.model.js";
import User from "../models/user.model.js";

export const addListing = async (req, res) => {
  try {
    // DEBUG LOGGING: Log all incoming data to help diagnose issues
    console.log("=== ADDLISTING REQUEST ===");
    console.log("User ID:", req.userId);
    console.log("Body:", req.body);
    console.log("Files:", req.files ? Object.keys(req.files) : "No files");
    
    // STEP 1: EXTRACT HOST ID FROM AUTH MIDDLEWARE
    // The isAuth middleware attached req.userId after verifying the JWT token
    let host = req.userId;

    // STEP 2: EXTRACT TEXT FIELDS FROM REQUEST BODY
    // These come from form data submitted by the frontend
    let { title, description, rent, city, landMark, category } = req.body;

    console.log("Text fields:", { title, description, rent, city, landMark, category });

    // VALIDATION: Ensure all required text fields are present before proceeding
    // This prevents incomplete data from being saved to the database
    if (!title || !description || !rent || !city || !landMark || !category) {
      console.log("Missing text fields");
      return res.status(400).json({
        success: false,
        message: "All text fields are required (title, description, rent, city, landMark, category)"
      });
    }

    // STEP 3: VALIDATE THAT ALL 3 IMAGES ARE PROVIDED
    // The multer middleware in the route handler extracts these files
    // FIXED: Check that all image fields exist in req.files
    if (!req.files?.image1 || !req.files?.image2 || !req.files?.image3) {
      console.log("Missing images. Files:", req.files);
      return res.status(400).json({
        success: false,
        message: "All 3 images are required"
      });
    }

    // STEP 4: UPLOAD IMAGES TO CLOUDINARY
    // This moves files from the local ./public folder to Cloudinary cloud storage
    // Each file is uploaded individually and then deleted from local storage
    console.log("Uploading image1...");
    let image1Url = await uploadOnCloudinary(req.files.image1[0].path);
    console.log("Image1 uploaded:", image1Url?.secure_url);
    
    console.log("Uploading image2...");
    let image2Url = await uploadOnCloudinary(req.files.image2[0].path);
    console.log("Image2 uploaded:", image2Url?.secure_url);
    
    console.log("Uploading image3...");
    let image3Url = await uploadOnCloudinary(req.files.image3[0].path);
    console.log("Image3 uploaded:", image3Url?.secure_url);

    // VALIDATION: Confirm all Cloudinary uploads were successful
    // If any upload returns null, we return a 500 error
    if (!image1Url?.secure_url || !image2Url?.secure_url || !image3Url?.secure_url) {
      console.log("Cloudinary upload failed");
      return res.status(500).json({
        success: false,
        message: "Failed to upload images to Cloudinary"
      });
    }

    // STEP 5: SAVE NEW LISTING TO DATABASE
    // Create a new Listing document with all the data we've collected
    console.log("Creating listing...");
    const newListing = await Listing.create({
      host,
      title,
      description,
      rent,
      city,
      landMark,
      category,
      image1: image1Url.secure_url,
      image2: image2Url.secure_url,
      image3: image3Url.secure_url,
    });  
    console.log("Listing created:", newListing._id);
    
    // STEP 6: UPDATE THE USER'S LISTINGS ARRAY
    // This establishes a relationship between the user and their listings
    // FIXED: Use findByIdAndUpdate to push the new listing ID into the user's listings array
    console.log("Updating user listings...");
    let user = await User.findByIdAndUpdate(
      host,
      { $push: { listings: newListing._id } },
      { new: true }
    ).select('name email');

    // VALIDATION: Ensure the user exists in the database
    if (!user) {
      console.log("User not found:", host);
      return res.status(404).json({
        success: false, 
        message: "Host user not found." 
      });
    }

    console.log("=== SUCCESS ===");
    // STEP 7: SEND FINAL SUCCESS RESPONSE
    // Return both the new listing and updated user information
    return res.status(201).json({
      success: true,
      message: "Listing created successfully!",
      data: {
        listing: newListing,
        host: user
      }
    });

  } catch (error) {
    console.error("=== ERROR ===");
    console.error("Error adding listing:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while adding listing",
      error: error.message
    });
  }
};
export const getListing = async (req, res) => {
  try {
    // Corrected spacing: { createdAt: -1 } sorts from newest to oldest
    let listings = await Listing.find().sort({ createdAt: -1 });
    res.status(200).json(listings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching listings", error: error.message });
  }
}; // Added the missing closing bracket here

// NEW: Get only the current user's listings
export const getMyListings = async (req, res) => {
  try {
    // Check if user is authenticated
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated. Please log in."
      });
    }

    // Find only listings where the host ID matches the current user
    let myListings = await Listing.find({ host: req.userId }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: myListings
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: "Error fetching your listings", 
      error: error.message 
    });
  }
};

// NEW: Get a single listing by ID with populated host information
export const getSingleListing = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate that ID is provided
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Listing ID is required"
      });
    }

    // Find listing by ID and populate the host details (name, email)
    const listing = await Listing.findById(id).populate('host', 'name email');

    // Handle case where listing doesn't exist
    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found"
      });
    }

    // Return the listing with populated host info
    res.status(200).json({
      success: true,
      data: listing
    });
  } catch (error) {
    console.error("Error fetching single listing:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching listing details",
      error: error.message
    });
  }
};

// UPDATE: Handle updating an existing listing (PUT route)
export const updateListing = async (req, res) => {
  try {
    const { id } = req.params;

    // STEP 1: Verify the listing exists
    const listing = await Listing.findById(id);
    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found"
      });
    }

    // STEP 2: Verify the current user is the host (authorization check)
    if (listing.host.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to edit this listing"
      });
    }

    // STEP 3: Extract text fields from request body
    const { title, description, rent, city, landMark, category } = req.body;

    // STEP 4: Update text fields
    const updateData = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (rent) updateData.rent = rent;
    if (city) updateData.city = city;
    if (landMark) updateData.landMark = landMark;
    if (category) updateData.category = category;

    // STEP 5: Handle image updates if new files are provided
    if (req.files) {
      if (req.files.image1) {
        const image1Url = await uploadOnCloudinary(req.files.image1[0].path);
        if (image1Url?.secure_url) {
          updateData.image1 = image1Url.secure_url;
        }
      }

      if (req.files.image2) {
        const image2Url = await uploadOnCloudinary(req.files.image2[0].path);
        if (image2Url?.secure_url) {
          updateData.image2 = image2Url.secure_url;
        }
      }

      if (req.files.image3) {
        const image3Url = await uploadOnCloudinary(req.files.image3[0].path);
        if (image3Url?.secure_url) {
          updateData.image3 = image3Url.secure_url;
        }
      }
    }

    // STEP 6: Update the listing in database
    const updatedListing = await Listing.findByIdAndUpdate(id, updateData, { new: true });

    // STEP 7: Return success response with updated listing
    return res.status(200).json({
      success: true,
      message: "Listing updated successfully!",
      data: updatedListing
    });

  } catch (error) {
    console.error("Error updating listing:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while updating listing",
      error: error.message
    });
  }
};

// DELETE: Handle deleting a listing (DELETE route)
export const deleteListing = async (req, res) => {
  try {
    const { id } = req.params;

    // STEP 1: Find the listing
    const listing = await Listing.findById(id);
    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found"
      });
    }

    // STEP 2: Verify the current user is the host (authorization check)
    if (listing.host.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this listing"
      });
    }

    // STEP 3: Delete the listing from database
    await Listing.findByIdAndDelete(id);

    // STEP 4: Remove the listing ID from the user's listings array
    await User.findByIdAndUpdate(
      listing.host,
      { $pull: { listings: id } },
      { new: true }
    );

    // STEP 5: Return success response
    return res.status(200).json({
      success: true,
      message: "Listing deleted successfully!"
    });

  } catch (error) {
    console.error("Error deleting listing:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while deleting listing",
      error: error.message
    });
  }
};