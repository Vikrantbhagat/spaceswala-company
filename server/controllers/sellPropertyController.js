// controllers/sellPropertyController.js
const SellProperty = require("../models/sellPropertySchema");

// ✅ @desc   Create a new property for sale
// ✅ @route  POST /api/sellproperty/createproperty
// ✅ @access Public
const createProperty = async (req, res) => {
  try {
    const {
      title,
      location,
      price,
      owner,
      email,
      phone,
      amenities,
      description,
      propertystatus,
      type,
      area,
      latitude,
      longitude,
    } = req.body;

    // If you are uploading images using multer:
    const images = req.files ? req.files.map((file) => file.path) : [];

    // Create a new property document
    const newProperty = new SellProperty({
      title,
      location,
      price,
      owner,
      email,
      phone,
      amenities,
      description,
      propertystatus,
      type,
      area,
      latitude,
      longitude,
      images,
    });

    // Save it to MongoDB
    await newProperty.save();

    res.status(201).json({
      success: true,
      message: "Property created successfully",
      data: newProperty,
    });
  } catch (error) {
    console.error("❌ Error creating property:", error);
    res.status(500).json({
      success: false,
      message: "Server error while creating property",
    });
  }
};

// ✅ @desc   Get all properties available for sale
// ✅ @route  GET /api/sellproperty
// ✅ @access Public
const getAllSellProperties = async (req, res) => {
  try {
    const sellProperties = await SellProperty.find();

    if (!sellProperties || sellProperties.length === 0) {
      return res
        .status(404)
        .json({ message: "No properties found for sale" });
    }

    res.status(200).json({
      success: true,
      total: sellProperties.length,
      data: sellProperties,
    });
  } catch (error) {
    console.error("Error fetching sell properties:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching sell property data",
    });
  }
};

module.exports = { createProperty, getAllSellProperties };