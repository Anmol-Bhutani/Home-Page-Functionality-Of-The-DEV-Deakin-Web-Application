import React, { useState } from "react";
import { sendEmail } from "./server"; 

const Email = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleInputChange = (e) => {
    setEmail(e.target.value); 
  };

  const handleSendEmail = async () => {
    try {
      await sendEmail(email);
      setMessage("Email sent successfully!");
    } catch (error) {
      setMessage("Error sending email. Please try again.");
      console.error("Error:", error);
    }
  };

  return (
    <div className="nava">
      <div className="wrapw">
        <div className="foot-text">
          <p>SIGN UP FOR OUR DAILY INSIDER</p>
        </div>
        <div className="subscribe">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={handleInputChange} 
          />
          <button
            type="button"
            onClick={handleSendEmail} 
            className="foot-button"
          >
            Subscribe
          </button>
        </div>
        {message && <p>{message}</p>} {/* Displays feedback message */}
      </div>
    </div>
  );
};

export default Email;
