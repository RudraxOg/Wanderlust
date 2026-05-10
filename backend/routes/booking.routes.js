import express from "express";
import isAuth from "../Middleware/isAuth.js";
import {
  createBooking,
  getBookingsByListing,
  getMyBookings,
  getSingleBooking,
  cancelBooking
} from "../controllers/booking.controller.js";

const bookingRouter = express.Router();

/**
 * BOOKING ROUTES
 * All routes related to creating, viewing, and managing bookings
 */

// POST: Create a new booking (requires authentication)
bookingRouter.post("/create", isAuth, createBooking);

// GET: Get all bookings for current user (requires authentication)
bookingRouter.get("/my-bookings", isAuth, getMyBookings);

// GET: Get all bookings for a specific listing
bookingRouter.get("/listing/:listingId", getBookingsByListing);

// GET: Get a single booking by ID
bookingRouter.get("/:bookingId", getSingleBooking);

// DELETE: Cancel a booking (only booking author can cancel - requires auth)
bookingRouter.delete("/:bookingId", isAuth, cancelBooking);

export default bookingRouter;
