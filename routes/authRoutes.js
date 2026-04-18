const express = require("express");
const {
  register,
  login,
  getUsers,
  updateUser,
  deleteUser,
  changePassword,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/users", getUsers);
router.route("/users/:id").put(updateUser).delete(deleteUser);
router.post("/change-password", protect, changePassword);

module.exports = router;
