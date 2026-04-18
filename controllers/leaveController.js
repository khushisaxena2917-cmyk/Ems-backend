const Leave = require("../models/Leave");
const Employee = require("../models/Employee");

// @desc    Get all leave requests
// @route   GET /api/leaves
// @access  Public
const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().populate("employee", "name");
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a leave request
// @route   POST /api/leaves
// @access  Private
const createLeave = async (req, res) => {
  if (req.user.role !== "employee") {
    return res.status(403).json({ message: "Only employees can apply for leave" });
  }

  const {
    leaveType,
    startDate,
    endDate,
    reason,
  } = req.body;

  try {
    // Find employee details to ensure only their data is submitted
    const employee = await Employee.findOne({ email: req.user.email });
    
    if (!employee) {
      return res.status(404).json({ message: "Employee profile not found" });
    }

    const leave = new Leave({
      employee: req.user._id,
      employeeName: employee.name,
      employeeId: employee._id.toString().substring(0, 8).toUpperCase(), // Or use a specific employee ID field if available
      designation: employee.designation,
      department: employee.department,
      leaveType,
      startDate,
      endDate,
      reason,
    });

    const createdLeave = await leave.save();
    res.status(201).json(createdLeave);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update leave record
// @route   PUT /api/leaves/:id
// @access  Public
const updateLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);

    if (leave) {
      leave.employeeName = req.body.employeeName || leave.employeeName;
      leave.employeeId = req.body.employeeId || leave.employeeId;
      leave.designation = req.body.designation || leave.designation;
      leave.department = req.body.department || leave.department;
      leave.startDate = req.body.startDate || leave.startDate;
      leave.endDate = req.body.endDate || leave.endDate;
      leave.totalDays = req.body.totalDays || leave.totalDays;
      leave.purpose = req.body.purpose || leave.purpose;
      leave.status = req.body.status || leave.status;

      const updatedLeave = await leave.save();
      res.json(updatedLeave);
    } else {
      res.status(404).json({ message: "Leave record not found" });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete leave record
// @route   DELETE /api/leaves/:id
// @access  Public
const deleteLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);

    if (leave) {
      await leave.deleteOne();
      res.json({ message: "Leave record removed" });
    } else {
      res.status(404).json({ message: "Leave record not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getLeaves,
  createLeave,
  updateLeave,
  deleteLeave,
};
