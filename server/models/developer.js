const mongoose = require("mongoose");

const developerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    company: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Developer", developerSchema);
