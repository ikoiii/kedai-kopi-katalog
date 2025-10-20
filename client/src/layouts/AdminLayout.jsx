import React from 'react';
import { Outlet, useOutletContext } from 'react-router-dom'; // <-- 1. Impor useOutletContext
import AdminSidebar from '../components/admin/AdminSidebar';

function AdminLayout() {
  // 2. Ambil context yang dikirim oleh RootLayout
  const context = useOutletContext();

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-content">
        {/* 3. Teruskan context tersebut ke semua halaman anak */}
        <Outlet context={context} /> 
      </main>
    </div>
  );
}

export default AdminLayout;