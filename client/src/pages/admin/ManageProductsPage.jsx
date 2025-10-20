import React, { useState, useEffect } from 'react';
import ProductForm from '../../components/admin/ProductForm'; // Asumsi form ada di komponen terpisah
import LoadingSpinner from '../../components/LoadingSpinner';
import Toast from '../../components/Toast';
import { formatRupiah } from '../../utils/formatters';
import './AdminPages.css';

const ManageProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  const API_URL = 'http://127.0.0.1:8000/api';

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/produk`);
      if (!response.ok) {
        throw new Error('Gagal mengambil data produk');
      }
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
      showToast(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = () => {
    setProductToEdit(null);
    setShowForm(true);
  };

  const handleEditProduct = (product) => {
    setProductToEdit(product);
    setShowForm(true);
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      const token = localStorage.getItem('token');
      try {
        const response = await fetch(`${API_URL}/produk/${productId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || 'Gagal menghapus produk');
        }
        
        showToast('Produk berhasil dihapus');
        fetchProducts(); // Muat ulang data
      } catch (err) {
        showToast(err.message, 'error');
      }
    }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    fetchProducts(); // Muat ulang data setelah form berhasil disubmit
  };

  if (isLoading) return <LoadingSpinner />;
  if (error && products.length === 0) return <p className="text-center text-danger">{error}</p>;

  return (
    <div className="admin-page">
      <Toast show={toast.show} message={toast.message} type={toast.type} />
      <div className="admin-page-header">
        <h1>Kelola Produk</h1>
        <button className="btn btn-primary" onClick={handleAddProduct}>
          + Tambah Produk
        </button>
      </div>

      {showForm && (
        <ProductForm
          productToEdit={productToEdit}
          onSuccess={handleFormSuccess}
          onClose={() => setShowForm(false)}
          showToast={showToast}
        />
      )}

      <div className="admin-table-container">
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Gambar</th>
              <th>Nama Produk</th>
              <th>Harga</th>
              <th>Stok</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>
                  <img src={product.gambar} alt={product.nama} width="50" className="img-thumbnail" />
                </td>
                <td>{product.nama}</td>
                <td>{formatRupiah(product.harga)}</td>
                <td>{product.stok}</td>
                <td>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => handleEditProduct(product)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDeleteProduct(product.id)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
         {products.length === 0 && !isLoading && (
            <p className="text-center mt-3">Belum ada produk.</p>
        )}
      </div>
    </div>
  );
};

export default ManageProductsPage;
