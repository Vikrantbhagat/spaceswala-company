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


router.post("/", createCommercialProperty);
router.put("/:id", updateCommercialProperty);
router.delete("/:id", deleteCommercialProperty);

module.exports = router;
