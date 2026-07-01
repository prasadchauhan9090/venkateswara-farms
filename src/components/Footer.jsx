import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-title">Venkateswara Farms</h3>
            <p className="mb-2" style={{ color: '#9CA3AF' }}>Fresh. Pure. Trusted. From Farm to Family.</p>
            <p style={{ color: '#9CA3AF' }}>📞 +91 9440157752</p>
            <p style={{ color: '#9CA3AF' }}>📞 +91 8985042731</p>
          </div>
          <div>
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/products">Order Mutton</Link></li>
              <li><Link to="/products">Order Country Chicken</Link></li>
              <li><Link to="/">Our Story</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="footer-title">Delivery Areas</h3>
            <ul className="footer-links">
              <li>Kothapet</li>
              <li>Turkayamjal</li>
              <li>Nagarkurnool</li>
              <li>Nearby Villages</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Venkateswara Farms. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
