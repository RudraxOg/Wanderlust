import express from "express";
// Imported as lowercase 'signup'
import { signup, login } from "../controllers/auth.controller.js"; 

const authRouter = express.Router();

// Using the exact lowercase 'signup' variable that we imported above
// It is also best practice to keep your URL paths lowercase ("/signup")
authRouter.post("/signup", signup);

authRouter.post("/login", login); 
// Inside your backend auth route file (e.g., routes/auth.js)

authRouter.post('/logout', (req, res) => {
  try {
    // If you are using cookies (JWT), you clear the cookie here.
    // Replace 'token' with whatever name you gave your authentication cookie!
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax"
    });

    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Logout error in backend:", error);
    res.status(500).json({ message: "Server error during logout" });
  }
});

export default authRouter;