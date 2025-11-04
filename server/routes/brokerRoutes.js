const express = require("express");
const router = express.Router();

// 👉 Define all your broker routes here
router.get("/", (req, res) => {
  res.send("Broker routes working!");
});

// 👇 This line is VERY important
module.exports = router;
