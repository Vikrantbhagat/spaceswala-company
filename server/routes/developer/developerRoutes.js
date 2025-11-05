const express = require("express");
const router = express.Router();
const Developer = require("../../models/developer");

// ➤ Create a new developer
router.post("/", async (req, res) => {
  try {
    const developer = await Developer.create(req.body);
    res.status(201).json({ success: true, data: developer });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ➤ Get all developers
router.get("/", async (req, res) => {
  try {
    const developers = await Developer.find();
    res.status(200).json({ success: true, data: developers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
