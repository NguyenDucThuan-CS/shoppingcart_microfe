import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Lazy load micro frontends
const ProductsApp = lazy(() => import('products/ProductsApp'));
const CartApp = lazy(() => import('cart/CartApp'));
const CheckoutApp = lazy(() => import('checkout/CheckoutApp'));
const UserAccountApp = lazy(() => import('userAccount/UserAccountApp'));

const App: React.FC = () => {
  const [cartCount, setCartCount] = React.useState(0);

  // Event listener for cart updates
  React.useEffect(() => {
    const handleCartUpdate = (event: CustomEvent) => {
      setCartCount(event.detail.count);
    };

    window.addEventListener('cart:updated', handleCartUpdate as EventListener);
    return () => {
      window.removeEventListener('cart:updated', handleCartUpdate as EventListener);
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <div className="header-content">
            <h1 className="logo">
              <Link to="/">🛍️ ShopMicro</Link>
            </h1>
            <nav className="nav">
              <Link to="/products" className="nav-link">Products</Link>
              <Link to="/cart" className="nav-link">
                Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
              </Link>
              <Link to="/account" className="nav-link">Account</Link>
            </nav>
          </div>
        </header>

        <main className="main-content">
          <Suspense fallback={<div className="loading">Loading...</div>}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products/*" element={<ProductsApp />} />
              <Route path="/cart" element={<CartApp />} />
              <Route path="/checkout" element={<CheckoutApp />} />
              <Route path="/account/*" element={<UserAccountApp />} />
            </Routes>
          </Suspense>
        </main>

        <footer className="footer">
          <p>© 2026 ShopMicro - Built with Micro Frontends Architecture</p>
          <p className="tech-stack">
            <span>Shell: React</span>
            <span>Products: React</span>
            <span>Cart: Vue.js</span>
            <span>Checkout: React</span>
            <span>Account: React</span>
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
};

const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <div className="hero">
        <h2>Welcome to ShopMicro</h2>
        <p>Experience the future of e-commerce with micro frontends</p>
        <Link to="/products" className="cta-button">Start Shopping</Link>
      </div>
      <div className="features">
        <div className="feature-card">
          <h3>🏗️ Modular Architecture</h3>
          <p>Each section is an independent micro frontend</p>
        </div>
        <div className="feature-card">
          <h3>⚡ Independent Deployment</h3>
          <p>Teams can ship features without coordination</p>
        </div>
        <div className="feature-card">
          <h3>🔧 Technology Diversity</h3>
          <p>Different frameworks working together seamlessly</p>
        </div>
      </div>
    </div>
  );
};

export default App;
