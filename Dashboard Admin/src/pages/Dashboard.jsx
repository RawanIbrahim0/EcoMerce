import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { productService, orderService, statsService, adminUserService } from '../services/apiService';
import '../styles/Layout.css';

export default function Dashboard() {
  const admin = useAuthStore((state) => state.admin);
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch all data in parallel
      const [productsRes, ordersRes, usersRes, statsRes] = await Promise.allSettled([
        productService.getAllProducts(),
        orderService.getAllOrders(),
        adminUserService.getAllUsers(),
        statsService.getStats().catch(() => ({ data: null })),
      ]);

      // Calculate stats from responses
      let totalRevenue = 0;
      let totalOrders = 0;

      if (productsRes.status === 'fulfilled') {
        setStats((prev) => ({
          ...prev,
          totalProducts: productsRes.value.data.products?.length || 0,
        }));
      }

      if (ordersRes.status === 'fulfilled') {
        const orders = ordersRes.value.data.orders || [];
        totalOrders = orders.length;
        totalRevenue = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);
        setStats((prev) => ({
          ...prev,
          totalOrders,
        }));
      }

      if (usersRes.status === 'fulfilled') {
        setStats((prev) => ({
          ...prev,
          totalUsers: usersRes.value.data.users?.length || 0,
        }));
      }

      // If stats endpoint available, use it
      if (statsRes.status === 'fulfilled' && statsRes.value.data) {
        setStats(statsRes.value.data.stats);
      } else {
        // Otherwise use calculated revenue
        setStats((prev) => ({
          ...prev,
          totalRevenue,
        }));
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="dashboard-container">
          <div className="welcome-section">
            <h1>Welcome, {admin?.name}!</h1>
            <p>E-Commerce Admin Dashboard</p>
          </div>

          {loading ? (
            <p className="loading-message">Loading dashboard data...</p>
          ) : (
            <>
              <div className="stats-grid">
                <StatCard
                  title="Total Products"
                  value={stats.totalProducts}
                  icon="📦"
                  onClick={() => navigate('/products')}
                />
                <StatCard
                  title="Total Orders"
                  value={stats.totalOrders}
                  icon="📋"
                  onClick={() => navigate('/orders')}
                />
                <StatCard
                  title="Total Users"
                  value={stats.totalUsers}
                  icon="👥"
                  onClick={() => navigate('/users')}
                />
                <StatCard
                  title="Revenue"
                  value={`$${Math.round(stats.totalRevenue)}`}
                  icon="💰"
                />
              </div>

              <div className="quick-actions">
                <h2>Quick Actions</h2>
                <div className="actions-grid">
                  <ActionButton
                    label="Add New Product"
                    icon="➕"
                    onClick={() => navigate('/products')}
                  />
                  <ActionButton
                    label="View All Orders"
                    icon="📦"
                    onClick={() => navigate('/orders')}
                  />
                  <ActionButton
                    label="Manage Users"
                    icon="👥"
                    onClick={() => navigate('/users')}
                  />
                  <ActionButton
                    label="Refresh Data"
                    icon="🔄"
                    onClick={fetchDashboardData}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, onClick }) {
  return (
    <div className="stat-card" onClick={onClick} style={onClick ? { cursor: 'pointer' } : {}}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <p className="stat-title">{title}</p>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );
}

function ActionButton({ label, icon, onClick }) {
  return (
    <button className="action-btn" onClick={onClick}>
      <span className="action-icon">{icon}</span>
      <span>{label}</span>
    </button>
  );
}
