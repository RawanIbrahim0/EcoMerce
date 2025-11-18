import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { orderService } from '../services/apiService';
import '../styles/Layout.css';
import '../styles/OrdersPage.css';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderService.getAllOrders();
      setOrders(response.data.orders);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="page-container">
          <div className="page-header">
            <h1>Orders Management</h1>
            <span className="order-count">Total Orders: {orders.length}</span>
          </div>

          {loading ? (
            <p>Loading orders...</p>
          ) : (
            <div className="orders-container">
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>User</th>
                    <th>Total Price</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td className="order-id">{order._id.slice(0, 8)}...</td>
                      <td>{order.userId?.name || 'Unknown'}</td>
                      <td className="price">${order.totalPrice}</td>
                      <td>
                        <span className={`status-badge ${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button
                          className="btn-view"
                          onClick={() => setSelectedOrder(order)}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {selectedOrder && (
                <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
                  <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <h2>Order Details</h2>
                    <div className="order-details">
                      <p><strong>Order ID:</strong> {selectedOrder._id}</p>
                      <p><strong>Customer:</strong> {selectedOrder.userId?.name}</p>
                      <p><strong>Email:</strong> {selectedOrder.userId?.email}</p>
                      <p><strong>Status:</strong> {selectedOrder.status}</p>
                      <p><strong>Date:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
                      <hr />
                      <h3>Products</h3>
                      {selectedOrder.products.map((item, idx) => (
                        <div key={idx} className="product-item">
                          <p><strong>{item.productId?.name}</strong></p>
                          <p>Quantity: {item.quantity} × ${item.priceAtPurchase}</p>
                        </div>
                      ))}
                      <hr />
                      <p><strong>Total:</strong> ${selectedOrder.totalPrice}</p>
                    </div>
                    <button className="btn-close" onClick={() => setSelectedOrder(null)}>
                      Close
                    </button>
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
