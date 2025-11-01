const express = require("express");
const router = express.Router();
const {
  createDeveloperProperty,
  getAllDeveloperProperties,
  getDeveloperPropertyById,
  updateDeveloperProperty,
  deleteDeveloperProperty,
} = require("../../controllers/developer/developerPropertyController");

// Routes
router.post("/", createDeveloperProperty);
router.get("/", getAllDeveloperProperties);
router.get("/:id", getDeveloperPropertyById);
router.put("/:id", updateDeveloperProperty);
router.delete("/:id", deleteDeveloperProperty);

module.exports = router;
