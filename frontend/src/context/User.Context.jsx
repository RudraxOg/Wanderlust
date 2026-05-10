import React, { createContext, useState, useContext, useEffect } from 'react';
import { AuthDataContext } from "./AuthContext";
import axios from 'axios';

// 1. Context name capitalized for standard React convention
export const UserDataContext = createContext(); 

// 2. Provider function
export default function UserDataProvider({ children }) {
    let { serverUrl } = useContext(AuthDataContext);
    
    let [userData, setuserData] = useState(null);
    
    // ✨ NEW: Add the loading state, set to true by default since we fetch on load
    let [isLoading, setIsLoading] = useState(true);

    const getCurrentUser = async () => {
        try {
            let result = await axios.get(`${serverUrl}/api/user/currentuser`, {
                withCredentials: true 
            });
            setuserData(result.data);
        } catch (error) {
            // Silently handle 400/401 errors (user not logged in) - this is expected
            if (error.response?.status === 400 || error.response?.status === 401) {
                // User not authenticated, userData stays null
                setuserData(null);
            } else {
                // Log other errors for debugging
                console.error("Unexpected error fetching user:", error.message);
            }
        } finally {
            setIsLoading(false);
        }    
    };

    useEffect(() => {
        getCurrentUser();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); 
    
    // ✨ NEW: Add isLoading to the context values so App.jsx can read it
    let value = {
        userData,
        setuserData,
        isLoading
    };

    return (
        // Note: I removed the extra <div> wrapper as it's usually not needed around a Provider
        <UserDataContext.Provider value={value}>
            {children}
        </UserDataContext.Provider>
    );
}