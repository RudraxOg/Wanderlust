import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login() {
  // 1. State management for input values
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // 2. State for toggling password visibility
  const [showPassword, setShowPassword] = useState(false);

  // 3. Universal handler to update state based on input 'id'
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Logging in with:", formData);
    // This is where you will call your backend login API later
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
          
          {/* Email Input Field */}
          <div className='flex flex-col gap-1'>
            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
            <input 
              type="email" 
              id='email' 
              placeholder="name@gmail.com"
              onChange={handleChange}
              className='border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-rose-500 focus:outline-none transition-all'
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
                onChange={handleChange}
                className='w-full border border-gray-300 rounded-lg p-2.5 pr-10 focus:ring-2 focus:ring-rose-500 focus:outline-none transition-all'
                required 
              />
              {/* Icon positioned absolute to appear 'inside' the input box */}
              <div 
                className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500'
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </div>
            </div>
          </div>

          {/* Minimalist 'Forgot Password' link */}
          <div className='text-right'>
            <a href="#" className='text-xs text-rose-500 hover:underline'>Forgot password?</a>
          </div>

          {/* Primary Login Button using Airbnb's signature Rose color */}
          <button 
            type="submit" 
            className='w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold p-3 rounded-lg transition-colors mt-2'
          >
            Log In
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