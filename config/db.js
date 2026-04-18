const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    let mongoURI = process.env.MONGODB_URI;
    
    // Fix for Node.js 17+ where localhost might fail but 127.0.0.1 works
    if (mongoURI && mongoURI.includes("localhost")) {
      mongoURI = mongoURI.replace("localhost", "127.0.0.1");
    }
    
    const connection = await mongoose.connect(mongoURI);
    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
