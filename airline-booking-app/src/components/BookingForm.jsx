import React, { useState } from 'react';

const BookingForm = ({ flight, onBook }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    seats: 1
  });
  
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Passenger name is required';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Email ID is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    const seatsToBook = parseInt(formData.seats);
    if (!formData.seats || isNaN(seatsToBook)) {
      newErrors.seats = 'Please enter the number of seats';
    } else if (seatsToBook <= 0) {
      newErrors.seats = 'Seats must be greater than 0';
    } else if (seatsToBook > flight.availableSeats) {
      newErrors.seats = `Cannot exceed available seats (${flight.availableSeats})`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onBook({
        ...formData,
        seats: parseInt(formData.seats)
      });
    }
  };

  if (flight.availableSeats <= 0) {
    return (
      <div className="glass-panel booking-section">
        <h3 className="flight-title" style={{ color: 'var(--error)' }}>
          Flight Fully Booked
        </h3>
        <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
          We are sorry, there are no more seats available for this flight.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-panel booking-section">
      <h3 className="flight-title gradient-text" style={{ marginBottom: '1.5rem' }}>
        Book Tickets
      </h3>
      
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name" className="form-label">Passenger Name</label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">Email ID</label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-input"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="seats" className="form-label">Number of Seats</label>
          <input
            type="number"
            id="seats"
            name="seats"
            className="form-input"
            value={formData.seats}
            onChange={handleChange}
            min="1"
            max={flight.availableSeats}
          />
          {errors.seats && <span className="error-text">{errors.seats}</span>}
        </div>

        <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }}>
          Confirm Booking • ₹{flight.price * (parseInt(formData.seats) || 0)}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
