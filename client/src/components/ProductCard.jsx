import React from 'react';
import { Link } from 'react-router-dom';

const formatRupiah = (angka) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

function ProductCard({ produk }) {
  return (
    <div className="product-card">
      <Link to={`/produk/${produk.id}`} className="product-card-link">
        <img src={produk.gambar} alt={produk.nama} className="product-image" />
        <div className="product-info">
          <h2>{produk.nama}</h2>
          <p>{produk.deskripsi}</p>
          <p className="product-price">{formatRupiah(produk.harga)}</p>
        </div>
      </Link>
    </div>
  );
}

export default ProductCard;