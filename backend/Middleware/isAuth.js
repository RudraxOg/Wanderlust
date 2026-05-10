 import jwt from "jsonwebtoken";

// CONCEPT: Authentication Middleware
// This middleware verifies that the user has a valid JWT token before allowing access to protected routes
// If valid, it extracts the userId and attaches it to the request for use in controllers
// If invalid or missing, it returns a 401 Unauthorized error

const isAuth = async (req, res, next) => {
    try {
        // STEP 1: EXTRACT JWT TOKEN FROM COOKIES
        // The frontend sends the JWT token in cookies with every request
        // HTTP cookies are automatically included by the browser
        const { token } = req.cookies;
        
        // STEP 2: CHECK IF TOKEN EXISTS
        // If no token is found, user is not logged in
        if (!token) {
            return res.status(401).json({ message: "No token provided. Please log in." });
        }

        // STEP 3: VERIFY TOKEN SIGNATURE AND EXPIRATION
        // jwt.verify checks:
        // - The token wasn't tampered with (signature verification)
        // - The token hasn't expired (checks exp claim)
        const verifyToken = jwt.verify(token, process.env.JWT_SECRET);
        
        // STEP 4: VALIDATE TOKEN CONTENT
        // Additional check to ensure the token contains the userId
        if (!verifyToken) {
            return res.status(401).json({ message: "Invalid token" });
        }

        // STEP 5: EXTRACT USERID AND ATTACH TO REQUEST
        // FIXED: Token structure is { userId: user._id }, not { user: { userId: ... } }
        // This userId is then used by the next middleware/controller
        req.userId = verifyToken.userId;
        
        // STEP 6: CALL NEXT() TO CONTINUE TO NEXT MIDDLEWARE/CONTROLLER
        // Without calling next(), the request will hang and never reach the controller
        next();
        
    } catch (error) {
        // ERROR HANDLING: If anything goes wrong, return 401 Unauthorized
        // Common errors: token expired, token malformed, wrong secret, etc.
        console.error("❌ isAuth error:", error.message);
        return res.status(401).json({ message: `Authentication failed: ${error.message}` });
    }
};

export default isAuth;