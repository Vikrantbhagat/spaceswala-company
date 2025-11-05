const User = require("../../models/user");
const Property = require("../../models/property");
const Lead = require("../../models/lead");
const Meeting = require("../../models/meeting");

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
