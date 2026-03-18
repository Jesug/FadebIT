import React from 'react';
import './Why.css';
import { Link } from 'react-router-dom';
import start from  '../../assets/start.png'

const Why = () => {
  return (
    <div className="why-wrapper">
      <div className="why-content">
        <div className="why-text">
          <div className="why-header">
            <span className="why-subtitle"><img src={start} alt="Start Icon"className='start' />NEW TO THE MARKET?</span>
            <h1 className="why-title">Let’s Build Your Foundation Right</h1>
          </div>
          <p className="why-description">
            Breaking into new markets can be daunting—but with the right partner, it becomes a strategic advantage. At FADEB 
            Engineering Limited, we specialize in guiding emerging businesses, startups, and institutions through the complexities of 
            technology, compliance, and global standards.
          </p>
        </div>

        <Link to="/request-demo" className="why-button">Request Demo <span className="arrow">→</span> </Link>
      </div>
    </div>
  );
};

export default Why;