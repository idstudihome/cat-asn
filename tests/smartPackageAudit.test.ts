import { describe, expect, it } from 'vitest';
import {
  auditPackageBankHealth,
  buildSmartAlignedPackage,
  getCrossDomainModuleIds,
  removeCrossDomainModules,
  smartAlignAllPackages,
  summarizeFleetHealth,
  toggleModuleGroupIds
} from '../src/engine/smartPackageAudit';
import { DOMAIN_DEFAULT_MODULE_IDS } from '../src/engine/bankDomains';
import { PACKAGES_2027 } from '../src/data/bank2027';
import {
  DEFAULT_SALES_PACKAGES_2027,
  DEFAULT_TESTIMONIALS_2027
} from '../src/engine/localCatStorage';
import {
  getAlternatingTestimonialPair,
  inferTestimonialDomain
} from '../src/components/WhatsappTestimonialCard';

describe('smartPackageAudit & WhatsApp 6-domain testimonials', () => {
  it('audits aligned package as synced and keeps SQL 4-track compatibility', () => {
    const raw = DEFAULT_SALES_PACKAGES_2027.find(p => p.id === 'pkg-05')!;
    const aligned = buildSmartAlignedPackage(raw);
    expect(aligned.bankTrackId).toBe('PPPK_NAKES');
    expect(aligned.trackType).toBe('ukom_nakes');
    expect(aligned.title).toBe(raw.title);
    expect(aligned.originalPrice).toBe(raw.originalPrice);

    const health = auditPackageBankHealth(aligned, PACKAGES_2027, 334);
    expect(health.status).toBe('synced');
    expect(health.domain).toBe('UKOM_NAKES');
    expect(health.crossConflictIds).toEqual([]);
    expect(health.missingRecommendedIds).toEqual([]);
    expect(health.totalTryoutQuestions).toBeGreaterThan(0);
  });

  it('detects cross-domain conflicts and removes them cleanly', () => {
    const ukom = DEFAULT_SALES_PACKAGES_2027.find(p => p.id === 'pkg-05')!;
    const dirty = {
      ...buildSmartAlignedPackage(ukom),
      examPackageIds: [
        ...DOMAIN_DEFAULT_MODULE_IDS.UKOM_NAKES,
        'simulasi-110',
        'kedinasan-2026-set'
      ]
    };
    const health = auditPackageBankHealth(dirty, PACKAGES_2027, 334);
    expect(health.status).toBe('conflict');
    expect(health.crossConflictIds).toEqual(['simulasi-110', 'kedinasan-2026-set']);

    const cleaned = removeCrossDomainModules('UKOM_NAKES', dirty.examPackageIds);
    expect(getCrossDomainModuleIds('UKOM_NAKES', cleaned)).toEqual([]);
    expect(auditPackageBankHealth({ ...dirty, examPackageIds: cleaned }, PACKAGES_2027).status).toBe('synced');
  });

  it('detects missing recommended modules as needs_sync and auto-aligns fleet', () => {
    const cpns = DEFAULT_SALES_PACKAGES_2027.find(p => p.id === 'pkg-01')!;
    const partial = { ...buildSmartAlignedPackage(cpns), examPackageIds: ['simulasi-110'] };
    const health = auditPackageBankHealth(partial, PACKAGES_2027);
    expect(health.status).toBe('needs_sync');
    expect(health.missingRecommendedIds.length).toBeGreaterThan(0);

    const ked = buildSmartAlignedPackage(
      DEFAULT_SALES_PACKAGES_2027.find(p => p.id === 'pkg-06')!
    );
    const fleetBefore = summarizeFleetHealth([partial, ked], PACKAGES_2027);
    expect(fleetBefore.synced).toBe(1);
    expect(fleetBefore.needsSync).toBe(1);

    const aligned = smartAlignAllPackages([partial, ked]);
    expect(aligned.changedCount).toBe(1);
    expect(aligned.changedIds).toEqual(['pkg-01']);

    const fleetAfter = summarizeFleetHealth(aligned.nextPackages, PACKAGES_2027);
    expect(fleetAfter.synced).toBe(2);
    expect(fleetAfter.needsSync).toBe(0);
    expect(fleetAfter.conflict).toBe(0);
  });

  it('toggles module groups add/remove without duplicates', () => {
    const added = toggleModuleGroupIds(['simulasi-110'], ['simulasi-110', 'twk-30', 'tiu-35'], 'add');
    expect(new Set(added)).toEqual(new Set(['simulasi-110', 'twk-30', 'tiu-35']));
    const removed = toggleModuleGroupIds(added, ['twk-30', 'tiu-35'], 'remove');
    expect(removed).toEqual(['simulasi-110']);
  });

  it('covers all 6 domains in DEFAULT_TESTIMONIALS_2027 and keeps testi-1 contract', () => {
    expect(DEFAULT_TESTIMONIALS_2027).toHaveLength(16);
    expect(DEFAULT_TESTIMONIALS_2027[0].name).toBe('Rina Marlina, S.Pd. — PPPK Guru SD');
    expect(DEFAULT_TESTIMONIALS_2027[0].text).toContain('Awalnya bingung soal SJT pedagogik');

    const counts = new Map<string, number>();
    for (const item of DEFAULT_TESTIMONIALS_2027) {
      const dom = inferTestimonialDomain(item);
      counts.set(dom, (counts.get(dom) || 0) + 1);
    }

    expect(counts.get('SKD_CPNS')).toBeGreaterThanOrEqual(2);
    expect(counts.get('PPPK_GURU')).toBeGreaterThanOrEqual(2);
    expect(counts.get('PPPK_NAKES')).toBeGreaterThanOrEqual(2);
    expect(counts.get('PPPK_TEKNIS')).toBeGreaterThanOrEqual(2);
    expect(counts.get('UKOM_NAKES')).toBeGreaterThanOrEqual(2);
    expect(counts.get('KEDINASAN')).toBeGreaterThanOrEqual(2);
  });

  it('alternates left and right testimonial slots without duplicates on desktop dual view', () => {
    expect(getAlternatingTestimonialPair(0, 1)).toEqual({
      leftIdx: 0,
      rightIdx: 0,
      nextSwapSide: 'right'
    });
    expect(getAlternatingTestimonialPair(0, 2)).toEqual({
      leftIdx: 0,
      rightIdx: 1,
      nextSwapSide: 'right'
    });

    for (const total of [3, 5, 16]) {
      const p0 = getAlternatingTestimonialPair(0, total);
      expect(p0.leftIdx).toBe(0);
      expect(p0.rightIdx).toBe(1);
      expect(p0.nextSwapSide).toBe('right');

      const seen = new Set<number>([p0.leftIdx, p0.rightIdx]);
      let prev = p0;
      for (let step = 1; step < total; step += 1) {
        const cur = getAlternatingTestimonialPair(step, total);
        expect(cur.leftIdx).not.toBe(cur.rightIdx);
        expect(cur.leftIdx).toBeGreaterThanOrEqual(0);
        expect(cur.leftIdx).toBeLessThan(total);
        expect(cur.rightIdx).toBeGreaterThanOrEqual(0);
        expect(cur.rightIdx).toBeLessThan(total);
        // Only the previously scheduled side swaps on each tick
        if (prev.nextSwapSide === 'right') {
          expect(cur.leftIdx).toBe(prev.leftIdx);
          expect(cur.rightIdx).not.toBe(prev.rightIdx);
        } else {
          expect(cur.rightIdx).toBe(prev.rightIdx);
          expect(cur.leftIdx).not.toBe(prev.leftIdx);
        }
        seen.add(cur.leftIdx);
        seen.add(cur.rightIdx);
        prev = cur;
      }
      expect(seen.size).toBe(total);
    }
  });
});
