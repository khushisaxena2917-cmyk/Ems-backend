const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    headOfDept: {
      type: String,
      required: true,
    },
    totalEmployees: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["enable", "disable"],
      default: "enable",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Department", departmentSchema);
