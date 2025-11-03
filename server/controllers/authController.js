const User = require("../models/User");
const { OAuth2Client } = require("google-auth-library");
const generateToken = require("../utils/generateToken");

// Initialize Google OAuth client
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// =============================
// 🟢 Register User
// =============================
exports.registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      phoneNumber,
      location,
      company,
      organization,
    } = req.body;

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

    // Role-based validation
    if (role === "broker" && !company) {
      return res
        .status(400)
        .json({ message: "Company name is required for brokers" });
    }

    if (role === "developer" && !organization) {
      return res
        .status(400)
        .json({ message: "Organization name is required for developers" });
    }

    // Create new user
    const user = await User.create({
      name,
      email,
      password,
      role: role || "customer",
      phoneNumber: phoneNumber || "",
      location: location || "",
      company: company || "",
      organization: organization || "",
    });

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
        organization: user.organization,
      },
    });
  } catch (error) {
    console.error("❌ Registration Error:", error);
    res.status(500).json({ message: "Server error during registration" });
  }
};

// =============================
// 🟢 Login User
// =============================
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

    const token = generateToken(user._id);

    res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phoneNumber: user.phoneNumber,
        location: user.location,
        company: user.company,
        organization: user.organization,
      },
    });
  } catch (error) {
    console.error("❌ Login Error:", error);
    res.status(500).json({ message: "Server error during login" });
  }
};

// =============================
// 🟢 Google OAuth Login
// =============================
exports.googleAuth = async (req, res) => {
  try {
    const { token: googleToken } = req.body;

    if (!googleToken) {
      return res.status(400).json({ message: "Google token is required" });
    }

    // Verify Google token
    const ticket = await client.verifyIdToken({
      idToken: googleToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, picture, sub: googleId } = payload;

    if (!email) {
      return res.status(400).json({ message: "Invalid Google token" });
    }

    // Check if user already exists
    let user = await User.findOne({
      $or: [{ email }, { googleId }],
    });

    if (!user) {
      // New Google user
      user = await User.create({
        name,
        email,
        password: Math.random().toString(36).slice(-8) + "Aa1!",
        googleId,
        authProvider: "google",
        role: "customer",
        isEmailVerified: true,
        picture: picture || "",
      });
      console.log("🆕 New Google user created:", email);
    } else {
      // Existing user: update missing Google info
      if (!user.googleId) {
        user.googleId = googleId;
        user.authProvider = "google";
        await user.save();
      }
      console.log("✅ Existing Google user logged in:", email);
    }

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
    console.error("❌ Google Auth Error:", error.message);

    if (error.message.includes("Token used too late")) {
      return res.status(400).json({ message: "Google token has expired" });
    }

    res.status(500).json({
      message: "Google authentication failed",
      error: error.message,
    });
  }
};

// =============================
// 🟢 Get Logged-In User Profile
// =============================
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    console.error("❌ Profile Fetch Error:", error);
    res.status(500).json({ message: "Server error fetching profile" });
  }
};
