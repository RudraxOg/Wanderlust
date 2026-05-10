import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// Context Imports
import { AuthDataContext } from "../context/AuthContext";
import { UserDataContext } from "../context/User.Context";
import { ListingContext } from "../context/ListingContext";

// Asset & Icon Imports
import logo from '../assets/logo.png'; 
import { FiSearch } from "react-icons/fi";
import { GiHamburgerMenu, GiFamilyHouse, GiWoodCabin } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { MdWhatshot, MdBedroomParent, MdOutlinePool } from "react-icons/md";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { IoBedOutline } from "react-icons/io5";
import { FaTreeCity } from "react-icons/fa6";
import { BiBuildingHouse } from "react-icons/bi";

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  
  // Pulling Contexts
  const { serverUrl } = useContext(AuthDataContext);
  const { userData } = useContext(UserDataContext);
  const { listingData, setListingData, getListing, activeCategory, setActiveCategory } = useContext(ListingContext);

  // Logout Function
  const handleLogout = async () => {
    try {
      await axios.post(`${serverUrl}/api/auth/logout`, {}, {
        withCredentials: true 
      });
      // Reload page to trigger UserContext's getCurrentUser again
      window.location.href = '/login';
    } catch (error) {
      console.error("Logout Failed:", error.response?.data || error.message);
      alert("Failed to log out. Please try again.");
    }
  };

  // Category Filter Function
  const handleCategory = async (category) => {
    setActiveCategory(category); 

    if (category === "Trending") {
      getListing(); 
    } else {
      try {
        let result = await axios.get(serverUrl + "/api/listing/get", { withCredentials: true });
        let freshData = result.data;
        setListingData(freshData.filter((list) => list.category === category));
      } catch (error) {
        console.error("Error filtering categories:", error);
      }
    }
  };

  const categories = [
    { label: 'Trending', icon: <MdWhatshot size={28} /> },
    { label: 'Villa', icon: <GiFamilyHouse size={28} /> },
    { label: 'Farm House', icon: <FaTreeCity size={28} /> },
    { label: 'Pool House', icon: <MdOutlinePool size={28} /> },
    { label: 'Rooms', icon: <MdBedroomParent size={28} /> },
    { label: 'Flat', icon: <BiBuildingHouse size={28} /> },
    { label: 'PG', icon: <IoBedOutline size={28} /> },
    { label: 'Cabins', icon: <GiWoodCabin size={28} /> },
    { label: 'Shops', icon: <SiHomeassistantcommunitystore size={28} /> },
  ];

  return (
    <div className="w-full border-b bg-white fixed top-0 z-50">
      {/* Top Navbar Section - Added flex-wrap so the search bar can drop to a new line on mobile */}
      <div className="flex flex-wrap md:flex-nowrap items-center justify-between px-4 py-4 md:px-10 lg:px-20 border-b gap-4 md:gap-0">
        
        {/* 1. Enlarged Logo (Takes up left side on mobile) */}
        <div className="flex items-center justify-start cursor-pointer w-1/2 md:w-auto md:flex-1" onClick={() => navigate('/')}>
          <img src={logo} alt="Airbnb Logo" className="h-10 md:h-16 object-contain" />
        </div>

        {/* 3. Right Menu Area (Moved up in flex order for mobile) - This ensures the Profile menu stays next to the Logo on the top row! */}
        <div className="flex items-center justify-end gap-2 relative w-1/2 md:w-auto md:flex-1 md:order-last">
          
          <div 
            onClick={() => navigate('/listing/page1')}
            className="hidden md:block text-sm font-bold text-gray-800 py-2 px-4 rounded-full hover:bg-gray-100 cursor-pointer transition"
          >
            List your home
          </div>

          <div className="relative">
            <div 
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 border border-gray-300 rounded-full p-2 md:py-1 md:px-2 cursor-pointer hover:shadow-md transition bg-white"
            >
              <GiHamburgerMenu size={18} className="text-gray-600 ml-1" />
              
              {/* Dynamic Avatar Logic */}
              {userData && userData.name ? (
                <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {userData.name.charAt(0).toUpperCase()}
                </div>
              ) : (
                <CgProfile size={32} className="text-gray-500" />
              )}
            </div>

            {/* Dropdown Menu */}
            {isOpen && (
              <div className="absolute right-0 top-14 w-[240px] bg-white border border-gray-200 rounded-xl shadow-lg flex flex-col py-2 z-50 text-sm overflow-hidden">
                
                {!userData ? (
                  <>
                    <div onClick={() => { navigate('/login'); setIsOpen(false); }} className="px-4 py-3 hover:bg-gray-100 cursor-pointer font-bold text-gray-900">
                      Login
                    </div>
                    <div onClick={() => { navigate('/signup'); setIsOpen(false); }} className="px-4 py-3 hover:bg-gray-100 cursor-pointer text-gray-600">
                      Sign up
                    </div>
                  </>
                ) : (
                  <>
                    <div onClick={handleLogout} className="px-4 py-3 hover:bg-gray-100 cursor-pointer text-gray-800">
                      Logout
                    </div>
                    
                    <hr className="my-1 border-gray-200" />
                    
                    <div onClick={() => { navigate('/listing/page1'); setIsOpen(false); }} className="px-4 py-3 hover:bg-gray-100 cursor-pointer text-gray-800 md:hidden">
                      List your Home
                    </div>
                    
                    <div onClick={() => { navigate('/my-listings'); setIsOpen(false); }} className="px-4 py-3 hover:bg-gray-100 cursor-pointer text-gray-800">
                      My Listing
                    </div>
                    
                    <div onClick={() => { navigate('/my-bookings'); setIsOpen(false); }} className="px-4 py-3 hover:bg-gray-100 cursor-pointer text-gray-800">
                      My Bookings
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 2. Responsive Search Bar (Drops to bottom row on mobile) */}
        <div className="flex-initial flex items-center border rounded-full py-2 px-3 md:px-4 shadow-sm hover:shadow-md transition duration-300 cursor-pointer w-full md:w-auto order-last md:order-none mx-auto">
          <div className="text-sm font-semibold px-4 sm:hidden text-gray-600 flex-grow text-center">
            Start your search
          </div>
          <div className="hidden sm:flex items-center divide-x text-sm">
            <div className="font-semibold px-4 text-gray-800">Any Where</div>
            <div className="font-semibold px-4 text-gray-800">Any Location</div>
            <div className="px-4 text-gray-500">Any City</div>
          </div>
          <div className="bg-[#ff385c] text-white p-2 md:p-2.5 rounded-full ml-2">
            <FiSearch size={14} className="stroke-[3]" />
          </div>
        </div>

      </div>

      {/* 4. SWAPPABLE Categories Row - Added snap-x, snap-mandatory, and snap-center to make swiping smooth! */}
      <div className="flex items-center justify-start md:justify-center gap-6 sm:gap-8 md:gap-10 overflow-x-auto snap-x snap-mandatory pt-5 pb-4 px-4 md:px-10 no-scrollbar w-full">
        {categories.map((item, index) => (
          <div 
            key={index} 
            onClick={() => handleCategory(item.label)}
            className={`flex flex-col items-center gap-2 cursor-pointer pb-2 min-w-max transition duration-200 shrink-0 border-b-2 snap-center
              ${activeCategory === item.label 
                ? 'text-black border-black font-semibold' 
                : 'text-gray-500 border-transparent hover:text-black hover:border-gray-300'
              }`}
          >
            {item.icon}
            <span className="text-xs sm:text-sm">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Nav;