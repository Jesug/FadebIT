import React from 'react';
import { Link } from 'react-router-dom';
import './BannerThree.css';
import designFrameworkImage from '../../assets/image_2.jpg'; // Replace with the actual image path

const BannerThree = () => {
  return (
    <div className="banner-four-container">
      <div className="banner-four-content">
        <div className="banner-four-text">
          <h1>Design Framework</h1>
          <p>
            FADEB Engineering Limited PCI policies framework establishes a foundation for sustained compliance 
            and aligns cybersecurity initiatives, like PCI compliance, with the business strategy.
          </p>
          <Link to="/request-demo" className="banner-four-button">
            Request Demo <span className="arrow">→</span>
          </Link>
        </div>
        <div className="banner-four-image">
          <img 
            src={designFrameworkImage} 
            alt="Design Framework Illustration" 
            className="banner-four-img" 
          />
        </div>
      </div>
    </div>
  );
};

export default BannerThree;
