import React, { useEffect, useMemo, useState } from 'react';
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

export interface AlternatingTestimonialPair {
  leftIdx: number;
  rightIdx: number;
  /** Which side swaps on the next rotation tick (used for staggered exit fade). */
  nextSwapSide: 'left' | 'right';
}

/**
 * Computes non-duplicate left & right indices that update alternately on each
 * rotation tick — right side refreshes on odd ticks, left side on even ticks —
 * so readers can finish reading one bubble while the opposite side animates.
 */
export function getAlternatingTestimonialPair(
  activeIdx: number,
  total: number
): AlternatingTestimonialPair {
  const n = Math.max(1, Math.floor(total));
  if (n === 1) {
    return { leftIdx: 0, rightIdx: 0, nextSwapSide: 'right' };
  }
  if (n === 2) {
    return { leftIdx: 0, rightIdx: 1, nextSwapSide: 'right' };
  }
  const s = Math.abs(Math.floor(activeIdx)) % n;
  let leftIdx = 0;
  let rightIdx = 1;
  let nextSwapSide: 'left' | 'right' = 'right';
  let cursor = 2;

  for (let step = 1; step <= s; step += 1) {
    let candidate = cursor % n;
    cursor += 1;
    // Guarantee the newly entering item differs from both currently visible items
    for (let guard = 0; guard < n && (candidate === leftIdx || candidate === rightIdx); guard += 1) {
      candidate = (candidate + 1) % n;
    }
    if (nextSwapSide === 'right') {
      rightIdx = candidate;
      nextSwapSide = 'left';
    } else {
      leftIdx = candidate;
      nextSwapSide = 'right';
    }
  }

  return { leftIdx, rightIdx, nextSwapSide };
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

function useIsDesktopTestimonialViewport(): boolean {
  const getInitial = () => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    return window.matchMedia('(min-width: 769px)').matches;
  };

  const [isDesktop, setIsDesktop] = useState<boolean>(getInitial);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(min-width: 769px)');
    const onChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
    };
    setIsDesktop(mq.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return isDesktop;
}

export interface WhatsappTestimonialCardProps {
  testimonials: Testimonial2027[];
  activeIdx: number;
  fading?: boolean;
  sectionTestId: string;
  cardTestId?: string;
  dualDesktop?: boolean;
  onSelectIndex?: (nextGlobalIdx: number) => void;
}

export function WhatsappTestimonialCard({
  testimonials,
  activeIdx,
  fading = false,
  sectionTestId,
  cardTestId,
  dualDesktop = false
}: WhatsappTestimonialCardProps) {
  const isDesktop = useIsDesktopTestimonialViewport();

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

  const showDual = dualDesktop && isDesktop && enriched.length >= 2;
  const pair = getAlternatingTestimonialPair(activeIdx, enriched.length);

  const renderBubbleCard = (
    entry: (typeof enriched)[number],
    side: 'left' | 'right',
    isCardFading: boolean,
    opts: { testId?: string; slotClassName: string; isSecondary?: boolean }
  ) => {
    const { personName, profession, separator } = splitAuthor(entry.item.name);
    const initials = getInitials(personName);
    const msgTime = CHAT_TIMES[entry.globalIdx % CHAT_TIMES.length];

    return (
      <article
        key={opts.isSecondary ? 'dual-secondary' : 'dual-primary'}
        className={`ugc-testimonial-card speech-bubble-card callout-testimonial-card wa-minimal-card ${
          side === 'right' ? 'is-side-right' : 'is-side-left'
        } ${isCardFading ? 'is-fading-out' : 'is-fading-in'} ${opts.slotClassName}`}
        data-testid={opts.testId}
        data-domain={entry.domain}
        data-side={side}
        aria-live="polite"
      >
        <div
          key={entry.globalIdx}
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
            {entry.item.text}
          </p>

          <div className="wa-minimal-meta" aria-hidden="true">
            <span className="wa-minimal-time">{msgTime}</span>
            <CheckCheck size={14} strokeWidth={2.2} className="wa-minimal-tick" />
          </div>
        </div>
      </article>
    );
  };

  if (showDual) {
    const leftEntry = enriched[pair.leftIdx] || enriched[0];
    const rightEntry = enriched[pair.rightIdx] || enriched[1];
    const isLeftFading = fading && pair.nextSwapSide === 'left';
    const isRightFading = fading && pair.nextSwapSide === 'right';

    return (
      <section
        className="ugc-testimonial-stage speech-bubble-stage wa-minimal-stage is-dual-desktop"
        aria-label="Apa kata mereka?"
        data-testid={sectionTestId}
      >
        <h2 className="wa-minimal-heading">Apa kata mereka?</h2>
        <div className="wa-dual-grid" data-testid="dual-testimonial-grid">
          {renderBubbleCard(leftEntry, 'left', isLeftFading, {
            testId: cardTestId,
            slotClassName: 'wa-dual-card wa-dual-card-left'
          })}
          {renderBubbleCard(rightEntry, 'right', isRightFading, {
            testId: cardTestId ? `${cardTestId}-secondary` : undefined,
            slotClassName: 'wa-dual-card wa-dual-card-right',
            isSecondary: true
          })}
        </div>
      </section>
    );
  }

  const safeIdx = Math.abs(activeIdx) % enriched.length;
  const activeEntry = enriched[safeIdx] || enriched[0];
  const singleSide: 'left' | 'right' = safeIdx % 2 === 1 ? 'right' : 'left';

  return (
    <section
      className="ugc-testimonial-stage speech-bubble-stage wa-minimal-stage"
      aria-label="Apa kata mereka?"
      data-testid={sectionTestId}
    >
      <h2 className="wa-minimal-heading">Apa kata mereka?</h2>
      {renderBubbleCard(activeEntry, singleSide, fading, {
        testId: cardTestId,
        slotClassName: ''
      })}
    </section>
  );
}
