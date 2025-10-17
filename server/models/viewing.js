const mongoose = require("mongoose");

const viewingSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    broker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    scheduledDate: {
      type: Date,
      required: true,
    },
    duration: {
      type: Number,
      default: 30, // minutes
    },
    meetingType: {
      type: String,
      enum: ["in_person", "virtual"],
      default: "in_person",
    },
    meetingLink: { type: String },
    status: {
      type: String,
      enum: ["scheduled", "completed", "cancelled", "rescheduled"],
      default: "scheduled",
    },
    notes: { type: String },
    customerNotes: { type: String },
    brokerNotes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Viewing", viewingSchema);
