const express = require("express");
const { getDepartments, createDepartment, updateDepartment, deleteDepartment } = require("../controllers/departmentController");
const router = express.Router();
router.route("/").get(getDepartments).post(createDepartment);
router.route("/:id").put(updateDepartment).delete(deleteDepartment);
module.exports = router;
