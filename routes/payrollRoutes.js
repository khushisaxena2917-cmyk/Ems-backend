const express = require("express");
const { getPayrolls, createPayroll, updatePayroll, deletePayroll } = require("../controllers/payrollController");
const router = express.Router();
router.route("/").get(getPayrolls).post(createPayroll);
router.route("/:id").put(updatePayroll).delete(deletePayroll);
module.exports = router;
