const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
const connectDb = require("./config/connectDb");
const token = require("jsonwebtoken");
const nodemailer = require("nodemailer");

const { verifyEmailController, registrationController, loginController, forgotPasswordController, resetPasswordController } = require("./controllers/authController");


//mongodb+srv://Eco-Bazar:DyUW5dQe0AFdt4d6@cluster0.ikx8vhh.mongodb.net/
// Middleware
app.use(cors());
app.use(express.json());

connectDb();

app.post("/registration", registrationController);
app.get("/verify-email/:token", verifyEmailController);
app.post("/login", loginController);
app.post("/forgot-password", forgotPasswordController);
app.post("/resetPassword/:token", resetPasswordController);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`localhost:${PORT}`);
});

