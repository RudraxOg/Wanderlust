import jwt from "jsonwebtoken";

const getToken = (user) => {
    try {
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error("JWT_SECRET environment variable is not set");
        }

        // ✅ Token payload is { userId: user._id }
        const payload = {
            userId: user._id
        };

        const token = jwt.sign(payload, secret, { expiresIn: "7d" });
        
        if (!token) {
            throw new Error("Failed to generate token");
        }

        return token;
    } catch (error) {
        console.error("Token generation error:", error.message);
        throw error;
    }
};

export default getToken;