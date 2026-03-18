import React from "react";
import "./Footer.css";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa"; // email and phone icons

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-content">
        <p className="footer-text">
          At <strong>FADEB ENGINEERING LIMITED</strong>, we believe that professional excellence begins with personal growth. 
          Our workplace thrives on continuous learning, bold challenges, and meaningful career journeys 
          that empower our team to lead with confidence and integrity.
        </p>

        <div className="footer-contact">
          <div className="footer-item">
            <FaEnvelope className="footer-icon" />
            <div>
              <h4>Email</h4>
              <a
                href="mailto:info@fadebengineering.com"
                className="footer-link"
              >
                info@fadebengineering.com
              </a>
            </div>
          </div>

          <div className="footer-item">
            <FaPhoneAlt className="footer-icon" />
            <div>
              <h4>Get in Touch</h4>
              <p className="footer-phone">+234 7060622264</p>
            </div>
          </div>
        </div>

        <hr />

        <p className="footer-copyright">
          © 2025 FADEB ENGINEERING LIMITED. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
