import React from 'react';

function AboutPage() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Tentang Kedai Kopi Kami</h1>
      </header>
      <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '16px', lineHeight: '1.8', boxShadow: 'var(--shadow-soft)' }}>
        <h2>Cerita Kami</h2>
        <p>
          Selamat datang di Kedai Kopi kami! Kami memulai perjalanan ini pada tahun 2025 dengan satu mimpi sederhana: menyajikan kopi terbaik dari biji pilihan Nusantara kepada komunitas kami.
        </p>
        <p>
          Setiap cangkir yang kami sajikan adalah hasil dari proses yang teliti, mulai dari pemilihan biji kopi berkualitas oleh para petani lokal, proses sangrai yang presisi, hingga penyeduhan oleh barista kami yang berpengalaman. Kami percaya bahwa secangkir kopi yang nikmat dapat mencerahkan hari Anda.
        </p>
        <h2>Misi Kami</h2>
        <p>
          Misi kami adalah menjadi tempat di mana orang bisa berkumpul, bekerja, atau sekadar bersantai sambil menikmati kopi berkualitas. Kami berkomitmen untuk mendukung petani kopi lokal dan menciptakan lingkungan yang hangat dan ramah bagi semua pelanggan.
        </p>
      </div>
    </div>
  );
}

export default AboutPage;