import React from 'react';
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode'; // Perhatikan nama impor

function AdminProtectedRoute({ children }) {
  const token = localStorage.getItem('token');

  // 1. Cek jika tidak ada token sama sekali
  if (!token) {
    // Arahkan ke halaman login atau halaman utama jika belum login
    return <Navigate to="/" replace />;
  }

  try {
    // 2. Decode token untuk membaca isinya
    const decodedToken = jwtDecode(token);
    
    // 3. Cek masa berlaku token (exp adalah dalam detik, Date.now() dalam milidetik)
    const isExpired = decodedToken.exp * 1000 < Date.now();

    if (isExpired) {
      console.log("Token sudah kedaluwarsa, silakan login kembali.");
      localStorage.removeItem('token'); // Hapus token yang sudah tidak valid
      return <Navigate to="/" replace />;
    }

    // 4. Cek apakah rolenya adalah 'admin'
    if (decodedToken.role === 'admin') {
      // 5. Jika semua pengecekan lolos, tampilkan halaman yang diminta
      return children;
    }

    // 6. Jika role bukan admin, lempar ke halaman lain (misal: katalog)
    console.log("Akses ditolak. Bukan admin.");
    return <Navigate to="/katalog" replace />;

  } catch (error) {
    // Ini terjadi jika token tidak valid atau rusak
    console.error("Token tidak valid:", error);
    localStorage.removeItem('token');
    return <Navigate to="/" replace />;
  }
}

export default AdminProtectedRoute;
