const User = require("../models/User")
const { sendEmailOtp } = require("../email/sendOtp")
const { generateOtp } = require("../email/generateOtp")
const jwt = require("jsonwebtoken") // Add missing JWT import

exports.sendOtp = async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!email) {
            return res.status(400).json({ message: "Email is required" })
        }
        let user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({ message: "User already exists" })
        }

        // At this point, the user does NOT exist, so we must create one.
        // Or, if this is just an OTP verification step before creating the user, 
        // you might save the OTP somewhere else. But assuming you want to save it to a new User:
        user = new User({
            name,
            email,
            password: password || "temp_password_plz_change", // It's better to get password from request if you are creating user here
        })

        const otp = generateOtp()
        user.otp = otp
        user.otpExpires = Date.now() + 10 * 60 * 1000
        await user.save()
        await sendEmailOtp(email, otp)
        res.status(200).json({ success: true, message: "OTP sent successfully", name })
    } catch (error) {
        // Logging the actual error will help us debug if it fails again
        console.error(error);
        res.status(500).json({ message: "Internal server error", error: error.message || error })
    }
}

exports.verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body
        if (!email || !otp) {
            return res.status(400).json({ message: "Email and OTP are required" })
        }
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }
        if (user.otp !== otp) {
            return res.status(400).json({ message: "Invalid OTP" })
        }
        if (user.otpExpires < Date.now()) {
            return res.status(400).json({ message: "OTP expired" })
        }
        user.otp = undefined
        user.otpExpires = undefined
        await user.save()

        // Generate Token
        const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" })

        // Send single successful response
        res.status(200).json({ success: true, message: "OTP verified/User registered successfully", token })
    } catch (error) {
        console.error("OTP verification error:", error);
        res.status(500).json({ message: "Internal server error", error: error.message || error })
    }
}
