import React from 'react';
import { Link } from 'react-router-dom';
import { LEGAL_ROUTES } from '../data/legalDocuments';

const PublicLegalFooter = () => (
  <footer style={{ borderTop: '1px solid #e5e7eb', padding: '28px 5vw 40px', marginTop: '48px', textAlign: 'center', fontSize: '0.82rem', color: '#64748b' }}>
    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '18px', marginBottom: '10px' }}>
      <Link to={LEGAL_ROUTES.terminos} style={{ color: '#475569', textDecoration: 'none', fontWeight: 500 }}>Términos y Condiciones</Link>
      <Link to={LEGAL_ROUTES.privacidad} style={{ color: '#475569', textDecoration: 'none', fontWeight: 500 }}>Política de Privacidad</Link>
      <Link to={LEGAL_ROUTES.reembolso} style={{ color: '#475569', textDecoration: 'none', fontWeight: 500 }}>Reembolsos y Retracto</Link>
      <Link to={LEGAL_ROUTES.cookies} style={{ color: '#475569', textDecoration: 'none', fontWeight: 500 }}>Política de Cookies</Link>
      <a href="https://www.sic.gov.co" target="_blank" rel="noreferrer" style={{ color: '#4A5D23', textDecoration: 'underline', fontWeight: 600 }}>SIC Colombia</a>
    </div>
    <div>© {new Date().getFullYear()} ANDREA CARDONA SPA • Chinchiná, Caldas</div>
  </footer>
);

export default PublicLegalFooter;
