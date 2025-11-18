  // server/controllers/customer/customerController.js
  const user = require("../../models/user");
  const Property = require("../../models/property");
  const Enquiry = require("../../models/enquiry");
  const Viewing = require("../../models/viewing");
  const Application = require("../../models/application");
  const Notification = require("../../models/notification");

  // @desc    Get customer dashboard
  // @route   GET /api/customer/dashboard
  // @access  Private (Customer)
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
            savedProperties: customer.savedProperties.length,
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

  // @desc    Save property to favorites
  // @route   POST /api/customer/save-property/:propertyId
  // @access  Private (Customer)
  const saveProperty = async (req, res) => {
    try {
      const customerId = req.user._id;
      const { propertyId } = req.params;

      const property = await Property.findById(propertyId);
      if (!property) {
        return res.status(404).json({
          success: false,
          message: "Property not found",
        });
      }

      const customer = await user.findById(customerId);
      if (customer.savedProperties.includes(propertyId)) {
        return res.status(400).json({
          success: false,
          message: "Property already saved",
        });
      }

      customer.savedProperties.push(propertyId);
      await customer.save();

      // return fresh saved properties (IDs) — frontend will fetch details separately
      res.json({
        success: true,
        message: "Property saved successfully",
        savedProperties: customer.savedProperties,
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

  // @desc    Remove property from favorites
  // @route   DELETE /api/customer/save-property/:propertyId
  // @access  Private (Customer)
  const removeSavedProperty = async (req, res) => {
    try {
      const customerId = req.user._id;
      const { propertyId } = req.params;

      const customer = await user.findById(customerId);
      if (!customer) {
        return res.status(404).json({ success: false, message: "Customer not found" });
      }

      customer.savedProperties = customer.savedProperties.filter(
        (id) => id.toString() !== propertyId
      );

      await customer.save();

      res.json({
        success: true,
        message: "Property removed from favorites",
        savedProperties: customer.savedProperties,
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
  // FIXED: Get saved properties robustly
  // @desc    Get saved properties
  // @route   GET /api/customer/saved-properties
  // @access  Private (Customer)
  // ==============================
  const getSavedProperties = async (req, res) => {
    try {
      const customerId = req.user._id;

      // load user to get the array of saved property ids
      const customer = await user.findById(customerId).select("savedProperties");
      if (!customer) {
        return res.status(404).json({
          success: false,
          message: "Customer not found",
        });
      }

const savedProperties = await Property.find({
  _id: { $in: customer.savedProperties || [] },
}).populate({
  path: "createdBy",
  select: "name email phoneNumber profilePic role",
  strictPopulate: false,
});

      res.json({
        success: true,
        data: savedProperties,
      });
    } catch (error) {
      console.error("❌ Error in getSavedProperties:", error);
      res.status(500).json({
        success: false,
        message: "Server error while fetching saved properties",
        error: error.message,
      });
    }
  };

  // @desc    Contact broker/agent
  // @route   POST /api/customer/contact-broker
  // @access  Private (Customer)
  const contactBroker = async (req, res) => {
    try {
      const customerId = req.user._id;
      const { propertyId, message, phone, name } = req.body;

      const customer = await user.findById(customerId);
      const property = await Property.findById(propertyId).populate("createdBy");

      if (!property) {
        return res.status(404).json({
          success: false,
          message: "Property not found",
        });
      }

      // Create enquiry
      const enquiry = await Enquiry.create({
        name: name || customer.name,
        email: customer.email,
        phone: phone || customer.phoneNumber,
        message,
        propertyType: "Apartment",
        transactionType: "Buy",
        city: property.location,
        budget: property.price,
        propertyId: property._id,
      });

      // Create notification for broker
      await Notification.create({
        recipient: property.createdBy,
        type: "enquiry",
        title: "New Property Enquiry",
        message: `You have a new enquiry for ${property.title} from ${customer.name}`,
        relatedEntity: {
          model: "Enquiry",
          id: enquiry._id,
        },
        priority: "high",
      });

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

  // The rest of the functions remain the same (scheduleViewing, getViewings, submitRentalApplication, getApplications, submitInquiry, updateProfile)
  // I'll reuse your existing code for these to keep behavior identical.

  const scheduleViewing = async (req, res) => {
    try {
      const customerId = req.user._id;
      const { propertyId, scheduledDate, notes } = req.body;

      const property = await Property.findById(propertyId);
      if (!property) {
        return res.status(404).json({ success: false, message: "Property not found" });
      }

      const viewing = await Viewing.create({
        property: propertyId,
        customer: customerId,
        broker: property.createdBy,
        scheduledDate,
        notes,
        status: "scheduled",
      });

      await viewing.populate("property broker");

      await Notification.create({
        recipient: property.createdBy,
        type: "viewing",
        title: "New Viewing Scheduled",
        message: `New viewing scheduled for ${property.title}`,
        relatedEntity: {
          model: "Viewing",
          id: viewing._id,
        },
        priority: "high",
      });

      res.status(201).json({
        success: true,
        message: "Viewing scheduled successfully",
        data: viewing,
      });
    } catch (error) {
      console.error("Error in scheduleViewing:", error);
      res.status(500).json({ success: false, message: "Server error", error: error.message });
    }
  };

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

      const property = await Property.findById(propertyId);
      if (!property) {
        return res.status(404).json({ success: false, message: "Property not found" });
      }

      const application = await Application.create({
        property: propertyId,
        applicant: customerId,
        employmentInfo: {
          occupation,
          company,
          monthlyIncome,
        },
        personalInfo: {
          dateOfBirth,
          emergencyContact: {
            name: emergencyContact.name,
            phone: emergencyContact.phone,
          },
        },
        message,
      });

      await application.populate("property applicant");

      await Notification.create({
        recipient: property.createdBy,
        type: "application",
        title: "New Rental Application",
        message: `New rental application received for ${property.title}`,
        relatedEntity: {
          model: "Application",
          id: application._id,
        },
        priority: "high",
      });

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
          relatedEntity: {
            model: "Enquiry",
            id: enquiry._id,
          },
        });
      }

      res.status(201).json({
        success: true,
        message: "Inquiry submitted successfully",
        data: enquiry,
      });
    } catch (error) {
      console.error("Error in submitInquiry:", error);
      res.status(500).json({ success: false, message: "Server error", error: error.message });
    }
  };

  const updateProfile = async (req, res) => {
    try {
      const customerId = req.user._id;
      const { name, phoneNumber, location, profilePic } = req.body;

      const customer = await user.findByIdAndUpdate(
        customerId,
        { name, phoneNumber, location, profilePic },
        { new: true, runValidators: true }
      ).select("-password");

      res.json({
        success: true,
        message: "Profile updated successfully",
        data: customer,
      });
    } catch (error) {
      console.error("Error in updateProfile:", error);
      res.status(500).json({ success: false, message: "Server error", error: error.message });
    }
  };




  // ============================
// NEW: Fetch Commercial Properties
// ============================
const getCommercialProperties = async (req, res) => {
  try {
    const properties = await Property.find({ propertyType: "Commercial" })
      .populate("createdBy", "name email phoneNumber profilePic");

    res.json({
      success: true,
      data: properties,
    });
  } catch (error) {
    console.error("Error in getCommercialProperties:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching commercial properties",
      error: error.message,
    });
  }
};

// ============================
// NEW: Fetch Sell Properties
// ============================
const getSellProperties = async (req, res) => {
  try {
    const properties = await Property.find({ transactionType: "Sell" })
      .populate("createdBy", "name email phoneNumber profilePic");

    res.json({
      success: true,
      data: properties,
    });
  } catch (error) {
    console.error("Error in getSellProperties:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching sell properties",
      error: error.message,
    });
  }
};

// ============================
// NEW: Fetch Rent Properties
// ============================
const getRentProperties = async (req, res) => {
  try {
    const properties = await Property.find({ transactionType: "Rent" })
      .populate("createdBy", "name email phoneNumber profilePic");

    res.json({
      success: true,
      data: properties,
    });
  } catch (error) {
    console.error("Error in getRentProperties:", error);
    res.status(500).json({
      success: false,
      message: "Server error fetching rent properties",
      error: error.message,
    });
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
