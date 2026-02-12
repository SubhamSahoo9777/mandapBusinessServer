const Booking = require('../models/Booking');
const Mandap = require('../models/Mandap');
const moment = require('moment');

exports.createBooking = async (req, res) => {
  const { mandapId, date } = req.body;
  try {
    const bookingDate = moment(date).startOf('day').toDate();
    
    // Check availability
    const existing = await Booking.findOne({ 
      mandap: mandapId, 
      bookingDate: bookingDate, 
      status: { $in: ['paid', 'confirmed'] } 
    });
    
    if (existing) return res.status(400).json({ message: "Mandap already booked for this date" });

    const mandap = await Mandap.findById(mandapId);
    if (!mandap) return res.status(404).json({ message: "Mandap not found" });

    const booking = new Booking({
      user: req.user._id,
      mandap: mandapId,
      bookingDate: bookingDate,
      totalPrice: mandap.pricePerDay
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('mandap');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    if (booking.status === 'cancelled') return res.status(400).json({ message: "Already cancelled" });

    const daysDiff = moment(booking.bookingDate).diff(moment(), 'days');
    let refundPercent = 0;

    if (daysDiff >= 30) refundPercent = 100;
    else if (daysDiff >= 15) refundPercent = 50;
    else if (daysDiff >= 7) refundPercent = 10;
    else refundPercent = 0;

    booking.status = 'cancelled';
    const refundAmount = (booking.totalPrice * refundPercent) / 100;
    
    await booking.save();

    // Pull date from Mandap's unavailableDates
    await Mandap.findByIdAndUpdate(booking.mandap, {
      $pull: { unavailableDates: booking.bookingDate }
    });

    res.json({ message: "Booking cancelled", refundAmount, refundPercent });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
