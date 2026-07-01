import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar glass">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          🌾 Venkateswara Farms
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link">Products</Link>
          <Link to="/#about" className="nav-link">About Us</Link>
          <Link to="/#contact" className="nav-link">Contact</Link>
        </div>
        <div className="nav-actions">
          <Link to="/cart" className="cart-icon">
            <ShoppingCart size={24} />
            <span className="cart-badge">2</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
