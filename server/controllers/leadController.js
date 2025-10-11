const asyncHandler = require('express-async-handler');
const Lead = require('../models/Lead');

const createLead = asyncHandler(async (req, res) => {
  const lead = await Lead.create(req.body);
  res.status(201).json(lead);
});

const getLeads = asyncHandler(async (req, res) => {
  const leads = await Lead.find().populate('assignedTo', 'name email');
  res.json(leads);
});

const updateLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(lead);
});

const deleteLead = asyncHandler(async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: 'Lead deleted' });
});

module.exports = { createLead, getLeads, updateLead, deleteLead };
