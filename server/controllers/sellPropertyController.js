// controllers/sellPropertyController.js
const SellProperty = require("../models/sellPropertySchema");
const cloudinary = require("../config/cloudinary")

// ✅ @desc   Create a new property for sale
// ✅ @route  POST /api/sellproperty/createproperty
// ✅ @access Public
const createProperty = async (req, res) => {
  try {
    const {
      propertyTitle,
      location,
      expectedPrice,
      ownerName,
      emailAddress,
      phoneNumber,
      amenities,
      description,
      propertystatus,
      type,
      area,
      latitude,
      longitude,
    } = req.body;

    if (!propertyTitle || !location || !expectedPrice || !ownerName || !emailAddress || !phoneNumber || !amenities || !description || !propertystatus || !type || !area) {
        return res.status(400).json({success : false, message : "Please fill all required fields", test: req.body})
    }

    const amenitiesArray = typeof amenities === "string"
    ? amenities.split(",").map((a) => a.trim())
    : [];
    
    let uploadedImages = []
    if (req.files && req.files.length > 0) {
        for (const file of req.files) {
            const base64 = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`
            const result = await cloudinary.uploader.upload(base64, {
                folder: "properties",
            })
            uploadedImages.push(result.secure_url)
        }
    }

    // Create a new property document
    const newProperty = new SellProperty({
      propertyTitle,
      location,
      expectedPrice,
      ownerName,
      emailAddress,
      phoneNumber,
      amenities : amenitiesArray,
      description,
      propertystatus,
      type,
      area,
      latitude,
      longitude,
      images : uploadedImages,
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
      erros: error,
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