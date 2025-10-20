import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Import Global Styles (sesuaikan jika perlu)
import './index.css';
import './App.css';
import './components/Navbar.css';
// ... css lainnya

// Import Layouts and Pages
import RootLayout from './layouts/RootLayout.jsx';
import LandingPage from './pages/LandingPage.jsx';
import App from './App.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import CartPage from './pages/CartPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';

// --- BAGIAN BARU ---
import AdminProtectedRoute from './components/AdminProtectedRoute.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import DashboardHomePage from './pages/admin/DashboardHomePage.jsx';
// Kita siapkan impor untuk halaman admin lainnya
import ManageProductsPage from './pages/admin/ManageProductsPage.jsx';
import ManageOrdersPage from './pages/admin/ManageOrdersPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/",
    element: <RootLayout />, // Layout untuk publik
    children: [
      { path: "/katalog", element: <App /> },
      { path: "/produk/:id", element: <ProductDetailPage /> },
      { path: "/keranjang", element: <CartPage /> },
      { path: "/tentang", element: <AboutPage /> },
      { path: "/checkout", element: <CheckoutPage /> },
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
      
      // --- RUTE ADMIN YANG DILINDUNGI ---
      {
        path: "admin",
        element: (
          <AdminProtectedRoute>
            <AdminLayout />
          </AdminProtectedRoute>
        ),
        children: [
          { path: "dashboard", element: <DashboardHomePage /> },
          { path: "products", element: <ManageProductsPage /> },
          { path: "orders", element: <ManageOrdersPage /> },
        ]
      }
    ]
  },
]);
import { AuthProvider } from './context/AuthContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>,
);