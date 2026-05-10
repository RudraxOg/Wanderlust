import mongoose from "mongoose";

// CONCEPT: 
// A Mongoose Schema acts as the blueprint for your database documents. 
// It enforces data types and rules (like `required: true`) before saving to MongoDB.

const listingSchema = new mongoose.Schema({
    // 1. Text Data (Matches `req.body` in your controller)
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    rent: {
        type: Number,
        required: true
    },
    city: {
        type: String,
        required: true // Fixed: Changed 'require' to 'required'
    },
    landMark: { // Fixed: Capitalized 'M' to match 'landMark' from req.body in controller
        type: String,
        required: true
    },
    category: { // Fixed: Removed the duplicate category field
        type: String,
        required: true
    },

    // 2. Relational Data (Matches `req.userId` from your auth middleware)
    host: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // Fixed: Capitalized to match the User model name
        required: true
    },

    // 3. Image Data (Matches the secure_urls returned from your Cloudinary utility)
    image1: {
        type: String,
        required: true 
    },
    image2: {
        type: String,
        required: true
    },
    image3: {
        type: String,
        required: true
    },

    // 4. State Data (Helpful for later when users book the property)
    isBooked: {
        type: Boolean,
        default: false // Good practice: Set a default value for booleans
    },

    // 5. Bookings array - stores references to all bookings for this listing
    bookings: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Booking"
        }
    ]
}, { timestamps: true }); 
// CONCEPT: { timestamps: true } automatically creates `createdAt` and `updatedAt` fields for you.

// 5. Model Creation
const Listing = mongoose.model("Listing", listingSchema);

export default Listing;