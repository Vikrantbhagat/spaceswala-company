// controllers/sellPropertyController.js
const SellProperty = require("../models/sellPropertySchema");

// @desc    Get all properties available for sale
// @route   GET /api/sell-properties
// @access  Public
const getAllSellProperties = async (req, res) => {
  try {
    const sellProperties = await SellProperty.find();

    if (!sellProperties || sellProperties.length === 0) {
      return res.status(404).json({ message: "No properties found for sale" });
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

module.exports = { getAllSellProperties };
