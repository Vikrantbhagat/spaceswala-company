const express = require("express");
const router = express.Router();
const {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
} = require("../../controllers/developer/developerPaymentController");

// All CRUD routes for Developer Payments
router.route("/").post(createPayment).get(getPayments);
router.route("/:id").get(getPaymentById).put(updatePayment).delete(deletePayment);

module.exports = router;
