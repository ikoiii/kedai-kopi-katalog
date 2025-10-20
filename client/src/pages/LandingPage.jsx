import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './LandingPage.css';
import LoadingSpinner from '../components/LoadingSpinner';

function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('signup');
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ nama: '', email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const openModal = (tab = 'signup') => {
    setActiveTab(tab);
    setError('');
    setMessage('');
    setIsModalOpen(true);
  };
  const closeModal = () => setIsModalOpen(false);

  const handleLoginChange = (e) => setLoginData({ ...loginData, [e.target.name]: e.target.value });
  const handleSignupChange = (e) => setSignupData({ ...signupData, [e.target.name]: e.target.value });

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || 'Gagal login');
      
      localStorage.setItem('token', data.access_token);
      navigate('/katalog');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signupData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || 'Gagal mendaftar');

      setMessage('Pendaftaran berhasil! Silakan pindah ke tab Masuk untuk login.');
      setActiveTab('login');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => revealElements.forEach(el => observer.unobserve(el));
  }, []);

  return (
    <>
      {isLoading && <LoadingSpinner />}
      
      <header className="main-header">
        <div className="container">
          <a href="#" className="logo">Aroma Senja</a>
          <nav>
            <a href="#menu">Menu</a>
            <a href="#benefits">Benefits</a>
            <a href="#" onClick={(e) => { e.preventDefault(); openModal('login'); }}>Masuk</a>
            <a href="#" onClick={(e) => { e.preventDefault(); openModal('signup'); }} className="nav-button">Gabung Sekarang</a>
          </nav>
        </div>
      </header>

      <main>
        {/* === HERO SECTION BARU YANG SESUAI DENGAN CSS === */}
        <section className="hero">
          <div className="container" style={{ display: 'flex', alignItems: 'center' }}>
            <div className="hero-content reveal">
              <h1>Tempat Cerita & Kopi Terbaik Bertemu</h1>
              <p>Nikmati racikan biji kopi pilihan dan suasana hangat yang menginspirasi di setiap sudutnya.</p>
              <a href="#" className="cta-button" onClick={(e) => { e.preventDefault(); openModal('signup'); }}>Jadi Teman Senja</a>
            </div>
            <div className="hero-image reveal">
              <img src="/images/americano.jpg" alt="Secangkir Kopi Americano" />
            </div>
          </div>
        </section>

        <section id="menu">
            <div className="container">
                <div className="section-header reveal">
                    <h2>Menu Unggulan Kami</h2>
                    <p>Dibuat dengan cinta oleh barista terbaik kami.</p>
                </div>
                <div className="menu-grid">
                    <div className="menu-card reveal">
                        <img src="/images/kopi-susu.jpg" alt="Kopi Susu Gula Aren" />
                        <div className="menu-card-content"><h3>Kopi Susu "Senja Manis"</h3><p>Perpaduan klasik yang tak pernah salah. Manisnya gula aren lokal bertemu espresso khas kami.</p></div>
                    </div>
                    <div className="menu-card reveal">
                        <img src="/images/v60.jpg" alt="V60 Flores Bajawa" />
                        <div className="menu-card-content"><h3>V60 Flores Bajawa</h3><p>Untuk penikmat sejati. Rasakan sensasi fruity dan clean dari dataran tinggi Flores.</p></div>
                    </div>
                    <div className="menu-card reveal">
                        <img src="/images/latte.jpg" alt="Signature Latte" />
                        <div className="menu-card-content"><h3>Signature Latte Art</h3><p>Lembut di setiap tegukan. Teman sempurna untuk secangkir kopi hangat Anda.</p></div>
                    </div>
                </div>
                <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                    <Link to="/katalog" className="cta-button">Lihat Semua Menu</Link>
                </div>
            </div>
        </section>

        <section id="benefits">
            <div className="container">
                <div className="section-header reveal">
                    <h2>Mengapa Menjadi "Teman Senja"?</h2>
                    <p>Keuntungan eksklusif menanti Anda.</p>
                </div>
                <div className="benefits-grid">
                    <div className="benefit-item reveal">
                        <div className="icon"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1012 10.125A2.625 2.625 0 0012 4.875z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 10.125a2.625 2.625 0 100 5.25 2.625 2.625 0 000-5.25z" /></svg></div>
                        <h3>Kumpulkan Poin Senja</h3>
                        <p>Setiap pembelian menjadi poin yang bisa ditukar dengan kopi atau diskon.</p>
                    </div>
                    <div className="benefit-item reveal">
                        <div className="icon"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.311l-3.75 0M12 6.75A2.25 2.25 0 0114.25 9v1.083c-.31.084-.627.189-.95.311-1.07.41-2.228.74-3.41 1.002H9.75v-1.11A2.25 2.25 0 0112 6.75z" /></svg></div>
                        <h3>Kejutan Ulang Tahun</h3>
                        <p>Dapatkan traktiran gratis dari kami di hari spesialmu.</p>
                    </div>
                    <div className="benefit-item reveal">
                        <div className="icon"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" /></svg></div>
                        <h3>Akses Menu Rahasia</h3>
                        <p>Jadilah yang pertama mencoba racikan eksperimental dari barista kami.</p>
                    </div>
                </div>
            </div>
        </section>
      </main>
      
      <div className={`modal-overlay ${isModalOpen ? 'active' : ''}`} onClick={closeModal}>
        <div className="modal-container" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2 id="modal-title">{activeTab === 'signup' ? 'Gabung Sekarang' : 'Selamat Datang Kembali'}</h2>
            <span className="modal-close" onClick={closeModal}>&times;</span>
          </div>
          
          <div className="tab-buttons">
            <button className={`tab-button ${activeTab === 'signup' ? 'active' : ''}`} onClick={() => setActiveTab('signup')}>Daftar</button>
            <button className={`tab-button ${activeTab === 'login' ? 'active' : ''}`} onClick={() => setActiveTab('login')}>Masuk</button>
          </div>

          <div id="signup" className={`tab-content ${activeTab === 'signup' ? 'active' : ''}`}>
            <form onSubmit={handleSignupSubmit}>
              <div className="form-group"><input name="nama" type="text" placeholder="Nama Kamu" onChange={handleSignupChange} required /></div>
              <div className="form-group"><input name="email" type="email" placeholder="Alamat Email" onChange={handleSignupChange} required /></div>
              <div className="form-group"><input name="password" type="password" placeholder="Buat Password" onChange={handleSignupChange} required /></div>
              <button type="submit" className="form-button">Buatkan Akun Saya</button>
            </form>
          </div>

          <div id="login" className={`tab-content ${activeTab === 'login' ? 'active' : ''}`}>
              <form onSubmit={handleLoginSubmit}>
                <div className="form-group"><input name="email" type="email" placeholder="Alamat Email" onChange={handleLoginChange} required /></div>
                <div className="form-group"><input name="password" type="password" placeholder="Password" onChange={handleLoginChange} required /></div>
                <button type="submit" className="form-button">Masuk</button>
            </form>
          </div>
          
          {error && <p className="error-message" style={{textAlign: 'center', marginTop: '1rem'}}>{error}</p>}
          {message && <p className="success-message" style={{textAlign: 'center', marginTop: '1rem'}}>{message}</p>}
        </div>
      </div>
    </>
  );
}

export default LandingPage;