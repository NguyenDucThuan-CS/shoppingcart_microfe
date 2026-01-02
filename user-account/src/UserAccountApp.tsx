import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './UserAccountApp.css';

interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Delivered' | 'In Transit' | 'Processing';
  items: number;
}

const mockOrders: Order[] = [
  { id: 'ORD-001', date: '2025-12-15', total: 299.99, status: 'Delivered', items: 3 },
  { id: 'ORD-002', date: '2025-12-28', total: 149.99, status: 'In Transit', items: 1 },
  { id: 'ORD-003', date: '2026-01-01', total: 79.99, status: 'Processing', items: 2 },
];

const UserAccountApp: React.FC = () => {
  return (
    <div className="user-account-app">
      <Routes>
        <Route path="/" element={<AccountDashboard />} />
        <Route path="/profile" element={<ProfileSettings />} />
        <Route path="/orders" element={<OrderHistory />} />
      </Routes>
    </div>
  );
};

const AccountDashboard: React.FC = () => {
  const [user] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    memberSince: 'January 2024',
  });

  return (
    <div className="account-dashboard">
      <h2>Welcome, {user.name}! 👋</h2>
      
      <div className="dashboard-grid">
        <Link to="/account/profile" className="dashboard-card">
          <div className="card-icon">👤</div>
          <h3>Profile Settings</h3>
          <p>Manage your personal information</p>
        </Link>

        <Link to="/account/orders" className="dashboard-card">
          <div className="card-icon">📦</div>
          <h3>Order History</h3>
          <p>Track your orders</p>
        </Link>

        <div className="dashboard-card">
          <div className="card-icon">💳</div>
          <h3>Payment Methods</h3>
          <p>Manage your payment options</p>
        </div>

        <div className="dashboard-card">
          <div className="card-icon">📍</div>
          <h3>Addresses</h3>
          <p>Manage shipping addresses</p>
        </div>
      </div>

      <div className="recent-orders">
        <h3>Recent Orders</h3>
        <div className="orders-list">
          {mockOrders.slice(0, 2).map(order => (
            <div key={order.id} className="order-item-preview">
              <div>
                <strong>{order.id}</strong>
                <span className={`status-badge ${order.status.toLowerCase().replace(' ', '-')}`}>
                  {order.status}
                </span>
              </div>
              <div className="order-price">${order.total}</div>
            </div>
          ))}
        </div>
        <Link to="/account/orders" className="view-all-link">
          View All Orders →
        </Link>
      </div>
    </div>
  );
};

const ProfileSettings: React.FC = () => {
  const [formData, setFormData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main Street',
    city: 'New York',
    zipCode: '10001',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Profile updated successfully!');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="profile-settings">
      <h2>Profile Settings</h2>
      
      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input 
            type="tel" 
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Address</label>
          <input 
            type="text" 
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>City</label>
            <input 
              type="text" 
              name="city"
              value={formData.city}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>ZIP Code</label>
            <input 
              type="text" 
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit" className="save-btn">
          Save Changes
        </button>
      </form>
    </div>
  );
};

const OrderHistory: React.FC = () => {
  return (
    <div className="order-history">
      <h2>Order History</h2>
      
      <div className="orders-list-full">
        {mockOrders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div>
                <h3>{order.id}</h3>
                <p className="order-date">Placed on {order.date}</p>
              </div>
              <span className={`status-badge ${order.status.toLowerCase().replace(' ', '-')}`}>
                {order.status}
              </span>
            </div>
            <div className="order-details">
              <div className="order-info">
                <span>Items: {order.items}</span>
                <span>Total: ${order.total}</span>
              </div>
              <button className="track-btn">Track Order</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserAccountApp;
