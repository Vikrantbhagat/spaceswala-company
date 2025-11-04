const { createOrder, verifyPayment } = require('../config/payment');
const PaymentTransaction = require('../models/PaymentTransaction');

const createPaymentOrder = async (req, res) => {
  try {
    const { amount, packageName, customerInfo } = req.body;
    
    if (!amount || !packageName) {
      return res.status(400).json({
        success: false,
        message: 'Amount and package name are required'
      });
    }

    const receipt = `receipt_${Date.now()}`;
    const order = await createOrder(amount, 'INR', receipt);
    
    res.status(200).json({
      success: true,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const verifyPaymentSignature = async (req, res) => {
  try {
    const { 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature,
      userId,
      userName,
      userEmail,
      userPhone,
      userType,
      planName,
      planType,
      amount
    } = req.body;
    
    const isValid = verifyPayment(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    
    if (isValid) {
      // Save payment details to database
      const transaction = new PaymentTransaction({
        userId: userId || 'guest',
        userName: userName || 'Guest User',
        userEmail: userEmail || 'guest@example.com',
        userPhone: userPhone || '0000000000',
        userType,
        planName,
        planType,
        amount,
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        paymentStatus: 'completed'
      });

      await transaction.save();

      res.status(200).json({
        success: true,
        message: 'Payment verified and saved successfully',
        transactionId: transaction._id
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Payment verification failed'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getAllTransactions = async (req, res) => {
  try {
    const transactions = await PaymentTransaction.find()
      .sort({ createdAt: -1 })
      .limit(100);
    
    res.status(200).json({
      success: true,
      data: transactions,
      count: transactions.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getTransactionsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const transactions = await PaymentTransaction.find({ userId })
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      data: transactions,
      count: transactions.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createPaymentOrder,
  verifyPaymentSignature,
  getAllTransactions,
  getTransactionsByUser
};