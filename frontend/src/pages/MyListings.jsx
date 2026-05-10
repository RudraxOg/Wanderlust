import React, { useContext, useEffect } from 'react';
import Nav from '../components/Navbar'; // Adjusted path to match Navbar naming
import ListingCard from '../components/cards'; // Adjusted path to match component naming
import { ListingContext } from '../context/ListingContext';
import { UserDataContext } from '../context/User.Context';

function MyListings() {
  const { listingData, getMyListings } = useContext(ListingContext);
  const { userData } = useContext(UserDataContext);

  useEffect(() => {
    // Fetch only the current user's listings when this page loads
    getMyListings();
  }, []);

  // Display all listings from listingData (already filtered by backend)
  // The backend already returns only the current user's listings
  const myHomes = listingData;

  return (
    <div>
      <Nav />
      <div className='w-full mt-[280px] md:mt-[240px] lg:mt-[220px] px-6 sm:px-10 lg:px-20 pb-10'>
        <h1 className="text-3xl font-bold mb-8">My Listings</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 gap-y-10">
          {myHomes.length > 0 ? (
            myHomes.map((list) => (
              <ListingCard 
                key={list._id} 
                listing={list}
              />
            ))
          ) : (
            <div className="text-gray-500 text-lg mt-4 col-span-full">
              You haven't listed any homes yet! Click "List your home" to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyListings;
