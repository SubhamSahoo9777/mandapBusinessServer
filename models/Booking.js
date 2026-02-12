const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mandap: { type: mongoose.Schema.Types.ObjectId, ref: 'Mandap', required: true },
  bookingDate: { type: Date, required: true },
  totalPrice: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'paid', 'confirmed', 'cancelled'], 
    default: 'pending' 
  },
  paymentId: { type: String },
  razorpayOrderId: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
