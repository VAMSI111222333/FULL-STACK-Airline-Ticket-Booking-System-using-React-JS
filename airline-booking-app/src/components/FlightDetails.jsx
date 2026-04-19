import React from 'react';

const FlightDetails = ({ flight }) => {
  return (
    <div className="glass-panel flight-card">
      <div className="flight-header">
        <h2 className="flight-title gradient-text">{flight.name}</h2>
        <span className="flight-price">₹{flight.price}</span>
      </div>

      <div className="route-container">
        <div className="airport">
          <div className="airport-code">{flight.from.substring(0, 3).toUpperCase()}</div>
          <div className="airport-name">{flight.from}</div>
        </div>
        
        <div className="flight-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.6L2.5 9l5.4 3.1L4.7 15.3 2 16l-1 1 5.8 1.4 1.4 5.8 1-1 .7-2.7 3.2-3.2 3.1 5.4 2.2-1.2c.4-.2.7-.6.6-1.1z"/>
          </svg>
          <i></i>
        </div>

        <div className="airport">
          <div className="airport-code">{flight.to.substring(0, 3).toUpperCase()}</div>
          <div className="airport-name">{flight.to}</div>
        </div>
      </div>

      <div className="flight-details-grid">
        <div className="detail-item">
          <span className="detail-label">Date & Time</span>
          <span className="detail-value">{flight.date}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Flight Class</span>
          <span className="detail-value">Economy</span>
        </div>
      </div>

      {flight.availableSeats > 0 ? (
        <div className={`seats-badge ${flight.availableSeats < 5 ? 'low' : ''}`}>
          {flight.availableSeats} Seats Available
        </div>
      ) : (
        <div className="seats-badge low">Sold Out</div>
      )}
    </div>
  );
};

export default FlightDetails;
