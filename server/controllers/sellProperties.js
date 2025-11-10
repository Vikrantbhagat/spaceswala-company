const sellProperty = require("../models/sellProperties");
const cloudinary = require("../config/cloudinary");

// Convert buffer to base64
const bufferToDataUri = (file) => {
  return `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;
};

exports.createProperty = async (req, res) => {
  const {
    title,
    location,
    price,
    owner,
    email,
    phone,
    amenities,
    description,
    type,
    propertystatus,
    area,
    latitude,
    longitude
  } = req.body;

  // Fixed validation: removed image check
  if (
    !title ||
    !location ||
    !price ||
    !owner ||
    !email ||
    !phone ||
    !amenities ||
    !description ||
    !type ||
    !propertystatus ||
    !area
  ) {
    return res.json({
      success: false,
      message: "Please enter all required details"
    });
  }

  try {
    const uploadedImages = [];
    let maplink = "";

    if (latitude && longitude) {
      maplink = `https://www.google.com/maps/@${latitude},${longitude}`;
    }

    // Upload images to Cloudinary
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const base64String = bufferToDataUri(file);
        const uploaded = await cloudinary.uploader.upload(base64String, {
          folder: "properties"
        });
        uploadedImages.push(uploaded.secure_url);
      }
    }

    const property = new sellProperty({
      title,
      amenities,
      price,
      location,
      owner,
      email,
      phone,
      images: uploadedImages,
      description,
      type,
      propertystatus,
      area,
      latitude,
      longitude,
      maplink
    });

    await property.save();

    return res.json({
      success: true,
      message: "Property added successfully"
    });

  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
