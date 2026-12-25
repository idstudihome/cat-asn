import React, { useMemo } from 'react';
import { CheckCheck } from 'lucide-react';
import type { Testimonial2027 } from '../types';

export type TestimonialDomainId =
  | 'ALL'
  | 'SKD_CPNS'
  | 'PPPK_GURU'
  | 'PPPK_NAKES'
  | 'PPPK_TEKNIS'
  | 'UKOM_NAKES'
  | 'KEDINASAN';

export interface TestimonialDomainMeta {
  id: TestimonialDomainId;
  label: string;
}

export const TESTIMONIAL_DOMAIN_TABS: TestimonialDomainMeta[] = [
  { id: 'ALL', label: 'Semua' },
  { id: 'SKD_CPNS', label: 'SKD CPNS' },
  { id: 'PPPK_GURU', label: 'PPPK Guru' },
  { id: 'PPPK_NAKES', label: 'PPPK Nakes' },
  { id: 'PPPK_TEKNIS', label: 'PPPK Teknis' },
  { id: 'UKOM_NAKES', label: 'UKOM Nakes' },
  { id: 'KEDINASAN', label: 'Kedinasan' }
];

const CHAT_TIMES = [
  '09.14',
  '19.42',
  '21.08',
  '16.25',
  '11.33',
  '20.17',
  '08.51',
  '14.06',
  '19.55',
  '12.40',
  '21.22',
  '15.18',
  '07.48',
  '18.09',
  '20.44',
  '13.27'
];

export function inferTestimonialDomain(
  item: Testimonial2027
): Exclude<TestimonialDomainId, 'ALL'> {
  const hay = `${item.name} ${item.text}`.toLowerCase();
  if (/\b(ukom|exit exam|str)\b/i.test(hay)) {
    return 'UKOM_NAKES';
  }
  if (/\b(kedinasan|pkn stan|stan|ipdn|stis|poltekim|kemenhub)\b/i.test(hay)) {
    return 'KEDINASAN';
  }
  if (
    /\b(non[- ]?guru|penata layanan operasional|operator layanan operasional|teknis administrasi|srikandi)\b/i.test(
      hay
    )
  ) {
    return 'PPPK_TEKNIS';
  }
  if (/\b(guru|sjt|pedagogik)\b/i.test(hay)) {
    return 'PPPK_GURU';
  }
  if (
    /\b(nakes|perawat|bidan|dokter|radiografer|rsud|puskesmas|triase)\b/i.test(hay) ||
    /\b(dr|ns)\./i.test(hay)
  ) {
    return 'PPPK_NAKES';
  }
  if (/\b(cpns|twk|tiu|pranata komputer|analis kebijakan)\b/i.test(hay)) {
    return 'SKD_CPNS';
  }
  return 'PPPK_TEKNIS';
}

function splitAuthor(rawName: string): {
  personName: string;
  profession: string;
  separator: string;
} {
  const emDashIdx = rawName.indexOf(' — ');
  if (emDashIdx !== -1) {
    return {
      personName: rawName.slice(0, emDashIdx),
      profession: rawName.slice(emDashIdx + 3),
      separator: ' — '
    };
  }
  const hyphenIdx = rawName.indexOf(' - ');
  if (hyphenIdx !== -1) {
    return {
      personName: rawName.slice(0, hyphenIdx),
      profession: rawName.slice(hyphenIdx + 3),
      separator: ' - '
    };
  }
  return { personName: rawName, profession: '', separator: '' };
}

function getInitials(name: string): string {
  const clean = name
    .replace(/^(dr\.|ns\.|apt\.|bdn\.)\s*/i, '')
    .replace(/,.*$/, '')
    .trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export interface WhatsappTestimonialCardProps {
  testimonials: Testimonial2027[];
  activeIdx: number;
  fading?: boolean;
  sectionTestId: string;
  cardTestId?: string;
  onSelectIndex?: (nextGlobalIdx: number) => void;
}

export function WhatsappTestimonialCard({
  testimonials,
  activeIdx,
  fading = false,
  sectionTestId,
  cardTestId
}: WhatsappTestimonialCardProps) {
  const enriched = useMemo(
    () =>
      testimonials.map((item, globalIdx) => ({
        item,
        globalIdx,
        domain: inferTestimonialDomain(item)
      })),
    [testimonials]
  );

  if (enriched.length === 0) return null;

  const safeIdx = Math.abs(activeIdx) % enriched.length;
  const activeEntry = enriched[safeIdx] || enriched[0];
  const currentTesti = activeEntry.item;
  const { personName, profession, separator } = splitAuthor(currentTesti.name);
  const initials = getInitials(personName);
  const msgTime = CHAT_TIMES[activeEntry.globalIdx % CHAT_TIMES.length];
  const isRightSide = safeIdx % 2 === 1;

  return (
    <section
      className="ugc-testimonial-stage speech-bubble-stage wa-minimal-stage"
      aria-label="Apa kata mereka?"
      data-testid={sectionTestId}
    >
      <h2 className="wa-minimal-heading">Apa kata mereka?</h2>
      <article
        className={`ugc-testimonial-card speech-bubble-card callout-testimonial-card wa-minimal-card ${
          isRightSide ? 'is-side-right' : 'is-side-left'
        } ${fading ? 'is-fading-out' : 'is-fading-in'}`}
        data-testid={cardTestId}
        data-domain={activeEntry.domain}
        aria-live="polite"
      >
        <div
          key={activeEntry.globalIdx}
          className="ugc-speech-bubble callout-speech-bubble wa-minimal-bubble"
        >
          <span className="callout-verified-badge wa-minimal-sr-only">
            ULASAN PESERTA TERVERIFIKASI
          </span>

          <div className="ugc-author-meta wa-minimal-author">
            <span className="ugc-author-icon wa-minimal-avatar" aria-hidden="true">
              {initials}
            </span>
            <div className="wa-minimal-author-text">
              <strong className="ugc-author-person wa-minimal-name">
                {personName}
              </strong>
              {profession && (
                <span className="ugc-author-profession wa-minimal-role">
                  {separator}
                  {profession}
                </span>
              )}
            </div>
          </div>

          <p className="ugc-testimonial-text wa-minimal-text">
            {currentTesti.text}
          </p>

          <div className="wa-minimal-meta" aria-hidden="true">
            <span className="wa-minimal-time">{msgTime}</span>
            <CheckCheck size={14} strokeWidth={2.2} className="wa-minimal-tick" />
          </div>
        </div>
      </article>
    </section>
  );
}
