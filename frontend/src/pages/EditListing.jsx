import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthDataContext } from '../context/AuthContext.jsx';
import './EditListing.css';

export default function EditListing() {
  const { id } = useParams(); // Get listing ID from URL
  const navigate = useNavigate();
  const { serverUrl, user } = useContext(AuthDataContext);

  // State management for form inputs
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    rent: '',
    city: '',
    landMark: '',
    category: ''
  });

  // State for images (file inputs)
  const [imageFiles, setImageFiles] = useState({
    image1: null,
    image2: null,
    image3: null
  });

  // State for existing images (to show previews)
  const [existingImages, setExistingImages] = useState({
    image1: '',
    image2: '',
    image3: ''
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Categories list matching your backend
  const categories = ['Trending', 'Villa', 'Farm House', 'Pool House', 'Rooms', 'Flat', 'PG', 'Cabins', 'Shops'];

  // STEP 1: Fetch the existing listing data when component mounts
  useEffect(() => {
    const fetchListing = async () => {
      try {
        const response = await axios.get(`${serverUrl}/api/listing/${id}`);
        const listing = response.data.data;

        // Populate form with existing data
        setFormData({
          title: listing.title,
          description: listing.description,
          rent: listing.rent,
          city: listing.city,
          landMark: listing.landMark,
          category: listing.category
        });

        // Store existing images for preview
        setExistingImages({
          image1: listing.image1,
          image2: listing.image2,
          image3: listing.image3
        });

        setLoading(false);
      } catch (err) {
        console.error('Error fetching listing:', err);
        setError('Failed to load listing. Redirecting...');
        setTimeout(() => navigate('/'), 2000);
      }
    };

    fetchListing();
  }, [id, serverUrl, navigate]);

  // STEP 2: Handle text input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // STEP 3: Handle file input changes
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (files[0]) {
      setImageFiles(prev => ({
        ...prev,
        [name]: files[0]
      }));
    }
  };

  // STEP 4: Handle form submission (UPDATE)
  const handleUpdate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      // Create FormData to handle both text and file data
      const data = new FormData();

      // Add text fields
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('rent', formData.rent);
      data.append('city', formData.city);
      data.append('landMark', formData.landMark);
      data.append('category', formData.category);

      // Add only the images that were changed
      if (imageFiles.image1) {
        data.append('image1', imageFiles.image1);
      }
      if (imageFiles.image2) {
        data.append('image2', imageFiles.image2);
      }
      if (imageFiles.image3) {
        data.append('image3', imageFiles.image3);
      }

      // Send PUT request to backend
      const response = await axios.put(
        `${serverUrl}/api/listing/${id}`,
        data,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
          withCredentials: true
        }
      );

      if (response.data.success) {
        alert('Listing updated successfully!');
        navigate(`/listing/${id}`); // Redirect to the updated listing page
      }
    } catch (err) {
      console.error('Error updating listing:', err);
      setError(err.response?.data?.message || 'Failed to update listing. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // STEP 5: Handle deletion
  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this listing? This action cannot be undone.')) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await axios.delete(
        `${serverUrl}/api/listing/${id}`,
        { withCredentials: true }
      );

      if (response.data.success) {
        alert('Listing deleted successfully!');
        navigate('/'); // Redirect to home page
      }
    } catch (err) {
      console.error('Error deleting listing:', err);
      setError(err.response?.data?.message || 'Failed to delete listing. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="edit-loading">Loading listing details...</div>;
  }

  return (
    <div className="edit-listing-container">
      <div className="edit-form-wrapper">
        <h1 className="edit-title">Edit Your Listing</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleUpdate} className="edit-form">
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              placeholder="e.g., Cozy Apartment in Downtown"
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              placeholder="Describe your property..."
              rows="5"
            />
          </div>

          {/* Rent */}
          <div className="form-group">
            <label htmlFor="rent">Monthly Rent (₹)</label>
            <input
              type="number"
              id="rent"
              name="rent"
              value={formData.rent}
              onChange={handleInputChange}
              required
              placeholder="10000"
            />
          </div>

          {/* City */}
          <div className="form-group">
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              required
              placeholder="Mumbai"
            />
          </div>

          {/* Landmark */}
          <div className="form-group">
            <label htmlFor="landMark">Landmark</label>
            <input
              type="text"
              id="landMark"
              name="landMark"
              value={formData.landMark}
              onChange={handleInputChange}
              required
              placeholder="Near Times Square"
            />
          </div>

          {/* Category */}
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
            >
              <option value="">Select a category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Image 1 */}
          <div className="form-group">
            <label htmlFor="image1">Image 1</label>
            {existingImages.image1 && (
              <div className="image-preview">
                <img src={existingImages.image1} alt="Current Image 1" />
                <p className="preview-label">Current Image</p>
              </div>
            )}
            <input
              type="file"
              id="image1"
              name="image1"
              onChange={handleFileChange}
              accept="image/*"
            />
            {imageFiles.image1 && <p className="file-selected">New image selected: {imageFiles.image1.name}</p>}
          </div>

          {/* Image 2 */}
          <div className="form-group">
            <label htmlFor="image2">Image 2</label>
            {existingImages.image2 && (
              <div className="image-preview">
                <img src={existingImages.image2} alt="Current Image 2" />
                <p className="preview-label">Current Image</p>
              </div>
            )}
            <input
              type="file"
              id="image2"
              name="image2"
              onChange={handleFileChange}
              accept="image/*"
            />
            {imageFiles.image2 && <p className="file-selected">New image selected: {imageFiles.image2.name}</p>}
          </div>

          {/* Image 3 */}
          <div className="form-group">
            <label htmlFor="image3">Image 3</label>
            {existingImages.image3 && (
              <div className="image-preview">
                <img src={existingImages.image3} alt="Current Image 3" />
                <p className="preview-label">Current Image</p>
              </div>
            )}
            <input
              type="file"
              id="image3"
              name="image3"
              onChange={handleFileChange}
              accept="image/*"
            />
            {imageFiles.image3 && <p className="file-selected">New image selected: {imageFiles.image3.name}</p>}
          </div>

          {/* Action Buttons */}
          <div className="button-group">
            <button
              type="submit"
              className="btn btn-update"
              disabled={submitting}
            >
              {submitting ? 'Updating...' : 'Update Listing'}
            </button>

            <button
              type="button"
              className="btn btn-delete"
              onClick={handleDelete}
              disabled={submitting}
            >
              {submitting ? 'Deleting...' : 'Delete Listing'}
            </button>

            <button
              type="button"
              className="btn btn-cancel"
              onClick={() => navigate(`/listing/${id}`)}
              disabled={submitting}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
