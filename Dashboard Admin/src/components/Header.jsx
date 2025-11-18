import React from 'react';
import { useAuthStore } from '../context/authStore';
import '../styles/Header.css';

export default function Header() {
  const admin = useAuthStore((state) => state.admin);

  return (
    <header className="header">
      <div className="header-content">
        <h1>E-Commerce Admin Dashboard</h1>
        <div className="user-info">
          <span>Welcome, {admin?.name}</span>
        </div>
      </div>
    </header>
  );
}
