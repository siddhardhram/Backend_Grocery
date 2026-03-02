const mongoose = require('mongoose');
const Category_Enum = ['vegetables', 'fruits', 'foodgrains']
const Unit_Enum = ['500g', '1kg', '2kg', '5kg']
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    desc: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        values: Category_Enum
    },
    unit: {
        type: String,
        values: Unit_Enum
    },
    image: {
        type: String,
        required: false
    },
    isActive: {
        type: Boolean,
        default: true
    }

}, { timestamps: true })

module.exports = mongoose.model("Product", productSchema)