import React from 'react';
import './BannerTwo.css';
import { Link } from 'react-router-dom';
import illustrationImage from '../../assets/image_1.jpg'; // Replace with the actual image path

const BannerTwo = () => {
  return (
    <div className="banner-container">
      <h1>Enhanced Threat Detection & Security Validation</h1>
      <div className="banner-content">
        <div className="illustration">
          <img src={illustrationImage} alt="Illustration" className="illustration-image" />
        </div>
        <div className="text-section">
          <h2>PCI compliance services</h2>
          <p>
            We provide a professional support and solutions that help businesses meet the requirements of the Payment Card Industry 
            Data Security Standard (PCI DSS), designed to protect credit card data and ensure secure transactions.
          </p>
          <Link to="/request-demo" className="demo-button">Request Demo <span className="arrow">→</span></Link>
        </div>
      </div>
    </div>
  );
};

export default BannerTwo;