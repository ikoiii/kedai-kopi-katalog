import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth'; // Import useAuth
import './Navbar.css';

function Navbar({ cartItemCount }) { // Hapus props user dan logout
  const [isExpanded, setIsExpanded] = useState(false);
  const { isAuthenticated, user, logout } = useAuth(); // Gunakan hook

  const toggleMenu = () => setIsExpanded(!isExpanded);
  const closeMenu = () => {
    if (window.innerWidth <= 960) {
      setIsExpanded(false);
    }
  };

  return (
    <>
      <button className="menu-toggle" onClick={toggleMenu}>
        <i className={isExpanded ? "fas fa-times" : "fas fa-bars"}></i>
      </button>

      <aside className={`sidebar ${isExpanded ? 'expanded' : ''}`}>
        <div>
          <header className="sidebar-header">
            <Link to="/" className="sidebar-logo" onClick={closeMenu}>
              <i className="fas fa-coffee"></i>
              <span className="logo-text">Aroma Senja</span>
            </Link>
          </header>

          <nav className="sidebar-nav">
            <NavLink to="/katalog" className="nav-link" onClick={closeMenu}>
              <i className="fas fa-store"></i>
              <span className="nav-link-text">Katalog</span>
            </NavLink>
            <NavLink to="/keranjang" className="nav-link" onClick={closeMenu}>
              <i className="fas fa-shopping-cart"></i>
              <span className="nav-link-text">Keranjang {cartItemCount > 0 && `(${cartItemCount})`}</span>
            </NavLink>
            <NavLink to="/tentang" className="nav-link" onClick={closeMenu}>
              <i className="fas fa-info-circle"></i>
              <span className="nav-link-text">Tentang Kami</span>
            </NavLink>
            
            {/* --- LINK ADMIN KONDISIONAL --- */}
            {isAuthenticated && user?.role === 'admin' && (
              <NavLink to="/admin/dashboard" className="nav-link" onClick={closeMenu}>
                <i className="fas fa-tachometer-alt"></i>
                <span className="nav-link-text">Dasbor Admin</span>
              </NavLink>
            )}
          </nav>
        </div>

        <footer className="sidebar-footer">
          {isAuthenticated && user ? (
            <>
              <div className="user-profile">
                <div className="user-info">
                  <div className="user-name">Halo, {user.nama}</div>
                  <div className="user-role">{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</div>
                </div>
              </div>
              <button onClick={() => { logout(); closeMenu(); }} className="logout-btn">
                <i className="fas fa-sign-out-alt"></i>
                <span className="logout-text">Logout</span>
              </button>
            </>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="auth-link-btn" onClick={closeMenu}>
                <i className="fas fa-sign-in-alt"></i>
                <span>Login</span>
              </Link>
              <Link to="/register" className="auth-link-btn register" onClick={closeMenu}>
                <i className="fas fa-user-plus"></i>
                <span>Daftar</span>
              </Link>
            </div>
          )}
        </footer>
      </aside>
    </>
  );
}

export default Navbar;