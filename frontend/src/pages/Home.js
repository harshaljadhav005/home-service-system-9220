import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Welcome to HomeService</h1>
          <p>Your trusted partner for all home service needs</p>
          <Link to="/services" className="btn btn-primary" style={{fontSize: '18px', padding: '15px 30px'}}>
            Browse Services
          </Link>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">🏠</div>
            <h3>Wide Range of Services</h3>
            <p>From plumbing to electrical work, we've got you covered</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Quick Booking</h3>
            <p>Book services in just a few clicks</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3>Flexible Payment</h3>
            <p>Pay via COD or GPay - your choice</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✅</div>
            <h3>Verified Professionals</h3>
            <p>All service providers are verified and trusted</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
