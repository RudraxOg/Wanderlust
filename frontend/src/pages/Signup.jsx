import React, { useState, useContext } from 'react';
import { FaEye, FaEyeSlash, FaHome } from "react-icons/fa"; 
import { useNavigate } from 'react-router-dom'; 
import axios from 'axios'; 
// FIXED: Path and variable consistency based on your context setup
import { AuthDataContext } from '../context/AuthContext.jsx';

export default function Signup() { 
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false); 
  const navigate = useNavigate();


  // Access the serverUrl from your global context
  const { serverUrl } = useContext(AuthDataContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault(); 
    setLoading(true);

    try {
      // FIXED: Removed the broken 'with.credential' syntax that was outside the block
      const response = await axios.post(`${serverUrl}/api/auth/signup`, {
        name,
        email,
        password
      });

      console.log("Signup Success:", response.data);
      navigate('/login'); 
    } catch (error) {
      // Improved error logging to catch specific backend messages
      console.error("Signup Failed:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 relative'>
      
      {/* Home Navigation */}
      <div 
        onClick={() => navigate('/')} 
        className='absolute top-6 left-6 flex items-center gap-2 cursor-pointer text-gray-600 hover:text-rose-500 transition-colors'
      >
        <FaHome size={24} />
        <span className='font-medium text-sm hidden sm:inline'>Home</span>
      </div>

      <div className='w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-gray-200'>
        <header className='text-center mb-8'>
          <h1 className='text-2xl font-bold text-gray-800'>Welcome to AirBnb</h1>
          <p className='text-gray-500'>Create your account to get started</p>
        </header>
        
        <form onSubmit={handleSignUp} className='flex flex-col gap-5'>
          {/* UserName Input - DISABLED during loading with ternary operator */}
          <div className='flex flex-col gap-1'>
            <label htmlFor="name" className="text-sm font-medium text-gray-700">UserName</label>
            <input 
              type="text" 
              id='name' 
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              className={`border rounded-lg p-2.5 focus:outline-none transition-all ${
                loading 
                  ? 'border-gray-200 bg-gray-50 cursor-not-allowed text-gray-500' 
                  : 'border-gray-300 focus:ring-2 focus:ring-rose-500'
              }`}
              required
            />
          </div>
          
          {/* Email Input - DISABLED during loading with ternary operator */}
          <div className='flex flex-col gap-1'>
            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
            <input 
              type="email" 
              id='email' 
              placeholder="name@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className={`border rounded-lg p-2.5 focus:outline-none transition-all ${
                loading 
                  ? 'border-gray-200 bg-gray-50 cursor-not-allowed text-gray-500' 
                  : 'border-gray-300 focus:ring-2 focus:ring-rose-500'
              }`}
              required
            />
          </div>
          
          {/* Password Input - DISABLED during loading with ternary operator */}
          <div className='flex flex-col gap-1'>
            <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
            <div className='relative'>
              <input 
                type={showPassword ? "text" : "password"} 
                id='password' 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
                {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
              </div>
            </div>
          </div>

          {/* Submit Button - Full loading state with ternary operator and spinner */}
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
                Creating Account...
              </>
            ) : (
              "Sign Up"
            )}
          </button>
        </form>

        <footer className='mt-6 text-center text-sm text-gray-600'>
          Already have an account? <a href="/login" className='text-rose-500 hover:underline'>Log in</a>
        </footer>
      </div>
    </div>
  ); 
}