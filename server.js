/**
 * server.js
 * -----------------------------------------------------------------------------
 * GoMyCode checkpoint: "REST API (with Postman Certification)".
 *
 * Launches an Express server and exposes a full CRUD REST API for User
 * documents, backed by MongoDB via Mongoose. Four routes are provided:
 *   GET    /api/users      -> return all users
 *   POST   /api/users      -> add a new user to the database
 *   PUT    /api/users/:id  -> edit a user by id
 *   DELETE /api/users/:id  -> remove a user by id
 *
 * Test each route with Postman.
 */

// Load environment variables from config/.env (PORT, MONGO_URI, ...).
require("dotenv").config({ path: "./config/.env" });

const express = require("express");
const connectDB = require("./config/db");
const User = require("./models/User");

const app = express();

// Parse incoming JSON request bodies so req.body is available.
app.use(express.json());

// Open the database connection.
connectDB();

// Simple root route to confirm the API is up.
app.get("/", (req, res) => {
  res.send("User REST API is running 🚀");
});

// --- GET: return all users ------------------------------------------------
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find(); // fetch every user document
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- POST: add a new user to the database ---------------------------------
app.post("/api/users", async (req, res) => {
  try {
    const newUser = new User(req.body); // build from the JSON body
    const savedUser = await newUser.save(); // persist to MongoDB
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// --- PUT: edit a user by id ------------------------------------------------
app.put("/api/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id, // which user
      req.body, // the new values
      { new: true, runValidators: true } // return the updated doc & validate it
    );
    if (!updatedUser) return res.status(404).json({ error: "User not found" });
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// --- DELETE: remove a user by id ------------------------------------------
app.delete("/api/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return res.status(404).json({ error: "User not found" });
    res.status(200).json({ message: "User deleted", user: deletedUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start the server on the configured port (defaults to 5000).
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
