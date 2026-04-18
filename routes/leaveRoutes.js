const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  getLeaves,
  createLeave,
  updateLeave,
  deleteLeave,
} = require("../controllers/leaveController");

const router = express.Router();

router.route("/").get(protect, getLeaves).post(protect, createLeave);
router.route("/:id").put(protect, updateLeave).delete(protect, deleteLeave);

module.exports = router;
