const jwt = require("jsonwebtoken")
const admin = require("../models/Admin")
const dotEnv = require("dotenv")
dotEnv.config()
exports.adminMiddleware = async (req, res, next) => {
    const token = req.headers.authorization.split(" ")[1]
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        const adminRecord = await admin.findById(decodedToken.id)
        if (!adminRecord) {
            return res.status(400).json({ message: "Admin not found" })
        }
        req.admin = adminRecord
        next()
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error", error })
    }
}