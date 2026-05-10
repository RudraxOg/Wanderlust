import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ListingContext } from '../context/ListingContext';

// Importing standard icons that match your design
import { FaArrowLeft } from "react-icons/fa";
import { MdOutlineVilla, MdOutlineNaturePeople, MdPool, MdOutlineMeetingRoom, MdOutlineApartment, MdCabin, MdStorefront } from "react-icons/md";
import { IoBedOutline } from "react-icons/io5";

function ListingPage2() {
  const navigate = useNavigate();
  
  // CONCEPT: Extract exactly what we need for this page from the Context.
  // We need the category state to track selection, and addListing to submit the data.
  const { category, setCategory } = useContext(ListingContext);

  // An array of objects to dynamically render our category cards. 
  // This is much cleaner than copying and pasting the card HTML 8 times!
  const categories = [
    { label: "Villa", icon: <MdOutlineVilla size={36} /> },
    { label: "Farm House", icon: <MdOutlineNaturePeople size={36} /> },
    { label: "Pool House", icon: <MdPool size={36} /> },
    { label: "Rooms", icon: <MdOutlineMeetingRoom size={36} /> },
    { label: "Flat", icon: <MdOutlineApartment size={36} /> },
    { label: "PG", icon: <IoBedOutline size={36} /> },
    { label: "Cabin", icon: <MdCabin size={36} /> },
    { label: "Shops", icon: <MdStorefront size={36} /> },
  ];

  const handleNext = () => {
    // Basic validation to ensure they actually picked something
    if (!category) {
      alert("Please select a category before continuing.");
      return;
    }
    
    navigate('/listing/page3');
  };

  return (
    <div className='min-h-screen w-full bg-gray-50 flex flex-col items-center py-24 relative'>
      
      {/* --- TOP NAVIGATION --- */}
      
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)} // navigate(-1) acts like the browser back button
        className='absolute top-6 left-6 w-12 h-12 bg-red-600 hover:bg-red-700 transition-colors cursor-pointer rounded-full flex items-center justify-center shadow-md'
      >
        <FaArrowLeft className='text-white text-xl' />
      </button>

      {/* Top Right Label */}
      <div className='absolute top-6 right-6 bg-red-500 text-white font-medium py-2 px-6 rounded-full shadow-sm'>
        Set Your Category
      </div>


      {/* --- MAIN CONTENT --- */}
      
      <div className='w-[90%] max-w-3xl flex flex-col items-center'>
        <h1 className='text-3xl md:text-4xl font-semibold text-gray-800 mb-12 text-center'>
          Which of these best describes your place?
        </h1>

        {/* CONCEPT (CSS): The Grid
            grid-cols-2: Shows 2 cards per row on mobile.
            md:grid-cols-3: Shows 3 cards per row on medium screens and larger.
            gap-6: Puts a nice, even space between all cards. */}
        <div className='grid grid-cols-2 md:grid-cols-3 gap-6 w-full mb-16'>
          {categories.map((item) => {
            // Check if the current card is the one the user has selected
            const isSelected = category === item.label;

            return (
              <div 
                key={item.label}
                onClick={() => setCategory(item.label)}
                // CONCEPT (CSS): Conditional classes based on 'isSelected'
                // If selected, give it a red border and light red background.
                // If not, give it a standard gray border that highlights slightly on hover.
                className={`flex flex-col items-center justify-center p-8 rounded-xl cursor-pointer border-2 transition-all duration-200 shadow-sm
                  ${isSelected 
                    ? 'border-red-600 bg-red-50 text-red-600' 
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:shadow-md'
                  }`}
              >
                <div className='mb-3'>
                  {item.icon}
                </div>
                <span className='text-lg font-medium'>{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* --- SUBMIT BUTTON --- */}
        {/* Placed at the bottom right of the container, matching your screenshot structure */}
        <div className='w-full flex justify-end'>
          <button 
            onClick={handleNext}
            className='bg-red-600 hover:bg-red-700 text-white text-lg font-semibold px-12 py-3 rounded-lg shadow-md transition-colors'
          >
            Next
          </button>
        </div>
        
      </div>
    </div>
  );
}

export default ListingPage2;