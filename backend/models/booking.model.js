import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    // Reference the user who is making the booking
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    
    // Reference the listing being booked
    listing: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Listing",
      required: true
    },
    
    // Check-in date
    checkin: {
      type: Date,
      required: true
    },
    
    // Check-out date
    checkout: {
      type: Date,
      required: true
    },
    
    // Number of guests
    guests: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    },
    
    // Booking status: pending, confirmed, cancelled
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending"
    },
    
    // Total booking price (can be calculated: rent * nights)
    totalPrice: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
