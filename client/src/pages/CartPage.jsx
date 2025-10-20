import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import CartItem from '../components/CartItem';

const formatRupiah = (angka) => {
  if (typeof angka !== 'number') return "N/A";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

function CartPage() {
  const { cartItems, handleUpdateCart, handleRemoveFromCart, cartTotal, user } = useOutletContext();

  if (!user) {
     return (
      <div className="app-container" style={{ textAlign: 'center' }}>
        <header className="app-header">
          <h1>Anda Harus Login</h1>
          <p>Silakan kembali ke halaman utama untuk login atau mendaftar.</p>
          <Link to="/" className="back-button" style={{ marginTop: '20px' }}>
            Kembali ke Home
          </Link>
        </header>
      </div>
    );
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="app-container" style={{ textAlign: 'center' }}>
        <header className="app-header">
          <h1>Keranjang Anda Kosong</h1>
          <p>Sepertinya Anda belum menambahkan produk apapun.</p>
          <Link to="/katalog" className="back-button" style={{ marginTop: '20px' }}>
            Mulai Belanja
          </Link>
        </header>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Keranjang Belanja Anda</h1>
      </header>
      <div className="cart-container">
        {cartItems.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            handleUpdateCart={handleUpdateCart}
            handleRemoveFromCart={handleRemoveFromCart}
          />
        ))}
        <div className="cart-summary">
          <h2>Total: {formatRupiah(cartTotal)}</h2>
          <Link to="/checkout" className="checkout-button">
            Lanjut ke Pembayaran
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CartPage;