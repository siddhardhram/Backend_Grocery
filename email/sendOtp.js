const nodemailer = require("nodemailer")
const dotenv = require("dotenv")
dotenv.config()
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // Use true for port 465, false for port 587
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
    },
});
exports.sendEmailOtp = async (email, otp) => {
    transporter.sendMail({
        from: '"OTP Verification " <${process.env.EMAIL_USER}>',
        to: email,
        subject: "OTP Verification",
        text: `Your OTP is ${otp}`,
        html: `<b>Your OTP is ${otp} valid upto 10 minutes</b>`,
    });
}   