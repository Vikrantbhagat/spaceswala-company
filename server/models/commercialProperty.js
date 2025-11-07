const mongoose = require("mongoose");

const commercialPropertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    complex: {
      type: String,
      required: true,
      trim: true,
    },
    furnishing: {
      type: String, 
      required: true,
      enum: ["Fully Furnished", "Semi-Furnished", "Unfurnished"],
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },
    pricePerSqft: {
      type: String,
      required: true,
    },
    carpetArea: {
      type: String,
      required: true,
    },
    washroom: {
      type: String,
      default: "N/A",
    },
    status: {
      type: String,
      required: true,
      enum: ["Ready to Move", "Under Construction", "Open Plot", "Semi-Furnished", "Furnished"],
    },
    builder: {
      type: String,
      required: true,
    },
    units: {
      type: String,
      default: "1",
    },
    type: {
      type: String,
      required: true,
      enum: ["Industrial Land", "Office Space", "Retail Space", "Premium Office Space", "IT Office Space"],
    },
    posted: {
      type: String,
      default: () => new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
    },
    propertyId: {
      type: String,
      unique: true,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    images: [{
      type: String,
    }],
    tags: [{
      type: String,
    }],
    moreDetails: {
      price: {
        type: String,
        required: true,
      },
      bookingAmount: {
        type: String,
        required: true,
      },
      address: {
        type: String,
        required: true,
      },
      floorsAllowed: {
        type: String,
        required: true,
      },
      landmarks: {
        type: String,
        required: true,
      },
      widthOfRoad: {
        type: String,
        required: true,
      },
      description: {
        type: String,
        required: true,
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
commercialPropertySchema.index({ location: 1 });
commercialPropertySchema.index({ type: 1 });
commercialPropertySchema.index({ isActive: 1 });

module.exports = mongoose.model("CommercialProperty", commercialPropertySchema);
