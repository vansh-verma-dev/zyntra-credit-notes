const router = require("express").Router();
const { sendOtp, verifyOtp } = require("../controller/userController.js");

router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);

module.exports = router;