const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  developerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Developer",
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ["Residential", "Commercial", "Mixed Use"],
    default: "Residential",
  },
  priceRange: {
    min: { type: Number, required: true },
    max: { type: Number, required: true },
  },
  totalUnits: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ["Planning", "Ongoing", "Completed"],
    default: "Planning",
  },
  launchDate: {
    type: Date,
  },
  completionDate: {
    type: Date,
  },
  description: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Project", projectSchema);
