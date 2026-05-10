import React, { createContext, useState } from "react";

// 1. Export the context so ListingContext can use it
export const AuthDataContext = createContext();

// 2. Export the Provider so App.jsx can wrap the app with it
export const AuthProvider = ({ children }) => {
  // It's best practice to use 'const' for React state variables, 
  // since you should only update them using their setter functions.
  const [serverUrl, setServerUrl] = useState("http://localhost:8080"); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // 3. Combine everything into a single 'value' object
  const value = {
    serverUrl,
    setServerUrl,
    loading,
    setLoading,
    error,
    setError,
    success,
    setSuccess
  };

  return (
    <AuthDataContext.Provider value={value}>
      {children}
    </AuthDataContext.Provider>
  );
};