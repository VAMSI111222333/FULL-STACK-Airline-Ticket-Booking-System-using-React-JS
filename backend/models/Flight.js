const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
  name: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  date: { type: String, required: true },
  price: { type: Number, required: true },
  availableSeats: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Flight', flightSchema);
