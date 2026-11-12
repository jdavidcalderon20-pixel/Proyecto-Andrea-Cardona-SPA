import { serverTimestamp } from 'firebase/firestore';
import { LEGAL_VERSIONS } from '../data/legalDocuments';

/**
 * Construye los campos de aceptación que se guardan dentro del documento operativo
 * (cita, pedido o lead de academia).
 */
export const buildInlineLegalFields = () => ({
  aceptaTerminos: true,
  terminosVersion: LEGAL_VERSIONS.terminos,
  fechaAceptacionTerminos: serverTimestamp(),
  aceptaPrivacidad: true,
  privacidadVersion: LEGAL_VERSIONS.privacidad,
  fechaAceptacionPrivacidad: serverTimestamp(),
  aceptaHabeasData: true,
  fechaAceptacionHabeasData: serverTimestamp(),
  politicaReembolsoVersion: LEGAL_VERSIONS.reembolso,
  metodoAceptacionLegal: 'Dos casillas checkbox independientes en formulario web',
});

/**
 * Construye el registro de auditoría inmutable para la colección `consentimientos_legales`,
 * dejando evidencia exacta de quién, cuándo, dónde y cómo aceptó las políticas.
 */
export const buildLegalConsentAuditRecord = ({
  clientName = '',
  clientEmail = '',
  clientPhone = '',
  source,
  referenceCollection,
  referenceId,
}) => ({
  clientName: String(clientName).trim(),
  clientEmail: String(clientEmail).trim().toLowerCase(),
  clientPhone: String(clientPhone).replace(/\D/g, ''),
  acceptedTerms: true,
  termsVersion: LEGAL_VERSIONS.terminos,
  acceptedPrivacy: true,
  privacyVersion: LEGAL_VERSIONS.privacidad,
  acceptedRefundPolicy: true,
  refundPolicyVersion: LEGAL_VERSIONS.reembolso,
  acceptanceMethod: 'Checkbox explícito independiente (Términos y Privacidad)',
  source: source || 'Formulario Web',
  pageRoute: typeof window !== 'undefined' ? window.location.pathname : '',
  userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
  acceptedAtClientISO: new Date().toISOString(),
  acceptedAtServer: serverTimestamp(),
  referenceCollection: referenceCollection || '',
  referenceId: referenceId || '',
});
