import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import Services from "./Pages/Services/Services";
import Blog from "./Pages/Blog/Blog";
import Pricing from "./Pages/Pricing/Pricing";
import Contact from "./Pages/Contact/Contact";
import RequestDemo from "./Pages/RequestDemo/RequestDemo";
import Footer from "./Components/Footer/Footer";
import Why from "./Components/Why/Why";
import Post from "./Pages/Post/Post";
import ScrollToTop from "./ScrollToTop";



const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <div className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/post/:id" element={<Post />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/request-demo" element={<RequestDemo />} />
        </Routes>
      </div>
      <Why />
      <Footer />
    </Router>
  );
};

export default App;
