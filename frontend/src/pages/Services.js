import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api/axios';
import './Services.css';

const Services = () => {
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Plumbing', 'Electrical', 'Cleaning', 'Repair', 'Maintenance', 'Other'];
  const priceRanges = [
    { label: 'All', min: 0, max: Infinity },
    { label: 'Under ₹500', min: 0, max: 500 },
    { label: '₹500 - ₹1000', min: 500, max: 1000 },
    { label: 'Above ₹1000', min: 1000, max: Infinity }
  ];

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
    filterServices();
  }, [searchTerm, selectedCategory, priceRange, services]);

  const fetchServices = async () => {
    try {
      const { data } = await axios.get('/services');
      setServices(data);
      setFilteredServices(data);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterServices = () => {
    let filtered = [...services];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(service =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(service => service.category === selectedCategory);
    }

    // Price filter
    if (priceRange !== 'All') {
      const range = priceRanges.find(r => r.label === priceRange);
      filtered = filtered.filter(service => 
        service.price >= range.min && service.price < range.max
      );
    }

    setFilteredServices(filtered);
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="services-page">
      <div className="container">
        <h1>Our Services</h1>
        
        {/* Search and Filter Section */}
        <div className="filters-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <label>Category:</label>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Price Range:</label>
            <select 
              value={priceRange} 
              onChange={(e) => setPriceRange(e.target.value)}
              className="filter-select"
            >
              {priceRanges.map(range => (
                <option key={range.label} value={range.label}>{range.label}</option>
              ))}
            </select>
          </div>

          <button 
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setPriceRange('All');
            }}
            className="btn-clear-filters"
          >
            Clear Filters
          </button>
        </div>

        {/* Results count */}
        <p className="results-count">
          Showing {filteredServices.length} of {services.length} services
        </p>

        {/* Services Grid */}
        <div className="services-grid">
          {filteredServices.length > 0 ? (
            filteredServices.map(service => (
              <div key={service._id} className="service-card">
                <div className="service-category-badge">{service.category}</div>
                <div className="service-icon">🔧</div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <div className="service-details">
                  <span className="price">₹{service.price}</span>
                  <span className="duration">{service.duration}</span>
                </div>
                <Link to={`/book/${service._id}`} className="btn btn-primary">Book Now</Link>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No services found matching your criteria.</p>
              <button onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setPriceRange('All');
              }} className="btn btn-secondary">
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Services;
