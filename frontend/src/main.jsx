import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';

// Context Imports
import { AuthProvider } from "./context/AuthContext.jsx";
// 1. Fixed: Changed backticks to double quotes
// If your file is named user.Context.jsx, your import must match it exactly:
import UserDataProvider from "./context/User.Context.jsx";
import ListingProvider from './context/ListingContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* 2. AuthProvider goes on the outside so other contexts can access its data */}
      <AuthProvider>
        <ListingProvider>
          {/* 3. UserDataProvider goes on the inside */}
          <UserDataProvider>
            <App />
          </UserDataProvider>
        </ListingProvider>
      </AuthProvider>
    </BrowserRouter>
    
  </StrictMode>
);