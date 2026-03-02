const express = require("express");
const dotEnv = require("dotenv");
const mongoose = require('mongoose');
const productRoutes = require("./routes/productRoutes");
const path = require("path");
const adminRoutes = require("./routes/adminRoutes");
const emailRoutes = require("./routes/emailRoutes");
const app = express();
dotEnv.config();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((err) => {
        console.log(err.message);
    })

app.use("/api", productRoutes);
app.use("/admin", adminRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/email", emailRoutes)

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})