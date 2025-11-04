const { createOrder, verifyPayment } = require('../config/payment');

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
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    
    const isValid = verifyPayment(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    
    if (isValid) {
      // Here you can save payment details to database
      res.status(200).json({
        success: true,
        message: 'Payment verified successfully'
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

module.exports = {
  createPaymentOrder,
  verifyPaymentSignature
};