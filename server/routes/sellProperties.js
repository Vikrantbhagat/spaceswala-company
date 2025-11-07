const express = require("express")
const router = express.Router();
const multer = require("multer")
const { createProperty } = require('../controllers/sellProperties.js')

// Multer config (store temporarily before upload)
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/createproperty', upload.array("images"), createProperty)

module.exports = router