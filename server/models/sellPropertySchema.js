const mongoose = require("mongoose");



const sellPropertySchema = new mongoose.Schema({
  propertyTitle: { type: String, required: true },
  location: { type: String, required: true },
  expectedPrice: { type: Number, required: true },
  ownerName: { type: String, required: true },
  emailAddress: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  amenities: [{ type: String, required: true }], // ['wifi', 'parking', 'furnished']
  images: [{ type: String, required: true }], // URLs of property images,
  description: { type: String, required : true},
  propertystatus: { type: String, required: true },
  type: { type: String, required: true },
  area: { type: String, required: true },
  latitude: { type: String },
  longitude: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("SellProperty", sellPropertySchema);