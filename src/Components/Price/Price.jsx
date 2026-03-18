import React from "react";
import "./Price.css";
import { Link } from 'react-router-dom';
import pricingImage from "../../assets/price.jpg";

const Price = () => {
  return (
    <section className="pricing-section">
      <div className="pricing-container">
        <div className="pricing-text">
          <h2 className="pricing-title">Affordable Cybersecurity Plans</h2>
          <p className="pricing-description">
            The risk of cyber-attacks continues to rise, impacting both
            individuals and organizations. By understanding potential threats
            and implementing modern protection strategies, businesses can
            safeguard data, reduce vulnerabilities, and maintain operational
            security at every level.
          </p>
          <Link to="/request-demo" className="pricing-btn">
            Request Demo <span className="arrow">→</span>
          </Link>
        </div>

        <div className="pricing-image">
          <img src={pricingImage} alt="Pricing tiers diagram" />
        </div>
      </div>
    </section>
    
  );
};

export default Price;
