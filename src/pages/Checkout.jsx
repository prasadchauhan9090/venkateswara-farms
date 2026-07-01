import React, { useState } from 'react';

const Checkout = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (isSubmitted) {
    return (
      <div className="container section text-center animate-fade-in" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 className="text-primary mb-2">Order Confirmed! 🎉</h1>
        <p className="text-muted mb-4">Your farm-fresh meat will be delivered this Sunday before 10:30 AM.</p>
        <p className="mb-2"><strong>Order ID: #VF-{Math.floor(Math.random() * 10000)}</strong></p>
        <button className="btn btn-primary" onClick={() => window.location.href = '/'}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="container section animate-fade-in">
      <h1 className="mb-4">Checkout</h1>
      <div className="cart-layout">
        <div className="checkout-form">
          <h3 className="mb-3">Delivery Details</h3>
          <form onSubmit={(e) => { e.preventDefault(); setIsSubmitted(true); }}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" className="form-control" required placeholder="Enter your full name" />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" className="form-control" required placeholder="+91" />
            </div>
            <div className="form-group">
              <label>Delivery Address</label>
              <textarea className="form-control" rows="3" required placeholder="Enter full address (Kothapet, Turkayamjal, etc.)"></textarea>
            </div>
            <div className="form-group">
              <label>Payment Method</label>
              <select className="form-control" required>
                <option value="cod">Cash on Delivery (COD)</option>
                <option value="upi">UPI (GPay, PhonePe)</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1rem' }}>
              Place Order (₹2150)
            </button>
          </form>
        </div>
        
        <div className="cart-summary">
          <h3 className="mb-3">Your Order</h3>
          <div className="summary-row">
            <span>Mutton (1kg)</span>
            <span>₹850</span>
          </div>
          <div className="summary-row">
            <span>Chicken (2kg)</span>
            <span>₹1300</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span className="text-primary">₹2150</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
