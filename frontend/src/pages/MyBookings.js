import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import './MyBookings.css';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get('/bookings/my-bookings');
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await axios.patch(`/bookings/${bookingId}/cancel`);
      alert('Booking cancelled successfully');
      fetchBookings(); // Refresh the list
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#ffa500';
      case 'confirmed': return '#4caf50';
      case 'completed': return '#2196f3';
      case 'cancelled': return '#f44336';
      default: return '#666';
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="my-bookings-page">
      <div className="container">
        <h1>My Bookings</h1>
        
        {bookings.length === 0 ? (
          <div className="no-bookings">
            <p>You haven't made any bookings yet.</p>
            <a href="/services" className="btn btn-primary">Browse Services</a>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map(booking => (
              <div key={booking._id} className="booking-card">
                <div className="booking-header">
                  <h3>{booking.service?.name}</h3>
                  <span 
                    className="status-badge" 
                    style={{ backgroundColor: getStatusColor(booking.status) }}
                  >
                    {booking.status}
                  </span>
                </div>
                
                <div className="booking-details">
                  <div className="detail-row">
                    <span className="label">Date:</span>
                    <span>{new Date(booking.bookingDate).toLocaleDateString()}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Time:</span>
                    <span>{booking.timeSlot}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Address:</span>
                    <span>{booking.address}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Phone:</span>
                    <span>{booking.phone}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Amount:</span>
                    <span className="amount">₹{booking.totalAmount}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Payment:</span>
                    <span className={`payment-status ${booking.paymentStatus}`}>
                      {booking.paymentStatus}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Booked on:</span>
                    <span>{new Date(booking.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {booking.status === 'pending' && (
                  <div className="booking-actions">
                    <button 
                      onClick={() => handleCancelBooking(booking._id)}
                      className="btn btn-cancel"
                    >
                      Cancel Booking
                    </button>
                  </div>
                )}

                {booking.status === 'cancelled' && (
                  <div className="cancelled-note">
                    This booking has been cancelled
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
