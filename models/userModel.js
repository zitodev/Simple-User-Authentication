const mongoose = require("mongoose");

// Define schema
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
  },
  { timestamps: true },
);

// Export model
module.exports = mongoose.model("User", userSchema);
