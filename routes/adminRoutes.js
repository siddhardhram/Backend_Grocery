const express = require("express")
const router = express.Router()
const adminController = require("../controllers/adminController")
router.post("/adminregister", adminController.register)
router.post("/adminlogin", adminController.adminLogin)
module.exports = router     