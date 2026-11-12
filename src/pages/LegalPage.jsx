import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { doc, onSnapshot } from 'firebase/firestore';
import { ArrowLeft, ShieldCheck, FileText, Cookie, RotateCcw, ExternalLink } from 'lucide-react';
import { db } from '../config/firebase';
import { getLegalDocuments, LEGAL_ROUTES } from '../data/legalDocuments';

const TABS = [
  { key: 'terminos', label: 'Términos y Condiciones', icon: FileText },
  { key: 'privacidad', label: 'Política de Privacidad', icon: ShieldCheck },
  { key: 'reembolso', label: 'Reembolsos y Retracto', icon: RotateCcw },
  { key: 'cookies', label: 'Política de Cookies', icon: Cookie },
];

const LegalPage = ({ defaultDoc = 'terminos' }) => {
  const { tipo } = useParams();
  const navigate = useNavigate();
  const [config, setConfig] = useState({});

  const activeKey = TABS.some(t => t.key === tipo) ? tipo : defaultDoc;
  const docs = getLegalDocuments(config);
  const currentDoc = docs[activeKey] || docs.terminos;

  useEffect(() => {
    window.scrollTo(0, 0);
    const unsub = onSnapshot(doc(db, 'configuracion', 'general'), (snap) => {
      if (snap.exists()) setConfig(snap.data());
    });
    return () => unsub();
  }, [activeKey]);

  const gold = '#C5A059';
  const darkOlive = '#4A5D23';

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FDFBF7', fontFamily: '"Inter", sans-serif', color: '#1e293b', padding: '40px 16px 80px' }}>
      <div style={{ maxWidth: '920px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
          <Link
            to="/inicio"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: darkOlive,
              fontWeight: 600,
              textDecoration: 'none',
              fontSize: '0.95rem',
            }}
          >
            <ArrowLeft size={18} /> Volver a Andrea Cardona SPA
          </Link>
          <span style={{ fontSize: '0.8rem', color: '#64748b', backgroundColor: 'white', padding: '6px 12px', borderRadius: '999px', border: '1px solid #e2e8f0' }}>
            Normativa Colombia · {currentDoc.version}
          </span>
        </div>

        {/* Navigation tabs between legal documents */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '24px' }}>
          {TABS.map((tab) => {
            const isActive = tab.key === activeKey;
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => navigate(LEGAL_ROUTES[tab.key])}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 16px',
                  borderRadius: '12px',
                  border: isActive ? `2px solid ${darkOlive}` : '1px solid #e2e8f0',
                  backgroundColor: isActive ? '#f0fdf4' : 'white',
                  color: isActive ? darkOlive : '#475569',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                }}
              >
                {React.createElement(TabIcon, { size: 16 })}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Document Card */}
        <div style={{ backgroundColor: 'white', borderRadius: '24px', padding: '36px 28px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9' }}>
          <div style={{ borderBottom: `2px solid ${gold}`, paddingBottom: '18px', marginBottom: '24px' }}>
            <p style={{ margin: '0 0 6px 0', color: gold, fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
              {currentDoc.subtitle}
            </p>
            <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)', margin: 0, color: '#0f172a' }}>
              {currentDoc.title}
            </h1>
            <p style={{ margin: '8px 0 0 0', fontSize: '0.82rem', color: '#64748b' }}>
              Vigencia: {currentDoc.updatedAt} · Versión {currentDoc.version}
            </p>
          </div>

          <p style={{ fontSize: '0.96rem', lineHeight: 1.75, color: '#334155', marginBottom: '24px' }}>
            {currentDoc.intro}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {currentDoc.sections.map((section, idx) => (
              <div key={idx} style={{ backgroundColor: '#f8fafc', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', margin: '0 0 10px 0' }}>
                  {section.heading}
                </h2>
                <ul style={{ margin: 0, paddingLeft: '20px', color: '#475569', fontSize: '0.92rem', lineHeight: 1.65 }}>
                  {section.items.map((item, i) => (
                    <li key={i} style={{ marginBottom: i === section.items.length - 1 ? 0 : '6px' }}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Consumer Protection Authority Link (Ley 1480 Art. 50) */}
          <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', fontSize: '0.84rem', color: '#64748b' }}>
            <span>
              Autoridad de Protección al Consumidor y Datos Personales en Colombia:
            </span>
            <a
              href="https://www.sic.gov.co"
              target="_blank"
              rel="noreferrer"
              style={{ color: darkOlive, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'underline' }}
            >
              Superintendencia de Industria y Comercio (SIC) <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalPage;
