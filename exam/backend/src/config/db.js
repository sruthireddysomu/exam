// src/config/db.js
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Use process.env.MONGO_URI from .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected...");
  } catch (err) {
    console.error("❌ MongoDB Connection Failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
