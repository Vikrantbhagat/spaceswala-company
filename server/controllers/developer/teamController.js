const TeamMember = require("../../models/teamMember");

// ✅ Get all team members
exports.getAllTeamMembers = async (req, res) => {
  try {
    const team = await TeamMember.find();
    res.json({ success: true, team });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Create a new team member
exports.createTeamMember = async (req, res) => {
  try {
    const { developerId, name, role, email, phone } = req.body;

    const existingMember = await TeamMember.findOne({ email });
    if (existingMember) {
      return res
        .status(400)
        .json({ success: false, message: "Email already exists" });
    }

    const teamMember = await TeamMember.create({
      developerId,
      name,
      role,
      email,
      phone,
    });

    res.status(201).json({
      success: true,
      message: "Team member added successfully",
      teamMember,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Update team member
exports.updateTeamMember = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await TeamMember.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!updated)
      return res.status(404).json({ success: false, message: "Member not found" });

    res.json({
      success: true,
      message: "Team member updated successfully",
      updated,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Delete team member
exports.deleteTeamMember = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await TeamMember.findByIdAndDelete(id);
    if (!deleted)
      return res.status(404).json({ success: false, message: "Member not found" });

    res.json({
      success: true,
      message: "Team member removed successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
