const luxuryProperty = require("../models/luxuryProperties");

const getLuxuryProperty = async (req, res) => {
  try {
    const luxuryProperties = await luxuryProperty.find();
    return res.json(luxuryProperties);
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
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
