import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

// Component Imports
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Hero from './components/Hero';
import Auth from './components/Auth'; 
import Cart from './components/Cart'; 
import Checkout from './components/Checkout';
import Footer from './components/Footer';
import Profile from './components/Profile';
import AdminDashboard from './components/AdminDashboard';
import ProductDetails from './components/ProductDetails'; // New Component

function App() {
  const [products, setProducts] = useState([]);

  // Fetch products for the main store view from Oracle
  const fetchProducts = () => {
    axios.get('http://localhost:8080/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error("Data fetch error:", err));
  };

  useEffect(() => { 
    fetchProducts(); 
  }, []);

  // Helper to check admin status for route protection
  const isAdmin = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return user && user.role === 'ADMIN';
  };

  // Helper to check if any user is logged in
  const isAuthenticated = () => {
    return localStorage.getItem('user') !== null;
  };

  return (
    <Router>
      <Navbar />
      <Cart /> 
      
      <Routes>
        {/* Home Page: Hero + Collection */}
        <Route path="/" element={
          <>
            <Hero />
            <ProductList products={products} />
          </>
        } />

        {/* Auth Page: Login & Register */}
        <Route path="/login" element={<Auth />} />

        {/* Dynamic Product Details Route */}
        {/* Captures :id and passes products to find related items */}
        <Route path="/product/:id" element={<ProductDetails products={products} />} />

        {/* Dedicated Checkout Page (Protected) */}
        <Route path="/checkout" element={
          isAuthenticated() ? <Checkout /> : <Navigate to="/login" replace />
        } />

        {/* Profile Page (Protected) */}
        <Route path="/profile" element={
          isAuthenticated() ? <Profile /> : <Navigate to="/login" replace />
        } />
        
        {/* Unified Admin Command Center (Protected) */}
        <Route path="/admin" element={
          isAdmin() ? <AdminDashboard /> : <Navigate to="/login" replace />
        } />
      </Routes>
      
      <Footer />
    </Router>
  );
}

export default App;