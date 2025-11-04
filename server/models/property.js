const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    price: { type: Number },
    location: { type: String },
    images: [{ type: String }],
    status: {
      type: String,
      enum: ["available", "sold", "rented"],
      default: "available",
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("property", propertySchema);
