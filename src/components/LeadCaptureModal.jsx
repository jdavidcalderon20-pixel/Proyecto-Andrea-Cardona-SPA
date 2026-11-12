import React, { useState } from 'react';
import { X, Loader2, Send } from 'lucide-react';
import LegalDocumentModal from './LegalDocumentModal';

const LeadCaptureModalContent = ({ onClose, onSubmit, leadData, setLeadData, isSubmitting, courseName }) => {
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [activeLegalDoc, setActiveLegalDoc] = useState(null);

  const darkOlive = '#4A5D23';

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!acceptTerms) {
      window.M?.toast({ html: 'Debes aceptar los Términos y Condiciones y la Política de Reembolsos', classes: 'red rounded' });
      return;
    }
    if (!acceptPrivacy) {
      window.M?.toast({ html: 'Debes aceptar la Política de Privacidad y el tratamiento de datos', classes: 'red rounded' });
      return;
    }
    onSubmit(e);
  };

  const olive = '#C5A059';
  const slate = '#1A1A1A';
  const lightSlate = '#64748b';

  return (
    <div 
      onClick={onClose}
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0, 
        backgroundColor: 'rgba(0,0,0,0.7)', 
        backdropFilter: 'blur(5px)',
        zIndex: 10001, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '1rem' 
      }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        style={{ 
          backgroundColor: 'white', 
          width: '100%', 
          maxWidth: '500px', 
          maxHeight: '90vh',
          borderRadius: '24px', 
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          position: 'relative'
        }}
      >
        {/* Header Decorativo */}
        <div style={{ 
          height: '10px', 
          background: `linear-gradient(90deg, ${olive}, #E5C07B)` 
        }} />
        
        <button 
          onClick={onClose} 
          style={{ 
            position: 'absolute', 
            top: '25px', 
            right: '25px', 
            background: '#F3F4F6', 
            border: 'none', 
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
            zIndex: 100,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E5E7EB'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#F3F4F6'}
        >
          <X size={24} color={slate} />
        </button>

        <div style={{ padding: '30px', overflowY: 'auto', flex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <span style={{ 
              backgroundColor: '#FEF3C7', 
              color: olive, 
              padding: '6px 16px', 
              borderRadius: '50px', 
              fontSize: '0.75rem', 
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Inscripción Academia
            </span>
            <h3 style={{ 
              fontFamily: '"Playfair Display", serif', 
              fontSize: '1.5rem', 
              color: slate, 
              marginTop: '10px',
              marginBottom: '5px'
            }}>
              {courseName}
            </h3>
            <p style={{ color: lightSlate, fontSize: '0.9rem', lineHeight: 1.6 }}>
              Déjanos tus datos para formalizar tu interés y Andrea se pondrá en contacto contigo vía WhatsApp.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: slate, marginBottom: '6px' }}>Nombre Completo</label>
              <input 
                required
                type="text" 
                placeholder="Ej. Maria Garcia"
                value={leadData.name}
                onChange={(e) => setLeadData({...leadData, name: e.target.value})}
                style={{ 
                  width: '100%', 
                  padding: '10px 14px', 
                  borderRadius: '10px', 
                  border: '1px solid #E5E7EB',
                  fontSize: '0.95rem',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = olive}
                onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: slate, marginBottom: '6px' }}>Teléfono WhatsApp</label>
              <input 
                required
                type="tel" 
                placeholder="Ej. +57 300 000 0000"
                value={leadData.phone}
                onChange={(e) => setLeadData({...leadData, phone: e.target.value})}
                style={{ 
                  width: '100%', 
                  padding: '10px 14px', 
                  borderRadius: '10px', 
                  border: '1px solid #E5E7EB',
                  fontSize: '0.95rem',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = olive}
                onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: slate, marginBottom: '6px' }}>Correo Electrónico</label>
              <input 
                required
                type="email" 
                placeholder="ejemplo@correo.com"
                value={leadData.email}
                onChange={(e) => setLeadData({...leadData, email: e.target.value})}
                style={{ 
                  width: '100%', 
                  padding: '10px 14px', 
                  borderRadius: '10px', 
                  border: '1px solid #E5E7EB',
                  fontSize: '0.95rem',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = olive}
                onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
              />
            </div>

            {/* Dos casillas obligatorias independientes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer', padding: '10px 12px', borderRadius: '10px', backgroundColor: '#f8fafc', border: acceptTerms ? '1px solid #cbd5e1' : '1px solid #fed7aa' }}>
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  style={{ marginTop: '2px', width: '16px', height: '16px', accentColor: darkOlive, cursor: 'pointer', flexShrink: 0 }}
                />
                <span style={{ fontSize: '0.78rem', color: '#334155', lineHeight: 1.4 }}>
                  Acepto los{' '}
                  <a href="/terminos" onClick={(e) => { e.preventDefault(); setActiveLegalDoc('terminos'); }} style={{ color: darkOlive, fontWeight: 700, textDecoration: 'underline' }}>
                    Términos y Condiciones
                  </a>{' '}
                  y la{' '}
                  <a href="/reembolsos" onClick={(e) => { e.preventDefault(); setActiveLegalDoc('reembolso'); }} style={{ color: darkOlive, fontWeight: 700, textDecoration: 'underline' }}>
                    Política de Reembolsos
                  </a>.
                </span>
              </label>

              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer', padding: '10px 12px', borderRadius: '10px', backgroundColor: '#f8fafc', border: acceptPrivacy ? '1px solid #cbd5e1' : '1px solid #fed7aa' }}>
                <input
                  type="checkbox"
                  checked={acceptPrivacy}
                  onChange={(e) => setAcceptPrivacy(e.target.checked)}
                  style={{ marginTop: '2px', width: '16px', height: '16px', accentColor: darkOlive, cursor: 'pointer', flexShrink: 0 }}
                />
                <span style={{ fontSize: '0.78rem', color: '#334155', lineHeight: 1.4 }}>
                  Acepto la{' '}
                  <a href="/privacidad" onClick={(e) => { e.preventDefault(); setActiveLegalDoc('privacidad'); }} style={{ color: darkOlive, fontWeight: 700, textDecoration: 'underline' }}>
                    Política de Privacidad
                  </a>{' '}
                  y autorizo el tratamiento de mis datos (Ley 1581 de 2012) para contactarme por WhatsApp/correo sobre este curso.
                </span>
              </label>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
              <button 
                type="button"
                onClick={onClose}
                style={{ 
                  flex: 1, 
                  backgroundColor: '#F3F4F6', 
                  color: slate, 
                  border: 'none', 
                  borderRadius: '10px', 
                  padding: '12px', 
                  fontSize: '0.9rem',
                  fontWeight: 600, 
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
              >
                Cancelar
              </button>
              <button 
                disabled={isSubmitting}
                type="submit" 
                style={{ 
                  flex: 2, 
                  backgroundColor: olive, 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '10px', 
                  padding: '12px', 
                  fontSize: '0.9rem',
                  fontWeight: 600, 
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'transform 0.2s, opacity 0.2s',
                  opacity: isSubmitting ? 0.7 : 1
                }}
                className="btn-luxury"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    Procesando...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Inscribirme
                  </>
                )}
              </button>
            </div>
          </form>

          <p style={{ textAlign: 'center', fontSize: '0.7rem', color: lightSlate, marginTop: '15px' }}>
            Tus aceptaciones quedan registradas de forma segura conforme a la Ley 1581 de 2012 y Ley 527 de 1999.
          </p>
        </div>
      </div>
      <LegalDocumentModal
        docKey={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
        acceptLabel={activeLegalDoc === 'privacidad' ? 'Acepto Política de Privacidad' : 'Acepto Términos y Reembolsos'}
        onAccept={() => {
          if (activeLegalDoc === 'privacidad') setAcceptPrivacy(true);
          else setAcceptTerms(true);
          setActiveLegalDoc(null);
        }}
      />
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { from {transform: rotate(0deg);} to {transform: rotate(360deg);} }
        .animate-spin { animation: spin 1s linear infinite; }
      `}} />
    </div>
  );
};

const LeadCaptureModal = ({ isOpen, ...props }) => {
  if (!isOpen) return null;
  return <LeadCaptureModalContent {...props} />;
};

export default LeadCaptureModal;
