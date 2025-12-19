import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left */}
        <div className="footer-left">
          © 2025 RealTrust. All Rights Reserved.
        </div>

        {/* Center */}
        <div className="footer-center">
          <span className="footer-logo">▲</span>
          <span className="footer-brand">RealTrust</span>
        </div>

        {/* Right */}
        <div className="footer-right">
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaLinkedinIn /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
