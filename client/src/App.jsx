import React, { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [produk, setProduk] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduk = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/produk');
        if (!response.ok) {
          throw new Error('Gagal mengambil data dari server');
        }
        const data = await response.json();
        setProduk(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduk();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="app-container"><p>Error: {error}</p></div>;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>☕ Katalog Kopi Kami ☕</h1>
        <p>Pilih minuman favoritmu dari daftar di bawah ini.</p>
      </header>
      
      <main className="product-grid">
        {produk.map((item) => (
          <ProductCard key={item.id} produk={item} />
        ))}
      </main>
    </div>
  );
}

export default App;