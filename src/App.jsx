import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Landing from './pages/Landing';
import PublicServiceDetail from './pages/PublicServiceDetail';
import PublicProductDetail from './pages/PublicProductDetail';
import PublicCourseDetail from './pages/PublicCourseDetail';
import LegalPage from './pages/LegalPage';
import CookieBanner from './components/CookieBanner';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/inicio" element={<Landing />} />
          <Route path="/servicio/:id" element={<PublicServiceDetail />} />
          <Route path="/producto/:id" element={<PublicProductDetail />} />
          <Route path="/curso/:id" element={<PublicCourseDetail />} />
          <Route path="/terminos" element={<LegalPage defaultDoc="terminos" />} />
          <Route path="/privacidad" element={<LegalPage defaultDoc="privacidad" />} />
          <Route path="/cookies" element={<LegalPage defaultDoc="cookies" />} />
          <Route path="/reembolsos" element={<LegalPage defaultDoc="reembolso" />} />
          <Route path="/legal/:tipo" element={<LegalPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        <CookieBanner />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
