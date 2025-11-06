const mongoose = require("mongoose");

const propertyUnitSchema = new mongoose.Schema(
  {
    unitName: { type: String, required: true },
    type: { type: String }, // e.g., "2BHK", "3BHK"
    price: { type: Number, required: true },
    size: { type: String }, // optional
    floor: { type: String }, // optional
  },
  { timestamps: true }
);

module.exports = mongoose.model("PropertyUnit", propertyUnitSchema);
