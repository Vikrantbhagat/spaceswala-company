const express = require("express");
const router = express.Router();
const {
  getCustomerDashboard,
  saveProperty,
  removeSavedProperty,
  getSavedProperties,
  contactBroker,
  scheduleViewing,
  getViewings,
  submitRentalApplication,
  getApplications,
  submitInquiry,
  updateProfile,
} = require("../../controllers/customer/customerController");

// Import middleware - now both protect and authorize are available
const { protect, authorize } = require("../../middleware/authMiddleware");

// Apply both middlewares
router.use(protect);
router.use(authorize("customer"));

// Dashboard routes
router.get("/dashboard", getCustomerDashboard);

// Profile routes
router.put("/profile", updateProfile);

// Property favorites routes
router.post("/save-property/:propertyId", saveProperty);
router.delete("/save-property/:propertyId", removeSavedProperty);
router.get("/saved-properties", getSavedProperties);

// Broker interaction routes
router.post("/contact-broker", contactBroker);
router.post("/schedule-viewing", scheduleViewing);
router.get("/viewings", getViewings);

// Rental application routes
router.post("/apply-rental", submitRentalApplication);
router.get("/applications", getApplications);

// Inquiry routes
router.post("/submit-inquiry", submitInquiry);

module.exports = router;
