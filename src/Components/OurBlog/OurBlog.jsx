import React from 'react';
import { Link } from 'react-router-dom';
import './OurBlog.css';

const OurBlog = () => {
  return (
    <div className="blog-wrapper">
      <h2 className="blog-title">Our Blog</h2>
      <div className="blog-container">
        <div className="blog-post">
          <h3>Cryptographic Side-Channel Vulnerability</h3>
          <p>
            A cryptographic side-channel vulnerability is a weakness in a cryptographic
            system that attackers can exploit using indirect information...
          </p>
          <Link to="/blog" className="blog-link">Read More →</Link>
        </div>
        <div className="blog-post">
          <h3>Reference Catching Vulnerability</h3>
          <p>
            A reference catching vulnerability occurs when unauthorized code gains
            access to sensitive object references...
          </p>
          <Link to="/blog" className="blog-link">Read More →</Link>
        </div>
        <div className="blog-post">
          <h3>Server-Side Request Forgery (SSRF)</h3>
          <p>
            SSRF allows an attacker to trick a server into making requests to unintended
            locations, potentially exposing data...
          </p>
          <Link to="/blog" className="blog-link">Read More →</Link>
        </div>
        <div className="blog-post">
          <h3>CSRF Vulnerability</h3>
          <p>
            Cross-Site Request Forgery (CSRF) tricks users into performing unwanted
            actions on a web application where they’re authenticated...
          </p>
          <Link to="/blog" className="blog-link">Read More →</Link>
        </div>
      </div>
      <Link to="/blog">
        <button className="blog-view-button">VIEW ALL BLOGS</button>
      </Link>
    </div>
  );
};

export default OurBlog;
