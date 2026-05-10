// DIAGNOSTIC TEST SCRIPT FOR CLOUDINARY CONFIG
// Run this with: node test-cloudinary-config.js

import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";

console.log("\n=== CLOUDINARY CONFIGURATION DIAGNOSTIC TEST ===\n");

// STEP 1: Load environment variables
dotenv.config();
console.log("✅ Environment variables loaded from .env file\n");

// STEP 2: Check if environment variables are set
console.log("📋 Checking environment variables...");
console.log("  CLOUDINARY_CLOUD_NAME:", process.env.CLOUDINARY_CLOUD_NAME ? "✅ SET" : "❌ NOT SET");
console.log("  CLOUDINARY_API_KEY:", process.env.CLOUDINARY_API_KEY ? "✅ SET" : "❌ NOT SET");
console.log("  CLOUDINARY_API_SECRET:", process.env.CLOUDINARY_API_SECRET ? "✅ SET" : "❌ NOT SET");

if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
  console.log("\n❌ ERROR: Missing required environment variables!");
  console.log("Please check your .env file and ensure all three Cloudinary variables are set.\n");
  process.exit(1);
}

// STEP 3: Display actual values (SAFE - only cloud name, hide secret)
console.log("\n📊 Loaded Values:");
console.log("  Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
console.log("  API Key:", process.env.CLOUDINARY_API_KEY);
console.log("  API Secret:", process.env.CLOUDINARY_API_SECRET.substring(0, 10) + "...(hidden)");

// STEP 4: Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

console.log("\n✅ Cloudinary configured with environment variables");

// STEP 5: Test authentication by pinging Cloudinary API
console.log("\n🧪 Testing connection to Cloudinary API...");
try {
  // This is a simple API call that requires valid credentials
  const result = await cloudinary.api.ping();
  
  console.log("✅ Connected to Cloudinary successfully!");
  console.log("   Response:", result);
  
} catch (error) {
  console.log("❌ Failed to connect to Cloudinary!");
  console.log("   Error:", error.message);
  console.log("   Status:", error.http_code);
  
  if (error.error) {
    console.log("   Cloudinary Error:", error.error);
  }
  
  console.log("\n⚠️  Possible causes:");
  console.log("   1. Invalid API Key or API Secret");
  console.log("   2. Wrong Cloud Name");
  console.log("   3. Cloudinary account suspended");
  console.log("   4. Network/Firewall blocking Cloudinary");
  
  process.exit(1);
}

console.log("\n=== ✅ ALL TESTS PASSED ===\n");
