const admin = require("../models/Admin")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const adminRecord = await admin.findOne({ email })
        if (adminRecord) {
            return res.status(400).json({ message: "Admin already exists" })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const newAdmin = await admin.create({ name, email, password: hashedPassword })
        const token = jwt.sign({ id: newAdmin._id }, process.env.JWT_SECRET)
        res.status(201).json({ message: "Admin registered successfully", admin: newAdmin, token })

    }
    catch (error) {
        res.status(500).json({ message: "Internal server error", error })
    }
}
exports.adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body
        const adminRecord = await admin.findOne({ email })
        if (!adminRecord) {
            return res.status(400).json({ message: "Admin not found" })
        }
        const isPasswordValid = await bcrypt.compare(password, adminRecord.password)
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid password" })
        }
        const token = jwt.sign({ id: adminRecord._id }, process.env.JWT_SECRET)
        res.status(200).json({ message: "Admin logged in successfully", admin: adminRecord, token })
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error", error })
    }
}   