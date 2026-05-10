import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import getToken from "../config/token.js";

// --- SIGN UP (FIXED CASING) ---
// Changed 'SignUp' to 'signup' so it perfectly matches your router
export const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existUser = await User.findOne({ email });
        if (existUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({ 
            name, 
            email, 
            password: hashedPassword 
        });

        const token = getToken(user);
        
        if (!token) {
            return res.status(500).json({ message: "Failed to generate authentication token" });
        }

        res.cookie("token", token, {    
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 3600 * 1000
        });

        return res.status(201).json({
            message: "User created successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Signup Error:", error);
        return res.status(500).json({ message: `Signup error: ${error.message}` });
    }
};

// --- LOGIN (ALREADY CORRECT) ---
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User does not exist" });
        }

        // 2. Compare Passwords
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Incorrect Password" });
        }

        // 3. Generate Token
        const token = getToken(user);
        
        if (!token) {
            return res.status(500).json({ message: "Failed to generate authentication token" });
        }

        // 4. Set Cookie
        res.cookie("token", token, {    
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 3600 * 1000
        });

        // 5. Send Success Response
        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login Error:", error);
        return res.status(500).json({ message: `Login error: ${error.message}` });
    }
};