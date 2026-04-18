const Employee = require("../models/Employee");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// @desc    Get all employees
// @route   GET /api/employees
// @access  Public
const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find({});
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add new employee
// @route   POST /api/employees
// @access  Public
const createEmployee = async (req, res) => {
  const {
    name,
    email,
    password,
    phone,
    department,
    dob,
    doj,
    experience,
    qualification,
    workingTime,
    salary,
    progressReport,
    status,
  } = req.body;

  try {
    // 1. Create Employee Record
    const employee = new Employee({
      name,
      email,
      phone,
      department,
      dob,
      doj,
      experience,
      qualification,
      workingTime,
      salary,
      progressReport,
      status,
    });

    const createdEmployee = await employee.save();

    // 2. Create User Record for Login if email and password provided
    if (email && password) {
      const existingUser = await User.findOne({ email });
      if (!existingUser) {
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({
          name,
          email,
          password: hashedPassword,
          role: "employee",
        });
      }
    }

    res.status(201).json(createdEmployee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update employee
// @route   PUT /api/employees/:id
// @access  Public
const updateEmployee = async (req, res) => {
  const {
    name,
    email,
    phone,
    department,
    dob,
    doj,
    experience,
    qualification,
    workingTime,
    salary,
    progressReport,
    status,
  } = req.body;

  try {
    const employee = await Employee.findById(req.params.id);

    if (employee) {
      employee.name = name || employee.name;
      employee.email = email || employee.email;
      employee.phone = phone || employee.phone;
      employee.department = department || employee.department;
      employee.dob = dob || employee.dob;
      employee.doj = doj || employee.doj;
      employee.experience = experience || employee.experience;
      employee.qualification = qualification || employee.qualification;
      employee.workingTime = workingTime || employee.workingTime;
      employee.salary = salary || employee.salary;
      employee.progressReport = progressReport || employee.progressReport;
      employee.status = status || employee.status;

      const updatedEmployee = await employee.save();
      res.json(updatedEmployee);
    } else {
      res.status(404).json({ message: "Employee not found" });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete employee
// @route   DELETE /api/employees/:id
// @access  Public
const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (employee) {
      await employee.deleteOne();
      res.json({ message: "Employee removed" });
    } else {
      res.status(404).json({ message: "Employee not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};
