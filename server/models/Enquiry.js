const mongoose = require("mongoose");

// Check if model already exists to prevent OverwriteModelError
const Enquiry =
  mongoose.models.Enquiry ||
  mongoose.model(
    "Enquiry",
    new mongoose.Schema(
      {
        name: {
          type: String,
          required: [true, "Please enter your name"],
          trim: true,
          minlength: 2,
        },
        email: {
          type: String,
          required: [true, "Please enter your email"],
          trim: true,
          lowercase: true,
          match: [/\S+@\S+\.\S+/, "Please enter a valid email address"],
        },
        phone: {
          type: String,
          required: [true, "Please enter your phone number"],
          trim: true,
          match: [/^\d{10,15}$/, "Please enter a valid phone number"],
        },
        message: {
          type: String,
          required: [true, "Please enter your message"],
          trim: true,
        },
        propertyType: {
          type: String,
          enum: ["Row House", "PG", "Villa", "Apartment", "Commercial", "Land"],
          required: [true, "Please select a property type"],
        },
        transactionType: {
          type: String,
          enum: ["Buy", "Rent", "Sell"],
          required: [true, "Please select a transaction type"],
        },
        city: {
          type: String,
          trim: true,
          required: [true, "Please enter a city"],
        },
        budget: {
          type: Number,
          default: null,
        },
        propertyId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Property",
          default: null,
        },
      },
      { timestamps: true }
    )
  );

module.exports = Enquiry;
