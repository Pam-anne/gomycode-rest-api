/**
 * models/User.js
 * -----------------------------------------------------------------------------
 * Defines the Mongoose Schema for a User and exports the compiled model so it
 * can be used inside server.js to manipulate the "users" collection.
 */

const mongoose = require("mongoose");

// The shape of a user document in the database.
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // full name — required
    email: { type: String, required: true, unique: true }, // must be unique
    age: { type: Number }, // optional
  },
  { timestamps: true } // automatically adds createdAt / updatedAt fields
);

// Compile the schema into a model. First arg "User" -> "users" collection.
module.exports = mongoose.model("User", userSchema);
