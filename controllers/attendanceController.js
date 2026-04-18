const Attendance = require("../models/Attendance");

// @desc    Get all attendance records
// @route   GET /api/attendance
// @access  Public
const getAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({}).populate("employee");
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add new attendance record
// @route   POST /api/attendance
// @access  Public
const createAttendance = async (req, res) => {
  const { employeeId, department, date, checkIn, checkOut, status } = req.body;

  try {
    const record = new Attendance({
      employee: employeeId,
      department,
      date,
      checkIn,
      checkOut,
      status: status || "Present",
    });

    const createdRecord = await record.save();
    res.status(201).json(createdRecord);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update attendance record
// @route   PUT /api/attendance/:id
// @access  Public
const updateAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);

    if (attendance) {
      attendance.department = req.body.department || attendance.department;
      attendance.checkIn = req.body.checkIn || attendance.checkIn;
      attendance.checkOut = req.body.checkOut || attendance.checkOut;
      attendance.status = req.body.status || attendance.status;

      const updatedAttendance = await attendance.save();
      res.json(updatedAttendance);
    } else {
      res.status(404).json({ message: "Attendance record not found" });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete attendance record
// @route   DELETE /api/attendance/:id
// @access  Public
const deleteAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);

    if (attendance) {
      await attendance.deleteOne();
      res.json({ message: "Attendance record removed" });
    } else {
      res.status(404).json({ message: "Attendance record not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAttendance,
  createAttendance,
  updateAttendance,
  deleteAttendance,
};
