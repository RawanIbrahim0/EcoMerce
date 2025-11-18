import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { adminUserService } from '../services/apiService';
import '../styles/Layout.css';
import '../styles/UsersPage.css';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await adminUserService.getAllUsers();
      setUsers(response.data.users || []);
    } catch (err) {
      console.error('Failed to fetch users:', err);
      setError('Failed to load users. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await adminUserService.deleteUser(id);
        setUsers(users.filter((u) => u._id !== id));
        setSelectedUser(null);
      } catch (err) {
        console.error('Failed to delete user:', err);
        setError('Failed to delete user. Please try again.');
      }
    }
  };

  const handleUpdateRole = async (id, newRole) => {
    try {
      await adminUserService.updateUserRole(id, newRole);
      setUsers(users.map((u) => (u._id === id ? { ...u, role: newRole } : u)));
      if (selectedUser?._id === id) {
        setSelectedUser({ ...selectedUser, role: newRole });
      }
    } catch (err) {
      console.error('Failed to update user role:', err);
      setError('Failed to update user role. Please try again.');
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="page-container">
          <div className="page-header">
            <h1>Users Management</h1>
            <span className="user-count">Total Users: {users.length}</span>
          </div>

          {error && <div className="error-message">{error}</div>}

          {loading ? (
            <p className="loading-message">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="empty-message">No users found.</p>
          ) : (
            <div className="users-container">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Join Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`role-badge ${user.role}`}>{user.role}</span>
                      </td>
                      <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button
                          className="btn-view"
                          onClick={() => setSelectedUser(user)}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {selectedUser && (
                <div className="modal-overlay" onClick={() => setSelectedUser(null)}>
                  <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <h2>User Details</h2>
                    <div className="user-details">
                      <p>
                        <strong>Name:</strong> {selectedUser.name}
                      </p>
                      <p>
                        <strong>Email:</strong> {selectedUser.email}
                      </p>
                      <p>
                        <strong>Role:</strong> {selectedUser.role}
                      </p>
                      <p>
                        <strong>Join Date:</strong>{' '}
                        {new Date(selectedUser.createdAt).toLocaleString()}
                      </p>
                      <p>
                        <strong>Account ID:</strong> {selectedUser._id}
                      </p>
                    </div>
                    <div className="modal-actions">
                      {selectedUser.role !== 'admin' && (
                        <button
                          className="btn-promote"
                          onClick={() => handleUpdateRole(selectedUser._id, 'admin')}
                        >
                          Make Admin
                        </button>
                      )}
                      {selectedUser.role === 'admin' && (
                        <button
                          className="btn-demote"
                          onClick={() => handleUpdateRole(selectedUser._id, 'user')}
                        >
                          Demote to User
                        </button>
                      )}
                      <button
                        className="btn-delete-user"
                        onClick={() => handleDeleteUser(selectedUser._id)}
                      >
                        Delete User
                      </button>
                      <button
                        className="btn-close"
                        onClick={() => setSelectedUser(null)}
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
