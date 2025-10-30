const express = require("express");
const router = express.Router();
const Enquiry = require("../models/enquiry");

// Create a new enquiry
router.post("/", async (req, res) => {
  try {
    console.log("Received enquiry:", req.body);

    const enquiry = new Enquiry(req.body);
    const savedEnquiry = await enquiry.save();

    res.status(201).json(savedEnquiry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all enquiries
router.get("/", async (req, res) => {
  try {
    const enquiries = await Enquiry.find();
    res.status(200).json(enquiries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
