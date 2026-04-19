require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Flight = require('./models/Flight');
const Booking = require('./models/Booking');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI || MONGO_URI === 'your_mongodb_connection_string_here') {
  console.error("ERROR: Please update your MONGO_URI in the backend/.env file!");
  process.exit(1);
}

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log("Connected to MongoDB successfully!");
    // Seed initial flight if none exists
    const count = await Flight.countDocuments();
    if (count === 0) {
      await Flight.create({
        name: 'Indigo 6E-202',
        from: 'DEL',
        to: 'BOM',
        date: '25-Apr-2026',
        price: 5499,
        availableSeats: 10
      });
      console.log("Seeded initial flight data into MongoDB.");
    }
  })
  .catch(err => {
    console.error("MongoDB connection error:", err);
  });

// API Routes

// 1. Get available flights
app.get('/api/flights', async (req, res) => {
  try {
    const flights = await Flight.find();
    res.json(flights);
  } catch (error) {
    res.status(500).json({ error: 'Server Error retrieving flights' });
  }
});

// 2. Book a flight ticket
app.post('/api/bookings', async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { passengerName, email, seatsBooked, totalAmount, flightId } = req.body;

    // Verify flight and seat availability securely
    const flight = await Flight.findById(flightId).session(session);
    if (!flight) {
      throw new Error("Flight not found");
    }
    
    if (flight.availableSeats < seatsBooked) {
      throw new Error(`Not enough seats. Only ${flight.availableSeats} available.`);
    }

    // Decrement seats
    flight.availableSeats -= seatsBooked;
    await flight.save({ session });

    // Create booking record
    const booking = new Booking({
      passengerName,
      email,
      seatsBooked,
      totalAmount,
      flightId
    });
    
    await booking.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(201).json({ message: 'Booking successful', booking, flight });

  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    res.status(400).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
