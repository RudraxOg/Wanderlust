import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { UserDataContext } from '../context/User.Context';
import '../styles/ListingDetails.css';

const ListingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userData } = useContext(UserDataContext);
  const [listing, setListing] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingData, setBookingData] = useState({
    checkin: '',
    checkout: '',
    guests: '1'
  });
  const [submittingBooking, setSubmittingBooking] = useState(false);
  const [bookingMessage, setBookingMessage] = useState('');

  // Fetch single listing data
  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8080/api/listing/${id}`);
        
        if (!response.ok) {
          throw new Error('Listing not found');
        }
        
        const data = await response.json();
        setListing(data.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching listing:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchListing();
    }
  }, [id]);

  // Image navigation handlers
  const handleNextImage = () => {
    const images = [listing?.image1, listing?.image2, listing?.image3].filter(Boolean);
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    const images = [listing?.image1, listing?.image2, listing?.image3].filter(Boolean);
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Handle booking form input changes
  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle booking form submission
  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    
    // Check if user is authenticated
    if (!userData) {
      setBookingMessage({ type: 'error', text: 'Please login to make a booking' });
      setTimeout(() => navigate('/login'), 2000);
      return;
    }

    // Validate dates
    if (!bookingData.checkin || !bookingData.checkout) {
      setBookingMessage({ type: 'error', text: 'Please select check-in and check-out dates' });
      return;
    }

    const checkinDate = new Date(bookingData.checkin);
    const checkoutDate = new Date(bookingData.checkout);

    if (checkoutDate <= checkinDate) {
      setBookingMessage({ type: 'error', text: 'Check-out date must be after check-in date' });
      return;
    }

    try {
      setSubmittingBooking(true);
      setBookingMessage('');

      const response = await fetch('http://localhost:8080/api/bookings/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          listingId: id,
          checkin: bookingData.checkin,
          checkout: bookingData.checkout,
          guests: parseInt(bookingData.guests)
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setBookingMessage({ type: 'success', text: '✓ Booking confirmed! Check your bookings for details.' });
        // Reset form
        setBookingData({ checkin: '', checkout: '', guests: '1' });
        setTimeout(() => navigate('/my-bookings'), 2000);
      } else {
        setBookingMessage({ type: 'error', text: data.message || 'Failed to create booking' });
      }
    } catch (err) {
      console.error('Error creating booking:', err);
      setBookingMessage({ type: 'error', text: 'Error creating booking. Please try again.' });
    } finally {
      setSubmittingBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="listing-details-container">
        <div className="loading">Loading listing details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="listing-details-container">
        <div className="error">
          <p>Error: {error}</p>
          <button onClick={() => navigate('/')} className="btn-back">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="listing-details-container">
        <div className="error">
          <p>Listing not found</p>
          <button onClick={() => navigate('/')} className="btn-back">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const images = [listing.image1, listing.image2, listing.image3].filter(Boolean);
  const currentImage = images[currentImageIndex];

  return (
    <div className="listing-details-container">
      {/* Image Gallery */}
      <div className="listing-images-gallery">
        <div className="main-image-wrapper">
          <img src={currentImage} alt={listing.title} className="main-image" />
          
          {/* Navigation Arrows */}
          <button 
            className="nav-arrow prev-arrow"
            onClick={handlePrevImage}
            aria-label="Previous image"
          >
            ❮
          </button>
          <button 
            className="nav-arrow next-arrow"
            onClick={handleNextImage}
            aria-label="Next image"
          >
            ❯
          </button>
          
          {/* Image Counter */}
          <div className="image-counter">
            {currentImageIndex + 1} / {images.length}
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="thumbnail-strip">
          {images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`View ${idx + 1}`}
              className={`thumbnail ${idx === currentImageIndex ? 'active' : ''}`}
              onClick={() => setCurrentImageIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="listing-content-wrapper">
        {/* Left Side: Info */}
        <div className="listing-info">
          <div className="listing-header">
            <div className="title-actions">
              <h1 className="listing-title">{listing.title}</h1>
              {userData && listing.host?._id === userData._id && (
                <div className="owner-actions">
                  <button 
                    className="btn-edit"
                    onClick={() => navigate(`/listings/${id}/edit`)}
                    title="Edit this listing"
                  >
                    ✏️ Edit
                  </button>
                </div>
              )}
            </div>
            <p className="listing-location">
              <i className="fas fa-map-marker-alt"></i>
              {listing.city}, {listing.landMark}
            </p>
          </div>

          {/* Category Badge */}
          <div className="category-badge">{listing.category}</div>

          {/* Price Section */}
          <div className="price-section">
            <h2 className="price">₹{listing.rent.toLocaleString()}</h2>
            <p className="price-period">per month</p>
          </div>

          {/* Host Information */}
          <div className="host-section">
            <h3>Hosted by</h3>
            <div className="host-card">
              <div className="host-avatar">
                {listing.host?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="host-info">
                <p className="host-name">{listing.host?.name}</p>
                <p className="host-email">{listing.host?.email}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="description-section">
            <h3>About this property</h3>
            <p className="description-text">{listing.description}</p>
          </div>
        </div>

        {/* Right Side: Booking Card */}
        <div className="booking-card-section">
          <div className="reservation-card">
            <h2 className="card-heading">Reserve this property</h2>
            
            <form className="reservation-form" onSubmit={handleBookingSubmit}>
              <div className="form-group">
                <label htmlFor="checkin">CHECK-IN</label>
                <input 
                  type="date" 
                  id="checkin" 
                  name="checkin"
                  className="form-control"
                  value={bookingData.checkin}
                  onChange={handleBookingChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="checkout">CHECK-OUT</label>
                <input 
                  type="date" 
                  id="checkout" 
                  name="checkout"
                  className="form-control"
                  value={bookingData.checkout}
                  onChange={handleBookingChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="guests">GUESTS</label>
                <input 
                  type="number" 
                  id="guests" 
                  name="guests" 
                  className="form-control"
                  min="1" 
                  value={bookingData.guests}
                  onChange={handleBookingChange}
                  required 
                />
              </div>

              {/* Booking Message */}
              {bookingMessage && (
                <div className={`booking-message ${bookingMessage.type}`}>
                  {bookingMessage.text}
                </div>
              )}

              <button 
                type="submit" 
                className="reserve-btn"
                disabled={submittingBooking}
              >
                {submittingBooking ? 'Processing...' : 'Reserve Now'}
              </button>
            </form>

            <p className="disclaimer">You'll only be charged when you confirm.</p>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <button onClick={() => navigate('/')} className="btn-back-listing">
        ← Back to Listings
      </button>
    </div>
  );
};

export default ListingDetails;
