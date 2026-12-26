// @vitest-environment jsdom
import React from 'react';
import { readFileSync } from 'node:fs';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import PWAInstallButton from '../src/components/PWAInstallButton';

function readPngDimensions(path: string): { width: number; height: number } {
  const buf = readFileSync(path);
  // PNG magic bytes: 89 50 4E 47 0D 0A 1A 0A
  expect(buf[0]).toBe(0x89);
  expect(buf[1]).toBe(0x50);
  expect(buf[2]).toBe(0x4e);
  expect(buf[3]).toBe(0x47);
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20)
  };
}

function relativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const rgb = [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255
  ].map(c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

describe('Batch 4 — PWA Manifest, Icons, Cloudflare-Safe SW & WCAG 2.2 AA', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('provides a complete Web App Manifest with <=12-char short_name and separate padded maskable icon', () => {
    const manifest = JSON.parse(
      readFileSync('public/manifest.webmanifest', 'utf8')
    ) as {
      id: string;
      name: string;
      short_name: string;
      description: string;
      start_url: string;
      scope: string;
      display: string;
      theme_color: string;
      background_color: string;
      icons: Array<{ src: string; sizes: string; type: string; purpose: string }>;
    };

    expect(manifest.id).toBe('/');
    expect(manifest.start_url).toBe('/');
    expect(manifest.scope).toBe('/');
    expect(manifest.display).toBe('standalone');
    expect(manifest.short_name.length).toBeLessThanOrEqual(12);
    expect(manifest.description.length).toBeGreaterThan(20);

    const any192 = manifest.icons.find(
      i => i.sizes === '192x192' && i.purpose === 'any'
    );
    const any512 = manifest.icons.find(
      i => i.sizes === '512x512' && i.purpose === 'any'
    );
    const maskable512 = manifest.icons.find(
      i => i.sizes === '512x512' && i.purpose === 'maskable'
    );
    expect(any192).toBeDefined();
    expect(any512).toBeDefined();
    expect(maskable512).toBeDefined();
    // Dedicated padded maskable asset must be distinct from unpadded "any" icon
    expect(maskable512?.src).not.toBe(any512?.src);
    expect(manifest.icons.every(i => i.purpose !== 'any maskable')).toBe(true);
  });

  it('ships valid binary PNG/ICO icon assets at exact required PWA & iOS Safari dimensions', () => {
    expect(readPngDimensions('public/icon-192.png')).toEqual({
      width: 192,
      height: 192
    });
    expect(readPngDimensions('public/icon-512.png')).toEqual({
      width: 512,
      height: 512
    });
    expect(readPngDimensions('public/pwa-maskable-512x512.png')).toEqual({
      width: 512,
      height: 512
    });
    expect(readPngDimensions('public/apple-touch-icon.png')).toEqual({
      width: 180,
      height: 180
    });

    const ico = readFileSync('public/favicon.ico');
    expect(ico.readUInt16LE(0)).toBe(0);
    expect(ico.readUInt16LE(2)).toBe(1); // ICO type
    expect(ico.readUInt16LE(4)).toBeGreaterThanOrEqual(1);
  });

  it('configures Cloudflare-safe v10 Service Worker bypassing HTML & hashed assets without offline.html trap and valid _headers + index.html tags', () => {
    const sw = readFileSync('public/sw.js', 'utf8');
    expect(sw).toContain("const CACHE_VERSION = 'v10';");
    expect(sw).toContain("if (request.mode === 'navigate') return;");
    expect(sw).toContain('BYPASSED_DESTINATIONS');
    expect(sw).toContain('isBypassedUrl');
    expect(sw).not.toContain('SHELL_CACHE');
    expect(sw).not.toContain('new Request(request,');
    expect(sw).not.toContain('/offline.html');

    const headers = readFileSync('public/_headers', 'utf8');
    expect(headers).toContain('/index.html');
    expect(headers).toContain('/manifest.webmanifest');
    expect(headers).toContain('/sw.js');
    expect(headers).toContain('Cache-Control: no-cache');

    const html = readFileSync('index.html', 'utf8');
    expect(html).toMatch(/href="\/apple-touch-icon\.png(\?v=[^"]+)?"/);
    expect(html).toMatch(/href="\/favicon\.ico(\?v=[^"]+)?"/);
    expect(html).toMatch(/href="\/manifest\.webmanifest(\?v=[^"]+)?"/);
    expect(html).toContain('name="apple-mobile-web-app-capable"');
    expect(html).toContain('name="mobile-web-app-capable"');
  });

  it('meets WCAG 2.2 AA contrast (>=4.5:1), >=16px body text, >=44px mobile touch targets, and reduced-motion rules', () => {
    const css = readFileSync('src/style.css', 'utf8');
    expect(css).toContain('--muted:#475569;');
    expect(css).toContain('font-size:16px;');
    expect(css).toContain('min-height:44px;');
    expect(css).toContain('prefers-reduced-motion: reduce');

    // Verify exact WCAG 2.2 AA contrast ratios (>= 4.5:1)
    expect(contrastRatio('#0b1330', '#ffffff')).toBeGreaterThanOrEqual(15);
    expect(contrastRatio('#475569', '#ffffff')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio('#475569', '#eef2fa')).toBeGreaterThanOrEqual(6);
    expect(contrastRatio('#1d32b4', '#ffffff')).toBeGreaterThanOrEqual(9);
  });

  it('renders PWAInstallButton on beforeinstallprompt, triggers native prompt, and hides when installed', async () => {
    const promptSpy = vi.fn().mockResolvedValue(undefined);
    render(<PWAInstallButton compact />);
    expect(screen.queryByTestId('pwa-install-btn')).toBeNull();

    const evt = new Event('beforeinstallprompt') as Event & {
      prompt: () => Promise<void>;
      userChoice: Promise<{ outcome: 'accepted'; platform: string }>;
    };
    evt.prompt = promptSpy;
    evt.userChoice = Promise.resolve({ outcome: 'accepted', platform: 'web' });
    fireEvent(window, evt);

    const btn = await screen.findByTestId('pwa-install-btn');
    expect(btn.classList.contains('is-icon-only')).toBe(true);
    expect(btn.textContent?.trim()).toBe('');
    expect(btn.getAttribute('aria-label')).toContain('Pasang aplikasi');
    fireEvent.click(btn);
    expect(promptSpy).toHaveBeenCalledTimes(1);
    await vi.waitFor(() => {
      expect(screen.queryByTestId('pwa-install-btn')).toBeNull();
    });
  });

  it('shows accessible iOS Safari install guide dialog and supports icon-only header mode on iOS', () => {
    const uaGetter = vi
      .spyOn(window.navigator, 'userAgent', 'get')
      .mockReturnValue(
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15'
      );
    render(<PWAInstallButton compact iconOnly />);
    const iosBtn = screen.getByTestId('pwa-ios-install-btn');
    expect(iosBtn.classList.contains('is-icon-only')).toBe(true);
    expect(iosBtn.textContent?.trim()).toBe('');
    expect(iosBtn.getAttribute('aria-label')).toContain('iPhone');
    fireEvent.click(iosBtn);

    const dialog = screen.getByTestId('pwa-ios-guide-dialog');
    expect(dialog.textContent).toContain('Tambahkan ke Layar Utama');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByTestId('pwa-ios-guide-dialog')).toBeNull();
    uaGetter.mockRestore();
  });
});
