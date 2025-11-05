const express = require("express");
const router = express.Router();
const {
  getDashboardStats,
  getAllUsers,
  getAllProperties,
  getAllLeads,
  getAllMeetings,
} = require("../../controllers/admin/adminController");
const { protect, adminOnly } = require("../../middleware/authMiddleware");

// ✅ Admin Dashboard Overview
router.get("/dashboard", protect, adminOnly, getDashboardStats);

// 👥 All Users
router.get("/users", protect, adminOnly, getAllUsers);

// 🏘️ All Properties
router.get("/properties", protect, adminOnly, getAllProperties);

// 📞 All Leads
router.get("/leads", protect, adminOnly, getAllLeads);

// 📅 All Meetings
router.get("/meetings", protect, adminOnly, getAllMeetings);

module.exports = router;
