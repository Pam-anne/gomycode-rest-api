/**
 * config/db.js
 * -----------------------------------------------------------------------------
 * Handles the connection to MongoDB (local or MongoDB Atlas). The connection
 * string is read from the MONGO_URI environment variable defined in config/.env.
 */

const mongoose = require("mongoose");

// Connect to the database and log the outcome. Called once from server.js.
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1); // stop the app if the database is unreachable
  }
};

module.exports = connectDB;
