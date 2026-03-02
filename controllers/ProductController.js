const Product = require("../models/Product")

exports.createProduct = async (req, res) => {
    try {
        const { name, desc, price, category, unit } = req.body
        const image = req.file ? `${req.file.filename}` : null
        const products = await Product.create({
            name, desc, price, category, unit, image
        })
        res.status(201).json({ message: "Product created successfully", products })
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error", error })
    }
}
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find()
        res.status(200).json({ message: "Products fetched successfully", products })
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error", error })
    }
}