const mongoose = require("mongoose");



const sellPropertySchema = new mongoose.Schema({
  propertyTitle: { type: String, required: true },
  location: { type: String, required: true },
  expectedPrice: { type: Number, required: true },
  ownerName: { type: String, required: true },
  emailAddress: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  amenities: [{ type: String }], // ['wifi', 'parking', 'furnished']
  images: [{ type: String }], // URLs of property images
});

module.exports = mongoose.model("SellProperty", sellPropertySchema);