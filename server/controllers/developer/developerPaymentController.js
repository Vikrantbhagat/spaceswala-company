const DeveloperPayment = require("../../models/developerpaymentModel");

// @desc Create a new payment
exports.createPayment = async (req, res) => {
  try {
    const payment = await DeveloperPayment.create(req.body);
    res.status(201).json({ success: true, data: payment });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc Get all payments
exports.getPayments = async (req, res) => {
  try {
    const payments = await DeveloperPayment.find().populate("developerId bookingId");
    res.status(200).json({ success: true, data: payments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get single payment by ID
exports.getPaymentById = async (req, res) => {
  try {
    const payment = await DeveloperPayment.findById(req.params.id).populate("developerId bookingId");
    if (!payment) return res.status(404).json({ success: false, message: "Payment not found" });
    res.status(200).json({ success: true, data: payment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update a payment
exports.updatePayment = async (req, res) => {
  try {
    const payment = await DeveloperPayment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!payment) return res.status(404).json({ success: false, message: "Payment not found" });
    res.status(200).json({ success: true, data: payment });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc Delete a payment
exports.deletePayment = async (req, res) => {
  try {
    const payment = await DeveloperPayment.findByIdAndDelete(req.params.id);
    if (!payment) return res.status(404).json({ success: false, message: "Payment not found" });
    res.status(200).json({ success: true, message: "Payment deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
