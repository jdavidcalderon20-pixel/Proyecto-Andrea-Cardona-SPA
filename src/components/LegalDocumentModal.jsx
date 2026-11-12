import React from 'react';
import { ShieldCheck, FileText, Cookie, RotateCcw, X, ExternalLink } from 'lucide-react';
import { getLegalDocuments } from '../data/legalDocuments';

const ICON_MAP = {
  terminos: FileText,
  privacidad: ShieldCheck,
  reembolso: RotateCcw,
  cookies: Cookie,
};

const LegalDocumentModal = ({ docKey, onClose, onAccept, acceptLabel, config = {} }) => {
  if (!docKey) return null;

  const docs = getLegalDocuments(config);
  const docData = docs[docKey];
  if (!docData) return null;

  const Icon = ICON_MAP[docKey] || ShieldCheck;
  const darkOlive = '#4A5D23';

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(4px)',
        zIndex: 10050,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          maxWidth: '580px',
          width: '100%',
          maxHeight: '86vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '18px 24px',
            borderBottom: '1px solid #f1f5f9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#f8fafc',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                backgroundColor: '#ecfdf5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: darkOlive,
                flexShrink: 0,
              }}
            >
              <Icon size={20} />
            </div>
            <div>
              <h6 style={{ margin: 0, fontWeight: 700, color: '#0f172a', fontSize: '0.96rem' }}>
                {docData.title}
              </h6>
              <span style={{ fontSize: '0.74rem', color: '#64748b' }}>
                {docData.subtitle} · {docData.version}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: '#94a3b8',
              padding: '6px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            padding: '20px 24px',
            overflowY: 'auto',
            fontSize: '0.85rem',
            color: '#475569',
            lineHeight: '1.6',
          }}
        >
          <p style={{ marginTop: 0 }}>{docData.intro}</p>

          {docData.sections.map((section, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#f8fafc',
                padding: '12px 14px',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                margin: '12px 0',
              }}
            >
              <h6 style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.86rem', margin: '0 0 6px 0' }}>
                {section.heading}
              </h6>
              <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '0.82rem' }}>
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx} style={{ marginBottom: itemIdx === section.items.length - 1 ? 0 : '5px' }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div style={{ marginTop: '14px', fontSize: '0.78rem', color: '#64748b', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <span>Última actualización: {docData.updatedAt}</span>
            <a
              href={docData.route}
              target="_blank"
              rel="noreferrer"
              style={{ color: darkOlive, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'underline' }}
            >
              Abrir enlace permanente <ExternalLink size={13} />
            </a>
          </div>
        </div>

        <div
          style={{
            padding: '14px 24px',
            borderTop: '1px solid #f1f5f9',
            backgroundColor: '#f8fafc',
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '10px',
          }}
        >
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '8px 16px',
              fontSize: '0.84rem',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              backgroundColor: 'white',
              color: '#334155',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Cerrar
          </button>
          {onAccept && (
            <button
              type="button"
              onClick={onAccept}
              style={{
                padding: '8px 20px',
                fontSize: '0.84rem',
                borderRadius: '10px',
                border: 'none',
                backgroundColor: darkOlive,
                color: 'white',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {acceptLabel || 'Acepto'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LegalDocumentModal;
