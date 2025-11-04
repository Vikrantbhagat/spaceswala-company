// import express from "express";
// import { addProperty, getProperties } from "../controllers/propertyController.js";

// const router = express.Router();

// router.post("/", addProperty);   // ➕ Add property
// router.get("/", getProperties);  // 📋 Get all properties

// export default router;



import express from "express";
import Property from "../models/Property.js"; // MongoDB model
const router = express.Router();

// ✅ GET all properties
router.get("/", async (req, res) => {
  try {
    const properties = await Property.find();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ POST new property
router.post("/", async (req, res) => {
  try {
    const newProperty = new Property(req.body);
    await newProperty.save();
    res.status(201).json(newProperty);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
