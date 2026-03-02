const emailController = require("../controllers/emailController")
const express = require("express")
const router = express.Router()

router.post("/sendOtp", emailController.sendOtp)
router.post("/verifyOtp", emailController.verifyOtp)

module.exports = router 