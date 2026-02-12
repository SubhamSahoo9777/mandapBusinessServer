const mongoose = require('mongoose');

const mandapSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  description: { type: String },
  pricePerDay: { type: Number, required: true },
  images: [{ type: String }],
  amenities: [{ type: String }],
  unavailableDates: [{ type: Date }]
}, { timestamps: true });

module.exports = mongoose.model('Mandap', mandapSchema);
