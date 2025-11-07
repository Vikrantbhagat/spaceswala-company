const express = require('express');
const { getAllSellProperties } = require("../controllers/sellPropertyController");

const router = express.Router();

// Route: GET /api/sell-properties
router.get("/", getAllSellProperties);

module.exports = router;
