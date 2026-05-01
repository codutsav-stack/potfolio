import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      {/* LEFT SIDE */}
      <div className="footer-left">
        <h2 className="logo">Kismat Singh</h2>
        <p className="tagline">
          Building creative and scalable web experiences 🚀
        </p>

        <div className="socials">
          <a href="#" target="_blank">Instagram</a>
          <a href="#" target="_blank">WhatsApp</a>
          <a href="#" target="_blank">GitHub</a>
          <a href="#" target="_blank">LeetCode</a>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="footer-right">
        
        <input
          type="text"
          placeholder="Search something..."
          className="search"
        />

        <div className="contact">
          <p>📞 +91 9876543210</p>
          <p>📧 kismat@email.com</p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;