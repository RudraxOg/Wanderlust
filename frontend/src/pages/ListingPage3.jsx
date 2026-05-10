import React, { useContext, useState } from 'react';
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import { ListingContext } from '../context/ListingContext.jsx';

function ListingPage3() {
  const navigate = useNavigate();
  
  const {
    title,
    description,
    frontEndImage1,
    frontEndImage2,
    frontEndImage3,
    rent,
    city,
    landmark,
    category,
    addListing // Use the centralized function from context
  } = useContext(ListingContext);

  const [isLoading, setIsLoading] = useState(false);

  // --- Backend Integration Function ---
  const handleSubmitListing = async () => {
    setIsLoading(true);
    try {
      const response = await addListing(); // Call the fixed context function

      if (response.status === 201) {
        alert('Listing published successfully!');
        navigate('/'); // Redirect to home
      }
    } catch (error) {
      alert(error.response?.data?.message || 'An error occurred connecting to the server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='w-full min-h-screen bg-white flex flex-col items-center py-8 relative overflow-x-hidden'>
      
      {/* Back Button */}
      <div 
        className='w-[50px] h-[50px] bg-[#ff0000] cursor-pointer absolute top-[2%] left-[5%] md:left-[10%] rounded-full flex items-center justify-center hover:bg-red-700 transition-colors z-10' 
        onClick={() => navigate("/listing/page2")}
      >
        <FaArrowLeftLong className='w-[20px] h-[20px] text-white' />
      </div>

      {/* Main Container */}
      <div className='w-[90%] md:w-[80%] max-w-[1200px] flex flex-col gap-[20px] mt-[60px] md:mt-[20px]'>
        
        {/* Top Location Header */}
        <div className='w-full flex items-start justify-start'>
          <h1 className='text-[20px] md:text-[25px] text-[#272727] uppercase text-ellipsis text-nowrap overflow-hidden'>
            In {landmark}, {city}/UP
          </h1>
        </div>

        {/* Responsive Image Gallery */}
        <div className='w-full flex flex-col md:flex-row h-auto md:h-[450px] gap-[5px]'>
          {/* Main Large Image */}
          <div className='w-full md:w-[65%] h-[250px] md:h-full overflow-hidden flex items-center justify-center bg-gray-100'>
            <img src={frontEndImage1 || 'https://via.placeholder.com/800x600?text=No+Image'} alt="Main View" className='w-full h-full object-cover' />
          </div>
          
          {/* Side Images */}
          <div className='w-full md:w-[35%] flex flex-row md:flex-col gap-[5px] h-[150px] md:h-full'>
            <div className='w-1/2 md:w-full md:h-1/2 overflow-hidden flex items-center justify-center bg-gray-100'>
              <img src={frontEndImage2 || 'https://via.placeholder.com/400x300?text=No+Image'} alt="Side View 1" className='w-full h-full object-cover' />
            </div>
            <div className='w-1/2 md:w-full md:h-1/2 overflow-hidden flex items-center justify-center bg-gray-100'>
              <img src={frontEndImage3 || 'https://via.placeholder.com/400x300?text=No+Image'} alt="Side View 2" className='w-full h-full object-cover' />
            </div>
          </div>
        </div>

        {/* Listing Details */}
        <div className='w-full flex flex-col gap-[10px] mt-[10px]'>
          <div className='text-[18px] md:text-[22px] font-medium text-[#272727] uppercase'>
            {title} {category} , {landmark}
          </div>
          <div className='text-[16px] md:text-[20px] text-gray-600 uppercase'>
            {description}
          </div>
          <div className='text-[18px] md:text-[22px] font-semibold text-[#272727]'>
            Rs.{rent}/day
          </div>
        </div>

        {/* Submit Button */}
        <div className='w-full flex items-start mt-[10px] pb-[40px]'>
          <button 
            onClick={handleSubmitListing}
            disabled={isLoading}
            className='bg-[#ff0000] text-white text-[16px] md:text-[18px] px-[40px] py-[12px] md:px-[60px] rounded-[6px] hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {isLoading ? 'Adding...' : 'Add Listing'}
          </button>
        </div>

      </div>
    </div>
  );
}

export default ListingPage3;