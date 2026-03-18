import React from 'react';
import './OurServices.css';
import { Link } from 'react-router-dom';

const OurServices = () => {
  return (
    <div className="services-wrapper">
      <div className="services-content">
        <h1 className="services-title">Strategic & Executive Solutions</h1>
        <h2 className="services-subtitle">Services We Offer</h2>
        <p className="services-description">
          Our services are designed to meet the demands of modern digital environments—whether you're a startup scaling fast or an enterprise securing complex infrastructure. Each offering is built on proven methodologies and delivered by seasoned experts.
        </p>
        <div className="services-cards">
          <div className="service-card">
            <h3>vCISO (Virtual Chief Information Security Officer)</h3>
            <p>
              Security leadership without the overhead. Our vCISO service gives you access to experienced security executives who guide your strategy, manage risk, and ensure compliance—without the cost of a full-time hire.
            </p>
          </div>
          <div className="service-card">
            <h3>Secure Code Review</h3>
            <p>
              Your code is your product—and your first line of defense. We perform deep, manual and automated reviews to uncover vulnerabilities before attackers do.
            </p>
          </div>
          <div className="service-card">
            <h3>API Security Testing</h3>
            <p>
              APIs are the backbone of modern applications—and a prime target for attackers. We simulate real-world threats to uncover weaknesses in your API endpoints and integrations.
            </p>
          </div>
        </div>
        <Link to="/services" className="services-view-button">VIEW MORE SERVICES</Link>
      </div>
    </div>
  );
};

export default OurServices;