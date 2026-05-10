import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from "react-icons/fa";
// Import your context here to save the data as the user types
import { ListingContext } from '../context/ListingContext'; 

function ListingPage1() {
  // CONCEPT: useNavigate is a React Router hook used to programmatically move between pages.
  const navigate = useNavigate();

  // CONCEPT: Destructure the state and setter functions from our Context.
  // Make sure to include the backEnd setters so we can store the actual file objects.
  const {
    title, setTitle,
    description, setDescription,
    setFrontEndImage1, setFrontEndImage2, setFrontEndImage3,
    setBackEndImage1, setBackEndImage2, setBackEndImage3,
    rent, setRent,
    city, setCity,
    landmark, setLandmark
  } = useContext(ListingContext);

  // Form submission handler. Routes the user to page 2.
  const handleNext = (e) => {
    e.preventDefault();
    navigate('/listing/page2'); 
  };

  // --- IMAGE UPLOAD HANDLERS ---
  // These capture the file, save it for the backend, and create a URL string for the frontend preview.
  const handleImage1 = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBackEndImage1(file);
      setFrontEndImage1(URL.createObjectURL(file));
    }
  };

  const handleImage2 = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBackEndImage2(file);
      setFrontEndImage2(URL.createObjectURL(file));
    }
  };

  const handleImage3 = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBackEndImage3(file);
      setFrontEndImage3(URL.createObjectURL(file));
    }
  };

  return (
    // CONCEPT (CSS): Container
    // min-h-screen: Ensures the background covers at least the full viewport height.
    <div className='min-h-screen w-full bg-gray-50 flex flex-col items-center py-20 relative'>
      
      {/* --- TOP NAVIGATION BUTTONS --- */}
      <button 
        onClick={() => navigate("/")}
        className='absolute top-6 left-6 w-12 h-12 bg-red-600 hover:bg-red-700 transition-colors cursor-pointer rounded-full flex items-center justify-center shadow-md'
        aria-label="Go Home"
      >
        <FaArrowLeft className='text-white text-xl' />
      </button>

      <button className='absolute top-6 right-6 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-full shadow-md transition-colors'>
        SetUp Your Home
      </button>

      {/* --- MAIN FORM --- */}
      <form 
        onSubmit={handleNext} 
        className='w-[90%] max-w-2xl bg-white shadow-xl rounded-2xl p-8 flex flex-col gap-6'
      >
        <h1 className='text-3xl font-bold text-gray-800 mb-4 border-b pb-2'>Add New Listing</h1>

        {/* Text Input: Title */}
        <div className='flex flex-col gap-2'>
          <label htmlFor="title" className='text-lg font-medium text-gray-700'>Title</label>
          <input 
            type="text" 
            id='title' 
            value={title || ''}
            onChange={(e) => setTitle(e.target.value)}
            className='w-full h-12 border-2 border-gray-300 rounded-lg text-base px-4 focus:outline-none focus:border-red-500 transition-colors' 
            required 
            placeholder="E.g., Beautiful Villa in the Suburbs"
          />
        </div>

        {/* Text Input: Description */}
        <div className='flex flex-col gap-2'>
          <label htmlFor="des" className='text-lg font-medium text-gray-700'>Description</label>
          <textarea 
            id='des' 
            value={description || ''}
            onChange={(e) => setDescription(e.target.value)}
            className='w-full border-2 border-gray-300 rounded-lg text-base p-4 focus:outline-none focus:border-red-500 transition-colors resize-y min-h-[100px]' 
            required 
            placeholder="Describe your property..."
          />
        </div>

        {/* File Input: Image 1 */}
        <div className='flex flex-col gap-2'>
          <label htmlFor="image1" className='text-lg font-medium text-gray-700'>Image 1 (Main)</label>
          <input 
            type="file" 
            id='image1'
            accept="image/*"
            onChange={handleImage1} 
            className='w-full h-12 border-2 border-gray-300 rounded-lg px-2 py-2 text-gray-600 focus:outline-none cursor-pointer' 
            required 
          />
        </div>

        {/* File Input: Image 2 */}
        <div className='flex flex-col gap-2'>
          <label htmlFor="image2" className='text-lg font-medium text-gray-700'>Image 2</label>
          <input 
            type="file" 
            id='image2'
            accept="image/*"
            onChange={handleImage2} 
            className='w-full h-12 border-2 border-gray-300 rounded-lg px-2 py-2 text-gray-600 focus:outline-none cursor-pointer' 
          />
        </div>

        {/* File Input: Image 3 */}
        <div className='flex flex-col gap-2'>
          <label htmlFor="image3" className='text-lg font-medium text-gray-700'>Image 3</label>
          <input 
            type="file" 
            id='image3'
            accept="image/*"
            onChange={handleImage3} 
            className='w-full h-12 border-2 border-gray-300 rounded-lg px-2 py-2 text-gray-600 focus:outline-none cursor-pointer' 
          />
        </div>

        {/* Text Input: Rent */}
        <div className='flex flex-col gap-2'>
          <label htmlFor="rent" className='text-lg font-medium text-gray-700'>Rent (per month)</label>
          <input 
            type="number" 
            id='rent' 
            value={rent || ''}
            onChange={(e) => setRent(e.target.value)}
            className='w-full h-12 border-2 border-gray-300 rounded-lg text-base px-4 focus:outline-none focus:border-red-500 transition-colors' 
            required 
            placeholder="₹"
          />
        </div>

        {/* Text Input: City */}
        <div className='flex flex-col gap-2'>
          <label htmlFor="city" className='text-lg font-medium text-gray-700'>City</label>
          <input 
            type="text" 
            id='city' 
            value={city || ''}
            onChange={(e) => setCity(e.target.value)}
            className='w-full h-12 border-2 border-gray-300 rounded-lg text-base px-4 focus:outline-none focus:border-red-500 transition-colors' 
            required 
          />
        </div>

        {/* Text Input: Landmark */}
        <div className='flex flex-col gap-2'>
          <label htmlFor="landmark" className='text-lg font-medium text-gray-700'>Landmark</label>
          <input 
            type="text" 
            id='landmark' 
            value={landmark || ''}
            onChange={(e) => setLandmark(e.target.value)}
            className='w-full h-12 border-2 border-gray-300 rounded-lg text-base px-4 focus:outline-none focus:border-red-500 transition-colors' 
            required 
          />
        </div>

        {/* Submit / Next Button */}
        <button 
          type="submit" 
          className='mt-4 bg-red-600 hover:bg-red-700 text-white text-lg font-semibold px-12 py-3 rounded-lg transition-colors self-center w-full md:w-auto'
        >
          Next
        </button>

      </form>
    </div>
  );
}

export default ListingPage1;