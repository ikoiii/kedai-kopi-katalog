import React, { useState, useEffect } from 'react';
import { useParams, Link, useOutletContext } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';

const formatRupiah = (angka) => {
  if (typeof angka !== 'number') return "Harga tidak valid";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

function ProductDetailPage() {
  const { id } = useParams();
  const { handleAddToCart, user } = useOutletContext();
  
  const [produkDetail, setProdukDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProdukDetail = async () => {
      setLoading(true);
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/produk/${id}`);
        if (!response.ok) throw new Error('Produk tidak ditemukan');
        const data = await response.json();
        setProdukDetail(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProdukDetail();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="app-container"><h1>Error: {error}</h1><Link to="/katalog" className="back-button">Kembali</Link></div>;
  if (!produkDetail) return null;

  return (
    <div className="app-container">
      <div className="product-detail-container">
        <img src={produkDetail.gambar} alt={produkDetail.nama} className="product-detail-image" />
        <div className="product-detail-info">
          <h1>{produkDetail.nama}</h1>
          <p className="product-detail-desc">{produkDetail.deskripsi}</p>
          <p className="product-detail-price">{formatRupiah(produkDetail.harga)}</p>
          <div className="detail-actions">
            {user && (
              <button 
                className="add-to-cart-btn"
                onClick={() => handleAddToCart(produkDetail)}
              >
                Tambah ke Keranjang
              </button>
            )}
            <Link to="/katalog" className="back-button">
              &larr; Kembali
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;