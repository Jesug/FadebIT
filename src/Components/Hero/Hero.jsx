import React from "react";
import "./Hero.css";
import { Link } from 'react-router-dom';
import heroImg from "../../assets/data.jpg"; // Replace with your actual illustration

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-text">
        <h1>Proactive Security Review: Products, Assets, Data & IT Consultancy</h1>
        <p>
          Cyber threats are evolving rapidly, posing serious risks to both individuals and organizations.
          A single breach can compromise sensitive data, leading to financial loss, reputational damage, and operational disruption.
          That’s why proactive security reviews are essential—to safeguard your systems, assets, and information integrity.
        </p>
        <ul className="benefits-list">
          <li>🛡️ Identify vulnerabilities before attackers do</li>
          <li>🔍 Protect sensitive data from leaks and unauthorized access</li>
          <li>🔧 Implement robust defences tailored to your environment</li>
          <li>📉 Reduce the likelihood and impact of cyber incidents</li>
        </ul>
        <p className="strategic-note">
          Cybersecurity isn’t just a technical concern—it’s a strategic priority. 
          Protecting your data, systems, and people through continuous review is the key to long-term resilience.
        </p>
        <Link to="/request-demo" className="btn">Request Demo <span className="arrow">→</span></Link>
      </div>
      <div className="hero-img">
        <img src={heroImg} alt="Cybersecurity illustration" />
      </div>
    </section>
  );
};

export default Hero;