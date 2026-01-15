const mongoose = require("mongoose");
const URL = process.env.MONGODB_URL;
const connectDB = async () => {
  try {
    await mongoose.connect(URL);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("DB error:", err);
    process.exit(1);
  }
};

module.exports = connectDB;