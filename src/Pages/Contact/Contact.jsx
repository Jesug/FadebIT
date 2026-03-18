import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [result, setResult] = useState("");
  const [showForm, setShowForm] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult("Sending...");

    const formData = new FormData(e.target);
    formData.append("access_key", "12f786fc-baec-485a-8832-22ab247aebe9"); // replace with your Web3Forms key

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message sent successfully!");
      e.target.reset();

      // hide the form for a moment, then show a fresh one
      setShowForm(false);

      setTimeout(() => {
        setShowForm(true);
        setResult("");
      }, 3000);
    } else {
      setResult("Something went wrong. Please try again!");
    }
  };

  return (
    <div className="contact-container">
      <div className="contact-left">
        <h2>Get in Touch</h2>

        <div className="contact-item">
          <i className="icon">✉️</i>
          <div>
            <p className="label">EMAIL US</p>
            <p className="info">info@fadebengineering.com</p>
          </div>
        </div>

        <div className="contact-item">
          <i className="icon">📞</i>
          <div>
            <p className="label">CALL US NOW</p>
            <p className="info">+234 7060622264</p>
          </div>
        </div>

        <div className="contact-item">
          <i className="icon">📍</i>
          <div>
            <p className="label">ADDRESS</p>
            <p className="info">
              134, Stadium road, Taiwo Ilorin, Kwara State
            </p>
          </div>
        </div>
      </div>

      <div className="contact-right">
        {showForm ? (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Business Email</label>
            <input type="email" name="email" placeholder="Enter email" required />

            <label>First Name</label>
            <input type="text" name="first_name" placeholder="Enter First name" required />

            <label>Last Name</label>
            <input type="text" name="last_name" placeholder="Enter Last name" required />

            <label>Company</label>
            <input type="text" name="company" placeholder="Company Name" />

            <label>Message</label>
            <textarea name="message" placeholder="Enter your message..." rows="4"></textarea>

            <div className="checkbox">
              <input type="checkbox" id="agree" required />
              <label htmlFor="agree">
                I confirm that the information provided is accurate and I consent to be contacted regarding my request.
              </label>
            </div>

            <button type="submit">Submit</button>
            <p className="form-status">{result}</p>
          </form>
        ) : (
          <div className="thank-you">
            <h3>✅ Thank you!</h3>
            <p>Your message has been sent successfully.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;
