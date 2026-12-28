import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Clock3,
  Download,
  Globe2,
  MapPin,
  RefreshCw,
  Search,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
  X
} from 'lucide-react';
import { getFreshAccessToken } from '../../api';

export type TrafficRange = '24h' | '7d' | '30d';

export interface TrafficSummary {
  visits_today: number;
  unique_today: number;
  visits_range: number;
  unique_range: number;
  prev_visits_range: number;
  prev_unique_range: number;
  sessions_range: number;
  bounce_rate_pct: number;
  avg_dwell_seconds: number;
  avg_scroll_pct: number;
  returning_pct: number;
  pwa_pct: number;
  high_intent_visitors: number;
}

export interface TrafficTimeBucket {
  label: string;
  bucket_key: string;
  visits: number;
  unique_visitors: number;
  high_intent: number;
}

export interface TrafficFunnel {
  total_unique: number;
  content_readers: number;
  trial_players: number;
  package_or_qris_intent: number;
}

export interface TrafficTrackInterest {
  track_slug: string;
  label: string;
  visits: number;
  unique_visitors: number;
}

export interface TrafficLocation {
  city: string;
  region: string;
  country: string;
  visits: number;
  unique_visitors: number;
  avg_dwell_seconds: number;
}

export interface TrafficIsp {
  isp: string;
  visits: number;
  unique_visitors: number;
}

export interface TrafficTopPage {
  path: string;
  page_type: string;
  visits: number;
  unique_visitors: number;
  avg_dwell_seconds: number;
  avg_scroll_pct: number;
}

export interface TrafficSourceChannel {
  channel: string;
  visits: number;
  unique_visitors: number;
}

export interface TrafficTechItem {
  label: string;
  visits: number;
}

export interface TrafficRecentVisit {
  visit_key: string;
  visited_at: string;
  last_seen_at: string;
  path: string;
  page_type: string;
  track_slug: string | null;
  city: string | null;
  region: string | null;
  country: string | null;
  isp: string | null;
  source_channel: string;
  referrer_host: string | null;
  utm_campaign: string | null;
  device_type: string;
  os: string | null;
  browser: string | null;
  viewport: string | null;
  connection_type: string | null;
  is_returning: boolean;
  is_pwa: boolean;
  dwell_seconds: number;
  max_scroll_pct: number;
  intent_events: string[];
}

export interface OwnerTrafficStats {
  generated_at: string;
  range: TrafficRange;
  online_now: number;
  active_pages_now: Array<{
    path: string;
    page_type: string;
    online_visitors: number;
  }>;
  summary: TrafficSummary;
  time_series: TrafficTimeBucket[];
  funnel: TrafficFunnel;
  track_interest: TrafficTrackInterest[];
  top_locations: TrafficLocation[];
  top_isps: TrafficIsp[];
  top_pages: TrafficTopPage[];
  top_sources: {
    channels: TrafficSourceChannel[];
    referrers: Array<{ host: string; visits: number }>;
    campaigns: Array<{ campaign: string; source: string; visits: number }>;
  };
  tech_breakdown: {
    devices: TrafficTechItem[];
    oses: TrafficTechItem[];
    browsers: TrafficTechItem[];
    connections: TrafficTechItem[];
  };
  recent_visits: TrafficRecentVisit[];
}

const INTENT_LABEL_MAP: Record<string, string> = {
  trial_start: 'Uji Coba',
  audio_play: 'Audio',
  package_view: 'Lihat Paket',
  buy_click: 'Klik Beli',
  qris_open: 'QRIS',
  login_open: 'Login'
};

const TRACK_LABEL_MAP: Record<string, string> = {
  'skd-cpns': 'SKD CPNS',
  'pppk-guru': 'PPPK Guru',
  'pppk-nakes': 'PPPK Nakes',
  'pppk-teknis': 'PPPK Teknis',
  'ukom-nakes': 'UKOM Nakes',
  'sekolah-kedinasan': 'Sekolah Kedinasan'
};

const PAGE_TYPE_LABEL_MAP: Record<string, string> = {
  beranda: 'Beranda',
  modul: 'Modul',
  'uji-coba': 'Uji Coba',
  'kisi-kisi': 'Kisi-Kisi',
  paket: 'Paket',
  soal: 'Bank Soal',
  lainnya: 'Halaman'
};

export function formatDwellDuration(seconds: number): string {
  const s = Math.max(0, Math.round(Number(seconds) || 0));
  if (s < 60) return `${s}d`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return rem > 0 ? `${m}m ${rem}d` : `${m}m`;
}

export function computeDeltaInfo(
  current: number,
  previous: number
): { label: string; direction: 'up' | 'down' | 'flat' } {
  const cur = Math.max(0, Number(current) || 0);
  const prev = Math.max(0, Number(previous) || 0);
  if (prev === 0) {
    if (cur === 0) return { label: '0%', direction: 'flat' };
    return { label: 'Baru', direction: 'up' };
  }
  const pct = Math.round(((cur - prev) / prev) * 100);
  if (pct > 0) return { label: `+${pct}%`, direction: 'up' };
  if (pct < 0) return { label: `${pct}%`, direction: 'down' };
  return { label: '0%', direction: 'flat' };
}

export function formatWibTime(iso: string): string {
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return '-';
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(dt);
  } catch {
    return '-';
  }
}

export function formatWibDateTimeShort(iso: string): string {
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return '-';
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    }).format(dt);
  } catch {
    return '-';
  }
}

export function formatRelativeAge(iso: string, nowMs = Date.now()): string {
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return '-';
  const diffSec = Math.max(0, Math.floor((nowMs - ts) / 1000));
  if (diffSec < 60) return `${diffSec}d lalu`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m lalu`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}j lalu`;
  return `${Math.floor(diffHr / 24)}h lalu`;
}

export function neutralizeCsvCell(raw: unknown): string {
  const str = String(raw ?? '').replace(/\r?\n/g, ' ');
  const guarded = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",]/.test(guarded)) {
    return `"${guarded.replace(/"/g, '""')}"`;
  }
  return guarded;
}

export function buildTrafficCsvContent(visits: TrafficRecentVisit[]): string {
  const headers = [
    'Waktu_WIB',
    'Path',
    'Tipe_Halaman',
    'Bidang',
    'Kota',
    'Provinsi',
    'Negara',
    'ISP',
    'Sumber',
    'Referrer',
    'UTM_Campaign',
    'Perangkat',
    'OS',
    'Browser',
    'Viewport',
    'Koneksi',
    'Kembali',
    'PWA',
    'Dwell_Detik',
    'Scroll_Pct',
    'Sinyal_Minat'
  ];
  const rows = visits.map(v =>
    [
      formatWibDateTimeShort(v.visited_at),
      v.path,
      v.page_type,
      v.track_slug || '',
      v.city || '',
      v.region || '',
      v.country || '',
      v.isp || '',
      v.source_channel,
      v.referrer_host || '',
      v.utm_campaign || '',
      v.device_type,
      v.os || '',
      v.browser || '',
      v.viewport || '',
      v.connection_type || '',
      v.is_returning ? 'Ya' : 'Tidak',
      v.is_pwa ? 'Ya' : 'Tidak',
      v.dwell_seconds,
      v.max_scroll_pct,
      (v.intent_events || []).join('|')
    ]
      .map(neutralizeCsvCell)
      .join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}

export function computeSmartInsights(stats: OwnerTrafficStats): string[] {
  const insights: string[] = [];
  const totalVisits = stats.summary.visits_range || 0;
  if (totalVisits === 0) {
    return [
      'Belum ada kunjungan tercatat pada rentang waktu ini. Setelah pengunjung publik membuka halaman, ringkasan jam puncak, kota, bidang CAT, dan AI Search akan tampil otomatis.'
    ];
  }

  const peak = [...(stats.time_series || [])].sort((a, b) => b.visits - a.visits)[0];
  if (peak && peak.visits > 0) {
    insights.push(
      `Puncak trafik terjadi pada ${peak.label} WIB dengan ${peak.visits.toLocaleString('id-ID')} kunjungan (${peak.unique_visitors.toLocaleString('id-ID')} unik).`
    );
  }

  const topLoc = (stats.top_locations || []).find(
    l => l.city && l.city !== 'Tidak diketahui'
  );
  const topTrack = (stats.track_interest || []).find(t => t.visits > 0);
  if (topLoc && topTrack) {
    insights.push(
      `Wilayah terbesar: ${topLoc.city}${topLoc.region ? `, ${topLoc.region}` : ''} (${topLoc.visits.toLocaleString('id-ID')} kunjungan) · Bidang paling diminati: ${topTrack.label}.`
    );
  } else if (topTrack) {
    insights.push(
      `Bidang CAT paling diminati saat ini: ${topTrack.label} (${topTrack.visits.toLocaleString('id-ID')} kunjungan).`
    );
  } else if (topLoc) {
    insights.push(
      `Wilayah penyumbang terbesar: ${topLoc.city}${topLoc.region ? `, ${topLoc.region}` : ''} (${topLoc.visits.toLocaleString('id-ID')} kunjungan).`
    );
  }

  const channels = stats.top_sources?.channels || [];
  const googleVisits = channels.find(c => c.channel === 'Google')?.visits || 0;
  const aiVisits = channels.find(c => c.channel === 'AI Search')?.visits || 0;
  if (googleVisits > 0 || aiVisits > 0) {
    const sharePct = Math.round(((googleVisits + aiVisits) / totalVisits) * 100);
    insights.push(
      `Organik Google & AI Search menyumbang ${sharePct}% trafik (${googleVisits} Google · ${aiVisits} AI Search).`
    );
  }

  return insights.slice(0, 3);
}

interface TrafficTrendChartProps {
  series: TrafficTimeBucket[];
  range: TrafficRange;
}

const TrafficTrendChart: React.FC<TrafficTrendChartProps> = ({ series, range }) => {
  const [mode, setMode] = useState<'both' | 'intent'>('both');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const width = 760;
  const height = 210;
  const padL = 34;
  const padR = 14;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxVal = useMemo(() => {
    let m = 1;
    for (const pt of series) {
      const candidate =
        mode === 'intent'
          ? pt.high_intent
          : Math.max(pt.visits, pt.unique_visitors);
      if (candidate > m) m = candidate;
    }
    return Math.max(4, Math.ceil(m * 1.15));
  }, [series, mode]);

  const count = Math.max(1, series.length);
  const stepX = plotW / count;
  const barW = Math.max(4, Math.min(24, stepX * 0.62));
  const labelStride = range === '30d' ? 5 : range === '24h' ? 4 : 1;

  const uniquePath = useMemo(() => {
    if (series.length === 0) return '';
    return series
      .map((pt, idx) => {
        const x = padL + idx * stepX + stepX / 2;
        const val = mode === 'intent' ? pt.high_intent : pt.unique_visitors;
        const y = padT + plotH - (val / maxVal) * plotH;
        return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [series, stepX, maxVal, mode, plotH]);

  const activePoint =
    activeIdx !== null && series[activeIdx] ? series[activeIdx] : null;

  return (
    <div className="admin-trf-card admin-trf-chart-card">
      <div className="admin-trf-card-head">
        <div>
          <h3>Tren Trafik ({range === '24h' ? 'Per Jam WIB' : 'Harian WIB'})</h3>
          <p>Sentuh atau arahkan kursor ke batang untuk rincian waktu.</p>
        </div>
        <div className="admin-trf-seg" role="group" aria-label="Mode grafik tren">
          <button
            type="button"
            className={mode === 'both' ? 'is-active' : ''}
            onClick={() => setMode('both')}
          >
            Kunjungan + Unik
          </button>
          <button
            type="button"
            className={mode === 'intent' ? 'is-active' : ''}
            onClick={() => setMode('intent')}
          >
            Minat Beli
          </button>
        </div>
      </div>

      <div className="admin-trf-chart-wrap" onMouseLeave={() => setActiveIdx(null)}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="admin-trf-svg"
          role="img"
          aria-label="Grafik tren kunjungan pengunjung"
        >
          {[0, 0.5, 1].map(ratio => {
            const y = padT + plotH - ratio * plotH;
            const labelVal = Math.round(maxVal * ratio);
            return (
              <g key={`grid-${ratio}`}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray={ratio === 0 ? undefined : '4 4'}
                />
                <text
                  x={padL - 6}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="#64748B"
                >
                  {labelVal}
                </text>
              </g>
            );
          })}

          {series.map((pt, idx) => {
            const xCenter = padL + idx * stepX + stepX / 2;
            const barVal = mode === 'intent' ? pt.high_intent : pt.visits;
            const barH = Math.max(barVal > 0 ? 3 : 0, (barVal / maxVal) * plotH);
            const y = padT + plotH - barH;
            const isSelected = activeIdx === idx;
            return (
              <g
                key={pt.bucket_key || `${pt.label}-${idx}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={padL + idx * stepX}
                  y={padT}
                  width={stepX}
                  height={plotH}
                  fill="transparent"
                />
                <rect
                  x={xCenter - barW / 2}
                  y={y}
                  width={barW}
                  height={barH}
                  rx="4"
                  fill={
                    mode === 'intent'
                      ? isSelected
                        ? '#B45309'
                        : '#D97706'
                      : isSelected
                        ? '#0F172A'
                        : '#1E3A8A'
                  }
                  opacity={activeIdx === null || isSelected ? 0.92 : 0.45}
                />
                {(idx % labelStride === 0 || idx === series.length - 1) && (
                  <text
                    x={xCenter}
                    y={height - 10}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#64748B"
                  >
                    {pt.label}
                  </text>
                )}
              </g>
            );
          })}

          {series.length > 1 && mode === 'both' && (
            <path
              d={uniquePath}
              fill="none"
              stroke="#D97706"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              pointerEvents="none"
            />
          )}
        </svg>

        {activePoint && (
          <div className="admin-trf-tooltip" role="status">
            <strong>{activePoint.label} WIB</strong>
            <span>{activePoint.visits} kunjungan</span>
            <span>{activePoint.unique_visitors} unik</span>
            <span className="is-intent">{activePoint.high_intent} minat</span>
          </div>
        )}
      </div>

      <div className="admin-trf-legend">
        <span>
          <i className="is-navy" /> {mode === 'intent' ? 'Minat Beli / Uji Coba' : 'Total Kunjungan'}
        </span>
        {mode === 'both' && (
          <span>
            <i className="is-amber" /> Pengunjung Unik
          </span>
        )}
      </div>
    </div>
  );
};

export interface AdminTrafficWorkspaceProps {
  useRemoteAdminApi: boolean;
}

export const AdminTrafficWorkspace: React.FC<AdminTrafficWorkspaceProps> = ({
  useRemoteAdminApi
}) => {
  const [range, setRange] = useState<TrafficRange>('24h');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState<OwnerTrafficStats | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [migrationMsg, setMigrationMsg] = useState('');

  // Filters for Live Visitor Stream
  const [searchQuery, setSearchQuery] = useState('');
  const [quickFilter, setQuickFilter] = useState<
    'all' | 'online' | 'intent' | 'search_ai'
  >('all');
  const [trackFilter, setTrackFilter] = useState<string | null>(null);
  const [cityFilter, setCityFilter] = useState<string | null>(null);
  const [channelFilter, setChannelFilter] = useState<string | null>(null);

  const reqSeqRef = useRef(0);

  const fetchStats = useCallback(
    async (targetRange: TrafficRange, silent = false) => {
      const seq = ++reqSeqRef.current;
      if (silent) setRefreshing(true);
      else setLoading(true);
      setErrorMsg('');

      try {
        const headers: Record<string, string> = { Accept: 'application/json' };
        if (useRemoteAdminApi) {
          const token = await getFreshAccessToken().catch(() => '');
          if (token) headers.Authorization = `Bearer ${token}`;
        }

        let res = await fetch(
          `/api/admin-analytics?range=${encodeURIComponent(targetRange)}&limit=40`,
          { method: 'GET', headers, cache: 'no-store' }
        );

        if (res.status === 401 && useRemoteAdminApi) {
          const refreshed = await getFreshAccessToken(true).catch(() => '');
          if (refreshed) {
            headers.Authorization = `Bearer ${refreshed}`;
            res = await fetch(
              `/api/admin-analytics?range=${encodeURIComponent(targetRange)}&limit=40`,
              { method: 'GET', headers, cache: 'no-store' }
            );
          }
        }

        const json = (await res.json().catch(() => null)) as {
          ok?: boolean;
          migrationRequired?: boolean;
          message?: string;
          stats?: OwnerTrafficStats | null;
        } | null;

        if (seq !== reqSeqRef.current) return;

        if (json?.migrationRequired) {
          setMigrationMsg(
            json.message ||
              'Jalankan install/sql/24-visitor-analytics.sql di Supabase SQL Editor untuk mengaktifkan analitik trafik live.'
          );
          setStats(null);
          return;
        }

        if (!res.ok || !json?.ok || !json.stats) {
          setMigrationMsg('');
          setErrorMsg(
            json?.message || `Gagal memuat analitik trafik (HTTP ${res.status}).`
          );
          return;
        }

        setMigrationMsg('');
        setStats(json.stats);
      } catch (err) {
        if (seq !== reqSeqRef.current) return;
        setErrorMsg(
          err instanceof Error
            ? `Gagal menghubungi server analitik: ${err.message}`
            : 'Gagal memuat analitik trafik.'
        );
      } finally {
        if (seq === reqSeqRef.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [useRemoteAdminApi]
  );

  useEffect(() => {
    void fetchStats(range, false);
  }, [range, fetchStats]);

  // Auto-refresh 15 detik, otomatis pause saat tab tersembunyi untuk hemat egress Supabase
  useEffect(() => {
    if (!autoRefresh) return;
    const intervalId = window.setInterval(() => {
      if (
        typeof document !== 'undefined' &&
        document.visibilityState === 'hidden'
      ) {
        return;
      }
      void fetchStats(range, true);
    }, 15_000);

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void fetchStats(range, true);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [autoRefresh, range, fetchStats]);

  const smartInsights = useMemo(
    () => (stats ? computeSmartInsights(stats) : []),
    [stats]
  );

  const filteredVisits = useMemo(() => {
    const list = stats?.recent_visits || [];
    const q = searchQuery.trim().toLowerCase();
    const onlineCutoff = Date.now() - 5 * 60_000;

    return list.filter(v => {
      if (quickFilter === 'online') {
        const lastSeen = Date.parse(v.last_seen_at || v.visited_at);
        if (!Number.isFinite(lastSeen) || lastSeen < onlineCutoff) return false;
      } else if (quickFilter === 'intent') {
        if (
          !(v.intent_events || []).some(ev =>
            ['buy_click', 'qris_open', 'package_view', 'trial_start'].includes(ev)
          )
        ) {
          return false;
        }
      } else if (quickFilter === 'search_ai') {
        if (
          v.source_channel !== 'Google' &&
          v.source_channel !== 'Bing' &&
          v.source_channel !== 'AI Search'
        ) {
          return false;
        }
      }

      if (trackFilter && v.track_slug !== trackFilter) return false;
      if (cityFilter) {
        const locCity = (v.city || 'Tidak diketahui').toLowerCase();
        if (locCity !== cityFilter.toLowerCase()) return false;
      }
      if (channelFilter && v.source_channel !== channelFilter) return false;

      if (!q) return true;
      const hay = [
        v.path,
        v.city,
        v.region,
        v.country,
        v.isp,
        v.source_channel,
        v.referrer_host,
        v.utm_campaign,
        v.browser,
        v.os,
        v.track_slug
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [stats, searchQuery, quickFilter, trackFilter, cityFilter, channelFilter]);

  const hasActiveCrossFilter = Boolean(trackFilter || cityFilter || channelFilter);

  const resetAllFilters = () => {
    setSearchQuery('');
    setQuickFilter('all');
    setTrackFilter(null);
    setCityFilter(null);
    setChannelFilter(null);
  };

  const handleExportCsv = () => {
    const csv = buildTrafficCsvContent(filteredVisits);
    try {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `trafik-cat-${range}-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Abaikan bila browser membatasi unduhan otomatis
    }
  };

  const visitsDelta = stats
    ? computeDeltaInfo(stats.summary.visits_range, stats.summary.prev_visits_range)
    : { label: '0%', direction: 'flat' as const };
  const uniqueDelta = stats
    ? computeDeltaInfo(stats.summary.unique_range, stats.summary.prev_unique_range)
    : { label: '0%', direction: 'flat' as const };
  const intentRate =
    stats && stats.summary.unique_range > 0
      ? Math.round(
          (stats.summary.high_intent_visitors / stats.summary.unique_range) * 100
        )
      : 0;

  return (
    <section
      className="admin-trf-shell"
      data-testid="admin-traffic-workspace"
      aria-label="Visitor Intelligence dan Analitik Trafik"
    >
      {/* 1. CONTROL BAR LIVE */}
      <header className="admin-trf-controlbar">
        <div className="admin-trf-live-meta">
          <div className="admin-trf-title-row">
            <h2>Visitor Intelligence &amp; Trafik</h2>
            <span className="admin-trf-live-pill">
              <i className="admin-trf-live-dot" aria-hidden="true" />
              LIVE
            </span>
          </div>
          <p>
            <strong>{stats?.online_now ?? 0}</strong> online sekarang · Update{' '}
            {stats?.generated_at ? `${formatWibTime(stats.generated_at)} WIB` : 'menunggu'}
            {' · '}0 IP mentah (UU PDP)
          </p>
        </div>

        <div className="admin-trf-controls">
          <div className="admin-trf-seg" role="tablist" aria-label="Rentang waktu analitik">
            {(
              [
                ['24h', '24 Jam'],
                ['7d', '7 Hari'],
                ['30d', '30 Hari']
              ] as Array<[TrafficRange, string]>
            ).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                role="tab"
                aria-selected={range === val}
                className={range === val ? 'is-active' : ''}
                onClick={() => setRange(val)}
              >
                {lbl}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`admin-trf-btn ${autoRefresh ? 'is-toggle-on' : ''}`}
            aria-pressed={autoRefresh}
            onClick={() => setAutoRefresh(prev => !prev)}
            title="Otomatis jeda saat tab tidak aktif demi hemat egress"
          >
            <Activity size={14} aria-hidden="true" />
            <span>Auto 15d: {autoRefresh ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            className="admin-trf-btn"
            disabled={loading || refreshing}
            onClick={() => void fetchStats(range, true)}
          >
            <RefreshCw
              size={14}
              className={refreshing ? 'admin-ow-spin' : ''}
              aria-hidden="true"
            />
            <span>Muat Ulang</span>
          </button>

          <button
            type="button"
            className="admin-trf-btn is-navy"
            disabled={!filteredVisits.length}
            onClick={handleExportCsv}
          >
            <Download size={14} aria-hidden="true" />
            <span>Ekspor CSV</span>
          </button>
        </div>
      </header>

      {/* MIGRATION REQUIRED NOTICE */}
      {migrationMsg && (
        <div
          className="admin-trf-notice is-warn"
          role="status"
          data-testid="admin-traffic-migration-notice"
        >
          <ShieldAlert size={20} aria-hidden="true" />
          <div>
            <strong>Migrasi Database Analitik Diperlukan (1× Saja)</strong>
            <p>{migrationMsg}</p>
          </div>
          <button
            type="button"
            className="admin-trf-btn"
            onClick={() => void fetchStats(range, false)}
          >
            Cek Ulang
          </button>
        </div>
      )}

      {/* ERROR NOTICE */}
      {errorMsg && !migrationMsg && (
        <div className="admin-trf-notice is-error" role="alert">
          <ShieldAlert size={20} aria-hidden="true" />
          <div>
            <strong>Gagal Memuat Data Trafik</strong>
            <p>{errorMsg}</p>
          </div>
          <button
            type="button"
            className="admin-trf-btn"
            onClick={() => void fetchStats(range, false)}
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* LOADING STATE */}
      {loading && !stats && !migrationMsg && !errorMsg && (
        <div className="admin-trf-loading" aria-busy="true">
          <RefreshCw size={18} className="admin-ow-spin" aria-hidden="true" />
          <span>Memuat ringkasan trafik live…</span>
        </div>
      )}

      {stats && (
        <>
          {/* 2. SMART INSIGHTS STRIP */}
          <section className="admin-trf-insights" aria-label="Ringkasan insight otomatis">
            <div className="admin-trf-insights-head">
              <Sparkles size={15} aria-hidden="true" />
              <span>Smart Insights</span>
            </div>
            <div className="admin-trf-insights-list">
              {smartInsights.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>
          </section>

          {/* 3. 5 KPI CARDS */}
          <section className="admin-trf-kpi-grid" aria-label="Metrik trafik utama">
            <article className="admin-trf-kpi">
              <div className="admin-trf-kpi-top">
                <span>Online Sekarang (5 mnt)</span>
                <Activity size={15} className="is-emerald" aria-hidden="true" />
              </div>
              <strong className="admin-trf-kpi-val tabular-num">
                {stats.online_now.toLocaleString('id-ID')}
              </strong>
              <div className="admin-trf-kpi-pills">
                {(stats.active_pages_now || []).length > 0 ? (
                  stats.active_pages_now.slice(0, 2).map(ap => (
                    <span key={ap.path} className="admin-trf-mini-pill">
                      {ap.path} ({ap.online_visitors})
                    </span>
                  ))
                ) : (
                  <small>Belum ada sesi aktif 5 mnt terakhir</small>
                )}
              </div>
            </article>

            <article className="admin-trf-kpi">
              <div className="admin-trf-kpi-top">
                <span>Total Kunjungan</span>
                <span className={`admin-trf-delta is-${visitsDelta.direction}`}>
                  {visitsDelta.direction === 'up' && <TrendingUp size={12} />}
                  {visitsDelta.direction === 'down' && <TrendingDown size={12} />}
                  {visitsDelta.label}
                </span>
              </div>
              <strong className="admin-trf-kpi-val tabular-num">
                {stats.summary.visits_range.toLocaleString('id-ID')}
              </strong>
              <small className="tabular-num">
                Hari ini: {stats.summary.visits_today.toLocaleString('id-ID')} kunjungan
              </small>
            </article>

            <article className="admin-trf-kpi">
              <div className="admin-trf-kpi-top">
                <span>Pengunjung Unik</span>
                <span className={`admin-trf-delta is-${uniqueDelta.direction}`}>
                  {uniqueDelta.direction === 'up' && <TrendingUp size={12} />}
                  {uniqueDelta.direction === 'down' && <TrendingDown size={12} />}
                  {uniqueDelta.label}
                </span>
              </div>
              <strong className="admin-trf-kpi-val tabular-num">
                {stats.summary.unique_range.toLocaleString('id-ID')}
              </strong>
              <small className="tabular-num">
                Kembali {stats.summary.returning_pct}% · PWA {stats.summary.pwa_pct}%
              </small>
            </article>

            <article className="admin-trf-kpi">
              <div className="admin-trf-kpi-top">
                <span>Kualitas Baca</span>
                <Clock3 size={15} className="is-navy" aria-hidden="true" />
              </div>
              <strong className="admin-trf-kpi-val tabular-num">
                {formatDwellDuration(stats.summary.avg_dwell_seconds)}
              </strong>
              <small className="tabular-num">
                Scroll {stats.summary.avg_scroll_pct}% · Bounce {stats.summary.bounce_rate_pct}%
              </small>
            </article>

            <article className="admin-trf-kpi">
              <div className="admin-trf-kpi-top">
                <span>Sinyal Minat Beli</span>
                <Target size={15} className="is-amber" aria-hidden="true" />
              </div>
              <strong className="admin-trf-kpi-val tabular-num">
                {stats.summary.high_intent_visitors.toLocaleString('id-ID')}
              </strong>
              <small className="tabular-num">
                Rasio minat {intentRate}% dari pengunjung unik
              </small>
            </article>
          </section>

          {/* 4. GRAFIK TREN SVG MURNI */}
          <TrafficTrendChart series={stats.time_series || []} range={range} />

          {/* 5. GRID ANALITIK BISNIS & GEOGRAFI */}
          <div className="admin-trf-grid">
            {/* Funnel 4 Tahap */}
            <article className="admin-trf-card">
              <div className="admin-trf-card-head">
                <div>
                  <h3>Funnel Minat &amp; Konversi</h3>
                  <p>Alur pengunjung unik menuju minat paket/QRIS</p>
                </div>
                <Users size={16} className="is-navy" aria-hidden="true" />
              </div>
              <div className="admin-trf-bars">
                {[
                  {
                    label: '1. Pengunjung Unik',
                    val: stats.funnel.total_unique,
                    base: Math.max(1, stats.funnel.total_unique),
                    tone: 'is-navy'
                  },
                  {
                    label: '2. Baca Konten / Soal',
                    val: stats.funnel.content_readers,
                    base: Math.max(1, stats.funnel.total_unique),
                    tone: 'is-blue'
                  },
                  {
                    label: '3. Coba Uji Coba / Audio',
                    val: stats.funnel.trial_players,
                    base: Math.max(1, stats.funnel.total_unique),
                    tone: 'is-amber'
                  },
                  {
                    label: '4. Minat Paket / QRIS',
                    val: stats.funnel.package_or_qris_intent,
                    base: Math.max(1, stats.funnel.total_unique),
                    tone: 'is-emerald'
                  }
                ].map(step => {
                  const pct =
                    stats.funnel.total_unique > 0
                      ? Math.round((step.val / step.base) * 100)
                      : 0;
                  return (
                    <div className="admin-trf-bar-row" key={step.label}>
                      <div className="admin-trf-bar-meta">
                        <span>{step.label}</span>
                        <strong className="tabular-num">
                          {step.val.toLocaleString('id-ID')} ({pct}%)
                        </strong>
                      </div>
                      <div className="admin-trf-track">
                        <div
                          className={`admin-trf-fill ${step.tone}`}
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>

            {/* Minat 6 Bidang CAT */}
            <article className="admin-trf-card">
              <div className="admin-trf-card-head">
                <div>
                  <h3>Minat 6 Bidang CAT</h3>
                  <p>Klik bidang untuk memfilter live stream di bawah</p>
                </div>
                <Target size={16} className="is-amber" aria-hidden="true" />
              </div>
              <div className="admin-trf-bars">
                {(() => {
                  const maxTrack = Math.max(
                    1,
                    ...(stats.track_interest || []).map(t => t.visits)
                  );
                  return (stats.track_interest || []).map(tr => {
                    const isSelected = trackFilter === tr.track_slug;
                    const widthPct = Math.round((tr.visits / maxTrack) * 100);
                    return (
                      <button
                        type="button"
                        key={tr.track_slug}
                        className={`admin-trf-bar-btn ${isSelected ? 'is-selected' : ''}`}
                        onClick={() =>
                          setTrackFilter(prev =>
                            prev === tr.track_slug ? null : tr.track_slug
                          )
                        }
                      >
                        <div className="admin-trf-bar-meta">
                          <span>{tr.label}</span>
                          <strong className="tabular-num">
                            {tr.visits} · {tr.unique_visitors} unik
                          </strong>
                        </div>
                        <div className="admin-trf-track">
                          <div
                            className="admin-trf-fill is-navy"
                            style={{ width: `${tr.visits > 0 ? Math.max(6, widthPct) : 0}%` }}
                          />
                        </div>
                      </button>
                    );
                  });
                })()}
              </div>
            </article>

            {/* Top Lokasi & ISP */}
            <article className="admin-trf-card">
              <div className="admin-trf-card-head">
                <div>
                  <h3>Top Lokasi &amp; ISP</h3>
                  <p>GeoIP gratis Cloudflare · Klik kota untuk filter</p>
                </div>
                <MapPin size={16} className="is-emerald" aria-hidden="true" />
              </div>
              {(stats.top_locations || []).length === 0 ? (
                <p className="admin-trf-empty">Belum ada data lokasi.</p>
              ) : (
                <div className="admin-trf-list">
                  {stats.top_locations.slice(0, 6).map(loc => {
                    const isSelected =
                      cityFilter?.toLowerCase() === loc.city.toLowerCase();
                    return (
                      <button
                        type="button"
                        key={`${loc.city}-${loc.region}-${loc.country}`}
                        className={`admin-trf-list-btn ${isSelected ? 'is-selected' : ''}`}
                        onClick={() =>
                          setCityFilter(prev =>
                            prev?.toLowerCase() === loc.city.toLowerCase()
                              ? null
                              : loc.city
                          )
                        }
                      >
                        <div>
                          <strong>{loc.city}</strong>
                          <small>
                            {[loc.region, loc.country].filter(Boolean).join(', ')} ·{' '}
                            {formatDwellDuration(loc.avg_dwell_seconds)}
                          </small>
                        </div>
                        <span className="admin-trf-count tabular-num">
                          {loc.visits}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
              {(stats.top_isps || []).length > 0 && (
                <div className="admin-trf-isp-strip">
                  {stats.top_isps.slice(0, 4).map(item => (
                    <span key={item.isp} className="admin-trf-chip">
                      {item.isp} ({item.visits})
                    </span>
                  ))}
                </div>
              )}
            </article>

            {/* Sumber Trafik & AI Search */}
            <article className="admin-trf-card">
              <div className="admin-trf-card-head">
                <div>
                  <h3>Sumber Trafik &amp; AI Search</h3>
                  <p>Klik saluran untuk menyaring kunjungan di bawah</p>
                </div>
                <Globe2 size={16} className="is-navy" aria-hidden="true" />
              </div>
              {(stats.top_sources?.channels || []).length === 0 ? (
                <p className="admin-trf-empty">Belum ada data saluran.</p>
              ) : (
                <div className="admin-trf-list">
                  {stats.top_sources.channels.map(ch => {
                    const isAi = ch.channel === 'AI Search';
                    const isSelected = channelFilter === ch.channel;
                    return (
                      <button
                        type="button"
                        key={ch.channel}
                        className={`admin-trf-list-btn ${isSelected ? 'is-selected' : ''} ${
                          isAi ? 'is-ai-highlight' : ''
                        }`}
                        onClick={() =>
                          setChannelFilter(prev =>
                            prev === ch.channel ? null : ch.channel
                          )
                        }
                      >
                        <div>
                          <strong>
                            {ch.channel}
                            {isAi && <span className="admin-trf-ai-badge">AI</span>}
                          </strong>
                          <small>{ch.unique_visitors} pengunjung unik</small>
                        </div>
                        <span className="admin-trf-count tabular-num">
                          {ch.visits}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
              {((stats.top_sources?.referrers || []).length > 0 ||
                (stats.top_sources?.campaigns || []).length > 0) && (
                <div className="admin-trf-isp-strip">
                  {stats.top_sources.referrers.slice(0, 3).map(ref => (
                    <span key={ref.host} className="admin-trf-chip">
                      {ref.host} ({ref.visits})
                    </span>
                  ))}
                  {stats.top_sources.campaigns.slice(0, 2).map(camp => (
                    <span key={camp.campaign} className="admin-trf-chip is-amber">
                      UTM: {camp.campaign} ({camp.visits})
                    </span>
                  ))}
                </div>
              )}
            </article>

            {/* Halaman Terpopuler */}
            <article className="admin-trf-card">
              <div className="admin-trf-card-head">
                <div>
                  <h3>Halaman Terpopuler</h3>
                  <p>Kunjungan, rata-rata waktu baca &amp; kedalaman scroll</p>
                </div>
              </div>
              {(stats.top_pages || []).length === 0 ? (
                <p className="admin-trf-empty">Belum ada data halaman.</p>
              ) : (
                <div className="admin-trf-list">
                  {stats.top_pages.slice(0, 7).map(pg => (
                    <div key={pg.path} className="admin-trf-page-row">
                      <div className="admin-trf-page-info">
                        <strong title={pg.path}>{pg.path}</strong>
                        <small>
                          {PAGE_TYPE_LABEL_MAP[pg.page_type] || pg.page_type} ·{' '}
                          {formatDwellDuration(pg.avg_dwell_seconds)} · Scroll{' '}
                          {pg.avg_scroll_pct}%
                        </small>
                      </div>
                      <span className="admin-trf-count tabular-num">{pg.visits}</span>
                    </div>
                  ))}
                </div>
              )}
            </article>

            {/* Perangkat, OS, Browser & Koneksi */}
            <article className="admin-trf-card">
              <div className="admin-trf-card-head">
                <div>
                  <h3>Perangkat, OS &amp; Jaringan</h3>
                  <p>Komposisi perangkat &amp; browser pengunjung</p>
                </div>
                <Smartphone size={16} className="is-navy" aria-hidden="true" />
              </div>
              <div className="admin-trf-tech-cols">
                <div>
                  <span className="admin-trf-sublabel">Perangkat</span>
                  {(stats.tech_breakdown?.devices || []).map(d => (
                    <div className="admin-trf-tech-row" key={d.label}>
                      <span>{d.label}</span>
                      <strong className="tabular-num">{d.visits}</strong>
                    </div>
                  ))}
                </div>
                <div>
                  <span className="admin-trf-sublabel">OS</span>
                  {(stats.tech_breakdown?.oses || []).map(o => (
                    <div className="admin-trf-tech-row" key={o.label}>
                      <span>{o.label}</span>
                      <strong className="tabular-num">{o.visits}</strong>
                    </div>
                  ))}
                </div>
                <div>
                  <span className="admin-trf-sublabel">Browser</span>
                  {(stats.tech_breakdown?.browsers || []).map(b => (
                    <div className="admin-trf-tech-row" key={b.label}>
                      <span>{b.label}</span>
                      <strong className="tabular-num">{b.visits}</strong>
                    </div>
                  ))}
                </div>
                <div>
                  <span className="admin-trf-sublabel">Koneksi</span>
                  {(stats.tech_breakdown?.connections || []).map(c => (
                    <div className="admin-trf-tech-row" key={c.label}>
                      <span>{c.label}</span>
                      <strong className="tabular-num">{c.visits}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>

          {/* 6. LIVE VISITOR STREAM */}
          <article className="admin-trf-card admin-trf-stream-card">
            <div className="admin-trf-card-head">
              <div>
                <h3>Live Visitor Stream</h3>
                <p>
                  Menampilkan {filteredVisits.length} dari{' '}
                  {(stats.recent_visits || []).length} kunjungan terbaru (tanpa IP mentah)
                </p>
              </div>
            </div>

            <div className="admin-trf-toolbar">
              <label className="admin-trf-search">
                <Search size={15} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Cari kota, provinsi, halaman, ISP, sumber…"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  aria-label="Cari kunjungan"
                />
              </label>

              <div className="admin-trf-quick-chips" role="group" aria-label="Filter cepat kunjungan">
                {(
                  [
                    ['all', 'Semua'],
                    ['online', 'Online <5m'],
                    ['intent', 'Minat Beli/QRIS'],
                    ['search_ai', 'Google & AI']
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={`admin-trf-filter-chip ${quickFilter === key ? 'is-active' : ''}`}
                    onClick={() => setQuickFilter(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {(hasActiveCrossFilter || searchQuery.trim()) && (
              <div className="admin-trf-active-filters">
                {trackFilter && (
                  <span className="admin-trf-chip is-navy">
                    Bidang: {TRACK_LABEL_MAP[trackFilter] || trackFilter}
                  </span>
                )}
                {cityFilter && (
                  <span className="admin-trf-chip is-emerald">Kota: {cityFilter}</span>
                )}
                {channelFilter && (
                  <span className="admin-trf-chip is-amber">Sumber: {channelFilter}</span>
                )}
                <button
                  type="button"
                  className="admin-trf-reset-btn"
                  onClick={resetAllFilters}
                >
                  <X size={13} aria-hidden="true" />
                  Reset Filter
                </button>
              </div>
            )}

            {filteredVisits.length === 0 ? (
              <p className="admin-trf-empty">
                Tidak ada kunjungan yang cocok dengan filter aktif.
              </p>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="admin-trf-table-wrap">
                  <table className="admin-trf-table">
                    <thead>
                      <tr>
                        <th>Waktu (WIB)</th>
                        <th>Lokasi &amp; ISP</th>
                        <th>Halaman &amp; Bidang</th>
                        <th>Kualitas &amp; Sinyal</th>
                        <th>Sumber</th>
                        <th>Perangkat</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredVisits.map(v => {
                        const isOnline =
                          Date.parse(v.last_seen_at || v.visited_at) >=
                          Date.now() - 5 * 60_000;
                        return (
                          <tr key={v.visit_key}>
                            <td className="tabular-num">
                              <div className="admin-trf-time-cell">
                                {isOnline && (
                                  <i className="admin-trf-live-dot" aria-label="Online" />
                                )}
                                <strong>{formatWibDateTimeShort(v.visited_at)}</strong>
                              </div>
                              <small>{formatRelativeAge(v.visited_at)}</small>
                            </td>
                            <td>
                              <strong>{v.city || 'Tidak diketahui'}</strong>
                              <small>
                                {[v.region, v.country].filter(Boolean).join(', ') || '-'}
                                {v.isp ? ` · ${v.isp}` : ''}
                              </small>
                            </td>
                            <td>
                              <strong className="admin-trf-path-cell" title={v.path}>
                                {v.path}
                              </strong>
                              <small>
                                {PAGE_TYPE_LABEL_MAP[v.page_type] || v.page_type}
                                {v.track_slug
                                  ? ` · ${TRACK_LABEL_MAP[v.track_slug] || v.track_slug}`
                                  : ''}
                              </small>
                            </td>
                            <td className="tabular-num">
                              <strong>
                                {formatDwellDuration(v.dwell_seconds)} · {v.max_scroll_pct}%
                              </strong>
                              {(v.intent_events || []).length > 0 && (
                                <div className="admin-trf-intent-tags">
                                  {v.intent_events.map(ev => (
                                    <span key={ev} className="admin-trf-intent-badge">
                                      {INTENT_LABEL_MAP[ev] || ev}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </td>
                            <td>
                              <strong>{v.source_channel}</strong>
                              <small>
                                {v.utm_campaign
                                  ? `UTM: ${v.utm_campaign}`
                                  : v.referrer_host || 'Akses langsung'}
                              </small>
                            </td>
                            <td>
                              <strong>
                                {v.device_type} · {v.browser || 'Lainnya'}
                              </strong>
                              <small>
                                {v.os || '-'} · {v.is_returning ? 'Kembali' : 'Baru'}
                                {v.is_pwa ? ' · PWA' : ''}
                              </small>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Vertical Cards */}
                <div className="admin-trf-mobile-list">
                  {filteredVisits.map(v => {
                    const isOnline =
                      Date.parse(v.last_seen_at || v.visited_at) >=
                      Date.now() - 5 * 60_000;
                    return (
                      <div key={`m-${v.visit_key}`} className="admin-trf-mobile-card">
                        <div className="admin-trf-mobile-head">
                          <span className="admin-trf-time-cell tabular-num">
                            {isOnline && <i className="admin-trf-live-dot" aria-label="Online" />}
                            <strong>{formatWibDateTimeShort(v.visited_at)}</strong>
                            <small>({formatRelativeAge(v.visited_at)})</small>
                          </span>
                          <span className="admin-trf-chip">{v.source_channel}</span>
                        </div>
                        <div className="admin-trf-mobile-path">{v.path}</div>
                        <div className="admin-trf-mobile-meta">
                          <span>
                            {v.city || 'Tidak diketahui'}
                            {v.region ? `, ${v.region}` : ''}
                            {v.isp ? ` · ${v.isp}` : ''}
                          </span>
                          <span className="tabular-num">
                            Baca {formatDwellDuration(v.dwell_seconds)} · Scroll{' '}
                            {v.max_scroll_pct}% · {v.device_type}/{v.browser || '-'} ·{' '}
                            {v.is_returning ? 'Kembali' : 'Baru'}
                            {v.is_pwa ? ' · PWA' : ''}
                          </span>
                        </div>
                        {(v.intent_events || []).length > 0 && (
                          <div className="admin-trf-intent-tags">
                            {v.intent_events.map(ev => (
                              <span key={ev} className="admin-trf-intent-badge">
                                {INTENT_LABEL_MAP[ev] || ev}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </article>
        </>
      )}
    </section>
  );
};

export default AdminTrafficWorkspace;
