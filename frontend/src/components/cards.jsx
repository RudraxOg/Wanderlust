import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

function ListingCard({ listing }) {
  // FIXED: Added useNavigate hook to enable navigation to listing details
  // When user clicks a card, it will navigate to the listing page
  const navigate = useNavigate();

  // NEW: State to track which image is currently displayed (1, 2, or 3)
  const [currentImageIndex, setCurrentImageIndex] = useState(1);

  // HANDLER: Navigate to listing details page when card is clicked
  // This allows users to view the full listing information
  const handleCardClick = () => {
    // Navigate to listing details page and pass the listing ID as a URL parameter
    navigate(`/listing/${listing._id}`);
  };

  // NEW: Get the current image to display based on currentImageIndex
  const getCurrentImage = () => {
    switch(currentImageIndex) {
      case 1:
        return listing.image1 || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1000&auto=format&fit=crop';
      case 2:
        return listing.image2 || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1000&auto=format&fit=crop';
      case 3:
        return listing.image3 || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1000&auto=format&fit=crop';
      default:
        return listing.image1 || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1000&auto=format&fit=crop';
    }
  };

  // NEW: Navigate to previous image
  const handlePrevImage = (e) => {
    e.stopPropagation(); // Prevent card click when clicking arrows
    setCurrentImageIndex(prev => prev === 1 ? 3 : prev - 1);
  };

  // NEW: Navigate to next image
  const handleNextImage = (e) => {
    e.stopPropagation(); // Prevent card click when clicking arrows
    setCurrentImageIndex(prev => prev === 3 ? 1 : prev + 1);
  };

  return (
    // IMPROVED: Added onClick handler and better hover effects
    // Airbnb cards are clean and rely on good spacing rather than heavy borders/shadows
    <div 
      onClick={handleCardClick}
      className="flex flex-col gap-2 w-full cursor-pointer group transition-transform hover:scale-105 duration-300"
    >
      {/* Image Container - FIXED: Better image handling with fallback and swap arrows */}
      <div className="w-full aspect-square overflow-hidden rounded-xl bg-gray-200 shadow-sm group-hover:shadow-lg transition-shadow relative">
        <img 
          // Display current image based on imageIndex
          src={getCurrentImage()} 
          alt={listing.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        
        {/* NEW: Left Arrow Button - Positioned on left side middle */}
        <button
          onClick={handlePrevImage}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/70 hover:bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all opacity-0 group-hover:opacity-100"
          aria-label="Previous image"
        >
          <FaChevronLeft className="text-gray-800 text-sm" />
        </button>

        {/* NEW: Right Arrow Button - Positioned on right side middle */}
        <button
          onClick={handleNextImage}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/70 hover:bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all opacity-0 group-hover:opacity-100"
          aria-label="Next image"
        >
          <FaChevronRight className="text-gray-800 text-sm" />
        </button>

        {/* NEW: Image counter indicator - Shows which image out of 3 */}
        <div className="absolute bottom-2 right-2 bg-black/50 text-white px-2 py-1 rounded-full text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
          {currentImageIndex}/3
        </div>
      </div>
      
      {/* Text Content - IMPROVED: Better data display with null checks */}
      <div className="flex flex-col mt-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-semibold text-gray-900 text-md truncate flex-1">
            {listing.city || 'Unknown City'}, India
          </h3>
          {/* Star rating with Airbnb-style appearance */}
          <span className="text-sm flex items-center gap-1 flex-shrink-0">★ 4.9</span>
        </div>
        
        {/* Landmark or Category description */}
        <p className="text-gray-500 text-sm truncate">
          {listing.landMark || listing.category || 'No description'}
        </p>
        
        {/* Listing title */}
        <p className="text-gray-700 text-sm truncate font-medium">
          {listing.title || 'Beautiful Property'}
        </p>
        
        {/* Price per night - FIXED: Proper formatting */}
        <div className="mt-3 flex items-baseline gap-1">
          <span className="font-semibold text-gray-900 text-lg">
            ₹{listing.rent || 'N/A'}
          </span>
          <span className="text-gray-600 text-sm">night</span>
        </div>
      </div>
    </div>
  );
}

export default ListingCard;