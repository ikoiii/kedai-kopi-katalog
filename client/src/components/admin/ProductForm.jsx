import React, { useState, useEffect } from 'react';

const ProductForm = ({ productToEdit, onSuccess, onClose, showToast }) => {
  const [formData, setFormData] = useState({
    nama: '',
    deskripsi: '',
    harga: '',
    stok: '',
    gambar: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const API_URL = 'http://127.0.0.1:8000/api/produk';
  const isEditMode = !!productToEdit;

  useEffect(() => {
    if (isEditMode) {
      setFormData({
        nama: productToEdit.nama || '',
        deskripsi: productToEdit.deskripsi || '',
        harga: productToEdit.harga || '',
        stok: productToEdit.stok || '',
        gambar: productToEdit.gambar || ''
      });
    } else {
      // Reset form for adding new product
      setFormData({
        nama: '',
        deskripsi: '',
        harga: '',
        stok: '',
        gambar: ''
      });
    }
  }, [productToEdit, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const token = localStorage.getItem('token');
    const method = isEditMode ? 'PUT' : 'POST';
    const url = isEditMode ? `${API_URL}/${productToEdit.id}` : API_URL;

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Gagal ${isEditMode ? 'memperbarui' : 'menambah'} produk`);
      }

      showToast(`Produk berhasil ${isEditMode ? 'diperbarui' : 'ditambahkan'}!`);
      onSuccess(); // Callback to refresh the product list

    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="product-form-container card p-4 mb-4">
      <h3>{isEditMode ? 'Edit Produk' : 'Tambah Produk Baru'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="nama" className="form-label">Nama Produk</label>
          <input type="text" className="form-control" id="nama" name="nama" value={formData.nama} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="deskripsi" className="form-label">Deskripsi</label>
          <textarea className="form-control" id="deskripsi" name="deskripsi" value={formData.deskripsi} onChange={handleChange}></textarea>
        </div>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="harga" className="form-label">Harga</label>
            <input type="number" className="form-control" id="harga" name="harga" value={formData.harga} onChange={handleChange} required />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="stok" className="form-label">Stok</label>
            <input type="number" className="form-control" id="stok" name="stok" value={formData.stok} onChange={handleChange} required />
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="gambar" className="form-label">URL Gambar</label>
          <input type="text" className="form-control" id="gambar" name="gambar" value={formData.gambar} onChange={handleChange} required />
        </div>
        <div className="d-flex justify-content-end">
          <button type="button" className="btn btn-secondary me-2" onClick={onClose} disabled={isSubmitting}>
            Batal
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Menyimpan...' : 'Simpan'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
