const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    dob: {
      type: Date,
      // required: true,
    },
    doj: {
      type: Date,
      // required: true,
    },
    department: {
      type: String,
      // required: true,
    },
    phone: {
      type: String,
      // required: true,
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },
    address: {
      type: String,
    },
    designation: {
      type: String,
    },
    experience: {
      type: String,
      // required: true,
    },
    qualification: {
      type: String,
      // required: true,
    },
    workingTime: {
      type: String,
      // required: true,
    },
    salary: {
      type: Number,
      // required: true,
    },
    progressReport: {
      type: Number,
      // required: true,
      min: 0,
      max: 100,
    },
    status: {
      type: String,
      required: true,
      enum: ["Active", "Inactive", "On Leave"],
      default: "Active",
    },
    role: {
      type: String,
      enum: ["admin", "employee"],
      default: "employee",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Employee", employeeSchema);
