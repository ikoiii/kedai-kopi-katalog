import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import Navbar from '../components/Navbar';
import Toast from '../components/Toast';

function RootLayout() {
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [toast, setToast] = useState({ show: false, message: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decodedUser = jwtDecode(token);
        // Cek apakah token sudah kadaluarsa
        if (decodedUser.exp * 1000 < Date.now()) {
          logout();
        } else {
          setUser(decodedUser);
        }
      } catch (error) {
        logout();
      }
    }
  }, []);

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ show: false, message: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const login = (token) => {
    localStorage.setItem('token', token);
    const decodedUser = jwtDecode(token);
    setUser(decodedUser);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/');
  };
  
  const handleAddToCart = (productToAdd) => {
    setCartItems((prevItems) => {
      const isItemInCart = prevItems.find(item => item.id === productToAdd.id);
      if (isItemInCart) {
        return prevItems.map(item =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...productToAdd, quantity: 1 }];
    });
    setToast({ show: true, message: `✅ ${productToAdd.nama} ditambahkan!` });
  };

  const handleUpdateCart = (productToUpdate, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveFromCart(productToUpdate.id);
    } else {
      setCartItems(prev => prev.map(item => item.id === productToUpdate.id ? { ...item, quantity: newQuantity } : item));
    }
  };

  const handleRemoveFromCart = (productIdToRemove) => {
    setCartItems(prev => prev.filter(item => item.id !== productIdToRemove));
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + (item.harga * item.quantity), 0);

  return (
    <div>
      <Navbar cartItemCount={cartItemCount} user={user} logout={logout} />
      <main className="main-content">
        <Outlet context={{
          login,
          user,
          handleAddToCart,
          cartItems,
          handleUpdateCart,
          handleRemoveFromCart,
          cartTotal
        }} />
      </main>
      <Toast message={toast.message} show={toast.show} />
    </div>
  );
}

export default RootLayout;