import React from 'react';
import { useOutletContext } from 'react-router-dom';

function DashboardHomePage() {
  const { user } = useOutletContext(); // Mengambil data user dari context RootLayout

  return (
    <div>
      <h1>Selamat Datang di Dasbor Admin, {user ? user.nama : 'Admin'}!</h1>
      <p>Gunakan sidebar di sebelah kiri untuk mengelola konten website.</p>
    </div>
  );
}

export default DashboardHomePage;