const express = require("express");
const {
  getAllCommercialProperties,
  getCommercialPropertyById,
  createCommercialProperty,
  updateCommercialProperty,
  deleteCommercialProperty,
} = require("../controllers/commercialPropertyController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/", getAllCommercialProperties);
router.get("/:id", getCommercialPropertyById);

// Protected routes (Admin/Developer only - can be added later)
// router.post("/", protect, createCommercialProperty);
// router.put("/:id", protect, updateCommercialProperty);
// router.delete("/:id", protect, deleteCommercialProperty);

// For now, making create/update/delete public for testing
// You can add authentication middleware later
router.post("/", createCommercialProperty);
router.put("/:id", updateCommercialProperty);
router.delete("/:id", deleteCommercialProperty);

module.exports = router;
