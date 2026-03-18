import React, { useState } from "react";
import "./Plan.css";
import customImage from "../../assets/office.jpg";

const Plan = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePopup = () => setShowPopup(true);
  const closePopup = () => setShowPopup(false);

  // Handle form submission with Web3Forms
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFormStatus("");

    const formData = new FormData(e.target);
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE"); // Replace with your Web3Forms Access Key

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setFormStatus("✅ Form submitted successfully!");
        e.target.reset();

        // Auto-close popup after short delay
        setTimeout(() => {
          setShowPopup(false);
          setFormStatus("");
        }, 1500);
      } else {
        setFormStatus("❌ Submission failed. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setFormStatus("⚠️ Something went wrong. Please try again later.");
    }

    setLoading(false);
  };

  return (
    <section className="plan-section">
      <div className="plan-header">
        <h2>
          Audit <br /> Your Certification <br /> Process
        </h2>
        <p>
          Service Available <span>upon Payment Request</span>
        </p>
      </div>

      <div className="plan-container">
        {/* Plan 1 */}
        <div className="plan-card popular">
          <div className="plan-badge">Popular Choice</div>
          <h3>1–50 Employees</h3>
          <ul>
            <li>5 Vendors</li>
            <li>2 Uploads + PenTest</li>
            <li>10 Servers</li>
            <li>10 Infrastructure</li>
            <li>3 IP(s)</li>
            <li>10 Uploads</li>
            <li>1 IP(s)</li>
          </ul>
          <button className="plan-btn" onClick={handlePopup}>
            Get Started
          </button>
        </div>

        {/* Plan 2 */}
        <div className="plan-card mid">
          <h3>50–100 Employees</h3>
          <ul>
            <li>10 Vendors</li>
            <li>100 Uploads + PenTest</li>
            <li>20 Servers</li>
            <li>20 Users</li>
            <li>30 Infrastructure</li>
            <li>20 IP(s)</li>
            <li>100 Uploads</li>
          </ul>
          <button className="plan-btn" onClick={handlePopup}>
            Get Started
          </button>
        </div>

        {/* Plan 3 */}
        <div className="plan-card blue">
          <h3>100+ Employees</h3>
          <ul>
            <li>200 Vendors</li>
            <li>200 Uploads + PenTest</li>
            <li>50 Servers</li>
            <li>2600 Users</li>
            <li>200 Infrastructure</li>
            <li>200 IP(s)</li>
            <li>200 Uploads</li>
          </ul>
          <button className="plan-btn" onClick={handlePopup}>
            Get Started
          </button>
        </div>

        {/* Plan 4 */}
        <div className="plan-card custom">
          <h3>Custom Plan</h3>
          <img src={customImage} alt="Custom plan" />
          <p>
            Customize features that best fit your organization’s needs from the
            available options.
          </p>
          <button className="plan-btn" onClick={handlePopup}>
            Get Started
          </button>
        </div>
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div className="popup-overlay" onClick={closePopup}>
          <div
            className="popup-box"
            onClick={(e) => e.stopPropagation()}
            style={{ maxHeight: "80vh", overflowY: "auto" }}
          >
            <button className="popup-close" onClick={closePopup}>
              ×
            </button>
            <h2>Calculate your Cost</h2>

            <form className="cost-form" onSubmit={handleSubmit}>
              <label>What's your company size?</label>
              <input
                type="text"
                name="company_size"
                placeholder="Enter your company size"
                required
              />

              <label>Choose your auditing compliance standard:</label>
              <div className="checkbox-group">
                <label><input type="checkbox" name="compliance" value="GDPR" /> GDPR</label>
                <label><input type="checkbox" name="compliance" value="PCI LEVEL 1" /> PCI LEVEL 1</label>
                <label><input type="checkbox" name="compliance" value="ISO27001" /> ISO27001</label>
                <label><input type="checkbox" name="compliance" value="ISO22301" /> ISO22301</label>
                <label><input type="checkbox" name="compliance" value="SOC2" /> SOC2</label>
              </div>

              <label>Method of Payment:</label>
              <div className="radio-group">
                <label><input type="radio" name="payment" value="Standard Payment" /> Standard Payment</label>
                <label><input type="radio" name="payment" value="Flexi + Monthly" /> Flexi + Monthly</label>
              </div>

              <div className="cost-summary">
                <p><strong>TOTAL COST:</strong> $10,000</p>
                <p className="note">
                  Standard Payment: 70% payment before commencement and 30%
                  payment after completion.
                </p>
              </div>

              <label>Email:</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />

              <div className="checkbox-agree">
                <input type="checkbox" id="agree" name="agree" required />
                <label htmlFor="agree">
                  I confirm that the information provided is accurate and I consent to be contacted regarding my request.
                </label>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? "Submitting..." : "Submit"}
              </button>

              {formStatus && <p className="form-status">{formStatus}</p>}
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Plan;
