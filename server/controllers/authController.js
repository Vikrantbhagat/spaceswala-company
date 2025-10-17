const User = require("../models/User");
const { OAuth2Client } = require("google-auth-library");

// Initialize Google OAuth client
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// In your registerUser function in authController.js
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, role, phoneNumber, location, company } =
      req.body;

    // Validation
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please fill all required fields" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Additional validation for brokers
    if (role === "broker" && !company) {
      return res
        .status(400)
        .json({ message: "Company name is required for brokers" });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || "customer",
      phoneNumber: phoneNumber || "",
      location: location || "",
      company: company || "",
    });

    const generateToken = require("../utils/generateToken");
    const token = generateToken(user._id);

    res.status(201).json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phoneNumber: user.phoneNumber,
        location: user.location,
        company: user.company,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error during registration" });
  }
};

// Login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide email and password" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isPasswordMatch = await user.matchPassword(password);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const generateToken = require("../utils/generateToken");
    const token = generateToken(user._id);

    res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phoneNumber: user.phoneNumber,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error during login" });
  }
};

// Google Login (Fixed)
exports.googleAuth = async (req, res) => {
  try {
    const { token: googleToken } = req.body;

    if (!googleToken) {
      return res.status(400).json({ message: "Google token is required" });
    }

    console.log("Received Google token for verification");

    // Verify the Google token
    const ticket = await client.verifyIdToken({
      idToken: googleToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, picture, sub: googleId } = payload;

    console.log("Google auth successful for:", email);

    if (!email) {
      return res.status(400).json({ message: "Invalid Google token" });
    }

    // Find or create user
    let user = await User.findOne({
      $or: [{ email }, { googleId }],
    });

    if (!user) {
      user = await User.create({
        name,
        email,
        password: Math.random().toString(36).slice(-8) + "Aa1!", // Strong random password
        googleId,
        authProvider: "google",
        role: "customer", // Default role
        isEmailVerified: true, // Google emails are verified
        picture: picture || "",
      });
      console.log("New user created via Google:", email);
    } else {
      // Update existing user with Google ID if not set
      if (!user.googleId) {
        user.googleId = googleId;
        user.authProvider = "google";
        await user.save();
      }
      console.log("Existing user logged in via Google:", email);
    }

    const generateToken = require("../utils/generateToken");
    const jwtToken = generateToken(user._id);

    res.status(200).json({
      token: jwtToken,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phoneNumber: user.phoneNumber,
        picture: user.picture,
      },
    });
  } catch (error) {
    console.error("Google auth error:", error);

    if (error.message.includes("Token used too late")) {
      return res.status(400).json({ message: "Google token has expired" });
    }

    res.status(500).json({
      message: "Google authentication failed",
      error: error.message,
    });
  }
};

// Get Profile
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
