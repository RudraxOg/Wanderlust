import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Nav from '../components/Navbar'; // Adjusted path
import { ListingContext } from '../context/ListingContext';

function AddListing() {
  const navigate = useNavigate();
  
  // Pull EVERYTHING from your ListingContext
  const { 
    title, setTitle, description, setDescription, rent, setRent, 
    city, setCity, landmark, setLandmark, category, setCategory,
    setBackEndImage1, setFrontEndImage1, frontEndImage1,
    addListing 
  } = useContext(ListingContext);

  // Handle Image Upload and Preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBackEndImage1(file); // Save actual file for Cloudinary
      setFrontEndImage1(URL.createObjectURL(file)); // Create preview URL for the UI
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addListing(); // Calls the function from your context
      alert("Listing added successfully!");
      navigate('/my-listings'); // Send them to their listings page after success
    } catch (error) {
      alert("Failed to add listing. Check console for details.");
    }
  };

  return (
    <div>
      <Nav />
      <div className="max-w-2xl mx-auto mt-[200px] md:mt-[150px] p-6 bg-white shadow-lg rounded-xl mb-10">
        <h1 className="text-3xl font-bold mb-6 text-[#ff385c]">List your home</h1>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Title & Category - FIXED: grid-cols-1 on mobile, md:grid-cols-2 on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Listing Title" required
              value={title} onChange={(e) => setTitle(e.target.value)}
              className="border p-3 rounded-lg w-full" />
            <select required value={category} onChange={(e) => setCategory(e.target.value)}
              className="border p-3 rounded-lg w-full bg-white">
              <option value="" disabled>Select Category</option>
              <option value="Villa">Villa</option>
              <option value="Pool House">Pool House</option>
              <option value="Rooms">Rooms</option>
              <option value="Farm House">Farm House</option>
              <option value="Flat">Flat</option>
              <option value="PG">PG</option>
              <option value="Cabins">Cabins</option>
              <option value="Shops">Shops</option>
            </select>
          </div>

          {/* Description */}
          <textarea placeholder="Description" required rows="4"
            value={description} onChange={(e) => setDescription(e.target.value)}
            className="border p-3 rounded-lg w-full" />

          {/* Location & Rent - FIXED: grid-cols-1 on mobile, md:grid-cols-3 on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input type="text" placeholder="City" required
              value={city} onChange={(e) => setCity(e.target.value)}
              className="border p-3 rounded-lg w-full" />
            <input type="text" placeholder="Landmark" required
              value={landmark} onChange={(e) => setLandmark(e.target.value)}
              className="border p-3 rounded-lg w-full" />
            <input type="number" placeholder="Rent/Night (₹)" required
              value={rent} onChange={(e) => setRent(e.target.value)}
              className="border p-3 rounded-lg w-full" />
          </div>

          {/* Image Upload */}
          <div className="border-2 border-dashed border-gray-300 p-6 rounded-lg text-center mt-2">
            <label className="cursor-pointer font-semibold text-[#ff385c]">
              Upload Main Image
              <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            </label>
            {frontEndImage1 && (
              <img src={frontEndImage1} alt="Preview" className="mt-4 h-40 mx-auto rounded-lg object-cover" />
            )}
          </div>

          <button type="submit" className="bg-[#ff385c] text-white font-bold py-3 rounded-lg mt-4 hover:bg-rose-600 transition">
            Create Listing
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddListing;
