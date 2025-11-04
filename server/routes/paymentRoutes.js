const express = require('express');
const { createPaymentOrder, verifyPaymentSignature } = require('../controllers/paymentController');

const router = express.Router();

router.post('/create-order', createPaymentOrder);
router.post('/verify-payment', verifyPaymentSignature);

module.exports = router;