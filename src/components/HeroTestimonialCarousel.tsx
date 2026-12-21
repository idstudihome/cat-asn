import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export interface HeroAlumniStory {
  id: string;
  signatureName: string;
  initials: string;
  quote: string;
  packageId: string;
  ctaLabel: string;
  uniformAlt: string;
  imageSrc: string;
}

export const HERO_ALUMNI_STORIES: HeroAlumniStory[] = [
  {
    id: 'alumni-1',
    signatureName: 'Rina Marlina',
    initials: 'RM',
    quote:
      'Dulu saya sudah coba tiga bimbel dan aplikasi tryout lain, tapi soal pedagogiknya masih hafalan teori. Di Siap ASN kasus kelasnya persis layar BKN, trik bedah opsi bobot 5-nya yang bikin saya lolos peringkat 1 Guru PPPK.',
    packageId: 'pkg-02',
    ctaLabel: 'Lihat Lengkap Guru',
    uniformAlt: 'Potret Rina Marlina mengenakan seragam batik KORPRI ASN',
    imageSrc: '/images/testimoni-1.webp'
  },
  {
    id: 'alumni-2',
    signatureName: 'Agus Setiawan',
    initials: 'AS',
    quote:
      'Saya sempat langganan platform lain yang isinya ribuan soal acak sampai bingung mulai dari mana. Pindah ke Siap ASN baru terasa terarah, rutin latihan 30 menit tiap malam sepulang kerja malah bikin skor teknis saya melonjak dan lolos.',
    packageId: 'pkg-04',
    ctaLabel: 'Lihat PPPK Teknis',
    uniformAlt: 'Potret Agus Setiawan mengenakan seragam PDH khaki ASN',
    imageSrc: '/images/testimoni-2.webp'
  },
  {
    id: 'alumni-3',
    signatureName: 'Sari Rahmawati',
    initials: 'SR',
    quote:
      'Beda jauh sama website tryout biasa yang sering macet dan pembahasannya cuma kunci jawaban singkat. Di sini rumus cepat TIU-nya langsung ke inti, ritme 110 soal jadi kebiasa, alhamdulillah SKD saya tembus 458.',
    packageId: 'pkg-01',
    ctaLabel: 'Lihat SKD CPNS',
    uniformAlt: 'Potret Sari Rahmawati mengenakan kemeja putih tes CPNS',
    imageSrc: '/images/testimoni-3.webp'
  },
  {
    id: 'alumni-4',
    signatureName: 'Budi Santoso',
    initials: 'BS',
    quote:
      'Kebiasaan yang paling ngaruh buat saya: tiap selesai tryout langsung ulang soal yang ragu di pembahasan Siap ASN. Dibanding dua aplikasi lain yang pernah saya beli, timer dua tahap di sini paling bikin tenang pas hari H.',
    packageId: 'pkg-02',
    ctaLabel: 'Lihat Lengkap Guru',
    uniformAlt: 'Potret Budi Santoso mengenakan kemeja batik kerja guru',
    imageSrc: '/images/testimoni-4.webp'
  },
  {
    id: 'alumni-5',
    signatureName: 'Sari Nuraini',
    initials: 'SN',
    quote:
      'Jadwal shift rumah sakit bikin susah ikut kelas live di platform lain. Enaknya di Siap ASN bisa nyicil latihan kasus triase dari HP sepulang jaga, soalnya langsung ke keselamatan pasien bukan teori panjang, akhirnya diangkat PPPK.',
    packageId: 'pkg-03',
    ctaLabel: 'Lihat Lengkap Nakes',
    uniformAlt: 'Potret Sari Nuraini mengenakan seragam putih tenaga kesehatan dan stetoskop',
    imageSrc: '/images/testimoni-5.webp'
  }
];

export interface HeroTestimonialCarouselProps {
  onSelectPackage: (packageId: string) => void;
  autoRotateMs?: number;
  slides?: HeroAlumniStory[];
}

const DEFAULT_ROTATE_MS = 6500;

export const HeroTestimonialCarousel: React.FC<HeroTestimonialCarouselProps> = ({
  onSelectPackage,
  autoRotateMs = DEFAULT_ROTATE_MS,
  slides
}) => {
  const resolvedSlides =
    Array.isArray(slides) && slides.length > 0 ? slides : HERO_ALUMNI_STORIES;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const total = resolvedSlides.length;

  useEffect(() => {
    setActiveIndex(prev => (prev >= total ? 0 : prev));
  }, [total]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const goToIndex = useCallback(
    (nextIndex: number) => {
      setActiveIndex(((nextIndex % total) + total) % total);
    },
    [total]
  );

  const goNext = useCallback(() => {
    setActiveIndex(prev => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex(prev => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused || reducedMotion || autoRotateMs <= 0) return;
    const id = window.setInterval(() => {
      setActiveIndex(prev => (prev + 1) % total);
    }, autoRotateMs);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, autoRotateMs, total]);

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
    setPaused(true);
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const startX = touchStartXRef.current;
    const startY = touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    const touch = event.changedTouches[0];
    if (touch && startX !== null && startY !== null) {
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goNext();
        else goPrev();
      }
    }
    setPaused(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    }
  };

  const handleImageError = (id: string) => {
    setFailedImages(prev => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const activeStory = resolvedSlides[activeIndex] || resolvedSlides[0];

  return (
    <section
      className="hero-raydiant-shell"
      aria-roledescription="carousel"
      aria-label="Testimoni alumni lolos CPNS dan PPPK Siap ASN"
      data-testid="hero-testimonial-carousel"
      data-paused={paused ? 'true' : 'false'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => setPaused(false)}
      onKeyDown={handleKeyDown}
    >
      {/* Pure Unified Hero Navy Backdrop Layer */}
      <div className="hero-raydiant-backdrop" aria-hidden="true">
        <img
          src="/images/navy-backdrop.webp"
          alt=""
          className="hero-raydiant-bg-img"
          loading="eager"
          decoding="async"
        />
        <div className="hero-raydiant-scrim" />
        <svg
          className="hero-raydiant-closing-quote"
          viewBox="0 0 180 140"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M74 10H10V76H46C46 97 34 111 12 117V136C51 129 74 101 74 61V10ZM170 10H106V76H142C142 97 130 111 108 117V136C147 129 170 101 170 61V10Z" />
        </svg>
      </div>

      {/* Zero-CLS Stacked Slides */}
      <div className="hero-raydiant-stack" aria-live="polite">
        {resolvedSlides.map((story, idx) => {
          const isActive = idx === activeIndex;
          const imgBroken = Boolean(failedImages[story.id]);

          return (
            <article
              key={story.id}
              className={`hero-raydiant-slide ${isActive ? 'is-active' : 'is-inactive'}`}
              aria-hidden={!isActive}
              data-testid={`hero-slide-${idx + 1}`}
              data-active={isActive ? 'true' : 'false'}
            >
              {/* Left Editorial Zone: Amber Quote + Big White UGC Text + Handwritten Signature (Desktop) + Single CTA */}
              <div className="hero-raydiant-copy">
                <svg
                  className="hero-raydiant-open-quote"
                  viewBox="0 0 120 92"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M0 92H50V40H22C22 25 32 16 50 13V0C18 4 0 24 0 54V92ZM70 92H120V40H92C92 25 102 16 120 13V0C88 4 70 24 70 54V92Z" />
                </svg>

                {isActive ? (
                  <h1 className="hero-raydiant-quote-text">{story.quote}</h1>
                ) : (
                  <p className="hero-raydiant-quote-text" aria-hidden="true">
                    {story.quote}
                  </p>
                )}

                <div className="hero-copy-footer-row">
                  {/* Dynamic Handwritten Signature Name (Desktop View — Name Only, No Profession) */}
                  <div
                    key={isActive ? `sig-active-${activeIndex}` : `sig-idle-${idx}`}
                    className={`hero-signature-block hero-desktop-signature ${isActive ? 'is-writing' : ''}`}
                    data-testid={isActive ? 'hero-active-signature' : undefined}
                  >
                    <span className="hero-signature-name">{story.signatureName}</span>
                    <svg
                      className="hero-signature-flourish"
                      viewBox="0 0 180 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 10.5C44 3.5 112 2.2 177 7.8"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <button
                    type="button"
                    className="hero-raydiant-cta"
                    onClick={() => onSelectPackage(story.packageId)}
                    tabIndex={isActive ? 0 : -1}
                    data-testid={isActive ? 'hero-package-cta' : `hero-package-cta-${idx + 1}`}
                    data-package-id={story.packageId}
                  >
                    <span>{story.ctaLabel}</span>
                    <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right Stage: Backgroundless Transparent Cutout + Mobile Behind-Character Signature Layer */}
              <div className="hero-raydiant-stage">
                {/* Mobile-only Editorial Behind-Portrait Handwritten Name with Smooth Zoom-In */}
                <div
                  key={isActive ? `mob-sig-${activeIndex}` : `mob-idle-${idx}`}
                  className={`hero-mobile-behind-name ${isActive ? 'is-active is-writing' : ''}`}
                  aria-hidden="true"
                  data-testid={isActive ? 'hero-mobile-behind-signature' : undefined}
                >
                  <span className="hero-mobile-behind-text">{story.signatureName}</span>
                  <svg
                    className="hero-mobile-behind-flourish"
                    viewBox="0 0 220 18"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 13.5C56 4 136 2.5 216 9.5"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="hero-raydiant-portrait-wrap">
                  {!imgBroken ? (
                    <img
                      src={story.imageSrc}
                      alt={story.uniformAlt}
                      className="hero-portrait-img hero-raydiant-portrait"
                      width={460}
                      height={616}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding={idx === 0 ? 'sync' : 'async'}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(story.id)}
                    />
                  ) : (
                    <div
                      className="hero-raydiant-fallback"
                      role="img"
                      aria-label={`Inisial ${story.signatureName}`}
                      data-testid={`hero-portrait-fallback-${idx + 1}`}
                    >
                      <span>{story.initials}</span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Frameless Transparent Dots Navigation Centered at Bottom Inside Hero */}
      <div className="hero-dot-nav-wrap">
        <div
          className="hero-dot-nav"
          role="tablist"
          aria-label="Pilih slide testimoni alumni"
          data-testid="hero-dot-nav"
        >
          {resolvedSlides.map((story, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={story.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Testimoni ${idx + 1}: ${story.signatureName}`}
                className={`hero-dot-btn ${isSelected ? 'is-active' : ''}`}
                onClick={() => goToIndex(idx)}
                data-testid={`hero-indicator-${idx + 1}`}
              >
                <span className="hero-dot-core" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>

      <span className="sr-only">
        Testimoni {activeIndex + 1} dari {total}: {activeStory.signatureName}.
      </span>
    </section>
  );
};

export default HeroTestimonialCarousel;
