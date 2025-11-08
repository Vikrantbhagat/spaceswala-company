const User = require("../../models/user");
const Property = require("../../models/property");
const Lead = require("../../models/lead");
const Meeting = require("../../models/meeting");

// Allowed roles for management
const ALLOWED_ROLES = ["customer", "broker", "developer", "admin"];

const generateTempPassword = () =>
  Math.random().toString(36).slice(-8) + "Aa1!";

// 📊 Dashboard overview
exports.getDashboardStats = async (req, res) => {
  try {
    const totalDevelopers = await User.countDocuments({ role: "developer" });
    const totalBrokers = await User.countDocuments({ role: "broker" });
    const totalCustomers = await User.countDocuments({ role: "customer" });
    const totalProperties = await Property.countDocuments();
    const totalLeads = await Lead.countDocuments();
    const totalMeetings = await Meeting.countDocuments();

    res.json({
      success: true,
      data: {
        totalDevelopers,
        totalBrokers,
        totalCustomers,
        totalProperties,
        totalLeads,
        totalMeetings,
      },
    });
  } catch (error) {
    console.error("Admin Dashboard Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create a new user (admin)
exports.createUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      phoneNumber = "",
      location = "",
      company = "",
    } = req.body;

    if (!name || !email || !role) {
      return res
        .status(400)
        .json({ success: false, message: "Name, email and role are required" });
    }

    if (!ALLOWED_ROLES.includes(role)) {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res
        .status(409)
        .json({ success: false, message: "Email already exists" });
    }

    const tempPassword = password && password.trim() ? password.trim() : generateTempPassword();

    const user = new User({
      name,
      email,
      password: tempPassword,
      role,
      phoneNumber,
      location,
      company,
    });
    await user.save();

    const safe = user.toObject();
    delete safe.password;

    res.status(201).json({
      success: true,
      data: safe,
      meta: password ? undefined : { tempPassword },
    });
  } catch (error) {
    console.error("Admin createUser error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update user (admin)
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (updates.email && updates.email !== user.email) {
      const exists = await User.findOne({ email: updates.email });
      if (exists) {
        return res.status(409).json({ success: false, message: "Email already in use" });
      }
    }

    if (updates.role && !ALLOWED_ROLES.includes(updates.role)) {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }

    const fields = ["name", "email", "role", "phoneNumber", "location", "company"];
    fields.forEach((f) => {
      if (updates[f] !== undefined) user[f] = updates[f];
    });

    if (updates.password && updates.password.trim()) {
      user.password = updates.password.trim();
    }

    await user.save();

    const safe = user.toObject();
    delete safe.password;
    res.json({ success: true, data: safe });
  } catch (error) {
    console.error("Admin updateUser error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete user (admin)
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user && String(req.user._id) === String(id)) {
      return res.status(400).json({ success: false, message: "Cannot delete own account" });
    }

    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, message: "User deleted" });
  } catch (error) {
    console.error("Admin deleteUser error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 👥 Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🏘️ Get all properties
exports.getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find().populate("developer", "name email");
    res.json({ success: true, data: properties });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 📞 Get all leads
exports.getAllLeads = async (req, res) => {
  try {
    const leads = await Lead.find().populate("assignedTo", "name email role");
    res.json({ success: true, data: leads });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 📅 Get all meetings
exports.getAllMeetings = async (req, res) => {
  try {
    const meetings = await Meeting.find()
      .populate("lead", "name email")
      .populate("broker", "name email");
    res.json({ success: true, data: meetings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
