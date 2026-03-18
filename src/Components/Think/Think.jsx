import React from "react";
import "./Think.css";
import { Link } from 'react-router-dom';
import thinkImage from "../../assets/think.jpg";

const Think = () => {
  return (
    <section className="think-section">
      <div className="think-container">
        {/* Left side image */}
        <div className="think-image">
          <img src={thinkImage} alt="Thinking person" />
        </div>

        {/* Right side text */}
        <div className="think-text">
          <h2>
            Trying to
            <br />
            make sense of
            <br />
            it all?
          </h2>
          <Link to="/request-demo" className="think-btn">
            Request Demo <span className="arrow">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Think;
