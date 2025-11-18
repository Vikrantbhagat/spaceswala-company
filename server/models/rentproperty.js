const mongoose = require("mongoose");

const rentPropertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    location: { type: String, required: true },
    price: { type: Number, required: true },
    bedrooms: { type: Number, required: true },
    furnishing: { type: String, enum: ["Furnished", "Semi-Furnished", "Unfurnished"], required: true },
    propertyType: { type: String, enum: ["Apartment", "Villa", "Studio", "Independent House"], required: true },
    parking: { type: String, enum: ["Yes", "No"], required: true },
    facing: { type: String, enum: ["East", "West", "North", "South"], required: true },
    images: {
      type: [String],   // Array of strings
      // required: true
    },
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("RentProperty", rentPropertySchema);
