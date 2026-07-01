import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

const Cart = () => {
  return (
    <div className="container section animate-fade-in">
      <h1 className="mb-4">Shopping Cart</h1>
      
      <div className="cart-layout">
        <div className="cart-items">
          <div className="cart-item">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b2/Domestic_Goat_Portrait.jpg" alt="Mutton" className="cart-item-img" />
            <div className="cart-item-details">
              <h3 className="mb-1">Farm Fresh Mutton</h3>
              <p className="text-muted mb-1">Weight: 1 kg</p>
              <p className="text-primary font-weight-bold">₹850</p>
            </div>
            <div className="cart-item-actions">
              <button className="qty-btn">-</button>
              <span>1</span>
              <button className="qty-btn">+</button>
              <button className="btn btn-outline" style={{ border: 'none', color: '#D32F2F', padding: '0.5rem' }}>
                <Trash2 size={20} />
              </button>
            </div>
          </div>
          
          <div className="cart-item">
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Brown_Leghorn_rooster_in_Australia.jpg" alt="Chicken" className="cart-item-img" />
            <div className="cart-item-details">
              <h3 className="mb-1">Country Chicken</h3>
              <p className="text-muted mb-1">Weight: 2 kg</p>
              <p className="text-primary font-weight-bold">₹1300</p>
            </div>
            <div className="cart-item-actions">
              <button className="qty-btn">-</button>
              <span>2</span>
              <button className="qty-btn">+</button>
              <button className="btn btn-outline" style={{ border: 'none', color: '#D32F2F', padding: '0.5rem' }}>
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="cart-summary">
          <h3 className="mb-3">Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹2150</span>
          </div>
          <div className="summary-row">
            <span>Delivery (Sunday)</span>
            <span className="text-primary">Free</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total Amount</span>
            <span className="text-primary">₹2150</span>
          </div>
          <Link to="/checkout" className="btn btn-primary btn-block mt-3" style={{ marginTop: '1rem' }}>
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
