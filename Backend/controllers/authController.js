const { verifyEmail } = require("../utilities/emailSender");

const registrationController = async (req, res) => {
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
  

  verifyEmail(email, token);
}

const verifyEmailController = async (req, res) => {
    const { token } = req.params;
    jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
        if (err){
            return res.json({
                success: false,
                message: "Invalid or expired token",
            })
        }
        res.json({
            success: true,
            message: "Email verified successfully",
        })
        let userId = decoded.id;
        let existingUser = await User.findOne({ userId : userId });
        if (!existingUser) {
            return res.json({
                success: false,
                message: "User not found",
            })
        }
        existingUser.isVerified = true;
        await existingUser.save();

        res.json({
            success: true,
            message: "Email verified successfully",
        })
    })
}

module.exports = {
    registrationController,
    verifyEmailController
};