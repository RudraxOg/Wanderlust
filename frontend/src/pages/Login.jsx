import React, { useState, useContext } from 'react';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthDataContext } from '../context/AuthContext.jsx';
import { UserDataContext } from '../context/User.Context.jsx';

export default function Login() {
  const { serverUrl } = useContext(AuthDataContext);
  const navigate = useNavigate();
  const { setuserData: setUser } = useContext(UserDataContext);

  // 1. State management for input values
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // 2. State for toggling password visibility and loading status
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // 3. Universal handler to update state based on input 'id'
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // 4. Submit handler that actually sends the formData to the backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Sending the actual formData to the login route
      const response = await axios.post(`${serverUrl}/api/auth/login`, formData, {
        withCredentials: true 
      });

      console.log("Login Success:", response.data);
      
      // Save user to context so the Navbar updates to "Logout"
      setUser(response.data.user); 
      
      // Navigate to Home page
      navigate('/'); 
    } catch (error) {
      console.error("Login Failed:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    // 'min-h-screen' centers the card vertically regardless of device height
    <div className='min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4'>
      
      {/* The main white card container with a subtle border to match Airbnb's aesthetic */}
      <div className='w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-gray-200'>
        
        <header className='text-center mb-8'>
          <h1 className='text-2xl font-bold text-gray-800'>Login to AirBnb</h1>
          <p className='text-gray-500 text-sm'>Welcome back! Please enter your details.</p>
        </header>

        <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
          
          {/* Email Input Field - DISABLED during loading with ternary operator */}
          <div className='flex flex-col gap-1'>
            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
            <input 
              type="email" 
              id='email' 
              placeholder="name@gmail.com"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
              className={`border rounded-lg p-2.5 focus:outline-none transition-all ${
                loading 
                  ? 'border-gray-200 bg-gray-50 cursor-not-allowed text-gray-500' 
                  : 'border-gray-300 focus:ring-2 focus:ring-rose-500'
              }`}
              required 
            />
          </div>

          {/* Password Input Field with absolute positioned icon */}
          <div className='flex flex-col gap-1'>
            <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
            <div className='relative'>
              <input 
                type={showPassword ? "text" : "password"} 
                id='password' 
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                disabled={loading}
                className={`w-full border rounded-lg p-2.5 pr-10 focus:outline-none transition-all ${
                  loading 
                    ? 'border-gray-200 bg-gray-50 cursor-not-allowed text-gray-500' 
                    : 'border-gray-300 focus:ring-2 focus:ring-rose-500'
                }`}
                required 
              />
              <div 
                className={`absolute right-3 top-1/2 -translate-y-1/2 ${
                  loading ? 'cursor-not-allowed text-gray-300' : 'cursor-pointer text-gray-500'
                }`}
                onClick={() => !loading && setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </div>
            </div>
          </div>

          {/* Minimalist 'Forgot Password' link */}
          <div className='text-right'>
            <a href="#" className='text-xs text-rose-500 hover:underline'>Forgot password?</a>
          </div>

          {/* Primary Login Button - Full loading state with ternary operator and spinner */}
          <button 
            type="submit" 
            disabled={loading}
            className={`w-full text-white font-semibold p-3 rounded-lg transition-all mt-2 flex items-center justify-center gap-2 ${
              loading 
                ? 'bg-rose-300 cursor-not-allowed' 
                : 'bg-rose-500 hover:bg-rose-600 active:scale-95'
            }`}
          >
            {loading ? (
              <>
                <span className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin'></span>
                Logging in...
              </>
            ) : (
              "Log In"
            )}
          </button>
        </form>

        {/* Footer to navigate back to Signup */}
        <footer className='mt-6 text-center text-sm text-gray-600'>
          Don't have an account? <a href="/signup" className='text-rose-500 font-medium hover:underline'>Sign up</a>
        </footer>
      </div>
    </div>
  );
}