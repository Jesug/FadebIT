import React from 'react';
import './BannerOne.css';
import { Link } from 'react-router-dom';

const BannerOne = () => {
  return (
    <div className="banner-containers">
      <div className="banner-contents">
        <p>Solution that empowers security teams to move from reactive patching to strategic risk 
            reduction making your defences smarter, faster, and more resilient.</p>
        <Link to="/request-demo" className="demo-button">Request Demo <span className="arrow">→</span></Link>
      </div>
    </div>
  );
};

export default BannerOne;