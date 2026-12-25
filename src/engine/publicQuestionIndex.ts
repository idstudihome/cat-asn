import type { Question } from '../types';
import { PACKAGES_2027, getQuestionsForPackage2027 } from '../data/bank2027';
import { ADMIN_DUAL_MODE_QUESTIONS } from '../data/dualModeBanks';
import { TRIAL_QUESTIONS_BY_TRACK } from '../data/trialBank2027';
import {
  classifyQuestionPrimaryDomain,
  type QuestionDomainId
} from './bankDomains';
import {
  SEO_PILLAR_ROUTES,
  getPillarBySlug,
  resolveEffectiveBidangSlug,
  sanitizeQuestionForPublicSeo,
  type PublicSeoQuestion,
  type SeoBidangSlug,
  type SeoFeedEntry,
  type SeoSitemapEntry
} from './seoCatalog';

export interface PublicQuestionIndexData {
  totalUnique: number;
  allQuestions: PublicSeoQuestion[];
  byBidang: Record<SeoBidangSlug, PublicSeoQuestion[]>;
  byBidangAndCode: Map<string, PublicSeoQuestion>;
  countsByBidang: Record<SeoBidangSlug, number>;
  freeSamples: PublicSeoQuestion[];
  sitemapEntriesByBidang: Record<SeoBidangSlug, SeoSitemapEntry[]>;
  feedEntries: SeoFeedEntry[];
}

let cachedIndex: PublicQuestionIndexData | null = null;

function collectAllRawUniqueQuestions(): Question[] {
  const byCode = new Map<string, Question>();
  for (const q of ADMIN_DUAL_MODE_QUESTIONS) {
    if (q?.code) byCode.set(q.code, q);
  }
  for (const pkg of PACKAGES_2027) {
    const qs = getQuestionsForPackage2027(pkg.id);
    for (const q of qs) {
      if (q?.code && !byCode.has(q.code)) {
        byCode.set(q.code, q);
      }
    }
  }
  return Array.from(byCode.values());
}

function resolveFreeSampleCodeSet(
  groupedRaw: Record<SeoBidangSlug, Question[]>
): Set<string> {
  const sampleSet = new Set<string>();
  const trialMap: Record<SeoBidangSlug, Question[]> = {
    'skd-cpns': TRIAL_QUESTIONS_BY_TRACK.CPNS_UMUM || [],
    'pppk-guru': TRIAL_QUESTIONS_BY_TRACK.PPPK_GURU || [],
    'cpns-pppk-nakes': TRIAL_QUESTIONS_BY_TRACK.PPPK_NAKES || [],
    'pppk-teknis': TRIAL_QUESTIONS_BY_TRACK.PPPK_NONGURU_TEKNIS || [],
    'ukom-nakes': [],
    'sekolah-kedinasan': []
  };

  for (const pillar of SEO_PILLAR_ROUTES) {
    const list = groupedRaw[pillar.slug] || [];
    const availableCodes = new Set(list.map(q => q.code));
    let picked = 0;

    for (const tq of trialMap[pillar.slug] || []) {
      if (picked >= 10) break;
      if (tq?.code && availableCodes.has(tq.code)) {
        sampleSet.add(`${pillar.slug}:${tq.code}`);
        picked += 1;
      }
    }
    // Guarantee up to 10 free sample questions per bidang
    for (const q of list) {
      if (picked >= 10) break;
      const key = `${pillar.slug}:${q.code}`;
      if (!sampleSet.has(key) && q.explanation) {
        sampleSet.add(key);
        picked += 1;
      }
    }
  }

  return sampleSet;
}

export function buildPublicQuestionIndex(): PublicQuestionIndexData {
  if (cachedIndex) return cachedIndex;

  const rawAll = collectAllRawUniqueQuestions();
  const groupedRaw: Record<SeoBidangSlug, Question[]> = {
    'skd-cpns': [],
    'pppk-guru': [],
    'cpns-pppk-nakes': [],
    'pppk-teknis': [],
    'ukom-nakes': [],
    'sekolah-kedinasan': []
  };

  for (const q of rawAll) {
    const domain: QuestionDomainId = classifyQuestionPrimaryDomain(q);
    const slug = resolveEffectiveBidangSlug({
      code: q.code,
      packageCode: q.packageCode,
      domainId: domain
    });
    groupedRaw[slug].push(q);
  }

  // Ensure UKOM Nakes and Sekolah Kedinasan carry their primary clinical/SKD curated sets
  // if their direct count is tiny (keeps every pillar rich & non-thin without duplicating codes)
  const sampleSet = resolveFreeSampleCodeSet(groupedRaw);

  const byBidang: Record<SeoBidangSlug, PublicSeoQuestion[]> = {
    'skd-cpns': [],
    'pppk-guru': [],
    'cpns-pppk-nakes': [],
    'pppk-teknis': [],
    'ukom-nakes': [],
    'sekolah-kedinasan': []
  };
  const sitemapEntriesByBidang: Record<SeoBidangSlug, SeoSitemapEntry[]> = {
    'skd-cpns': [],
    'pppk-guru': [],
    'cpns-pppk-nakes': [],
    'pppk-teknis': [],
    'ukom-nakes': [],
    'sekolah-kedinasan': []
  };
  const byBidangAndCode = new Map<string, PublicSeoQuestion>();
  const allQuestions: PublicSeoQuestion[] = [];
  const freeSamples: PublicSeoQuestion[] = [];

  for (const pillar of SEO_PILLAR_ROUTES) {
    const list = groupedRaw[pillar.slug];
    list.sort((a, b) => a.code.localeCompare(b.code));
    for (const q of list) {
      const isFree = sampleSet.has(`${pillar.slug}:${q.code}`);
      const safe = sanitizeQuestionForPublicSeo(
        q as unknown as Record<string, unknown>,
        pillar.slug,
        isFree
      );
      byBidang[pillar.slug].push(safe);
      byBidangAndCode.set(`${pillar.slug}:${safe.code.toLowerCase()}`, safe);
      allQuestions.push(safe);
      if (isFree) freeSamples.push(safe);
      sitemapEntriesByBidang[pillar.slug].push({
        code: safe.code,
        bidangSlug: pillar.slug,
        updatedAt: safe.updatedAt
      });
    }
  }

  const countsByBidang: Record<SeoBidangSlug, number> = {
    'skd-cpns': byBidang['skd-cpns'].length,
    'pppk-guru': byBidang['pppk-guru'].length,
    'cpns-pppk-nakes': byBidang['cpns-pppk-nakes'].length,
    'pppk-teknis': byBidang['pppk-teknis'].length,
    'ukom-nakes': byBidang['ukom-nakes'].length,
    'sekolah-kedinasan': byBidang['sekolah-kedinasan'].length
  };

  // Pick balanced newest/curated 100 entries for Atom 1.0 feed (zero leak summary only)
  const feedEntries: SeoFeedEntry[] = [];
  const roundRobinCursor: Record<SeoBidangSlug, number> = {
    'skd-cpns': 0,
    'pppk-guru': 0,
    'cpns-pppk-nakes': 0,
    'pppk-teknis': 0,
    'ukom-nakes': 0,
    'sekolah-kedinasan': 0
  };
  let added = true;
  while (feedEntries.length < 100 && added) {
    added = false;
    for (const pillar of SEO_PILLAR_ROUTES) {
      if (feedEntries.length >= 100) break;
      const list = byBidang[pillar.slug];
      const idx = roundRobinCursor[pillar.slug];
      if (idx < list.length) {
        const q = list[idx];
        roundRobinCursor[pillar.slug] = idx + 1;
        added = true;
        feedEntries.push({
          code: q.code,
          bidangSlug: q.bidangSlug,
          topic: q.topic,
          category: q.category,
          regulationRef: q.regulationRef,
          stemSummary: q.stem.slice(0, 180),
          updatedAt: q.updatedAt,
          isFreeSample: q.isFreeSample
        });
      }
    }
  }

  cachedIndex = {
    totalUnique: allQuestions.length,
    allQuestions,
    byBidang,
    byBidangAndCode,
    countsByBidang,
    freeSamples,
    sitemapEntriesByBidang,
    feedEntries
  };

  return cachedIndex;
}

export function getPublicQuestionBySlugAndCode(
  bidangSlug: string,
  code: string
): {
  question: PublicSeoQuestion;
  prev: PublicSeoQuestion | null;
  next: PublicSeoQuestion | null;
  related: PublicSeoQuestion[];
} | null {
  const pillar = getPillarBySlug(bidangSlug);
  if (!pillar) return null;
  const idxData = buildPublicQuestionIndex();
  const list = idxData.byBidang[pillar.slug];
  const target = String(code || '').trim().toLowerCase();
  const pos = list.findIndex(q => q.code.toLowerCase() === target);
  if (pos === -1) return null;

  const question = list[pos];
  const prev = pos > 0 ? list[pos - 1] : null;
  const next = pos < list.length - 1 ? list[pos + 1] : null;

  const related: PublicSeoQuestion[] = [];
  for (let i = 0; i < list.length && related.length < 5; i += 1) {
    if (i === pos) continue;
    if (list[i].category === question.category) {
      related.push(list[i]);
    }
  }
  for (let i = 0; i < list.length && related.length < 5; i += 1) {
    if (i === pos || related.some(r => r.code === list[i].code)) continue;
    related.push(list[i]);
  }

  return { question, prev, next, related };
}

export function getPublicQuestionsPage(
  bidangSlug: string,
  page: number,
  perPage = 50
): {
  items: PublicSeoQuestion[];
  total: number;
  page: number;
  totalPages: number;
} | null {
  const pillar = getPillarBySlug(bidangSlug);
  if (!pillar) return null;
  const list = buildPublicQuestionIndex().byBidang[pillar.slug];
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const safePage = Math.max(1, Math.min(totalPages, Math.floor(page) || 1));
  const start = (safePage - 1) * perPage;
  return {
    items: list.slice(start, start + perPage),
    total,
    page: safePage,
    totalPages
  };
}
