import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Dashboard.css';

export default function TankerProviderDashboard() {
  const [orders, setOrders] = useState([]);

  const storedUser = localStorage.getItem('user');
  const user = storedUser ? JSON.parse(storedUser) : null;

  const API = 'http://localhost:5000';

  // =========================
  // FETCH ORDERS
  // =========================
  const fetchOrders = async () => {
    try {
      if (!user?._id) return;
  
      const res = await axios.get(`${API}/api/orders`);
  
      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // EFFECT (NO CONDITIONAL HOOK VIOLATION)
  // =========================
  useEffect(() => {
    if (!user?._id || user.role !== 'provider') return;

    fetchOrders(user._id);

    const interval = setInterval(() => {
      fetchOrders(user._id);
    }, 5000);

    return () => clearInterval(interval);
  }, [user?._id]);

  // =========================
  // UPDATE ORDER STATUS
  // =========================
  const updateStatus = async (orderId, status) => {
    try {
      await axios.put(`${API}/api/order/update-status`, {
        orderId,
        status
      });

      fetchOrders(user?._id);
    } catch (err) {
      console.log('Update status error:', err.response?.data || err.message);
    }
  };

  // =========================
  // ROLE GUARD (SAFE AFTER HOOKS)
  // =========================
  if (!user || user.role !== 'provider') {
    return (
      <div style={{ padding: '20px' }}>
        <h2>🚫 Access Denied</h2>
        <p>You are not authorized to view this page.</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page fade-in">

      {/* HEADER */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>
            SmartTanker <i className="fa-solid fa-truck moving-icon"></i>
          </h1>
        </div>

        <div className="header-right">
          <button className="logout-btn">
            🚛 Provider Dashboard
          </button>
        </div>
      </header>

      {/* MAIN */}
      <div className="dashboard-container">

        <h1 className="dashboard-title">
          🚚 Tanker Provider Dashboard
        </h1>

        {/* STATS */}
        <div className="dashboard-cards">

          <div className="dashboard-card">
            <h3>Total Orders</h3>
            <p>{orders.length}</p>
          </div>

          <div className="dashboard-card">
            <h3>Active</h3>
            <p>
              {orders.filter(o =>
                o.status === 'pending' || o.status === 'accepted'
              ).length}
            </p>
          </div>

          <div className="dashboard-card">
            <h3>Delivered</h3>
            <p>
              {orders.filter(o => o.status === 'delivered').length}
            </p>
          </div>

        </div>

        {/* ORDERS */}
        <div className="dashboard-history">
          <h2>📦 Incoming Orders</h2>

          {orders.length === 0 ? (
            <p className="empty-text">No orders available</p>
          ) : (
            <ul className="booking-list">

              {orders.map(order => (
                <li key={order._id} className="booking-item">

                  <div className="booking-info">
                    <i className="fa-solid fa-truck booking-icon"></i>

                    <div>
                      <p>📍 {order.location}</p>
                      <p>💧 Quantity: {order.waterQuantity}</p>
                    </div>
                  </div>

                  <span className={`order-status ${order.status}`}>
                    {order.status}
                  </span>

                  <div style={{ display: 'flex', gap: '8px' }}>

                    <button
                      className="book-btn"
                      onClick={() => updateStatus(order._id, 'accepted')}
                      style={{ padding: '6px 12px', fontSize: '12px' }}
                    >
                      Accept
                    </button>

                    <button
                      className="book-btn"
                      onClick={() => updateStatus(order._id, 'delivered')}
                      style={{
                        padding: '6px 12px',
                        fontSize: '12px',
                        background: '#28a745'
                      }}
                    >
                      Done
                    </button>

                  </div>

                </li>
              ))}

            </ul>
          )}
        </div>

      </div>
    </div>
  );
}