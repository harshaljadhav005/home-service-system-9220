import React, { useState, useEffect } from 'react';
import axios from '../../api/axios';
import './Bookings.css';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get('/admin/bookings');
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async (id) => {
    try {
      await axios.patch(`/admin/bookings/${id}/confirm`);
      fetchBookings();
    } catch (error) {
      console.error('Error confirming booking:', error);
    }
  };

  const getStatusStyle = (status) => {
    const styles = {
      pending: { backgroundColor: '#ffc107', color: '#000' },
      confirmed: { backgroundColor: '#28a745', color: '#fff' },
      completed: { backgroundColor: '#17a2b8', color: '#fff' },
      cancelled: { backgroundColor: '#dc3545', color: '#fff' }
    };
    return styles[status];
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="admin-bookings">
      <div className="container">
        <h1>All Bookings</h1>
        <div className="bookings-table">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Service</th>
                <th>Date</th>
                <th>Time</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(booking => (
                <tr key={booking._id}>
                  <td>{booking.user.name}</td>
                  <td>{booking.service.name}</td>
                  <td>{new Date(booking.bookingDate).toLocaleDateString()}</td>
                  <td>{booking.timeSlot}</td>
                  <td>₹{booking.totalAmount}</td>
                  <td>{booking.paymentMethod.toUpperCase()}</td>
                  <td>
                    <span className="status-badge" style={getStatusStyle(booking.status)}>
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    {booking.status === 'pending' && (
                      <button 
                        onClick={() => handleConfirm(booking._id)}
                        className="btn btn-success"
                        style={{padding: '5px 15px', fontSize: '14px'}}
                      >
                        Confirm
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Bookings;
