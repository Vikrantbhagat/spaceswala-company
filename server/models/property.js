import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    price: {
      type: String,
      required: true,
    },
    deposit: {
      type: String,
    },
    image: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      default: 0,
    },
    bedrooms: {
      type: Number,
      required: true,
    },
    bathrooms: {
      type: Number,
      required: true,
    },
    area: {
      type: String,
    },
    postedBy: {
      type: String,
      enum: ["Owner", "Agent"],
      default: "Owner",
    },
    furnishing: {
      type: String,
      enum: ["Fully Furnished", "Semi-Furnished", "Unfurnished"],
      required: true,
    },
    propertyType: {
      type: String,
      enum: ["Apartment", "Flat", "Villa", "Studio"],
      required: true,
    },
    availableFrom: {
      type: String,
    },
    parking: {
      type: String,
      enum: ["Yes", "No"],
    },
    facing: {
      type: String,
      enum: ["East", "West", "North", "South"],
    },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

<<<<<<< HEAD:server/models/Property.js
const Property = mongoose.model("Property", propertySchema);
export default Property;
=======
module.exports = mongoose.model("property", propertySchema);
>>>>>>> 2caa1dc009953c6abbe4a38a0c0b173f1ea3fcee:server/models/property.js
