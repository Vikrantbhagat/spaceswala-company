const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  registerUser,
  loginUser,
  googleAuth,
  getUserProfile,
} = require("../controllers/authController");

// Routes with /auth prefix (handled in server.js)
router.post("/signup", registerUser);
router.post("/login", loginUser);
router.post("/google-login", googleAuth);
router.get("/profile", protect, getUserProfile);

module.exports = router;
