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
      trim: true,
    },
    propertyType: {
      type: String,
      enum: ["Apartment", "Villa", "Plot", "Commercial", "Other"], // ✅ added your values
      default: "Apartment",
    },
    totalUnits: {
      type: Number,
      default: 0,
    },
    priceRange: {
      type: String,
    },
    description: {
      type: String,
    },
    amenities: [
      {
        type: String,
      },
    ],
    images: [
      {
        type: String, // ✅ allow array of image URLs or names
      },
    ],
    status: {
      type: String,
      enum: ["Available", "Sold", "Under Construction", "Completed"], // ✅ updated enum
      default: "Available",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DeveloperProperty", developerPropertySchema);
