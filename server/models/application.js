const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "under_review"],
      default: "pending",
    },
    employmentInfo: {
      occupation: { type: String, required: true },
      
      company: { type: String, required: true },
      monthlyIncome: { type: Number, required: true },
    },
    personalInfo: {
      dateOfBirth: { type: Date, required: true },
      emergencyContact: {
        name: { type: String, required: true },
        phone: { type: String, required: true },
      },
    },
    message: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
