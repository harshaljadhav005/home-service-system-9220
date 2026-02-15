import React, { useState } from 'react';

const GPayQR = ({ amount, onSuccess, merchantUPI = 'merchant@paytm' }) => {
  const [showQR, setShowQR] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  // Generate UPI payment link
  const upiLink = `upi://pay?pa=${merchantUPI}&pn=HomeService&am=${amount}&cu=INR&tn=Service Booking Payment`;

  // Generate QR code URL using Google Charts API
  const qrCodeUrl = `https://chart.googleapis.com/chart?chs=300x300&cht=qr&chl=${encodeURIComponent(upiLink)}`;

  const handlePayment = () => {
    setShowQR(true);
  };

  const handleConfirmPayment = () => {
    if (!transactionId.trim()) {
      alert('Please enter transaction ID');
      return;
    }
    onSuccess(transactionId);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      {!showQR ? (
        <button 
          onClick={handlePayment}
          className="btn btn-primary"
          style={{width: '100%', backgroundColor: '#4285f4'}}
        >
          Pay ₹{amount} with GPay/UPI
        </button>
      ) : (
        <div style={{ padding: '20px', background: '#f5f5f5', borderRadius: '10px' }}>
          <h3 style={{marginBottom: '15px'}}>Scan QR Code to Pay</h3>
          <img 
            src={qrCodeUrl} 
            alt="UPI QR Code" 
            style={{
              width: '250px', 
              height: '250px', 
              border: '2px solid #ddd',
              borderRadius: '10px',
              marginBottom: '15px'
            }}
          />
          <p style={{fontSize: '16px', marginBottom: '10px'}}>
            <strong>Amount: ₹{amount}</strong>
          </p>
          <p style={{fontSize: '14px', color: '#666', marginBottom: '15px'}}>
            Scan with GPay, PhonePe, Paytm or any UPI app
          </p>
          
          <div style={{marginTop: '20px'}}>
            <p style={{marginBottom: '10px', fontWeight: '500'}}>After payment, enter Transaction ID:</p>
            <input
              type="text"
              placeholder="Enter UPI Transaction ID"
              value={transactionId}
              onChange={(e) => setTransactionId(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                marginBottom: '10px',
                border: '1px solid #ddd',
                borderRadius: '5px'
              }}
            />
            <button 
              onClick={handleConfirmPayment}
              className="btn btn-success"
              style={{width: '100%'}}
            >
              Confirm Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GPayQR;
