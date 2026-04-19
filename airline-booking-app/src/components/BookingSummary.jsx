import React from 'react';

const BookingSummary = ({ bookingData, flightData }) => {
  if (!bookingData) return null;

  return (
    <div className="glass-panel booking-section">
      <div className="success-alert">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        <span className="success-text" style={{ fontSize: '1.25rem' }}>Booking Successful!</span>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>A confirmation email has been sent to {bookingData.email}</p>
      </div>

      <h3 className="flight-title" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
        Booking Summary
      </h3>

      <div className="summary-details">
        <div className="summary-row">
          <span className="detail-label">Passenger Name</span>
          <span className="detail-value">{bookingData.name}</span>
        </div>
        
        <div className="summary-row">
          <span className="detail-label">Flight</span>
          <span className="detail-value">{flightData.name}</span>
        </div>
        
        <div className="summary-row">
          <span className="detail-label">Seats Booked</span>
          <span className="detail-value">{bookingData.seats}</span>
        </div>
        
        <div className="summary-row">
          <span className="detail-label">Total Amount Paid</span>
          <span className="detail-value" style={{ color: 'var(--accent-blue)' }}>
            ₹{flightData.price * bookingData.seats}
          </span>
        </div>
      </div>
      
      <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
        Thank you for choosing our services! Have a safe flight.
      </p>
    </div>
  );
};

export default BookingSummary;
