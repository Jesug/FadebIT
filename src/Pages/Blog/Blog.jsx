import React from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../../Data/BlogData";
import "./Blog.css";

const Blog = () => {
  return (
    <div className="blog-page">
      {/* Banner Section */}
      <section className="blog-banner">
        <div className="banner-overlay"></div>
        <div className="banner-text">
          <h4><Link to="/" className="breadcrumb-home">Home</Link> / BLOG</h4>
          <h1>Our <span>Blog</span></h1>
          <p>Stay Ahead with Expert Cybersecurity Updates</p>
        </div>
      </section>

      {/* Blog Cards Section */}
      <section className="blog-section">
        <div className="blog-container">
          {blogPosts.map((post) => (
            <div key={post.id} className="blog-card">
              <div className="blog-icon">
                <img src={post.image} alt={post.title} />
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <Link to={`/post/${post.id}`} className="read-more">
                Read More...
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blog;
