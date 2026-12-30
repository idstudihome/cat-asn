import React from 'react';
import { MessageCircle } from 'lucide-react';

export const LEGAL_IDENTITY = {
  name: 'Studihome ID',
  nib: 'NIB. 0802220000648',
  region: 'Jawa Timur, Indonesia',
  waDisplay: '0851-1158-1115',
  waE164: '+62-851-1158-1115',
  waUrl:
    'https://wa.me/6285111581115?text=Halo%20Admin%20Studihome%20ID%2C%20izin%20bertanya%20seputar%20CAT%20Studihome.%20Terima%20kasih.'
} as const;

export interface LegalIdentityStripProps {
  variant: 'footer' | 'checkout' | 'paket';
}

export const LegalIdentityStrip: React.FC<LegalIdentityStripProps> = ({
  variant
}) => {
  const isFooter = variant === 'footer';

  return (
    <div
      className={
        isFooter
          ? 'footer-legal-strip'
          : `legal-trust-strip is-${variant}`
      }
      data-testid={`legal-identity-${variant}`}
    >
      <span className="legal-id-item legal-id-name">{LEGAL_IDENTITY.name}</span>
      <span className="legal-id-sep" aria-hidden="true">·</span>
      <span className="legal-id-item tabular-num">{LEGAL_IDENTITY.nib}</span>
      <span className="legal-id-sep" aria-hidden="true">·</span>
      <span className="legal-id-item">{LEGAL_IDENTITY.region}</span>
      {!isFooter && (
        <>
          <span className="legal-id-sep" aria-hidden="true">·</span>
          <a
            href={LEGAL_IDENTITY.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="legal-id-wa"
            aria-label={`Hubungi WhatsApp ${LEGAL_IDENTITY.name} di ${LEGAL_IDENTITY.waDisplay}`}
          >
            <MessageCircle size={12} aria-hidden="true" />
            <span className="tabular-num">
              Bantuan WA {LEGAL_IDENTITY.waDisplay}
            </span>
          </a>
        </>
      )}
    </div>
  );
};

export default LegalIdentityStrip;
