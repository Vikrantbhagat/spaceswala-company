const asyncHandler = require("express-async-handler");
const Property = require("../models/property");

// Add Property
const addProperty = asyncHandler(async (req, res) => {
  try {
    const newProperty = new Property(req.body);
    await newProperty.save();
    res.status(201).json(newProperty);
  } catch (err) {
    console.error("Error adding property:", err);
    res.status(500).json({ message: err.message });
  }
});

// Get All Properties
const getProperties = asyncHandler(async (req, res) => {
  try {
    const properties = await Property.find();
    res.status(200).json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = { addProperty, getProperties };
