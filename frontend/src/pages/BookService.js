import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import RazorpayPayment from '../components/RazorpayPayment';
import GPayQR from '../components/GPayQR';
import './BookService.css';

const BookService = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [service, setService] = useState(null);
  const [formData, setFormData] = useState({
    bookingDate: '',
    timeSlot: '',
    address: '',
    phone: '',
    paymentMethod: 'cod'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPayment, setShowPayment] = useState(false);

  useEffect(() => {
    fetchService();
  }, [id]);

  const fetchService = async () => {
    try {
      const { data } = await axios.get(`/services/${id}`);
      setService(data);
    } catch (error) {
      setError('Failed to load service');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // If Razorpay or GPay selected, show payment button
    if (formData.paymentMethod === 'razorpay' || formData.paymentMethod === 'gpay') {
      setShowPayment(true);
      return;
    }

    // For COD, create booking directly
    try {
      await axios.post('/bookings', {
        service: id,
        ...formData,
        totalAmount: service.price,
        paymentStatus: 'pending'
      });
      setSuccess('Booking created successfully!');
      setTimeout(() => navigate('/my-bookings'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    }
  };

  const handlePaymentSuccess = async (paymentId) => {
    try {
      await axios.post('/bookings', {
        service: id,
        ...formData,
        totalAmount: service.price,
        paymentMethod: formData.paymentMethod,
        paymentStatus: 'completed',
        paymentId: paymentId
      });
      setSuccess('Booking and payment successful!');
      setTimeout(() => navigate('/my-bookings'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    }
  };

  const handlePaymentFailure = (errorMsg) => {
    setError(`Payment failed: ${errorMsg}`);
    setShowPayment(false);
  };

  if (!service) return <div className="container">Loading...</div>;

  return (
    <div className="booking-page">
      <div className="container">
        <div className="booking-card">
          <h2>Book Service: {service.name}</h2>
          <p className="service-price">Price: ₹{service.price}</p>
          
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Booking Date</label>
              <input
                type="date"
                value={formData.bookingDate}
                onChange={(e) => setFormData({...formData, bookingDate: e.target.value})}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="form-group">
              <label>Time Slot</label>
              <select
                value={formData.timeSlot}
                onChange={(e) => setFormData({...formData, timeSlot: e.target.value})}
                required
              >
                <option value="">Select Time</option>
                <option value="9:00 AM - 12:00 PM">9:00 AM - 12:00 PM</option>
                <option value="12:00 PM - 3:00 PM">12:00 PM - 3:00 PM</option>
                <option value="3:00 PM - 6:00 PM">3:00 PM - 6:00 PM</option>
              </select>
            </div>

            <div className="form-group">
              <label>Address</label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                required
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Payment Method</label>
              <select
                value={formData.paymentMethod}
                onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                required
              >
                <option value="cod">Cash on Delivery</option>
                <option value="gpay">GPay/UPI (Scan QR)</option>
                <option value="razorpay">Pay Online (Razorpay)</option>
              </select>
            </div>

            {!showPayment ? (
              <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
                {(formData.paymentMethod === 'razorpay' || formData.paymentMethod === 'gpay') ? 'Proceed to Payment' : 'Confirm Booking'}
              </button>
            ) : (
              <>
                {formData.paymentMethod === 'gpay' ? (
                  <GPayQR
                    amount={service.price}
                    onSuccess={handlePaymentSuccess}
                    merchantUPI="yourupi@paytm"
                  />
                ) : (
                  <RazorpayPayment
                    amount={service.price}
                    onSuccess={handlePaymentSuccess}
                    onFailure={handlePaymentFailure}
                    bookingData={{
                      name: user?.name,
                      email: user?.email,
                      phone: formData.phone
                    }}
                  />
                )}
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookService;
