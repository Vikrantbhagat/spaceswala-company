const mongoose = require("mongoose");

const propertyApprovalSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },
    broker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    reviewedAt: { type: Date },
    adminNotes: { type: String },
    rejectionReason: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PropertyApproval", propertyApprovalSchema);
