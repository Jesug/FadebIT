import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../../Data/BlogData";
import "./Post.css";

const Post = () => {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === parseInt(id));

  if (!post) return <p>Post not found.</p>;

  return (
    <div className="post-container">
      <img src={post.image} alt={post.title} className="post-banner" />
      <h1>{post.title}</h1>
      <pre className="post-content">{post.content}</pre>
      <Link to="/blog" className="back-link">← Back to Blogs</Link>
    </div>
  );
};

export default Post;
