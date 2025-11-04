const mongoose = require('mongoose');

const meetingSchema = new mongoose.Schema(
  {
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
    lead: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' },
    broker: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    title: { type: String },
    datetime: { type: Date, required: true },
    location: { type: String },
    notes: { type: String },
    status: { type: String, enum: ['scheduled', 'completed', 'cancelled'], default: 'scheduled' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Meeting', meetingSchema);
