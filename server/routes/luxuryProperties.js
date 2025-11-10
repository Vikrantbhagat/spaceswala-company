const express = require("express")
const router = express.Router()
const { getLuxuryProperty, createLuxuryProperty } = require('../controllers/luxuryPropertiesController.js')

router.get('/getLuxuryProperty', getLuxuryProperty)
router.post('/createLuxuryProperty', createLuxuryProperty)

module.exports = router