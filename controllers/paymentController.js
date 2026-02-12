const Razorpay = require('razorpay');
const crypto = require('crypto');
const Booking = require('../models/Booking');
const Mandap = require('../models/Mandap');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

exports.createOrder = async (req, res) => {
  const { bookingId } = req.body;
  try {
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    const options = {
      amount: booking.totalPrice * 100, // in paise
      currency: "INR",
      receipt: `receipt_${bookingId}`
    };

    const order = await razorpay.orders.create(options);
    booking.razorpayOrderId = order.id;
    await booking.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;

  const sign = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSign = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(sign.toString())
    .digest("hex");

  if (razorpay_signature === expectedSign) {
    const booking = await Booking.findByIdAndUpdate(bookingId, { 
      status: 'paid', 
      paymentId: razorpay_payment_id 
    });
    
    // Add date to unavailable dates in Mandap model
    await Mandap.findByIdAndUpdate(booking.mandap, {
      $push: { unavailableDates: booking.bookingDate }
    });

    return res.json({ success: true, message: "Payment Verified Successfully" });
  } else {
    return res.status(400).json({ success: false, message: "Invalid Signature" });
  }
};
