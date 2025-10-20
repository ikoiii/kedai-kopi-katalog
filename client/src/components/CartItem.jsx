import React from 'react';

const formatRupiah = (angka) => {
  if (typeof angka !== 'number') return "N/A";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

function CartItem({ item, handleUpdateCart, handleRemoveFromCart }) {
  return (
    <div className="cart-item">
      <img src={item.gambar} alt={item.nama} className="cart-item-image" />
      <div className="cart-item-details">
        <h2>{item.nama}</h2>
        <p>{formatRupiah(item.harga)}</p>
      </div>
      <div className="cart-item-actions">
        <button onClick={() => handleUpdateCart(item, item.quantity - 1)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => handleUpdateCart(item, item.quantity + 1)}>+</button>
      </div>
      <div className="cart-item-total">
        {formatRupiah(item.harga * item.quantity)}
      </div>
      <button className="cart-item-remove" onClick={() => handleRemoveFromCart(item.id)}>
        &times;
      </button>
    </div>
  );
}

export default CartItem;