import React, { useState, useEffect } from 'react';
import './App.css';
import FlightDetails from './components/FlightDetails';
import BookingForm from './components/BookingForm';
import BookingSummary from './components/BookingSummary';

function App() {
  const [flight, setFlight] = useState(null);
  const [bookingConfirmation, setBookingConfirmation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch initial flight data from the new backend
    const fetchFlight = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/flights');
        if (!response.ok) throw new Error('Failed to fetch flight data - Ensure backend is running.');
        const data = await response.json();
        if (data.length > 0) {
          setFlight(data[0]); // Using the first seeded flight
        } else {
          throw new Error('Database is empty or missing seeded flight.');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchFlight();
  }, []);

  const handleBooking = async (bookingData) => {
    const totalCost = flight.price * bookingData.seats;
    
    // Prepare payload for backend
    const payload = {
      passengerName: bookingData.name,
      email: bookingData.email,
      seatsBooked: bookingData.seats,
      totalAmount: totalCost,
      flightId: flight._id
    };

    try {
      setLoading(true); // show generic load briefly
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Booking failed');
      }

      const result = await response.json();

      // Ensure frontend reflects accurate backend state
      setFlight(result.flight);

      // Create a local object structure compatible with BookingSummary component
      setBookingConfirmation({
        ...bookingData,
        totalCost,
        seats: bookingData.seats
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (err) {
      alert("Error processing booking: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !flight) {
    return <div className="app-container"><h2 style={{gridColumn: '1 / -1', textAlign: 'center'}}>Loading Flight Data...</h2></div>;
  }

  if (error || !flight) {
    return <div className="app-container"><h2 style={{gridColumn: '1 / -1', textAlign: 'center', color: 'var(--error)'}}>Backend not connected.<br/><small style={{color: 'var(--text-secondary)', fontSize: '1rem'}}>{error}</small></h2></div>;
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1 className="gradient-text">SkyLink Aviation</h1>
        <p>Premium Airline Ticket Booking Experience</p>
      </div>

      <div className="left-panel">
        <FlightDetails flight={flight} />
      </div>

      <div className="right-panel">
        {!bookingConfirmation ? (
          <BookingForm 
            flight={flight} 
            onBook={handleBooking} 
          />
        ) : (
          <BookingSummary 
            bookingData={bookingConfirmation} 
            flightData={flight} 
          />
        )}
      </div>
    </div>
  );
}

export default App;
