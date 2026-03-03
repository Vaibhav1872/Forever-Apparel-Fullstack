import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  // Retrieve user data to check for Admin role and login status
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Brand Section */}
        <div className="footer-section brand">
          <h2 className="footer-logo">FOREVER <span>APPAREL</span></h2>
          <p>Redefining premium denim and street fashion since 2026. Join our community for exclusive drops.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Store</Link></li>
            
            {/* If user is logged in, show Profile; otherwise show Login */}
            <li><Link to={user ? "/profile" : "/login"}>My Account</Link></li>
            
            <li><Link to="/checkout">Checkout</Link></li>

            {/* Only show Admin Panel in footer if user is an ADMIN */}
            {user?.role === 'ADMIN' && (
              <li><Link to="/admin" className="footer-admin-link">Admin Panel</Link></li>
            )}
          </ul>
        </div>

        {/* Support Section */}
        <div className="footer-section support">
          <h3>Support</h3>
          <ul>
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Return Policy</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <p>Email: support@foreverapparel.com</p>
          <p>Phone: +91 9146691458</p>
          <p>Location: Pune, Maharashtra</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Forever Apparel. Built with React & Spring Boot.</p>
      </div>
    </footer>
  );
};

export default Footer;