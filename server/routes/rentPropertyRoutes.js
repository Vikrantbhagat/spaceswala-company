const express = require("express");
const {
  addRentProperty,
  getAllRentProperty,
  getRentPropertyById,
  deleteRentProperty,
} = require("../controllers/rentPropertyController");

const router = express.Router();

// ✅ Route to add a new rent property
// Example: POST http://localhost:5000/api/rentproperties
router.post("/", addRentProperty);

// ✅ Route to get all rent properties
// Example: GET http://localhost:5000/api/rentproperties
router.get("/", getAllRentProperty);

// ✅ Route to get a single rent property by ID
// Example: GET http://localhost:5000/api/rentproperties/:id
router.get("/:id", getRentPropertyById);

// ✅ Route to delete a rent property by ID
// Example: DELETE http://localhost:5000/api/rentproperties/:id
router.delete("/:id", deleteRentProperty);

module.exports = router;
