import React from 'react';
import axios from '../api/axios';

const RazorpayPayment = ({ amount, onSuccess, onFailure, bookingData }) => {
  
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    const res = await loadRazorpayScript();

    if (!res) {
      alert('Razorpay SDK failed to load. Please check your internet connection.');
      return;
    }

    try {
      // Create order
      const { data: order } = await axios.post('/payment/create-order', { amount });

      const options = {
        key: 'rzp_test_SGOpLJVFElVodS', // Your Razorpay test key
        amount: order.amount,
        currency: order.currency,
        name: 'HomeService',
        description: 'Service Booking Payment',
        order_id: order.id,
        handler: async function (response) {
          try {
            // Verify payment
            const { data } = await axios.post('/payment/verify-payment', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });

            if (data.success) {
              onSuccess(response.razorpay_payment_id);
            } else {
              onFailure('Payment verification failed');
            }
          } catch (error) {
            onFailure(error.message);
          }
        },
        prefill: {
          name: bookingData.name || '',
          email: bookingData.email || '',
          contact: bookingData.phone || ''
        },
        theme: {
          color: '#667eea'
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      onFailure(error.message);
    }
  };

  return (
    <button 
      onClick={handlePayment}
      className="btn btn-primary"
      style={{width: '100%'}}
    >
      Pay ₹{amount} with Razorpay
    </button>
  );
};

export default RazorpayPayment;
