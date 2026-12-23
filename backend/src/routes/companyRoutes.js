const router = require("express").Router();
const protect = require("../middleware/protect.js");
const { createCompany, getCompany } = require("../controller/companyController.js");

router.get("/", protect, getCompany);
router.put("/", protect, createCompany);

module.exports = router;