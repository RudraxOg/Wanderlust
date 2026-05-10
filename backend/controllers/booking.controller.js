import Booking from "../models/booking.model.js";
import Listing from "../models/listing.model.js";
import User from "../models/user.model.js";

/**
 * CREATE A NEW BOOKING
 * POST /api/bookings
 * Body: { listingId, checkin, checkout, guests }
 */
export const createBooking = async (req, res) => {
  try {
    // 1. Check if user is authenticated
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated. Please log in."
      });
    }

    // 2. Extract data from request body
    const { listingId, checkin, checkout, guests } = req.body;

    // 3. Validate required fields
    if (!listingId || !checkin || !checkout || !guests) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: listingId, checkin, checkout, guests"
      });
    }

    // 4. Validate dates (checkout should be after checkin)
    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);

    if (checkoutDate <= checkinDate) {
      return res.status(400).json({
        success: false,
        message: "Check-out date must be after check-in date"
      });
    }

    // 5. Find the listing
    const listing = await Listing.findById(listingId).populate("host");

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found"
      });
    }

    // 6. Prevent user from booking their own listing
    if (listing.host._id.toString() === req.userId) {
      return res.status(403).json({
        success: false,
        message: "You cannot book your own property"
      });
    }

    // 7. Calculate total price
    const nights = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
    const totalPrice = listing.rent * nights;

    // 8. Create new booking
    const newBooking = new Booking({
      author: req.userId,
      listing: listingId,
      checkin: checkinDate,
      checkout: checkoutDate,
      guests: parseInt(guests),
      totalPrice: totalPrice
    });

    // 9. Save booking to database
    await newBooking.save();

    // 10. Add booking to user's bookings array
    await User.findByIdAndUpdate(
      req.userId,
      { $push: { bookings: newBooking._id } },
      { new: true }
    );

    // 11. Add booking to listing's bookings array (if it exists)
    await Listing.findByIdAndUpdate(
      listingId,
      { $push: { bookings: newBooking._id } },
      { new: true }
    );

    console.log("Booking created:", newBooking._id);

    // 12. Return success response
    return res.status(201).json({
      success: true,
      message: "Booking created successfully!",
      data: newBooking
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    return res.status(500).json({
      success: false,
      message: "Error creating booking",
      error: error.message
    });
  }
};

/**
 * GET ALL BOOKINGS FOR A SPECIFIC LISTING
 * GET /api/bookings/listing/:listingId
 * Used to check availability and view all bookings for a listing
 */
export const getBookingsByListing = async (req, res) => {
  try {
    const { listingId } = req.params;

    if (!listingId) {
      return res.status(400).json({
        success: false,
        message: "Listing ID is required"
      });
    }

    // Find all bookings for this listing and populate user info
    const bookings = await Booking.find({ listing: listingId })
      .populate("author", "name email")
      .populate("listing", "title rent")
      .sort({ checkin: 1 });

    res.status(200).json({
      success: true,
      data: bookings
    });
  } catch (error) {
    console.error("Error fetching bookings by listing:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching bookings",
      error: error.message
    });
  }
};

/**
 * GET ALL BOOKINGS FOR THE CURRENT USER
 * GET /api/bookings/my-bookings
 * Requires authentication
 */
export const getMyBookings = async (req, res) => {
  try {
    // Check if user is authenticated
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated. Please log in."
      });
    }

    // Find all bookings made by the current user
    const myBookings = await Booking.find({ author: req.userId })
      .populate("listing", "title city image1 rent")
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: myBookings
    });
  } catch (error) {
    console.error("Error fetching user bookings:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching your bookings",
      error: error.message
    });
  }
};

/**
 * GET A SINGLE BOOKING BY ID
 * GET /api/bookings/:bookingId
 */
export const getSingleBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    if (!bookingId) {
      return res.status(400).json({
        success: false,
        message: "Booking ID is required"
      });
    }

    const booking = await Booking.findById(bookingId)
      .populate("author", "name email")
      .populate("listing");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error("Error fetching booking:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching booking",
      error: error.message
    });
  }
};

/**
 * CANCEL A BOOKING
 * DELETE /api/bookings/:bookingId
 * Only the user who made the booking can cancel it
 */
export const cancelBooking = async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated. Please log in."
      });
    }

    const { bookingId } = req.params;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    // Check if the user is the author of the booking
    if (booking.author.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "You can only cancel your own bookings"
      });
    }

    // Update booking status to cancelled
    booking.status = "cancelled";
    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking
    });
  } catch (error) {
    console.error("Error cancelling booking:", error);
    return res.status(500).json({
      success: false,
      message: "Error cancelling booking",
      error: error.message
    });
  }
};
