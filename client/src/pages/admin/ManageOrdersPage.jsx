import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import Toast from '../../components/Toast';
import { formatRupiah, formatDate } from '../../utils/formatters';
import './AdminPages.css';

const ManageOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  const API_URL = 'http://127.0.0.1:8000/api/admin/orders';
  const STATUS_OPTIONS = ['Pending', 'Processing', 'Shipped', 'Completed', 'Cancelled'];

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  const fetchOrders = async () => {
    setIsLoading(true);
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(API_URL, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Gagal mengambil data pesanan');
      }
      const data = await response.json();
      setOrders(data);
    } catch (err) {
      setError(err.message);
      showToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${API_URL}/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Gagal mengubah status pesanan');
      }
      
      showToast(data.message);
      // Update status di state secara lokal untuk responsivitas instan
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));

    } catch (err) {
      showToast(err.message, 'error');
      // Jika gagal, muat ulang dari server untuk memastikan data konsisten
      fetchOrders(); 
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (error) return <p className="text-center text-danger">{error}</p>;

  return (
    <div className="admin-page">
      <Toast show={toast.show} message={toast.message} type={toast.type} />
      <div className="admin-page-header">
        <h1>Kelola Pesanan</h1>
      </div>

      <div className="admin-table-container">
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th>ID Pesanan</th>
              <th>Pelanggan</th>
              <th>Tanggal</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customerName}</td>
                <td>{formatDate(order.order_date)}</td>
                <td>{formatRupiah(order.total)}</td>
                <td>
                  <select 
                    className={`form-select form-select-sm status-badge status-${order.status.toLowerCase()}`}
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  >
                    {STATUS_OPTIONS.map(status => (
                        <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && !isLoading && (
            <p className="text-center mt-3">Belum ada pesanan.</p>
        )}
      </div>
    </div>
  );
};

export default ManageOrdersPage;
