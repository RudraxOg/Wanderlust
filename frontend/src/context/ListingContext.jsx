import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

// FIXED: Import AuthDataContext to access the serverUrl
// This allows the listing context to communicate with the backend API
import { AuthDataContext } from './AuthContext'; 

export const ListingContext = createContext();

const ListingProvider = ({ children }) => {
    // GET SERVER URL FROM AUTHCONTEXT
    // This allows the listing context to communicate with the backend API
    // The serverUrl is defined in AuthContext and is typically "http://localhost:8080"
    let { serverUrl } = useContext(AuthDataContext);  

    // TEXT DATA STATE MANAGEMENT
    // These state variables store the text input values from the form
    let [title, setTitle] = useState("");
    let [description, setDescription] = useState("");
    let [rent, setRent] = useState("");
    let [city, setCity] = useState("");
    let [landmark, setLandmark] = useState("");
    let [category, setCategory] = useState("");

    // NEW: Added listingData state to store fetched listings (initialized as an empty array)
    let [listingData, setListingData] = useState([]);

    // FIXED: Corrected the missing brackets/parentheses and updated it to save the fetched data into state
    const getListing = async () => {
        try {
            let result = await axios.get(serverUrl + "/api/listing/get", { withCredentials: true });
            setListingData(result.data); // Store the fetched data in our new state
        } catch (error) {
            console.error("Error fetching listings:", error);
        }
    };

    // NEW: Get only the current user's listings (for MyListings page)
    const getMyListings = async () => {
        try {
            let result = await axios.get(serverUrl + "/api/listing/my-listings", { withCredentials: true });
            setListingData(result.data.data); // Store only user's listings in state
        } catch (error) {
            console.error("Error fetching your listings:", error);
        }
    };
    
    // FIXED: Replaced the accidental useContext paste with the actual useState declaration!
    // NEW: State to share the currently selected category between Nav and Home
    let [activeCategory, setActiveCategory] = useState("Trending");

    // FIXED: Moved useEffect INSIDE the component and fixed the broken syntax
    useEffect(() => {
        // This will fetch the listings as soon as the ListingProvider is mounted
        // You can remove this if you want to fetch listings on demand instead
        getListing();
    }, []); // Empty dependency array means this runs exactly once when the app loads

    // IMAGE DATA STATE MANAGEMENT
    // frontEndImage: Preview URLs shown to user in the UI (Data URLs from FileReader)
    // backEndImage: Actual File objects sent to the backend/Cloudinary
    let [frontEndImage1, setFrontEndImage1] = useState(null); // Preview URL
    let [frontEndImage2, setFrontEndImage2] = useState(null); // Preview URL
    let [frontEndImage3, setFrontEndImage3] = useState(null); // Preview URL
    let [backEndImage1, setBackEndImage1] = useState(null);   // Actual File object
    let [backEndImage2, setBackEndImage2] = useState(null);   // Actual File object
    let [backEndImage3, setBackEndImage3] = useState(null);   // Actual File object

    // FUNCTION: ADD NEW LISTING
    // This function sends the form data to the backend to create a new listing
    const addListing = async () => {
        try {
            // STEP 1: CREATE FORMDATA OBJECT
            // FormData is required for sending files to the backend
            // Regular JSON cannot send File objects
            let formData = new FormData();
            
            // STEP 2: APPEND TEXT FIELDS
            // Add all text data to the FormData object
            formData.append("title", title);
            formData.append("description", description);
            formData.append("rent", rent);
            formData.append("city", city);    
            formData.append("landMark", landmark); // FIXED: Changed "landmark" to "landMark" to match backend schema
            formData.append("category", category);
            
            // STEP 3: APPEND IMAGE FILES
            // FIXED: Append the File objects, NOT the preview URLs
            // Preview URLs (frontEndImage1, etc.) are just for showing in the UI
            // The backend needs the actual File objects (backEndImage1, etc.)
            if (backEndImage1) {
                formData.append("image1", backEndImage1);
            }
            if (backEndImage2) {
                formData.append("image2", backEndImage2);
            }
            if (backEndImage3) {
                formData.append("image3", backEndImage3);
            }
             
            // STEP 4: SEND POST REQUEST TO BACKEND
            // withCredentials: true ensures cookies (JWT token) are sent with the request
            // The backend isAuth middleware needs this token to verify the user
            const result = await axios.post(`${serverUrl}/api/listing/add`, formData, { withCredentials: true });
            
            // STEP 5: LOG SUCCESS AND RETURN
            console.log("✅ Successfully added listing:", result.data);
            return result; // Return result for the caller to handle (e.g., redirect to home)
            
        } catch (error) {
            // ERROR HANDLING: Log detailed error information
            console.error("❌ Error adding listing from frontend:", error);
            console.error("Error response data:", error.response?.data);
            console.error("Error status:", error.response?.status);
            throw error; // Re-throw error for the caller to handle
        }
    };

    // CONTEXT VALUE OBJECT
    // Export all state variables and functions for use in child components
    let value = {
        // Text field state
        title, setTitle,
        description, setDescription,
        rent, setRent,
        city, setCity,
        landmark, setLandmark,
        category, setCategory,
        
        // Image preview URLs (for showing in UI)
        frontEndImage1, setFrontEndImage1,
        frontEndImage2, setFrontEndImage2,
        frontEndImage3, setFrontEndImage3,
        
        // Actual File objects (for sending to backend)
        backEndImage1, setBackEndImage1,
        backEndImage2, setBackEndImage2,
        backEndImage3, setBackEndImage3,
        
        // Exported the listingData state and getListing function
        listingData, setListingData,
        getListing,
        getMyListings, // NEW: Export getMyListings for use in MyListings component

        // NEW: Export the activeCategory state so Nav and Home can use it!
        activeCategory, setActiveCategory,

        // Function to add listing
        addListing
    };

    return (
        <ListingContext.Provider value={value}>
            {children}
        </ListingContext.Provider>
    );
};

export default ListingProvider;