// server/controllers/customer/customerController.js
const mongoose = require("mongoose");
const user = require("../../models/user");
const Property = require("../../models/property");
const RentProperty = require("../../models/rentproperty");
const CommercialProperty = require("../../models/commercialProperty");
const SellProperty = require("../../models/sellProperties");
const Enquiry = require("../../models/enquiry");
const Viewing = require("../../models/viewing");
const Application = require("../../models/application");
const Notification = require("../../models/notification");

// NEW helper model for saved properties (optional in codebase).
// If you already added a SavedProperty model, require it. If not, we will fallback to using user.savedProperties.
let SavedProperty;
try {
  SavedProperty = require("../../models/SavedProperty");
} catch (e) {
  SavedProperty = null; // it's optional — controller will still work using user.savedProperties
}

// Map of available models for auto-detection and lookups
const MODEL_MAP = {
  Property,
  RentProperty,
  CommercialProperty,
  SellProperty,
};

// -------------------------------
// Helper: validate ObjectId
// -------------------------------
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(String(id));

// -------------------------------
// Helper: find which model contains the _id
// Returns { modelName, model, doc } or null if not found
// -------------------------------
const findModelById = async (id) => {
  if (!isValidObjectId(id)) return null;

  // If type info is passed from upstream we handle that elsewhere
  // Otherwise try each model
  const modelEntries = Object.entries(MODEL_MAP);
  for (const [modelName, Model] of modelEntries) {
    try {
      const doc = await Model.findById(id).lean();
      if (doc) {
        return { modelName, model: Model, doc };
      }
    } catch (err) {
      // continue trying other models
    }
  }
  return null;
};

// =============================
// CUSTOMER DASHBOARD
// =============================
const getCustomerDashboard = async (req, res) => {
  try {
    const customerId = req.user._id;

    const customer = await user.findById(customerId)
      .select("-password")
      .populate("savedProperties");

    const recentProperties = await Property.find({ status: "available" })
      .sort({ createdAt: -1 })
      .limit(6)
      .populate("createdBy", "name email phoneNumber profilePic");

    const upcomingViewings = await Viewing.find({
      customer: customerId,
      status: "scheduled",
      scheduledDate: { $gte: new Date() },
    })
      .populate("property", "title images location price")
      .populate("broker", "name email phoneNumber profilePic")
      .sort({ scheduledDate: 1 });

    const pendingApplications = await Application.find({
      applicant: customerId,
      status: "pending",
    }).countDocuments();

    res.json({
      success: true,
      data: {
        customer,
        recentProperties,
        upcomingViewings,
        stats: {
          savedProperties: (customer.savedProperties || []).length,
          upcomingViewings: upcomingViewings.length,
          pendingApplications,
        },
      },
    });
  } catch (error) {
    console.error("Error in getCustomerDashboard:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// =============================
// SAVE PROPERTY for ALL SECTIONS
// - Accepts param propertyId (mongo _id) and optional query ?type=ModelName
// - Works without ?type by auto-detection across Property, RentProperty, CommercialProperty, SellProperty
// - If SavedProperty model exists it stores a record there; also keeps legacy user.savedProperties for Property docs
// =============================
const saveProperty = async (req, res) => {
  try {
    const customerId = req.user._id;
    const { propertyId } = req.params;
    const typeQuery = req.query.type; // optional explicit model type e.g. ?type=RentProperty

    if (!isValidObjectId(propertyId)) {
      return res.status(400).json({ success: false, message: "Invalid property id" });
    }

    // If explicit type is provided, verify model exists and doc exists there
    let found = null;
    if (typeQuery) {
      const Model = MODEL_MAP[typeQuery];
      if (!Model) {
        return res.status(400).json({ success: false, message: "Invalid property type in query" });
      }
      const doc = await Model.findById(propertyId);
      if (!doc) {
        return res.status(404).json({ success: false, message: "Property not found in specified type" });
      }
      found = { modelName: typeQuery, model: Model, doc };
    } else {
      // auto-detect
      found = await findModelById(propertyId);
      if (!found) {
        return res.status(404).json({ success: false, message: "Property not found" });
      }
    }

    // Use SavedProperty collection if available
    if (SavedProperty) {
      const exists = await SavedProperty.findOne({
        userId: customerId,
        propertyRef: propertyId,
      });
      if (exists) {
        return res.status(400).json({ success: false, message: "Property already saved" });
      }

      await SavedProperty.create({
        userId: customerId,
        propertyRef: propertyId,
        modelType: found.modelName,
      });

      return res.json({ success: true, message: "Property saved successfully (saved collection)" });
    }

    // Fallback: keep legacy behavior for Property model only (push into user.savedProperties)
    if (found.modelName === "Property") {
      const customer = await user.findById(customerId);
      if (!customer) return res.status(404).json({ success: false, message: "Customer not found" });

      if (customer.savedProperties && customer.savedProperties.includes(propertyId)) {
        return res.status(400).json({ success: false, message: "Property already saved" });
      }

      customer.savedProperties = customer.savedProperties || [];
      customer.savedProperties.push(propertyId);
      await customer.save();

      return res.json({ success: true, message: "Property saved successfully", savedProperties: customer.savedProperties });
    }

    // If we reach here and no SavedProperty model and model isn't Property, we still can return success message
    return res.status(200).json({
      success: true,
      message:
        "Property is present and can be saved. To persist saves across different property types you should add a SavedProperty model to the server (see README).",
      detectedType: found.modelName,
    });
  } catch (error) {
    console.error("Error in saveProperty:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// =============================
// REMOVE SAVED PROPERTY
// - Removes from SavedProperty collection if exists
// - Also removes from legacy user.savedProperties if present
// =============================
const removeSavedProperty = async (req, res) => {
  try {
    const customerId = req.user._id;
    const { propertyId } = req.params;

    if (!isValidObjectId(propertyId)) {
      return res.status(400).json({ success: false, message: "Invalid property id" });
    }

    // Remove from SavedProperty collection if exists
    if (SavedProperty) {
      await SavedProperty.deleteMany({ userId: customerId, propertyRef: propertyId });
    }

    // Remove from legacy user's savedProperties array (if present)
    const customer = await user.findById(customerId);
    if (customer && Array.isArray(customer.savedProperties) && customer.savedProperties.length) {
      customer.savedProperties = customer.savedProperties.filter((id) => id.toString() !== propertyId);
      await customer.save();
    }

    res.json({
      success: true,
      message: "Property removed from saved list",
      savedProperties: customer ? customer.savedProperties : undefined,
    });
  } catch (error) {
    console.error("Error in removeSavedProperty:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// ==============================
// GET SAVED PROPERTIES (merged across collections)
// - Returns array of saved property documents with a modelType field
// - It merges entries from SavedProperty (if present) and legacy user.savedProperties (Property-only)
// ==============================
const getSavedProperties = async (req, res) => {
  try {
    const customerId = req.user._id;

    const results = [];
    const seenIds = new Set();

    // 1) If SavedProperty collection exists, pull those
    if (SavedProperty) {
      const savedDocs = await SavedProperty.find({ userId: customerId }).lean();

      for (const s of savedDocs) {
        const modelName = s.modelType;
        const Model = MODEL_MAP[modelName];
        if (!Model) continue;

        try {
          const doc = await Model.findById(s.propertyRef).lean();
          if (doc) {
            doc.modelType = modelName;
            results.push(doc);
            seenIds.add(String(doc._id));
          }
        } catch (err) {
          // ignore lookup error
        }
      }
    }

    // 2) Merge legacy user.savedProperties (Property collection) if any and not duplicated
    const customer = await user.findById(customerId).select("savedProperties");
    if (customer && Array.isArray(customer.savedProperties) && customer.savedProperties.length) {
      const toFetch = customer.savedProperties.filter((id) => !seenIds.has(String(id)));
      if (toFetch.length) {
        const legacyProps = await Property.find({ _id: { $in: toFetch } }).lean();
        for (const p of legacyProps) {
          if (p && !seenIds.has(String(p._id))) {
            p.modelType = "Property";
            results.push(p);
            seenIds.add(String(p._id));
          }
        }
      }
    }

    res.json({ success: true, data: results });
  } catch (error) {
    console.error("Error in getSavedProperties:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching saved properties",
      error: error.message,
    });
  }
};

// =============================
// CONTACT BROKER
// =============================
const contactBroker = async (req, res) => {
  try {
    const customerId = req.user._id;
    const { propertyId, message, phone, name } = req.body;

    // Try to find property across models
    const found = await findModelById(propertyId);
    if (!found) {
      return res.status(404).json({ success: false, message: "Property not found" });
    }

    // if it's not the main Property model we still treat it like a property for enquiry
    const propertyDoc = await found.model.findById(propertyId).populate("createdBy");

    const customer = await user.findById(customerId);

    const enquiry = await Enquiry.create({
      name: name || customer.name,
      email: customer.email,
      phone: phone || customer.phoneNumber,
      message,
      propertyType: propertyDoc.propertyType || propertyDoc.type || "N/A",
      transactionType: propertyDoc.transactionType || "Buy",
      city: propertyDoc.location,
      budget: propertyDoc.price,
      propertyId: propertyDoc._id,
    });

    // notify the creator if available
    if (propertyDoc.createdBy) {
      await Notification.create({
        recipient: propertyDoc.createdBy,
        type: "enquiry",
        title: "New Property Enquiry",
        message: `You have a new enquiry for ${propertyDoc.title} from ${customer.name}`,
        relatedEntity: {
          model: "Enquiry",
          id: enquiry._id,
        },
        priority: "high",
      });
    }

    res.status(201).json({
      success: true,
      message: "Enquiry sent successfully",
      data: enquiry,
    });
  } catch (error) {
    console.error("Error in contactBroker:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// =============================
// SCHEDULE VIEWING
// =============================
const scheduleViewing = async (req, res) => {
  try {
    const customerId = req.user._id;
    const { propertyId, scheduledDate, notes } = req.body;

    const found = await findModelById(propertyId);
    if (!found) {
      return res.status(404).json({ success: false, message: "Property not found" });
    }

    // Use the found.model to get createdBy field if present
    const propertyDoc = await found.model.findById(propertyId);

    const viewing = await Viewing.create({
      property: propertyId,
      customer: customerId,
      broker: propertyDoc.createdBy || null,
      scheduledDate,
      notes,
      status: "scheduled",
    });

    await viewing.populate("property broker");

    if (propertyDoc.createdBy) {
      await Notification.create({
        recipient: propertyDoc.createdBy,
        type: "viewing",
        title: "New Viewing Scheduled",
        message: `New viewing scheduled for ${propertyDoc.title}`,
        relatedEntity: { model: "Viewing", id: viewing._id },
        priority: "high",
      });
    }

    res.status(201).json({ success: true, message: "Viewing scheduled successfully", data: viewing });
  } catch (error) {
    console.error("Error in scheduleViewing:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// =============================
// GET VIEWINGS
// =============================
const getViewings = async (req, res) => {
  try {
    const customerId = req.user._id;
    const { status } = req.query;

    const filter = { customer: customerId };
    if (status) filter.status = status;

    const viewings = await Viewing.find(filter)
      .populate("property", "title images location price")
      .populate("broker", "name email phoneNumber profilePic")
      .sort({ scheduledDate: 1 });

    res.json({ success: true, data: viewings });
  } catch (error) {
    console.error("Error in getViewings:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// =============================
// SUBMIT RENTAL APPLICATION
// =============================
const submitRentalApplication = async (req, res) => {
  try {
    const customerId = req.user._id;
    const {
      propertyId,
      occupation,
      company,
      monthlyIncome,
      dateOfBirth,
      emergencyContact,
      message,
    } = req.body;

    const found = await findModelById(propertyId);
    if (!found) {
      return res.status(404).json({ success: false, message: "Property not found" });
    }

    const application = await Application.create({
      property: propertyId,
      applicant: customerId,
      employmentInfo: { occupation, company, monthlyIncome },
      personalInfo: {
        dateOfBirth,
        emergencyContact: {
          name: emergencyContact?.name,
          phone: emergencyContact?.phone,
        },
      },
      message,
    });

    await application.populate("property applicant");

    // notify property owner/broker if possible
    const propertyDoc = await found.model.findById(propertyId);
    if (propertyDoc.createdBy) {
      await Notification.create({
        recipient: propertyDoc.createdBy,
        type: "application",
        title: "New Rental Application",
        message: `New rental application received for ${propertyDoc.title}`,
        relatedEntity: { model: "Application", id: application._id },
        priority: "high",
      });
    }

    res.status(201).json({
      success: true,
      message: "Rental application submitted successfully",
      data: application,
    });
  } catch (error) {
    console.error("Error in submitRentalApplication:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// =============================
// GET APPLICATIONS
// =============================
const getApplications = async (req, res) => {
  try {
    const customerId = req.user._id;
    const { status } = req.query;

    const filter = { applicant: customerId };
    if (status) filter.status = status;

    const applications = await Application.find(filter)
      .populate("property", "title images location price")
      .sort({ createdAt: -1 });

    res.json({ success: true, data: applications });
  } catch (error) {
    console.error("Error in getApplications:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// =============================
// SUBMIT GENERAL INQUIRY
// =============================
const submitInquiry = async (req, res) => {
  try {
    const customerId = req.user._id;
    const { propertyType, transactionType, city, budget, message } = req.body;

    const customer = await user.findById(customerId);

    const enquiry = await Enquiry.create({
      name: customer.name,
      email: customer.email,
      phone: customer.phoneNumber,
      message,
      propertyType,
      transactionType,
      city,
      budget,
    });

    const admin = await user.findOne({ role: "admin" });
    if (admin) {
      await Notification.create({
        recipient: admin._id,
        type: "enquiry",
        title: "New General Inquiry",
        message: `New general inquiry from ${customer.name}`,
        relatedEntity: { model: "Enquiry", id: enquiry._id },
      });
    }

    res.status(201).json({ success: true, message: "Inquiry submitted successfully", data: enquiry });
  } catch (error) {
    console.error("Error in submitInquiry:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// =============================
// UPDATE CUSTOMER PROFILE
// =============================
const updateProfile = async (req, res) => {
  try {
    const customerId = req.user._id;
    const { name, phoneNumber, location, profilePic } = req.body;

    const customer = await user.findByIdAndUpdate(
      customerId,
      { name, phoneNumber, location, profilePic },
      { new: true, runValidators: true }
    ).select("-password");

    res.json({ success: true, message: "Profile updated successfully", data: customer });
  } catch (error) {
    console.error("Error in updateProfile:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// =============================
// FETCH COMMERCIAL / SELL / RENT PROPERTIES
// (Note: these use the main Property model in your original code; if you store commercial/rent/sell
// in separate collections, adjust these queries accordingly — currently they query Property collection)
// =============================
const getCommercialProperties = async (req, res) => {
  try {
    const properties = await Property.find({ propertyType: "Commercial" })
      .populate("createdBy", "name email phoneNumber profilePic");

    res.json({ success: true, data: properties });
  } catch (error) {
    console.error("Error in getCommercialProperties:", error);
    res.status(500).json({ success: false, message: "Server error fetching commercial properties", error: error.message });
  }
};

const getSellProperties = async (req, res) => {
  try {
    const properties = await Property.find({ transactionType: "Sell" })
      .populate("createdBy", "name email phoneNumber profilePic");

    res.json({ success: true, data: properties });
  } catch (error) {
    console.error("Error in getSellProperties:", error);
    res.status(500).json({ success: false, message: "Server error fetching sell properties", error: error.message });
  }
};

const getRentProperties = async (req, res) => {
  try {
    const properties = await Property.find({ transactionType: "Rent" })
      .populate("createdBy", "name email phoneNumber profilePic");

    res.json({ success: true, data: properties });
  } catch (error) {
    console.error("Error in getRentProperties:", error);
    res.status(500).json({ success: false, message: "Server error fetching rent properties", error: error.message });
  }
};

module.exports = {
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
  getCommercialProperties,
  getSellProperties,
  getRentProperties,
};
