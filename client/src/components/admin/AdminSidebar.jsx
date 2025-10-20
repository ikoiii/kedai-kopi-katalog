import React from 'react';
import { NavLink } from 'react-router-dom';
import './AdminSidebar.css';

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="sidebar-header">
        <h3>Admin Panel</h3>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/admin/dashboard" end>Dashboard</NavLink>
        <NavLink to="/admin/products">Kelola Produk</NavLink>
        <NavLink to="/admin/orders">Kelola Pesanan</NavLink>
      </nav>
    </aside>
  );
}

export default AdminSidebar;