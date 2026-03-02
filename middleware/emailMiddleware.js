const jwt = require("jsonwebtoken")
const User = require("../models/User")
const dotEnv = require("dotenv")
dotEnv.config()
exports.emailMiddleware = async (req, res, next) => {
    const token = req.headers.authorization.split(" ")[1]
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decodedToken.id)
        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }
        req.user = user
        next()
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error", error })
    }
}   