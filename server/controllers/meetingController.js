const asyncHandler = require('express-async-handler');
const Meeting = require('../models/meeting');

const scheduleMeeting = asyncHandler(async (req, res) => {
  const data = { ...req.body, broker: req.user._id };
  const meeting = await Meeting.create(data);
  res.status(201).json(meeting);
});

const getMeetings = asyncHandler(async (req, res) => {
  const meetings = await Meeting.find().populate('property').populate('lead').populate('broker', 'name email');
  res.json(meetings);
});

const updateMeeting = asyncHandler(async (req, res) => {
  const meeting = await Meeting.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(meeting);
});

const cancelMeeting = asyncHandler(async (req, res) => {
  const meeting = await Meeting.findById(req.params.id);
  meeting.status = 'cancelled';
  await meeting.save();
  res.json({ message: 'Meeting cancelled' });
});

module.exports = { scheduleMeeting, getMeetings, updateMeeting, cancelMeeting };
