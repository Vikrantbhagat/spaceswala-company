const Property = require("../models/property");
const Lead = require("../models/lead");
const Meeting = require("../models/meeting");
const User = require("../models/user");

exports.getDashboard = async (req, res) => {
  try {
    // Total sales: sum of property prices (or any custom field)
    const properties = await Property.find({});
    const totalSales = properties.reduce((sum, prop) => sum + (prop.price || 0), 0);

    // New listings this month
    const now = new Date();
    const newListings = properties.filter(
      (prop) => new Date(prop.createdAt).getMonth() === now.getMonth()
    ).length;

    // Active agents
    const activeAgents = await User.countDocuments({ role: "broker" });

    // Pending closings (example: meetings with status scheduled)
    const pendingClosings = await Meeting.countDocuments({ status: "scheduled" });

    // Team performance: Example: each agent and total sales
    const brokers = await User.find({ role: "broker" });
    const teamPerformance = await Promise.all(
      brokers.map(async (b) => {
        const sales = await Property.find({ createdBy: b._id });
        const totalSales = sales.reduce((sum, p) => sum + (p.price || 0), 0);
        return { id: b._id, name: b.name, sales: totalSales };
      })
    );

    // Goals: example static targets
    const goals = {
      quarterlyCommission: totalSales * 0.05, // 5% of total sales
      quarterlyCommissionTarget: 1000000,
      newAgents: activeAgents,
      newAgentsTarget: 5,
      clientScore: 4.5,
      clientScoreTarget: 5,
    };

    res.json({
      totalSales,
      newListings,
      activeAgents,
      pendingClosings,
      teamPerformance,
      goals,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
