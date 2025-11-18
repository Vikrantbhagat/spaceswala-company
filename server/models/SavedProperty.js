const mongoose = require("mongoose");

const savedSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    propertyRef: { type: mongoose.Schema.Types.ObjectId, required: true },

    modelType: {
      type: String,
      required: true,
      enum: ["Property", "RentProperty", "CommercialProperty", "SellProperty"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SavedProperty", savedSchema);
