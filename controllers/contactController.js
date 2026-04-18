const Contact = require("../models/Contact");

// @desc    Submit a contact form
// @route   POST /api/contact
// @access  Public
const submitContact = async (req, res) => {
  try {
    const { name, email, phone, queryType, message } = req.body;

    if (!name || !email || !phone || !queryType || !message) {
      return res.status(400).json({ message: "Please provide all fields" });
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      queryType,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Message sent successfully! We will get back to you soon.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all contact messages (Admin only potentially)
// @route   GET /api/contact
// @access  Private/Admin
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort("-createdAt");
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  submitContact,
  getContacts,
};
