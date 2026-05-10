import React, { useContext, useEffect } from 'react';
import Navbar from '../components/Navbar.jsx';
import '../components/Navbar.css';
import { ListingContext } from '../context/ListingContext.jsx';
import ListingCard from '../components/cards.jsx';

function Home() {
  // FIXED: Get listingData, getListing, and activeCategory from ListingContext
  // listingData: Array of all listings from database
  // getListing: Function to fetch all listings
  // activeCategory: Currently selected category for dynamic loading message
  const { listingData, getListing, activeCategory } = useContext(ListingContext);

  // CATEGORY TO LOADING MESSAGE MAPPING
  // Maps category names to their corresponding loading messages
  const categoryLoadingMessages = {
    "Trending": "Loading Wanderlust listings...",
    "Villa": "Loading Villa listings...",
    "Farmhouse": "Loading Farmhouse listings...",
    "Beach": "Loading Beach listings...",
    "Mountain": "Loading Mountain listings...",
    "City": "Loading City listings...",
    "Resort": "Loading Resort listings...",
    "Cabin": "Loading Cabin listings..."
  };

  // Get the appropriate loading message based on activeCategory
  // Default to "Loading listings..." if category not found in mapping
  const loadingMessage = categoryLoadingMessages[activeCategory] || "Loading listings...";

  // FETCH LISTINGS ON PAGE LOAD
  // This useEffect runs once when the Home component mounts
  useEffect(() => {
    getListing(); // Fetch all listings from the backend
  }, []);

  return (
    <div>
      <Navbar />
      {/* FIXED: Replaced flex with responsive CSS Grid */}
      <div className='w-full mt-[220px] md:mt-[180px] px-6 sm:px-10 lg:px-20 pb-10'>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 gap-y-10">
          {/* CONDITIONAL RENDERING: Show cards if listings exist, otherwise show dynamic loading message */}
          {listingData && listingData.length > 0 ? (
            listingData.map((listing) => (
              // FIXED: Pass complete listing object to ListingCard component
              // key is required by React for list rendering
              <ListingCard 
                key={listing._id}
                listing={listing}
              />
            ))
          ) : (
            // FALLBACK: Show dynamic loading message based on active category
            <p className="text-gray-500 text-xl font-semibold mt-10 col-span-full text-center">
              {loadingMessage}
            </p>
          )}
        </div>

      </div>
    </div>
  );
}

export default Home;