const luxuryProperty = require("../models/luxuryProperties");

const getLuxuryProperty = async (req, res) => {
  try {
    const luxuryProperties = await luxuryProperty.find();
    res.status(201).json({
      success: true,
      message: "Properties fetched successfully",
      data: luxuryProperties,
    });
  } catch (error) {
    console.error("❌ Error creating property:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching properties",
      errors: error,
    });
  }
};

const createLuxuryProperty = async (req, res) => {
  const { title, location, description, price, image } = req.body;

  if (!title || !location || !price || !image || !description) {
    return res.json({ success: false, message: "Please enter the details" });
  }

  try {
    const property = new luxuryProperty({
      title,
      location,
      description,
      price,
      images: image,
    });

    await property.save();

    return res.json({
      success: true,
      message: "Property added successfully",
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

module.exports = {
  getLuxuryProperty,
  createLuxuryProperty,
};
