const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

// Load env vars
dotenv.config({ path: path.join(__dirname, ".env") });

const User = require("./models/User");

const updateAdmin = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected successfully.");

    const adminEmail = "admin@saxenagroup.com";
    const result = await User.findOneAndUpdate(
      { email: adminEmail },
      { name: "Khushi Saxena", role: "admin" },
      { new: true },
    );

    if (result) {
      console.log("Admin user updated successfully:");
      console.log(`Name: ${result.name}`);
      console.log(`Email: ${result.email}`);
    } else {
      console.log(`Admin user with email ${adminEmail} not found.`);
    }

    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error("Error updating admin:", err.message);
    process.exit(1);
  }
};

updateAdmin();
