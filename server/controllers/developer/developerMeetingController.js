const DeveloperMeeting = require("../../models/developermeeting");

// ➤ Create a new meeting
exports.createMeeting = async (req, res) => {
  try {
    const { leadId, propertyId, meetingDate, meetingMode, location, notes } = req.body;

    if (!leadId || !propertyId || !meetingDate) {
      return res.status(400).json({ message: "leadId, propertyId, and meetingDate are required" });
    }

    const newMeeting = new DeveloperMeeting({
      leadId,
      propertyId,
      meetingDate,
      meetingMode,
      location,
      notes,
    });

    const savedMeeting = await newMeeting.save();

    res.status(201).json({
      message: "✅ Meeting created successfully",
      data: savedMeeting,
    });
  } catch (error) {
    console.error("Error creating meeting:", error);
    res.status(500).json({ message: "Error creating meeting", error: error.message });
  }
};

// ➤ Get all meetings
exports.getAllMeetings = async (req, res) => {
  try {
    const meetings = await DeveloperMeeting.find()
      .populate("leadId")
      .populate("propertyId");
    res.status(200).json({
      message: "✅ Meetings fetched successfully",
      data: meetings,
    });
  } catch (error) {
    console.error("Error fetching meetings:", error);
    res.status(500).json({ message: "Error fetching meetings", error: error.message });
  }
};

// ➤ Get single meeting by ID
exports.getMeetingById = async (req, res) => {
  try {
    const meeting = await DeveloperMeeting.findById(req.params.id)
      .populate("leadId")
      .populate("propertyId");

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    res.status(200).json({ message: "✅ Meeting found", data: meeting });
  } catch (error) {
    res.status(500).json({ message: "Error fetching meeting", error: error.message });
  }
};

// ➤ Update meeting
exports.updateMeeting = async (req, res) => {
  try {
    const updatedMeeting = await DeveloperMeeting.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedMeeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    res.status(200).json({
      message: "✅ Meeting updated successfully",
      data: updatedMeeting,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating meeting", error: error.message });
  }
};

// ➤ Delete meeting
exports.deleteMeeting = async (req, res) => {
  try {
    const deleted = await DeveloperMeeting.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    res.status(200).json({ message: "🗑️ Meeting deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting meeting", error: error.message });
  }
};
