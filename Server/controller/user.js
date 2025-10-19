import bcrypt from "bcrypt";
import User from "../models/userSchema.js";
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
const register = async (req, res) => {
  const { name, email, password  } = req.body;

  try {
    // Validate input fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    // Correct email regex (should be a RegExp object, not a string)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email address",
        success: false,
      });
    }

    // Password length check (you were comparing number to string before)
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters long",
        success: false,
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
        success: false,
      });
    }

    // Hash the password (await is needed!)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    // Save user to DB
    await user.save();

    // Success response
    return res.status(201).json({
      message: "User registered successfully",
      success: true,
      user
    });

  } catch (err) {
    console.error("Registration Error:", err);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
const Login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Validate input fields
    if ( !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }
    const isUser = await User.findOne({email})
  
    if (!isUser) {
      return res.status(400).json({
        message: "Incorrect email or password",
        success: false,
      });
    }
    
    // Hash the password (await is needed!)
    const Ispassword = await bcrypt.compare(password, isUser.password);
    if (!Ispassword) {
      return res.status(400).json({
        message: "Incorrect email or password",
        success: false,
      });
    }

const token = jwt.sign({email : isUser.email , password : isUser.password , id : isUser._id} , process.env.SCRET_KEY)
    return res.cookie("token" , token).status(200).json({
      message: "User Login successfully",
      success: true,
      isUser
    });

  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export {register , Login}