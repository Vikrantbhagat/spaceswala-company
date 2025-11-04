const DeveloperLead = require("../../models/developerlead");

// ➤ Create new lead
exports.createLead = async (req, res) => {
  try {
    const { name, email, phone, message, propertyId, status } = req.body;

    if (!name || !email || !phone || !propertyId) {
      return res.status(400).json({ message: "Name, Email, Phone, and Property ID are required" });
    }

    const newLead = new DeveloperLead({
      name,
      email,
      phone,
      message,
      propertyId,
      status,
    });

    const savedLead = await newLead.save();
    res.status(201).json({
      message: "✅ Developer lead created successfully",
      data: savedLead,
    });
  } catch (error) {
    console.error("Error creating developer lead:", error);
    res.status(500).json({ message: "Error creating developer lead", error: error.message });
  }
};

// ➤ Get all leads
exports.getAllLeads = async (req, res) => {
  try {
    const leads = await DeveloperLead.find().populate("propertyId");
    res.status(200).json({
      count: leads.length,
      data: leads,
    });
  } catch (error) {
    console.error("Error fetching developer leads:", error);
    res.status(500).json({ message: "Error fetching developer leads", error: error.message });
  }
};

// ➤ Get single lead
exports.getLeadById = async (req, res) => {
  try {
    const { id } = req.params;
    const lead = await DeveloperLead.findById(id).populate("propertyId");

    if (!lead) {
      return res.status(404).json({ message: "Developer lead not found" });
    }

    res.status(200).json({ data: lead });
  } catch (error) {
    console.error("Error fetching developer lead:", error);
    res.status(500).json({ message: "Error fetching developer lead", error: error.message });
  }
};

// ➤ Update lead
exports.updateLead = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedLead = await DeveloperLead.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedLead) {
      return res.status(404).json({ message: "Developer lead not found" });
    }

    res.status(200).json({
      message: "✅ Developer lead updated successfully",
      data: updatedLead,
    });
  } catch (error) {
    console.error("Error updating developer lead:", error);
    res.status(500).json({ message: "Error updating developer lead", error: error.message });
  }
};

// ➤ Delete lead
exports.deleteLead = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedLead = await DeveloperLead.findByIdAndDelete(id);

    if (!deletedLead) {
      return res.status(404).json({ message: "Developer lead not found" });
    }

    res.status(200).json({ message: "✅ Developer lead deleted successfully" });
  } catch (error) {
    console.error("Error deleting developer lead:", error);
    res.status(500).json({ message: "Error deleting developer lead", error: error.message });
  }
};
