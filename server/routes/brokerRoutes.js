import express from "express";
const router = express.Router();

// 👉 Define all your broker routes here
router.get("/", (req, res) => {
  res.send("Broker routes working!");
});

// 👇 This line is VERY important
export default router;
