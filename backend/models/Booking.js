const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  passengerName: { type: String, required: true },
  email: { type: String, required: true },
  seatsBooked: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  flightId: { type: mongoose.Schema.Types.ObjectId, ref: 'Flight', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
