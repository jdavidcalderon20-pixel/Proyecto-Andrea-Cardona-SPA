import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';
import { LEGAL_ROUTES } from '../data/legalDocuments';

const COOKIE_STORAGE_KEY = 'andrea_spa_cookie_notice';

const CookieBanner = () => {
  const [visible, setVisible] = useState(() => {
    try {
      return !localStorage.getItem(COOKIE_STORAGE_KEY);
    } catch {
      return true;
    }
  });

  const handleDismiss = () => {
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, new Date().toISOString());
    } catch {
      // ignore storage errors on restricted browsers
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies y almacenamiento local"
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '16px',
        right: '16px',
        maxWidth: '520px',
        backgroundColor: '#1e293b',
        color: '#f8fafc',
        borderRadius: '16px',
        padding: '14px 18px',
        boxShadow: '0 20px 35px rgba(0,0,0,0.28)',
        zIndex: 9990,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        border: '1px solid rgba(197, 160, 89, 0.35)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
        <Cookie size={20} color="#C5A059" style={{ flexShrink: 0, marginTop: '2px' }} />
        <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5, color: '#e2e8f0' }}>
          Usamos almacenamiento local técnico y cookies esenciales para mantener tu carrito, recordar tus preferencias y proteger tu sesión.{' '}
          <Link to={LEGAL_ROUTES.cookies} style={{ color: '#C5A059', fontWeight: 700, textDecoration: 'underline' }}>
            Política de Cookies
          </Link>
          .
        </p>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          type="button"
          onClick={handleDismiss}
          style={{
            backgroundColor: '#C5A059',
            color: '#111827',
            border: 'none',
            borderRadius: '8px',
            padding: '7px 14px',
            fontSize: '0.8rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Entendido
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
