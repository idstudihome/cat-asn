import type { ManagedUser2027, Result } from '../types';

export type AdminReportResult = Partial<Result> & {
  total: number;
  maximum: number;
};

export type AdminReportRawRow = {
  id: string;
  user_id?: string | null;
  title: string;
  status: string;
  started_at?: string | null;
  finished_at?: string | null;
  score_total?: number | null;
  score_breakdown?: Record<string, unknown> | null;
  result: AdminReportResult | null;
  telemetry?: {
    tab_switch_count?: number;
    blur_count?: number;
    away_duration_ms?: number;
  } | null;
  participant_name?: string | null;
  participant_email?: string | null;
};

export type SubtestBadge = {
  key: string;
  label: string;
  score: number;
  max?: number;
};

export type NormalizedReportAttempt = AdminReportRawRow & {
  scoreTotal: number | null;
  scoreMax: number | null;
  scorePct: number | null;
  timestamp: string | null;
  subtests: SubtestBadge[];
  answered: number | null;
  questionCount: number | null;
  passed: boolean | null;
  rankingMode: boolean;
  statusLabel: string;
  statusTone: 'pass' | 'fail' | 'ranking' | 'active' | 'neutral';
};

export type MemberReportGroup = {
  memberKey: string;
  userId: string | null;
  name: string;
  email: string;
  whatsapp: string;
  packageTitle: string;
  role: 'participant' | 'admin' | 'local';
  attemptCount: number;
  submittedCount: number;
  pgEligibleCount: number;
  passedCount: number;
  bestScore: number | null;
  bestMax: number | null;
  bestPct: number | null;
  avgPct: number | null;
  latestTitle: string;
  latestScore: number | null;
  latestMax: number | null;
  latestAt: string | null;
  latestStatusLabel: string;
  latestStatusTone: 'pass' | 'fail' | 'ranking' | 'active' | 'neutral';
  attempts: NormalizedReportAttempt[];
};

const SUBTEST_ORDER: Array<{ key: string; label: string }> = [
  { key: 'TWK', label: 'TWK' },
  { key: 'TIU', label: 'TIU' },
  { key: 'TKP', label: 'TKP' },
  { key: 'TEKNIS', label: 'Teknis' },
  { key: 'MANAJERIAL', label: 'Manajerial' },
  { key: 'SOSIOKULTURAL', label: 'Sosiokultural' },
  { key: 'WAWANCARA', label: 'Wawancara' }
];

function toFiniteNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

export function extractReportSubtests(row: AdminReportRawRow): SubtestBadge[] {
  const result = row.result ?? null;
  const breakdown =
    row.score_breakdown && typeof row.score_breakdown === 'object'
      ? row.score_breakdown
      : null;
  const subtestMax =
    result?.subtest_max && typeof result.subtest_max === 'object'
      ? result.subtest_max
      : null;
  const counts =
    result?.counts && typeof result.counts === 'object' ? result.counts : null;

  const isPppkShape =
    Boolean(
      result &&
        ((result.TEKNIS ?? 0) > 0 ||
          (result.MANAJERIAL ?? 0) > 0 ||
          (result.SOSIOKULTURAL ?? 0) > 0 ||
          (result.WAWANCARA ?? 0) > 0 ||
          result.exam_track === 'PPPK' ||
          result.exam_track === 'PPPK_KE_ASN' ||
          result.exam_track === 'NON_GURU_ASN' ||
          (counts &&
            ((counts.TEKNIS ?? 0) > 0 ||
              (counts.MANAJERIAL ?? 0) > 0 ||
              (counts.SOSIOKULTURAL ?? 0) > 0 ||
              (counts.WAWANCARA ?? 0) > 0)))
    ) ||
    Boolean(
      breakdown &&
        ('TEKNIS' in breakdown ||
          'MANAJERIAL' in breakdown ||
          'SOSIOKULTURAL' in breakdown ||
          'WAWANCARA' in breakdown)
    );

  const items: SubtestBadge[] = [];
  for (const spec of SUBTEST_ORDER) {
    if (isPppkShape && (spec.key === 'TWK' || spec.key === 'TIU' || spec.key === 'TKP')) {
      continue;
    }
    if (
      !isPppkShape &&
      (spec.key === 'TEKNIS' ||
        spec.key === 'MANAJERIAL' ||
        spec.key === 'SOSIOKULTURAL' ||
        spec.key === 'WAWANCARA')
    ) {
      continue;
    }

    const fromResult = result
      ? toFiniteNumber((result as Record<string, unknown>)[spec.key])
      : null;
    const fromBreakdown = breakdown ? toFiniteNumber(breakdown[spec.key]) : null;
    const score = fromResult ?? fromBreakdown;
    const maxVal = subtestMax ? toFiniteNumber(subtestMax[spec.key]) : null;
    const countVal = counts ? toFiniteNumber(counts[spec.key]) : null;

    if (score === null) continue;
    if (isPppkShape && score === 0 && (countVal === null || countVal === 0) && (maxVal === null || maxVal === 0)) {
      continue;
    }

    items.push({
      key: spec.key,
      label: spec.label,
      score,
      max: maxVal !== null && maxVal > 0 ? maxVal : undefined
    });
  }
  return items;
}

export function getReportStatusBadge(
  status: string,
  passed?: boolean | null,
  rankingMode?: boolean
): { label: string; tone: 'pass' | 'fail' | 'ranking' | 'active' | 'neutral' } {
  const normalized = (status || '').toLowerCase();
  if (normalized === 'active') {
    return { label: 'Sedang Berjalan', tone: 'active' };
  }
  if (normalized === 'submitted' || normalized === 'expired') {
    if (passed === true) return { label: 'Lulus PG', tone: 'pass' };
    if (passed === false) return { label: 'Belum Lulus', tone: 'fail' };
    if (rankingMode) return { label: 'Pemeringkatan', tone: 'ranking' };
    return {
      label: normalized === 'expired' ? 'Waktu Habis' : 'Selesai',
      tone: 'neutral'
    };
  }
  return { label: status || 'Selesai', tone: 'neutral' };
}

export function formatReportDateTime(iso?: string | null): string {
  if (!iso) return '—';
  const parsed = Date.parse(iso);
  if (!Number.isFinite(parsed)) return '—';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(parsed));
  } catch {
    return iso.slice(0, 16).replace('T', ' ');
  }
}

export function groupReportsByMember(
  rows: AdminReportRawRow[],
  users: ManagedUser2027[],
  options?: {
    localFallbackName?: string;
    localFallbackEmail?: string;
  }
): MemberReportGroup[] {
  const usersById = new Map<string, ManagedUser2027>();
  const usersByEmail = new Map<string, ManagedUser2027>();
  for (const user of users) {
    if (user.id) usersById.set(user.id, user);
    if (user.email) usersByEmail.set(user.email.trim().toLowerCase(), user);
  }

  const groups = new Map<
    string,
    {
      userId: string | null;
      name: string;
      email: string;
      whatsapp: string;
      packageTitle: string;
      role: 'participant' | 'admin' | 'local';
      attempts: NormalizedReportAttempt[];
    }
  >();

  for (const row of rows) {
    const rawUserId = row.user_id?.trim() || '';
    const rawEmail = row.participant_email?.trim().toLowerCase() || '';
    const matchedUser =
      (rawUserId ? usersById.get(rawUserId) : undefined) ||
      (rawEmail ? usersByEmail.get(rawEmail) : undefined) ||
      null;

    const fallbackName = options?.localFallbackName?.trim() || 'Peserta Lokal';
    const fallbackEmail = options?.localFallbackEmail?.trim() || 'lokal@perangkat-ini';

    const memberKey = matchedUser
      ? `user:${matchedUser.id}`
      : rawUserId
        ? `uid:${rawUserId}`
        : rawEmail
          ? `email:${rawEmail}`
          : 'local:default';

    if (!groups.has(memberKey)) {
      groups.set(memberKey, {
        userId: matchedUser?.id ?? (rawUserId || null),
        name:
          matchedUser?.name ||
          row.participant_name?.trim() ||
          (rawUserId ? `Peserta ${rawUserId.slice(0, 6)}` : fallbackName),
        email:
          matchedUser?.email ||
          row.participant_email?.trim() ||
          (rawUserId ? 'Terdaftar di Supabase' : fallbackEmail),
        whatsapp: matchedUser?.whatsapp || '',
        packageTitle: matchedUser?.packageTitle || row.title || 'Tryout CAT',
        role: matchedUser ? matchedUser.role : 'local',
        attempts: []
      });
    }

    const scoreTotal =
      row.result && Number.isFinite(row.result.total)
        ? row.result.total
        : toFiniteNumber(row.score_total);
    const scoreMax =
      row.result && Number.isFinite(row.result.maximum) && row.result.maximum > 0
        ? row.result.maximum
        : null;
    const scorePct =
      scoreTotal !== null && scoreMax !== null && scoreMax > 0
        ? Math.min(100, Math.max(0, Math.round((scoreTotal / scoreMax) * 100)))
        : null;

    const passed =
      typeof row.result?.passed === 'boolean' ? row.result.passed : null;
    const rankingMode = Boolean(row.result?.ranking_mode);
    const statusBadge = getReportStatusBadge(row.status, passed, rankingMode);
    const timestamp = row.result?.finished_at || row.finished_at || row.started_at || null;

    const normalized: NormalizedReportAttempt = {
      ...row,
      scoreTotal,
      scoreMax,
      scorePct,
      timestamp,
      subtests: extractReportSubtests(row),
      answered: toFiniteNumber(row.result?.answered),
      questionCount: toFiniteNumber(row.result?.count),
      passed,
      rankingMode,
      statusLabel: statusBadge.label,
      statusTone: statusBadge.tone
    };

    groups.get(memberKey)!.attempts.push(normalized);
  }

  const summaries: MemberReportGroup[] = [];
  for (const [memberKey, group] of groups.entries()) {
    const sortedAttempts = [...group.attempts].sort((a, b) => {
      const ta = a.timestamp ? Date.parse(a.timestamp) : 0;
      const tb = b.timestamp ? Date.parse(b.timestamp) : 0;
      return (Number.isFinite(tb) ? tb : 0) - (Number.isFinite(ta) ? ta : 0);
    });

    const scoredAttempts = sortedAttempts.filter(a => a.scoreTotal !== null);
    let bestAttempt: NormalizedReportAttempt | null = null;
    for (const attempt of scoredAttempts) {
      if (!bestAttempt) {
        bestAttempt = attempt;
        continue;
      }
      const currPct = attempt.scorePct ?? -1;
      const bestPct = bestAttempt.scorePct ?? -1;
      if (
        currPct > bestPct ||
        (currPct === bestPct && (attempt.scoreTotal ?? 0) > (bestAttempt.scoreTotal ?? 0))
      ) {
        bestAttempt = attempt;
      }
    }

    const pctValues = scoredAttempts
      .map(a => a.scorePct)
      .filter((v): v is number => v !== null);
    const avgPct =
      pctValues.length > 0
        ? Math.round(pctValues.reduce((sum, v) => sum + v, 0) / pctValues.length)
        : null;

    const latest = sortedAttempts[0];
    const submittedCount = sortedAttempts.filter(
      a => a.status === 'submitted' || a.status === 'expired'
    ).length;
    const pgEligibleCount = sortedAttempts.filter(
      a => a.passed !== null
    ).length;
    const passedCount = sortedAttempts.filter(a => a.passed === true).length;

    summaries.push({
      memberKey,
      userId: group.userId,
      name: group.name,
      email: group.email,
      whatsapp: group.whatsapp,
      packageTitle: group.packageTitle,
      role: group.role,
      attemptCount: sortedAttempts.length,
      submittedCount,
      pgEligibleCount,
      passedCount,
      bestScore: bestAttempt?.scoreTotal ?? null,
      bestMax: bestAttempt?.scoreMax ?? null,
      bestPct: bestAttempt?.scorePct ?? null,
      avgPct,
      latestTitle: latest?.title || 'Tryout CAT',
      latestScore: latest?.scoreTotal ?? null,
      latestMax: latest?.scoreMax ?? null,
      latestAt: latest?.timestamp ?? null,
      latestStatusLabel: latest?.statusLabel || 'Selesai',
      latestStatusTone: latest?.statusTone || 'neutral',
      attempts: sortedAttempts
    });
  }

  return summaries.sort((a, b) => {
    const ta = a.latestAt ? Date.parse(a.latestAt) : 0;
    const tb = b.latestAt ? Date.parse(b.latestAt) : 0;
    if (ta !== tb) return tb - ta;
    if (a.attemptCount !== b.attemptCount) return b.attemptCount - a.attemptCount;
    return a.name.localeCompare(b.name, 'id-ID');
  });
}
