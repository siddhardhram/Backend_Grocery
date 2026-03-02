const controller = require("../controllers/ProductController")
const express = require("express")
const router = express.Router()
const upload = require("../middleware/imageMiddleware")
const protected = require("../middleware/adminMiddleware")


router.post("/addProduct", protected.adminMiddleware, upload.single("image"), controller.createProduct)
router.get("/showProducts", controller.getProducts)

module.exports = router