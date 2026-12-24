import React from "react";
import { Link } from "react-router-dom";
import "../Styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            QuickShop
          </Link>
          <p>Your one-stop shop for everyday essentials.</p>
        </div>

        <div className="footer-links">
          
          <Link to="/about">About</Link>
          <Link to="/return">Return Policy</Link>
          <Link to="/disclaimer">Disclaimer</Link>
        </div>

        
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} QuickShop. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;