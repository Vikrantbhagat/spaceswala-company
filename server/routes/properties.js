const express = require("express");
const router = express.Router();
const { addProperty, getProperties } = require("../controllers/propertyController");

// Routes
router.post("/add", addProperty);
router.get("/", getProperties);

module.exports = router;
