<<<<<<< HEAD
import Property from "../models/Property.js";
=======
const asyncHandler = require("express-async-handler");
const Property = require("../models/property");
>>>>>>> 2caa1dc009953c6abbe4a38a0c0b173f1ea3fcee

export const addProperty = async (req, res) => {
  try {
    const newProperty = new Property(req.body);
    await newProperty.save();
    res.status(201).json(newProperty);
  } catch (err) {
    console.error("Error adding property:", err);
    res.status(500).json({ message: err.message });
  }
};

export const getProperties = async (req, res) => {
  try {
    const properties = await Property.find();
    res.status(200).json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
