const mongoose = require("mongoose");
const CommercialProperty = require("../models/commercialProperty");

// @desc    Get all commercial properties
// @route   GET /api/commercial-properties
// @access  Public
const getAllCommercialProperties = async (req, res) => {
  try {
    const { location, type, status } = req.query;
    
    // Build filter object
    const filter = { isActive: true };
    
    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }
    
    if (type) {
      filter.type = type;
    }
    
    if (status) {
      filter.status = status;
    }

    const properties = await CommercialProperty.find(filter).sort({ createdAt: -1 });

    if (!properties || properties.length === 0) {
      return res.status(200).json({
        success: true,
        total: 0,
        data: [],
        message: "No commercial properties found",
      });
    }

    res.status(200).json({
      success: true,
      total: properties.length,
      data: properties,
    });
  } catch (error) {
    console.error("Error fetching commercial properties:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching commercial properties",
      error: error.message,
    });
  }
};

// @desc    Get single commercial property by ID
// @route   GET /api/commercial-properties/:id
// @access  Public
const getCommercialPropertyById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Property ID is required",
      });
    }

    // Check if it's a MongoDB ObjectId or a propertyId string
    let property;
    if (mongoose.Types.ObjectId.isValid(id)) {
      property = await CommercialProperty.findOne({ _id: id, isActive: true });
    } else {
      // Try to find by propertyId (for backward compatibility)
      property = await CommercialProperty.findOne({
        propertyId: id,
        isActive: true,
      });
    }

    if (!property) {
      console.log(`Property not found with ID: ${id}`);
      return res.status(404).json({
        success: false,
        message: "Commercial property not found",
      });
    }

    res.status(200).json({
      success: true,
      data: property,
    });
  } catch (error) {
    console.error("Error fetching commercial property:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching commercial property",
      error: error.message,
    });
  }
};

// @desc    Create a new commercial property
// @route   POST /api/commercial-properties
// @access  Private (Admin/Developer)
const createCommercialProperty = async (req, res) => {
  try {
    const propertyData = req.body;

    // Generate propertyId if not provided
    if (!propertyData.propertyId) {
      propertyData.propertyId = `CP${Date.now()}`;
    }

    const property = await CommercialProperty.create(propertyData);

    res.status(201).json({
      success: true,
      message: "Commercial property created successfully",
      data: property,
    });
  } catch (error) {
    console.error("Error creating commercial property:", error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Property ID already exists",
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error while creating commercial property",
      error: error.message,
    });
  }
};

// @desc    Update a commercial property
// @route   PUT /api/commercial-properties/:id
// @access  Private (Admin/Developer)
const updateCommercialProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    let property;
    if (mongoose.Types.ObjectId.isValid(id)) {
      property = await CommercialProperty.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true }
      );
    } else {
      property = await CommercialProperty.findOneAndUpdate(
        { propertyId: id },
        updateData,
        { new: true, runValidators: true }
      );
    }

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Commercial property not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Commercial property updated successfully",
      data: property,
    });
  } catch (error) {
    console.error("Error updating commercial property:", error);
    res.status(500).json({
      success: false,
      message: "Server error while updating commercial property",
      error: error.message,
    });
  }
};

// @desc    Delete a commercial property (soft delete)
// @route   DELETE /api/commercial-properties/:id
// @access  Private (Admin/Developer)
const deleteCommercialProperty = async (req, res) => {
  try {
    const { id } = req.params;

    let property;
    if (mongoose.Types.ObjectId.isValid(id)) {
      property = await CommercialProperty.findByIdAndUpdate(
        id,
        { isActive: false },
        { new: true }
      );
    } else {
      property = await CommercialProperty.findOneAndUpdate(
        { propertyId: id },
        { isActive: false },
        { new: true }
      );
    }

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Commercial property not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Commercial property deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting commercial property:", error);
    res.status(500).json({
      success: false,
      message: "Server error while deleting commercial property",
      error: error.message,
    });
  }
};

module.exports = {
  getAllCommercialProperties,
  getCommercialPropertyById,
  createCommercialProperty,
  updateCommercialProperty,
  deleteCommercialProperty,
};
