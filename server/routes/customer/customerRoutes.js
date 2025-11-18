// server/routes/customer/customerRoutes.js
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

  // NEW controllers
  getCommercialProperties,
  getSellProperties,
  getRentProperties,
} = require("../../controllers/customer/customerController");

// Middlewares
const { protect, authorize } = require("../../middleware/authMiddleware");

// --------------------------------------------
// APPLY MIDDLEWARES (MUST BE BEFORE ROUTES)
// --------------------------------------------
router.use(protect);               // User must be logged in
router.use(authorize("customer")); // User must be a customer

// --------------------------------------------
// DASHBOARD
// --------------------------------------------
router.get("/dashboard", getCustomerDashboard);

// --------------------------------------------
// PROFILE
// --------------------------------------------
router.put("/profile", updateProfile);

// --------------------------------------------
// SAVE / REMOVE / FETCH SAVED PROPERTIES
// --------------------------------------------
// Save a property (wishlist)
router.post("/save-property/:propertyId", saveProperty);

// Remove a saved property
router.delete("/save-property/:propertyId", removeSavedProperty);

// Get all saved properties for user
router.get("/saved-properties", getSavedProperties);

// --------------------------------------------
// CONTACT BROKER + BOOKINGS
// --------------------------------------------
router.post("/contact-broker", contactBroker);
router.post("/schedule-viewing", scheduleViewing);
router.get("/viewings", getViewings);

// --------------------------------------------
// RENTAL APPLICATIONS
// --------------------------------------------
router.post("/apply-rental", submitRentalApplication);
router.get("/applications", getApplications);

// --------------------------------------------
// GENERAL INQUIRY
// --------------------------------------------
router.post("/submit-inquiry", submitInquiry);

// --------------------------------------------
// PROPERTY SECTIONS (3 Categories)
// --------------------------------------------
router.get("/commercialproperties", getCommercialProperties);
router.get("/sellproperty", getSellProperties);
router.get("/rentproperties", getRentProperties);

module.exports = router;
