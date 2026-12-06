const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
const connectDb = require("./config/connectDb");
const token = require("jsonwebtoken");
const nodemailer = require("nodemailer");


//mongodb+srv://Eco-Bazar:DyUW5dQe0AFdt4d6@cluster0.ikx8vhh.mongodb.net/
// Middleware
app.use(cors());
app.use(express.json());

connectDb();

app.post("/registration", async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  if (!name || !email || !password || !confirmPassword) {
    return res.json({
      success: false,
      message: "All fields are required",
    });
  }
  if (password !== confirmPassword) {
    return res.json({
      success: false,
      message: "Passwords do not match",
    });
  }

  let existingUser = await new User({
    name: name,
    email: email,
    password: password,
    confirmPassword: confirmPassword,
  });
  await existingUser.save();

  res.json({
    success: true,
    message: "Registration successful",
    token: token,
  });
  let token = jwt.sign(
    {
      id: user._id,
      email: email,
    },
    process.env.JWT_SECRET,
    { expiresIn: "9h" },
  );
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
});
try {
  const info = await transporter.sendMail({
    from: 'asimtoki@gmail.com', // sender address
    to: "alice@example.com, bob@example.com", // list of recipients
    subject: "Hello", // subject line
    text: "Hello world?", // plain text body
    html: `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Email Verification</title></head><body style="margin:0;padding:30px 10px;background:#050b18;font-family:Arial,sans-serif"><table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center"><table width="100%" cellpadding="0" cellspacing="0" style="max-width:550px;background:#0b1428;border:1px solid #1e3a6b;border-radius:16px;overflow:hidden"><tr><td align="center" style="padding:35px 20px;border-bottom:1px solid #1e3a6b"><h1 style="color:#fff;margin:0;font-size:30px">My<span style="color:#258cff">App</span></h1><p style="color:#94a3b8;margin:10px 0 0">Build. Explore. Grow.</p></td></tr><tr><td align="center" style="padding:40px 25px"><div style="font-size:55px;margin-bottom:20px">✉️</div><h2 style="color:#fff;font-size:27px;margin:0 0 25px">Verify Your Email Address</h2><p style="color:#e2e8f0;font-size:17px">Hello<strong style="color:#38a3ff">{{name}}</strong>,</p><p style="color:#aabbd5;font-size:15px;line-height:1.8">Thank you for creating an account with us! Please verify your email address by clicking the button below.</p><table cellpadding="0" cellspacing="0" style="margin:30px auto"><tr><td align="center" style="background:#1769ff;border-radius:8px"><a href="{{verification_url}}" style="display:inline-block;padding:17px 35px;color:#fff;text-decoration:none;font-size:16px;font-weight:700">Verify Email Address →</a></td></tr></table><p style="color:#94a3b8;font-size:14px">This verification link will expire in<strong style="color:#38a3ff">10 minutes.</strong></p><p style="color:#94a3b8;font-size:13px;margin-top:30px">Or copy this link:</p><p style="background:#111e35;padding:15px;border-radius:8px;word-break:break-all"><a href="{{verification_url}}" style="color:#38a3ff;font-size:12px">{{verification_url}}</a></p><p style="color:#94a3b8;font-size:13px;line-height:1.7;margin-top:30px">If you didn't create an account, you can safely ignore this email.</p></td></tr><tr><td align="center" style="padding:25px;background:#080f20;border-top:1px solid #1e3a6b"><p style="color:#94a3b8;font-size:12px">© 2026 MyApp. All rights reserved.</p><p style="color:#64748b;font-size:12px">This is an automated email. Please do not reply.</p></td></tr></table></td></tr></table></body></html>`, 
  });

  console.log("Message sent: %s", info.messageId);
  // Preview URL is only available when using an Ethereal test account
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
} catch (err) {
  console.error("Error while sending mail:", err);
}


})
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`localhost:${PORT}`);
});

