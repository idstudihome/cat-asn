import React from 'react';
import { ChevronDown } from 'lucide-react';
import { HOME_FAQ_ITEMS } from '../data/homeFaq';

export const HomeFaqSection: React.FC = () => {
  return (
    <section
      className="compact-faq-section home-faq-section"
      aria-label="Pertanyaan umum peserta"
      data-testid="home-faq-section"
    >
      <div className="pro-section-head home-faq-head">
        <div>
          <h2>Pertanyaan Umum</h2>
          <p className="pro-section-sub">
            Informasi ringkas seputar uji coba gratis, aktivasi QRIS, standar CAT BKN, dan akses akun.
          </p>
        </div>
      </div>

      <div className="compact-faq-list home-faq-grid">
        {HOME_FAQ_ITEMS.map(item => (
          <details
            key={item.id}
            className="compact-faq-item home-faq-card"
            data-testid={item.id}
          >
            <summary>
              <span>{item.question}</span>
              <ChevronDown size={16} strokeWidth={1.9} aria-hidden="true" />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default HomeFaqSection;
