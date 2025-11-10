const express = require("express");
const upload = require("../middleware/multer")
const {
  getAllSellProperties,
  createProperty,
} = require("../controllers/sellPropertyController");

const router = express.Router();

// POST /api/sellproperty/createproperty
router.post("/createproperty", upload.array("images", 10), createProperty);

// GET /api/sellproperty
router.get("/", getAllSellProperties);

module.exports = router;
