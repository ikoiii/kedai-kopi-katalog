import React from 'react';
import { Link } from 'react-router-dom';

function CheckoutPage() {
  return (
    <div className="app-container" style={{ textAlign: 'center' }}>
      <header className="app-header">
        <h1>Terima Kasih! 🎉</h1>
        <p>Ini adalah halaman simulasi pembayaran.</p>
        <p>Pesanan Anda telah berhasil kami catat.</p>
        <div style={{ marginTop: '40px', fontSize: '1.2rem' }}>
          ☕ Silakan lanjutkan pembayaran di kasir. ☕
        </div>
        <Link to="/katalog" className="back-button" style={{ marginTop: '30px' }}>
          Kembali ke Katalog
        </Link>
      </header>
    </div>
  );
}

export default CheckoutPage;