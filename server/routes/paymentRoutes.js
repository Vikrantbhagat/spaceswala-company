const express = require('express');
const { 
  createPaymentOrder, 
  verifyPaymentSignature, 
  getAllTransactions, 
  getTransactionsByUser 
} = require('../controllers/paymentController');

const router = express.Router();

router.post('/create-order', createPaymentOrder);
router.post('/verify-payment', verifyPaymentSignature);
router.get('/transactions', getAllTransactions);
router.get('/transactions/:userId', getTransactionsByUser);

module.exports = router;