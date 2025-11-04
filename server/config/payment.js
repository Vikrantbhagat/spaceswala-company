const Razorpay = require('razorpay');

let razorpay;

const getRazorpayInstance = () => {
  if (!razorpay) {
    razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
  return razorpay;
};

const createOrder = async (amount, currency = 'INR', receipt) => {
  try {
    const razorpayInstance = getRazorpayInstance();
    const options = {
      amount: amount * 100, // Convert to paise
      currency,
      receipt,
    };
    
    const order = await razorpayInstance.orders.create(options);
    return order;
  } catch (error) {
    throw new Error(`Payment order creation failed: ${error.message}`);
  }
};

const verifyPayment = (razorpayOrderId, razorpayPaymentId, razorpaySignature) => {
  const crypto = require('crypto');
  const body = razorpayOrderId + '|' + razorpayPaymentId;
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest('hex');
  
  return expectedSignature === razorpaySignature;
};

module.exports = {
  createOrder,
  verifyPayment,
};