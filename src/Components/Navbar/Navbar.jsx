import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

const Navbar = ({ onLoginClick }) => {
  const [selectedVehicle, setSelectedVehicle] = useState('');

  const vehicleTypes = [
    'All Vehicles',
    'Sedan',
    'SUV',
    'Hatchback',
    'Coupe',
    'Convertible',
    'Truck',
    'Van',
    'Electric'
  ];

  const handleVehicleChange = (e) => {
    setSelectedVehicle(e.target.value);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo and Brand Name - Right Side */}
        <div className="navbar-logo">
          <div className="logo-icon">🚗</div>
          <span className="brand-name">AutoHub</span>
        </div>

        {/* Search Bar with Dropdown - Center */}
        <div className="navbar-search">
          <div className="search-container">
            <select 
              className="vehicle-dropdown"
              value={selectedVehicle}
              onChange={handleVehicleChange}
            >
              {vehicleTypes.map((vehicle, index) => (
                <option key={index} value={vehicle}>
                  {vehicle}
                </option>
              ))}
            </select>
            <input 
              type="text" 
              placeholder="Search for cars, brands, models..."
              className="search-input"
            />
            <button className="search-button">
              🔍
            </button>
          </div>
        </div>

        {/* Navigation Links - Left Side */}
        <div className="navbar-links">
           <Link to="/" className='link
           'style={{ color: 'black', textDecoration: 'none' }}>Home</Link>
    <Link to="./pages/car/CarAvailable" className='link'style={{ color: 'black', textDecoration: 'none' }}>Car Available</Link>
          <button 
            className="nav-link login-btn"
            onClick={onLoginClick}
          >
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;