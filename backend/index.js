// CRITICAL: Import and configure dotenv FIRST before any other imports
// This ensures environment variables are loaded before any modules try to use them
import dotenv from "dotenv";
dotenv.config();

import express from "express"; // <- MUST BE "express", NOT "react"
import cors from "cors"; 
import cookieParser from "cookie-parser";
import connectDb from "./config/db.js";
import authRouter from "./routes/routes.auth.js";
import userRouter from "./routes/user.route.js";
import listingRouter from "./routes/listing.routes.js";
import bookingRouter from "./routes/booking.routes.js";

const port = process.env.PORT || 8080; 
const app = express();

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"], 
    credentials: true
}));
app.use(express.json()); 
app.use(cookieParser()); 
app.use(express.urlencoded({ extended: true }));


app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/listing", listingRouter);
app.use("/api/bookings", bookingRouter);

const startServer = async () => {
  try {
    await connectDb(); 
    app.listen(port, () => {
      console.log(`✅ Server started on port ${port}`);
      console.log(`✅ Database connection established`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1); 
  }
};

startServer();