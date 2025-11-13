const RentProperty = require("../models/rentproperty");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ✅ Create folder for uploads if not exists
const uploadDir = path.join(__dirname, "../uploads/rentproperties");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ✅ Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

// ✅ Multer upload middleware (accept multiple images)
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error("Only JPG, JPEG, PNG, WEBP images allowed"));
  },
}).array("images", 8);

// ✅ Add new rent property
const addRentProperty = (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }

    try {
      const {
        title,
        location,
        price,
        bedrooms,
        furnishing,
        propertyType,
        parking,
        facing,
        description,
        area,
      } = req.body;

      if (!title || !location || !price || !bedrooms) {
        return res.status(400).json({ message: "Required fields missing" });
      }

      const imagePaths = req.files?.map((file) => `/uploads/rentproperties/${file.filename}`) || [];

      const newProperty = new RentProperty({
        title,
        location,
        price,
        bedrooms,
        furnishing,
        propertyType,
        parking,
        facing,
        description,
        area,
        image: imagePaths.length > 0 ? imagePaths[0] : null, // store only first image (or update model to store array)
      });

      await newProperty.save();

      return res.status(201).json({
        message: "Rent property added successfully",
        property: newProperty,
      });
    } catch (error) {
      console.error("Error adding property:", error);
      return res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
  });
};

// ✅ Get all rent properties
const getAllRentProperty = async (req, res) => {
  try {
    const properties = await RentProperty.find().sort({ createdAt: -1 });
    res.status(200).json(properties);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch properties" });
  }
};

// ✅ Get a single property by ID
const getRentPropertyById = async (req, res) => {
  try {
    const property = await RentProperty.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });
    res.status(200).json(property);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch property" });
  }
};

// ✅ Delete a rent property
const deleteRentProperty = async (req, res) => {
  try {
    const property = await RentProperty.findById(req.params.id);
    if (!property) return res.status(404).json({ message: "Property not found" });

    if (property.image && fs.existsSync(path.join(__dirname, `../${property.image}`))) {
      fs.unlinkSync(path.join(__dirname, `../${property.image}`));
    }

    await RentProperty.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Property deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete property" });
  }
};

module.exports = {
  addRentProperty,
  getAllRentProperty,
  getRentPropertyById,
  deleteRentProperty,
};