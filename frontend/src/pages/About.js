import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        <h1>About HomeService</h1>
        <div className="about-content card">
          <h2>Who We Are</h2>
          <p>
            HomeService is your trusted partner for all home maintenance and repair needs. 
            We connect you with verified professionals who deliver quality service at your doorstep.
          </p>

          <h2>Our Mission</h2>
          <p>
            To make home services accessible, reliable, and hassle-free for everyone. 
            We believe in providing transparent pricing and exceptional customer service.
          </p>

          <h2>What We Offer</h2>
          <ul>
            <li>Plumbing Services</li>
            <li>Electrical Work</li>
            <li>Carpentry</li>
            <li>Painting</li>
            <li>Cleaning Services</li>
            <li>AC Repair & Maintenance</li>
            <li>And much more...</li>
          </ul>

          <h2>Contact Us</h2>
          <p>Email: support@homeservice.com</p>
          <p>Phone: +91 1234567890</p>
        </div>
      </div>
    </div>
  );
};

export default About;
