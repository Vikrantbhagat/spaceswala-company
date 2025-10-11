const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const { OAuth2Client } = require("google-auth-library");
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const registerUser = async (req, res) => {
  try {
    const { name, email, password, phoneNumber, role, location, profilePic } =
      req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      name,
      email,
      password,
      phoneNumber,
      role: role || "customer",
      location,
      profilePic:
        profilePic || "https://cdn-icons-png.flaticon.com/512/149/149071.png",
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        profilePic: user.profilePic,
        location: user.location,
        savedProperties: user.savedProperties,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    console.log("User from DB:", user);

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        profilePic: user.profilePic,
        location: user.location,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (err) {
    console.error("Login Error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

const googleAuth = async (req, res) => {
  try {
    // const { idToken } = req.body;
    // if (!idToken) {
    //   return res.status(400).json({ message: 'idToken is required' });
    // }
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ message: "token is required" });
    }
    // const idToken = token;

    // Verify ID token
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.VITE_GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    // payload contains many fields: email, name, picture, sub (google user id), email_verified, etc.
    const { sub: googleId, email, name, picture, email_verified } = payload;

    if (!email || !email_verified) {
      return res
        .status(400)
        .json({ message: "Google account email not verified" });
    }

    // Find existing user by email
    let user = await User.findOne({ email });

    if (!user) {
      // Create new user. We set a random password (not used) and mark provider if you want
      const randomPassword = googleId + Math.random().toString(36).slice(2); // random fallback
      user = await User.create({
        name: name || email.split("@")[0],
        email,
        password: randomPassword,
        phoneNumber: "", // optional — frontend can ask user to add later
        profilePic: picture || undefined,
        role: "customer",
        // optional provider fields:
        googleId,
        authProvider: "google",
      });
    } else {
      // Optionally update profilePic or googleId if missing
      let changed = false;
      if (!user.profilePic && picture) {
        user.profilePic = picture;
        changed = true;
      }
      if (!user.googleId) {
        user.googleId = googleId;
        changed = true;
      }
      if (changed) await user.save();
    }

    // Return same JWT format as local login/signup
    return res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      // optionally return other fields if you want:
      phoneNumber: user.phoneNumber,
      role: user.role,
      profilePic: user.profilePic,
      location: user.location,
      token: generateToken(user._id),
    });
  } catch (err) {
    console.error("Google Auth Error:", err);
    return res.status(500).json({ message: "Google sign-in failed" });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password"); // exclude password

    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        profilePic: user.profilePic,
        location: user.location,
        savedProperties: user.savedProperties,
      });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (err) {
    console.error("Profile Error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { registerUser, loginUser, googleAuth, getUserProfile };
