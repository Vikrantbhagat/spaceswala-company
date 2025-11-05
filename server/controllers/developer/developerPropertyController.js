const DeveloperProperty = require("../../models/developerproperty");

// ➤ Create new developer property
exports.createDeveloperProperty = async (req, res) => {
  try {
    const {
      developerId,
      name,
      location,
      propertyType,
      totalUnits,
      priceRange,
      description,
      amenities,
      images,
      status,
    } = req.body;

    if (!developerId || !name || !location) {
      return res
        .status(400)
        .json({ message: "developerId, name, and location are required" });
    }

    const property = new DeveloperProperty({
      developerId,
      name,
      location,
      propertyType,
      totalUnits,
      priceRange,
      description,
      amenities,
      images,
      status,
    });

    const savedProperty = await property.save();
    res
      .status(201)
      .json({ message: "✅ Property created successfully", data: savedProperty });
  } catch (error) {
    console.error("Error creating developer property:", error);
    res
      .status(500)
      .json({ message: "Error creating property", error: error.message });
  }
};

// ➤ Get all developer properties
exports.getAllDeveloperProperties = async (req, res) => {
  try {
    const properties = await DeveloperProperty.find();
    res.status(200).json({ count: properties.length, data: properties });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching properties", error: error.message });
  }
};

// ➤ Get single property by ID
exports.getDeveloperPropertyById = async (req, res) => {
  try {
    const property = await DeveloperProperty.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    res.status(200).json({ data: property });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching property", error: error.message });
  }
};

// ➤ Update property
exports.updateDeveloperProperty = async (req, res) => {
  try {
    const property = await DeveloperProperty.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!property) return res.status(404).json({ message: "Property not found" });

    res
      .status(200)
      .json({ message: "✅ Property updated successfully", data: property });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating property", error: error.message });
  }
};

// ➤ Delete property
exports.deleteDeveloperProperty = async (req, res) => {
  try {
    const property = await DeveloperProperty.findByIdAndDelete(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    res.status(200).json({ message: "🗑️ Property deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting property", error: error.message });
  }
};
