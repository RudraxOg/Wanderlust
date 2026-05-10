import mongoose from "mongoose";

const connectDb = async () => {
    try {
        // Keeping your connection logic since it works for you
        const conn = await mongoose.connect(process.env.MONGODB_URL);
        console.log(`✅ DB connected: ${conn.connection.host}`);
    } catch (error) {
        // We log the actual error so you can see why it's failing
        console.log("❌ Db connection error:", error.message);
        // We throw the error so Index.js knows NOT to start the server
        throw error; 
    }
}
export default connectDb;