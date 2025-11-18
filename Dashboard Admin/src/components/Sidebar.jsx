import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import '../styles/Sidebar.css';

export default function Sidebar() {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Admin Panel</h2>
      </div>

      <nav className="sidebar-nav">
        <ul>
          <li>
            <button onClick={() => navigate('/dashboard')} className="nav-link">
              📊 Dashboard
            </button>
          </li>
          <li>
            <button onClick={() => navigate('/products')} className="nav-link">
              📦 Products
            </button>
          </li>
          <li>
            <button onClick={() => navigate('/orders')} className="nav-link">
              📋 Orders
            </button>
          </li>
          <li>
            <button onClick={() => navigate('/users')} className="nav-link">
              👥 Users
            </button>
          </li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}
