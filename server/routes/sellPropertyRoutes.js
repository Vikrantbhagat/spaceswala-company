const express = require("express");
const {
  getAllSellProperties,
  createProperty,
} = require("../controllers/sellPropertyController");

const router = express.Router();

// POST /api/sellproperty/createproperty
router.post("/createproperty", createProperty);

// GET /api/sellproperty
router.get("/", getAllSellProperties);

module.exports = router;
