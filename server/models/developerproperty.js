const mongoose = require("mongoose");

const developerPropertySchema = new mongoose.Schema(
  {
    developerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Developer",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
    },
    propertyType: {
      type: String,
      enum: ["Residential", "Commercial", "Mixed Use"],
      default: "Residential",
    },
    totalUnits: {
      type: Number,
      default: 0,
    },
    priceRange: {
      min: Number,
      max: Number,
    },
    description: {
      type: String,
    },
    amenities: [String],
    images: [
      {
        url: String,
        publicId: String,
      },
    ],
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DeveloperProperty", developerPropertySchema);
