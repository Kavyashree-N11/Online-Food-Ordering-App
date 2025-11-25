import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// !!! PAY ATTENTION TO THE CURLY BRACES HERE !!!
import { AuthProvider } from './context/AuthContext'; // Has { } because it uses 'export const'
import { CartProvider } from './context/CartContext'; // Has { } because it uses 'export const'

// !!! PAY ATTENTION: NO CURLY BRACES HERE !!!
import Navbar from './components/Navbar'; // No { } because it uses 'export default'
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Orders from './pages/Orders';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/orders" element={<Orders />} />
            </Routes>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;