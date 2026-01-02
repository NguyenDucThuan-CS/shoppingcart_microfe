import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import './ProductsApp.css';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

const mockProducts: Product[] = [
  { id: 1, name: 'Wireless Headphones', price: 99.99, image: '🎧', category: 'Electronics', description: 'Premium sound quality' },
  { id: 2, name: 'Smart Watch', price: 299.99, image: '⌚', category: 'Electronics', description: 'Track your fitness' },
  { id: 3, name: 'Running Shoes', price: 79.99, image: '👟', category: 'Sports', description: 'Comfortable and durable' },
  { id: 4, name: 'Coffee Maker', price: 149.99, image: '☕', category: 'Home', description: 'Brew perfect coffee' },
  { id: 5, name: 'Backpack', price: 49.99, image: '🎒', category: 'Accessories', description: 'Spacious and stylish' },
  { id: 6, name: 'Desk Lamp', price: 39.99, image: '💡', category: 'Home', description: 'Adjustable brightness' },
  { id: 7, name: 'Yoga Mat', price: 29.99, image: '🧘', category: 'Sports', description: 'Non-slip surface' },
  { id: 8, name: 'Bluetooth Speaker', price: 59.99, image: '🔊', category: 'Electronics', description: 'Portable audio' },
];

const ProductsApp: React.FC = () => {
  return (
    <div className="products-app">
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/:id" element={<ProductDetail />} />
      </Routes>
    </div>
  );
};

const ProductList: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const categories = ['All', ...Array.from(new Set(mockProducts.map(p => p.category)))];
  
  const filteredProducts = selectedCategory === 'All' 
    ? mockProducts 
    : mockProducts.filter(p => p.category === selectedCategory);

  const addToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Dispatch custom event for cart update
    const cartEvent = new CustomEvent('cart:add', {
      detail: { product }
    });
    window.dispatchEvent(cartEvent);
    
    // Show feedback
    const button = e.currentTarget as HTMLButtonElement;
    button.textContent = '✓ Added';
    button.style.background = '#00b894';
    setTimeout(() => {
      button.textContent = 'Add to Cart';
      button.style.background = '';
    }, 1500);
  };

  return (
    <div className="product-list">
      <div className="products-header">
        <h2>Our Products</h2>
        <div className="category-filter">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div 
            key={product.id} 
            className="product-card"
            onClick={() => navigate(`/products/${product.id}`)}
          >
            <div className="product-image">{product.image}</div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <div className="product-footer">
                <span className="product-price">${product.price}</span>
                <button 
                  className="add-to-cart-btn"
                  onClick={(e) => addToCart(product, e)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProductDetail: React.FC = () => {
  const navigate = useNavigate();
  // In real app, get id from useParams and fetch product
  const product = mockProducts[0];

  const addToCart = () => {
    const cartEvent = new CustomEvent('cart:add', {
      detail: { product }
    });
    window.dispatchEvent(cartEvent);
    navigate('/cart');
  };

  return (
    <div className="product-detail">
      <button className="back-btn" onClick={() => navigate('/products')}>
        ← Back to Products
      </button>
      <div className="detail-content">
        <div className="detail-image">{product.image}</div>
        <div className="detail-info">
          <h2>{product.name}</h2>
          <p className="detail-category">{product.category}</p>
          <p className="detail-description">{product.description}</p>
          <div className="detail-price">${product.price}</div>
          <button className="add-to-cart-btn large" onClick={addToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductsApp;
