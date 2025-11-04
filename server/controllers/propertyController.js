const asyncHandler = require("express-async-handler");
const Property = require("../models/property");

const createProperty = asyncHandler(async (req, res) => {
  const data = { ...req.body, createdBy: req.user._id };
  const property = await Property.create(data);
  res.status(201).json(property);
});

const getProperties = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const query = status ? { status } : {};
  const properties = await Property.find(query).populate(
    "createdBy",
    "name email"
  );
  res.json(properties);
});

const getPropertyById = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }
  res.json(property);
});

const updateProperty = asyncHandler(async (req, res) => {
  const property = await Property.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(property);
});

const deleteProperty = asyncHandler(async (req, res) => {
  await Property.findByIdAndDelete(req.params.id);
  res.json({ message: "Property deleted" });
});

module.exports = {
  createProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
};
