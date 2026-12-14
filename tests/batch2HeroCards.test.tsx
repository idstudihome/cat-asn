// @vitest-environment jsdom
import React from 'react';
import { existsSync, readFileSync } from 'node:fs';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import HeroTestimonialCarousel, {
  HERO_ALUMNI_STORIES
} from '../src/components/HeroTestimonialCarousel';
import PackageCardBanner from '../src/components/PackageCardBanner';

describe('Raydiant Hero Signature, Embossed Nav & Distinct Full-Bleed Package Banners', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('ships 5 Hero testimonial WebPs, navy backdrop, and 4 distinct full-bleed package banner WebPs', () => {
    expect(HERO_ALUMNI_STORIES.length).toBe(5);
    const files = [
      'public/images/testimoni-1.webp',
      'public/images/testimoni-2.webp',
      'public/images/testimoni-3.webp',
      'public/images/testimoni-4.webp',
      'public/images/testimoni-5.webp',
      'public/images/navy-backdrop.webp',
      'public/images/paket-guru.webp',
      'public/images/paket-nakes.webp',
      'public/images/paket-nonguru.webp',
      'public/images/paket-cpns.webp'
    ];
    for (const path of files) {
      expect(existsSync(path)).toBe(true);
      const buf = readFileSync(path);
      expect(buf.toString('ascii', 0, 4)).toBe('RIFF');
      expect(buf.toString('ascii', 8, 12)).toBe('WEBP');
      expect(buf.length).toBeGreaterThan(5000);
    }
  });

  it('renders handwritten signature name (without profession), frameless transparent dot-only nav, mobile behind-portrait name, eager/lazy portraits, and initials fallback', () => {
    render(<HeroTestimonialCarousel onSelectPackage={() => {}} />);

    // Signature displays name only (no profession medallion)
    const sig = screen.getByTestId('hero-active-signature');
    expect(sig.textContent?.trim()).toBe('Rina Marlina');
    expect(screen.getByTestId('hero-mobile-behind-signature').textContent?.trim()).toBe('Rina Marlina');
    expect(document.querySelector('.hero-raydiant-medallion')).toBeNull();

    // Frameless transparent dot-only navigation inside Hero bottom center (no pill frame, no arrows)
    expect(screen.getByTestId('hero-dot-nav')).toBeTruthy();
    expect(screen.queryByTestId('hero-embossed-nav')).toBeNull();
    expect(screen.queryByTestId('hero-prev-btn')).toBeNull();
    expect(screen.queryByTestId('hero-next-btn')).toBeNull();
    expect(screen.getByTestId('hero-indicator-1').getAttribute('aria-selected')).toBe('true');

    // Clicking indicator dots switches slide and updates both desktop & mobile behind-portrait signatures
    fireEvent.click(screen.getByTestId('hero-indicator-2'));
    expect(screen.getByTestId('hero-slide-2').getAttribute('data-active')).toBe('true');
    expect(screen.getByTestId('hero-active-signature').textContent?.trim()).toBe('Agus Setiawan');
    expect(screen.getByTestId('hero-mobile-behind-signature').textContent?.trim()).toBe('Agus Setiawan');

    fireEvent.click(screen.getByTestId('hero-indicator-4'));
    expect(screen.getByTestId('hero-slide-4').getAttribute('data-active')).toBe('true');
    expect(screen.getByTestId('hero-active-signature').textContent?.trim()).toBe('Budi Santoso');

    fireEvent.click(screen.getByTestId('hero-indicator-3'));
    expect(screen.getByTestId('hero-slide-3').getAttribute('data-active')).toBe('true');

    const imgs = document.querySelectorAll<HTMLImageElement>('.hero-portrait-img');
    expect(imgs.length).toBe(5);
    expect(imgs[0].getAttribute('src')).toBe('/images/testimoni-1.webp');
    expect(imgs[0].getAttribute('loading')).toBe('eager');
    for (let i = 1; i < 5; i += 1) {
      expect(imgs[i].getAttribute('src')).toBe(`/images/testimoni-${i + 1}.webp`);
      expect(imgs[i].getAttribute('loading')).toBe('lazy');
    }

    fireEvent.error(imgs[0]);
    const fallback = screen.getByTestId('hero-portrait-fallback-1');
    expect(fallback.textContent).toBe('RM');
  });

  it('auto-rotates smoothly every 6.5s, pauses on hover, and routes the single CTA button to the matching package', () => {
    vi.useFakeTimers();
    const onSelectPackage = vi.fn();
    render(<HeroTestimonialCarousel onSelectPackage={onSelectPackage} />);

    const carousel = screen.getByTestId('hero-testimonial-carousel');
    expect(screen.getByTestId('hero-slide-1').getAttribute('data-active')).toBe('true');

    fireEvent.click(screen.getByTestId('hero-package-cta'));
    expect(onSelectPackage).toHaveBeenCalledWith('paket-pppk-guru-bidang');

    act(() => {
      vi.advanceTimersByTime(6500);
    });
    expect(screen.getByTestId('hero-slide-2').getAttribute('data-active')).toBe('true');

    fireEvent.mouseEnter(carousel);
    expect(carousel.getAttribute('data-paused')).toBe('true');
    act(() => {
      vi.advanceTimersByTime(13000);
    });
    expect(screen.getByTestId('hero-slide-2').getAttribute('data-active')).toBe('true');

    fireEvent.click(screen.getByTestId('hero-package-cta'));
    expect(onSelectPackage).toHaveBeenLastCalledWith('paket-non-guru');
  });

  it('renders distinct full-bleed product cover banners for all 4 tracks with zero "Resmi" text', () => {
    const { container } = render(
      <div>
        <PackageCardBanner trackType="pppk_guru_bidang" title="Paket PPPK Guru" />
        <PackageCardBanner trackType="pppk_nakes" title="Paket Nakes" />
        <PackageCardBanner trackType="non_guru" title="Paket Non-Guru" />
        <PackageCardBanner trackType="cpns_teknis" title="Paket CPNS Teknis" />
      </div>
    );

    const imgs = Array.from(container.querySelectorAll<HTMLImageElement>('.wc-pkg-banner-full-img'));
    expect(imgs.map(img => img.getAttribute('src'))).toEqual([
      '/images/paket-guru.webp',
      '/images/paket-nakes.webp',
      '/images/paket-nonguru.webp',
      '/images/paket-cpns.webp'
    ]);
    // Ensure completely distinct from Hero testimonial images
    for (const img of imgs) {
      expect(img.getAttribute('src')).not.toContain('testimoni-');
    }
    expect(container.textContent).not.toMatch(/resmi/i);
  });
});
