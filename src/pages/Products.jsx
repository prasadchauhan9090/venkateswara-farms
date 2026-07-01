import React from 'react';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Farm Fresh Mutton',
    desc: 'Premium cut & cleaned mutton. Tender and full of flavor.',
    price: 850,
    unit: 'kg',
    img: '/goat.png',
    badge: 'Best Seller'
  },
  {
    id: 2,
    name: 'Country Chicken (Cut & Clean)',
    desc: 'Freshly cut and cleaned country chicken.',
    price: 650,
    unit: 'kg',
    img: '/hen.png',
  },
  {
    id: 3,
    name: 'Live Country Chicken',
    desc: 'Healthy, naturally raised live country chicken.',
    price: 600,
    unit: 'kg',
    img: '/hen.png',
  }
];

const Products = () => {
  return (
    <div className="container section animate-fade-in">
      <div className="text-center mb-4">
        <h1 className="text-primary mb-1">Our Products</h1>
        <p className="text-muted">Order for our Sunday Special Delivery</p>
      </div>
      
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image-container">
              <img src={product.img} alt={product.name} className="product-image" />
              {product.badge && <span className="product-badge">{product.badge}</span>}
            </div>
            <div className="product-info">
              <h3 className="product-title">{product.name}</h3>
              <p className="product-desc">{product.desc}</p>
              <div className="product-price-row">
                <span className="product-price">₹{product.price} <span style={{fontSize: '1rem', color: '#6B7280', fontWeight: 'normal'}}>/{product.unit}</span></span>
              </div>
              <button className="btn btn-primary btn-block" onClick={() => alert('Added to cart!')}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
