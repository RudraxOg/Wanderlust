import multer from "multer";
import fs from "fs";

// FIXED: Ensure the public folder exists before multer tries to use it
// This prevents ENOENT (Error: no such file or directory) errors
const uploadDir = "./public";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("✅ Created public folder for file uploads");
}

const storage = multer.diskStorage({
  // 1. FIXED: Directory destination is now guaranteed to exist
  // This prevents multer from failing when trying to save files
  destination: (req, file, cb) => {
    cb(null, uploadDir); 
  }, 
  
  // 2. FIXED: Generate unique filenames using timestamp
  // This prevents file overwriting when multiple users upload files with the same name
  filename: (req, file, cb) => {
    // Append timestamp to original filename for uniqueness
    cb(null, `${Date.now()}-${file.originalname}`);
  }
}); // 3. Properly closed the diskStorage object

const upload = multer({ storage });

export default upload;