const mongoose = require("mongoose");

const DeveloperMeetingSchema = new mongoose.Schema(
  {
    leadId: { type: mongoose.Schema.Types.ObjectId, ref: "DeveloperLead", required: true },
    propertyId: { type: mongoose.Schema.Types.ObjectId, ref: "Property", required: true },
    meetingDate: { type: Date, required: true },
    meetingMode: { type: String, enum: ["In-Person", "Online"], default: "In-Person" },
    location: { type: String },
    notes: { type: String },
    status: { type: String, enum: ["Scheduled", "Completed", "Cancelled"], default: "Scheduled" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DeveloperMeeting", DeveloperMeetingSchema);
