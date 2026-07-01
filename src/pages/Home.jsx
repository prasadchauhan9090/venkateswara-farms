import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Home = () => {
  return (
    <div className="animate-fade-in">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="product-badge" style={{ position: 'relative', top: 0, right: 0, display: 'inline-block', marginBottom: '1rem', backgroundColor: '#D32F2F' }}>
              Sunday Special Delivery 🚚
            </span>
            <h1 className="hero-title">Fresh, Pure & Trusted Meat.</h1>
            <p className="hero-subtitle">Naturally raised animals, freshly cut, and delivered straight from our farm to your family.</p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link to="/products" className="btn btn-primary">
                Order Now <ArrowRight size={20} />
              </Link>
              <a href="https://youtube.com/@venkateswarafarms" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }}>
                Watch Our Farm
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="text-primary mb-1">Our Farm Animals</h2>
            <p className="text-muted">Raised with care in their natural habitat</p>
          </div>
          <div className="products-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            <div className="product-card" style={{ overflow: 'hidden', borderRadius: '12px' }}>
              <img src="https://images.unsplash.com/photo-1583569704259-7f37ccb83143?auto=format&fit=crop&w=800&q=80" alt="Goat" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              <div className="product-info text-center" style={{ padding: '1rem' }}>
                <h3 className="text-primary">Premium Goats (Mutton)</h3>
              </div>
            </div>
            <div className="product-card" style={{ overflow: 'hidden', borderRadius: '12px' }}>
              <img src="https://images.unsplash.com/photo-1563209259-281ce13d2946?auto=format&fit=crop&w=800&q=80" alt="Hen" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              <div className="product-info text-center" style={{ padding: '1rem' }}>
                <h3 className="text-primary">Country Hens</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light" id="about">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="text-primary mb-1">Why Choose Us?</h2>
            <p className="text-muted">We guarantee freshness and quality you can taste.</p>
          </div>
          <div className="products-grid">
            <div className="product-card" style={{ padding: '2rem', textAlign: 'center' }}>
              <CheckCircle size={48} className="text-primary mb-2" style={{ margin: '0 auto' }} />
              <h3 className="mb-1">Naturally Raised</h3>
              <p className="text-muted">Our animals are free to graze and raised with the utmost care in a natural environment.</p>
            </div>
            <div className="product-card" style={{ padding: '2rem', textAlign: 'center' }}>
              <CheckCircle size={48} className="text-primary mb-2" style={{ margin: '0 auto' }} />
              <h3 className="mb-1">Freshly Cut</h3>
              <p className="text-muted">Processed and hygienically packed only after your order is confirmed.</p>
            </div>
            <div className="product-card" style={{ padding: '2rem', textAlign: 'center' }}>
              <CheckCircle size={48} className="text-primary mb-2" style={{ margin: '0 auto' }} />
              <h3 className="mb-1">Farm Direct</h3>
              <p className="text-muted">No middlemen. Just premium quality meat delivered straight to your door.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
