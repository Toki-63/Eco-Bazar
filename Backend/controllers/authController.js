const { verifyEmail } = require("../utilities/emailSender");
const {forgotPasswordEmail} = require("../utilities/emailSender");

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

const loginController = async (req, res) => {
  const { email, password } = req.body;
  let existingUser = await User.findOne({ email : email });
        if (!existingUser) {
            return res.json({
                success: false,
                message: "User not found",
            })
        }
        if(existingUser.password !== password){
            return res.json({
                success: false,
                message: "Incorrect password",
            })
        }
        let passwordMatch = bcrypt.compareSync(password, 10)
        if(!passwordMatch){
            return res.json({
                success: false,
                message: "Incorrect password",
            })
        }
        res.json({
            success: true,
            message: "Login successful",
        })

        let token = jwt.sign({
          id: existingUser._id,
          email: existingUser.email,
          role: existingUser.role,
        },process.env.JWT_SECRET,{expiresIn: "1d"});

        res.json({
          success: true,
          message: "Login successful",
          token: token,
        })
}

const forgotPasswordController = async (req, res) => {
  const {email} = req.body;

  let existingUser = await User.findOne({ email : email });
  if (!email){
    return res.json({
      success : false,
      message : "Email is required",
    })
  }
        if (!existingUser) {
            return res.json({
                success: false,
                message: "User not found",
            })
        }

        jwt.sign({
          id: existingUser._id,
        },process.env.JWT_SECRET,{expiresIn: "1d"},)

        await forgotPasswordEmail(existingUser.email, token);

        res.json({
          success: true,
          message: "Password reset email sent",
        })
        
}

const resetPasswordController = async (req, res) => {
  const { token } = req.params;
  const { password, confirmPassword } = req.body;

  if(!password || !confirmPassword){
    return res.json({
      success : false,
      message : "Password and confirm password are required",
    })
  }
  if(newPassword !== confirmPassword){
    return res.json({
      success : false,
      message : "Passwords do not match",
    })
  }

  jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
    if (err){
      return res.json({
        success : false,
        message : "Invalid or expired token",
      })
    }
    const {id} = decoded;
    const existingUser = await User.findOne({ _id : id });

    if(!existingUser){
      return res.json({
        success : false,
        message : "User not found",
      })
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    existingUser.password = hashedPassword;
    await existingUser.save();

    res.json({
      success : true,
      message : "Password reset successful",
    })
  })
}

module.exports = {
    registrationController,
    verifyEmailController,
    loginController,
    forgotPasswordController,
    resetPasswordController,
};