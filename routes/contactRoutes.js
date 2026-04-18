const express = require("express");
const { submitContact, getContacts } = require("../controllers/contactController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").post(submitContact).get(protect, getContacts);

module.exports = router;
