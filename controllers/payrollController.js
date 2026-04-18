const Payroll = require("../models/Payroll");

const getPayrolls = async (req, res) => {
  try {
    const payrolls = await Payroll.find({}).populate("employee");
    res.json(payrolls);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPayroll = async (req, res) => {
  try {
    const { employee, basicSalary, bonuses, deductions, netSalary, paymentDate, status } = req.body;
    const payroll = await Payroll.create({
      employee,
      basicSalary,
      bonuses,
      deductions,
      netSalary,
      paymentDate,
      status,
    });
    res.status(201).json(payroll);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updatePayroll = async (req, res) => {
  try {
    const payroll = await Payroll.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(payroll);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deletePayroll = async (req, res) => {
  try {
    await Payroll.findByIdAndDelete(req.params.id);
    res.json({ message: "Payroll record deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPayrolls, createPayroll, updatePayroll, deletePayroll };
