import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserDataContext } from '../context/User.Context';
import '../styles/MyBookings.css';

const MyBookings = () => {
  const navigate = useNavigate();
  const { userData } = useContext(UserDataContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch user's bookings
  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:8080/api/bookings/my-bookings', {
          credentials: 'include'
        });

        if (!response.ok) {
          throw new Error('Failed to fetch bookings');
        }

        const data = await response.json();
        setBookings(data.data || []);
      } catch (err) {
        console.error('Error fetching bookings:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (userData) {
      fetchMyBookings();
    }
  }, [userData]);

  // Cancel booking handler
  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/api/bookings/${bookingId}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (response.ok) {
        // Remove booking from state
        setBookings(prev => prev.filter(b => b._id !== bookingId));
        alert('Booking cancelled successfully');
      } else {
        alert('Failed to cancel booking');
      }
    } catch (err) {
      console.error('Error cancelling booking:', err);
      alert('Error cancelling booking');
    }
  };

  // Format date helper
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Calculate nights
  const calculateNights = (checkin, checkout) => {
    const start = new Date(checkin);
    const end = new Date(checkout);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  if (loading) {
    return (
      <div className="my-bookings-container">
        <div className="loading">Loading your bookings...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-bookings-container">
        <div className="error-message">
          <p>Error: {error}</p>
          <button onClick={() => navigate('/')} className="btn-back">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="my-bookings-container">
      <div className="bookings-header">
        <h1>My Bookings</h1>
        <p className="bookings-count">
          {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'}
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📅</div>
          <h2>No bookings yet</h2>
          <p>Start exploring and reserve your next property</p>
          <button onClick={() => navigate('/')} className="btn-explore">
            Explore Properties
          </button>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map(booking => (
            <div key={booking._id} className="booking-card">
              {/* Booking Image */}
              <div className="booking-image">
                <img 
                  src={booking.listing?.image1 || 'https://via.placeholder.com/200'} 
                  alt={booking.listing?.title}
                />
                <span className={`status-badge ${booking.status}`}>
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </span>
              </div>

              {/* Booking Details */}
              <div className="booking-details">
                <div className="listing-info">
                  <h3 className="listing-title">{booking.listing?.title}</h3>
                  <p className="listing-city">{booking.listing?.city}</p>
                </div>

                <div className="booking-dates">
                  <div className="date-group">
                    <span className="date-label">Check-in</span>
                    <span className="date-value">{formatDate(booking.checkin)}</span>
                  </div>
                  <span className="arrow">→</span>
                  <div className="date-group">
                    <span className="date-label">Check-out</span>
                    <span className="date-value">{formatDate(booking.checkout)}</span>
                  </div>
                </div>

                <div className="booking-info-row">
                  <div className="info-item">
                    <span className="info-label">Guests</span>
                    <span className="info-value">{booking.guests}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Nights</span>
                    <span className="info-value">{calculateNights(booking.checkin, booking.checkout)}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Total Price</span>
                    <span className="info-value">₹{booking.totalPrice.toLocaleString()}</span>
                  </div>
                </div>

                {booking.status === 'pending' && (
                  <button 
                    className="btn-cancel"
                    onClick={() => handleCancelBooking(booking._id)}
                  >
                    Cancel Booking
                  </button>
                )}

                {booking.status === 'confirmed' && (
                  <button 
                    className="btn-cancel"
                    onClick={() => handleCancelBooking(booking._id)}
                  >
                    Cancel Reservation
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Back Button */}
      <button onClick={() => navigate('/')} className="btn-back-bookings">
        ← Back to Home
      </button>
    </div>
  );
};

export default MyBookings;
