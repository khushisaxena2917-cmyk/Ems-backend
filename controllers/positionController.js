const Position = require("../models/Position");

const getPositions = async (req, res) => {
  try {
    const positions = await Position.find({}).populate("department");
    res.json(positions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPosition = async (req, res) => {
  try {
    const { title, salaryRange, department } = req.body;
    const position = await Position.create({ title, salaryRange, department });
    res.status(201).json(position);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updatePosition = async (req, res) => {
  try {
    const position = await Position.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(position);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deletePosition = async (req, res) => {
  try {
    await Position.findByIdAndDelete(req.params.id);
    res.json({ message: "Position deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPositions, createPosition, updatePosition, deletePosition };
