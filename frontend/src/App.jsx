  import React, { useContext } from "react";
  import { Routes, Route, Navigate } from "react-router-dom";

  // 1. Import your pages
  import Home from "./pages/Home";
  import Login from "./pages/Login";
  import SignUp from "./pages/Signup"; 
  import ListingPage1 from "./pages/ListingPage1"; 
  import ListingPage2 from "./pages/ListingPage2";
  import ListingPage3 from "./pages/ListingPage3.jsx";
  import MyListings from "./pages/MyListings"; // NEW: Import MyListings page
  import AddListing from "./pages/AddListing"; // NEW: Import AddListing page
  import ListingDetails from "./pages/ListingDetails"; // NEW: Import ListingDetails page
  import EditListing from "./pages/EditListing"; // NEW: Import EditListing page
  import MyBookings from "./pages/MyBookings"; // NEW: Import MyBookings page

  // 2. Import your contexts
  import { UserDataContext } from "./context/User.Context"; 

  function App() {
    // Destructure BOTH userData and isLoading from your context
    const { userData, isLoading } = useContext(UserDataContext);
    
    // 3. Handle the loading state BEFORE trying to render routes
    if (isLoading) {
      return (
        <div className="min-h-screen w-full bg-gray-50 flex flex-col items-center justify-center">
          {/* A simple loading spinner and text */}
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-red-600 mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">Loading your account...</p>
        </div>
      );
    }
    
    // 4. Once loading is false, safely render the routes
    return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/listing/:id" element={<ListingDetails />} />
        {/* Protected Routes */}
        <Route path='/listing/page1' element={userData ? <ListingPage1 /> : <Navigate to="/login" />} />
        <Route path="/listing/page2" element={userData ? <ListingPage2 /> : <Navigate to="/login" />} />
        <Route path="/listing/page3" element={userData ? <ListingPage3 /> : <Navigate to="/login" />} />
        <Route path="/listings/:id/edit" element={userData ? <EditListing /> : <Navigate to="/login" />} />
        <Route path="/my-listings" element={userData ? <MyListings /> : <Navigate to="/login" />} />
        <Route path="/my-bookings" element={userData ? <MyBookings /> : <Navigate to="/login" />} />
        <Route path="/add-listing" element={userData ? <AddListing /> : <Navigate to="/login" />} />
      </Routes>
    );
  }

  export default App;