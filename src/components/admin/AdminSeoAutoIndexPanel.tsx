import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Globe,
  RefreshCw,
  Send,
  ShieldCheck
} from 'lucide-react';
import { getFreshAccessToken } from '../../api';

interface AutoIndexLogEntry {
  id: string;
  at: string;
  trigger: string;
  deltaCount: number;
  skippedCooldownCount: number;
  rejectedCount: number;
  indexNowStatus: number | 'SKIPPED' | 'ERROR';
  webSubStatus: number | 'SKIPPED' | 'ERROR';
  note: string;
}

type SeoSourceKind = 'supabase_live' | 'fallback_seed';

interface SeoStatusPayload {
  ok: boolean;
  enabled: boolean;
  indexNowConfigured: boolean;
  totalQuestionUrls: number;
  totalSitemapUrls: number;
  feedEntriesCount: number;
  source?: SeoSourceKind;
  sourceDetail?: string;
  egressMode?: string;
  logs: AutoIndexLogEntry[];
}

interface PaywallAuditReport {
  totalChecked: number;
  freeSampleCount: number;
  paidCount: number;
  leaksFound: number;
  missingDescriptionCount: number;
  source?: SeoSourceKind;
  sourceDetail?: string;
  jsonLdValid?: boolean;
  canonicalValid?: boolean;
}

interface SeoErrorBody {
  message?: string;
  error?: string;
  retryAfterSeconds?: number;
}

function formatLogTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function formatSourceLabel(source?: SeoSourceKind): string {
  return source === 'supabase_live' ? 'Supabase Live' : 'Fallback Seed';
}

function formatApiError(res: Response, body: SeoErrorBody | null, fallbackLabel: string): string {
  const detail = String(body?.message || body?.error || '').trim();
  if (detail) return detail;
  if (res.status === 401) {
    return '401 Sesi login admin tidak ditemukan — silakan muat ulang/login ulang.';
  }
  if (res.status === 403) {
    return '403 Akun bukan role owner/admin aktif.';
  }
  if (res.status === 429) {
    const waitSec = body?.retryAfterSeconds ?? 600;
    return `429 IndexNow meminta jeda ${waitSec} detik.`;
  }
  return `${res.status} ${fallbackLabel}`;
}

export const AdminSeoAutoIndexPanel: React.FC = () => {
  const [status, setStatus] = useState<SeoStatusPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [notice, setNotice] = useState<string>('');
  const [auditReport, setAuditReport] = useState<PaywallAuditReport | null>(null);
  const [pushCursor, setPushCursor] = useState<number>(0);
  const [pushTotal, setPushTotal] = useState<number | null>(null);

  const authorizedFetch = useCallback(async (init: RequestInit): Promise<Response> => {
    const buildHeaders = (token: string): Record<string, string> => {
      const base: Record<string, string> = {
        ...((init.headers as Record<string, string> | undefined) || {})
      };
      if (token) base.Authorization = `Bearer ${token}`;
      return base;
    };

    const firstToken = await getFreshAccessToken().catch(() => '');
    const firstRes = await fetch('/api/seo-admin', {
      ...init,
      headers: buildHeaders(firstToken)
    });

    if (firstRes.status === 401) {
      const refreshedToken = await getFreshAccessToken(true).catch(() => '');
      if (refreshedToken && refreshedToken !== firstToken) {
        return fetch('/api/seo-admin', {
          ...init,
          headers: buildHeaders(refreshedToken)
        });
      }
    }

    return firstRes;
  }, []);

  const loadStatus = useCallback(async () => {
    setLoading(true);
    try {
      const res = await authorizedFetch({ method: 'GET', cache: 'no-store' });
      const data = (await res.json().catch(() => null)) as (SeoStatusPayload & SeoErrorBody) | null;
      if (res.ok && data?.ok) {
        setStatus(data);
        setPushCursor(0);
        setPushTotal(null);
        setNotice('');
      } else {
        setNotice(formatApiError(res, data, 'Gagal memuat status SEO/Auto-Indexing dari server.'));
      }
    } catch {
      setNotice('Gagal menghubungi server untuk memuat status SEO/Auto-Indexing.');
    } finally {
      setLoading(false);
    }
  }, [authorizedFetch]);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  const callSeoAction = useCallback(
    async (payload: Record<string, unknown>) =>
      authorizedFetch({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }),
    [authorizedFetch]
  );

  const handleToggle = async () => {
    if (!status || busyAction) return;
    setBusyAction('toggle');
    setNotice('');
    try {
      const nextEnabled = !status.enabled;
      const res = await callSeoAction({ action: 'toggle', enabled: nextEnabled });
      const data = (await res.json().catch(() => null)) as ({
        ok?: boolean;
        enabled?: boolean;
        logs?: AutoIndexLogEntry[];
      } & SeoErrorBody) | null;
      if (res.ok && data?.ok) {
        setStatus(prev =>
          prev
            ? {
                ...prev,
                enabled: Boolean(data.enabled),
                logs: Array.isArray(data.logs) ? data.logs : prev.logs
              }
            : prev
        );
        setNotice(
          nextEnabled
            ? 'Auto-Push Indexing (IndexNow + WebSub Google) diaktifkan.'
            : 'Auto-Push Indexing dinonaktifkan sementara.'
        );
      } else {
        setNotice(formatApiError(res, data, 'Gagal mengubah status Auto-Push.'));
      }
    } catch {
      setNotice('Koneksi ke endpoint SEO gagal.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleManualSeed = async () => {
    if (busyAction) return;
    setBusyAction('seed');
    setNotice('');
    try {
      const res = await callSeoAction({
        action: 'push_all',
        cursor: pushCursor,
        batchSize: 200
      });
      const data = (await res.json().catch(() => null)) as ({
        ok?: boolean;
        source?: SeoSourceKind;
        sourceDetail?: string;
        wave?: {
          cursor: number;
          nextCursor: number;
          sentInWave: number;
          totalUrls: number;
          remainingUrls: number;
          done: boolean;
        };
        result?: { deltaCount?: number; logEntry?: { note?: string } };
        logs?: AutoIndexLogEntry[];
      } & SeoErrorBody) | null;
      if (Array.isArray(data?.logs)) {
        setStatus(prev =>
          prev
            ? {
                ...prev,
                ...(data.source ? { source: data.source } : {}),
                ...(data.sourceDetail ? { sourceDetail: data.sourceDetail } : {}),
                logs: data.logs || prev.logs
              }
            : prev
        );
      }
      if (res.ok && data?.ok) {
        if (data.wave) {
          setPushTotal(data.wave.totalUrls);
          setPushCursor(data.wave.done ? 0 : data.wave.nextCursor);
          const waveProgress = `Terkirim ${data.wave.nextCursor} / ${data.wave.totalUrls} URL`;
          const suffix = data.wave.done
            ? ' — Seluruh gelombang selesai.'
            : ` · Sisa ${data.wave.remainingUrls} URL.`;
          setNotice(
            `${waveProgress}${suffix}${data.result?.logEntry?.note ? ` (${data.result.logEntry.note})` : ''}`
          );
        } else {
          setNotice(
            data.result?.logEntry?.note ||
              `Initial push selesai diproses (${data.result?.deltaCount ?? 0} URL).`
          );
        }
      } else {
        setNotice(formatApiError(res, data, 'Initial push gagal dijalankan.'));
      }
    } catch {
      setNotice('Gagal menghubungi server untuk Initial Push.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleAuditPaywall = async () => {
    if (busyAction) return;
    setBusyAction('audit');
    setNotice('');
    try {
      const res = await callSeoAction({ action: 'audit_paywall' });
      const data = (await res.json().catch(() => null)) as ({
        ok?: boolean;
        source?: SeoSourceKind;
        sourceDetail?: string;
        report?: PaywallAuditReport;
      } & SeoErrorBody) | null;
      if (res.ok && data?.ok && data.report) {
        setAuditReport(data.report);
        if (data.source || data.report.source) {
          setStatus(prev =>
            prev
              ? {
                  ...prev,
                  source: data.source || data.report?.source || prev.source,
                  sourceDetail: data.sourceDetail || data.report?.sourceDetail || prev.sourceDetail
                }
              : prev
          );
        }
        const sourceText = formatSourceLabel(data.report.source || data.source);
        setNotice(
          data.report.leaksFound === 0
            ? `Audit lulus (${sourceText}): Sampel Gratis ${data.report.freeSampleCount} · Soal Berbayar Terkunci ${data.report.paidCount} · 0 kebocoran · JSON-LD ${data.report.jsonLdValid === false ? 'perlu cek' : 'valid'} · Canonical ${data.report.canonicalValid === false ? 'perlu cek' : 'valid'}.`
            : `Ditemukan ${data.report.leaksFound} indikasi kebocoran paywall!`
        );
      } else {
        setNotice(formatApiError(res, data, 'Audit paywall & meta gagal dijalankan.'));
      }
    } catch {
      setNotice('Gagal menghubungi endpoint audit.');
    } finally {
      setBusyAction(null);
    }
  };

  const enabled = status?.enabled ?? true;
  const isLiveSource = status?.source === 'supabase_live';

  return (
    <section
      className="question-card admin-section-card adm2-panel adm-seo-panel"
      data-testid="admin-seo-autoindex-panel"
    >
      <div className="adm2-panel-head">
        <div>
          <h2>Pusat Kontrol SEO, GEO &amp; Auto-Indexing</h2>
          <p>
            Kelola sitemap dinamis, feed Atom WebSub Google, file GEO{' '}
            <code>llms.txt</code>, serta dorongan delta otomatis IndexNow saat
            soal atau katalog diperbarui.
          </p>
        </div>
        <div className="adm2-panel-head-actions">
          <button
            type="button"
            className="btn secondary small"
            onClick={() => void loadStatus()}
            disabled={loading}
          >
            <RefreshCw size={14} /> Muat Ulang
          </button>
          <button
            type="button"
            className={`btn small ${enabled ? 'adm2-save-primary-btn' : 'secondary'}`}
            data-testid="admin-seo-toggle-btn"
            disabled={busyAction === 'toggle'}
            onClick={() => void handleToggle()}
          >
            {enabled ? 'Auto-Push: AKTIF' : 'Auto-Push: NONAKTIF'}
          </button>
        </div>
      </div>

      <div className="adm2-health-grid">
        <div className="adm2-health-card">
          <div className="adm2-health-card-top">
            <span className="adm2-health-kicker">Total URL Sitemap</span>
            <span
              className={`adm2-status-text ${isLiveSource ? 'is-ok' : 'is-warn'}`}
              data-testid="admin-seo-source-badge"
            >
              <Globe size={14} />{' '}
              {status ? `Sumber Sitemap: ${formatSourceLabel(status.source)}` : 'Memuat…'}
            </span>
          </div>
          <strong className="tabular-num">
            {status ? `${status.totalSitemapUrls.toLocaleString('id-ID')} URL` : '—'}
          </strong>
          <small className="tabular-num">
            {status
              ? `${status.totalQuestionUrls.toLocaleString('id-ID')} soal + 16 halaman inti`
              : 'Memuat jumlah…'}
          </small>
          {status?.sourceDetail && (
            <small className="adm-seo-source-detail">{status.sourceDetail}</small>
          )}
          <small
            className="adm2-status-text is-ok mt-1"
            data-testid="admin-seo-egress-mode-badge"
          >
            <ShieldCheck size={13} /> Mode RPC Hemat Egress + Edge Cache Aktif
          </small>
        </div>

        <div className="adm2-health-card">
          <div className="adm2-health-card-top">
            <span className="adm2-health-kicker">Status IndexNow Key</span>
            <span
              className={`adm2-status-text ${status?.indexNowConfigured ? 'is-ok' : 'is-warn'}`}
            >
              {status?.indexNowConfigured ? 'Terpasang' : 'Belum Diset'}
            </span>
          </div>
          <strong>
            {status?.indexNowConfigured ? 'Siap Batch Push' : 'Menunggu INDEXNOW_KEY'}
          </strong>
          <small>
            Cooldown anti-429: 10 menit per URL · WebSub debounce 2 menit
          </small>
        </div>

        <div className="adm2-health-card">
          <div className="adm2-health-card-top">
            <span className="adm2-health-kicker">Atom Feed Google</span>
            <span className="adm2-status-text is-ok">
              <CheckCircle2 size={14} /> WebSub
            </span>
          </div>
          <strong className="tabular-num">
            {status ? `${status.feedEntriesCount} entri terbaru` : '—'}
          </strong>
          <small>Terhubung ke Hub pubsubhubbub.appspot.com</small>
        </div>
      </div>

      <div className="adm-seo-links-row">
        {[
          { label: 'robots.txt', href: '/robots.txt' },
          { label: 'sitemap.xml', href: '/sitemap.xml' },
          { label: 'feed-soal.xml', href: '/feed-soal.xml' },
          { label: 'llms.txt', href: '/llms.txt' },
          { label: 'llms-full.txt', href: '/llms-full.txt' }
        ].map(link => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="adm-seo-link-chip"
          >
            <span>{link.label}</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        ))}
      </div>

      <div className="adm-seo-actions-row">
        <button
          type="button"
          className="btn small adm2-save-primary-btn"
          data-testid="admin-seo-push-all-btn"
          disabled={busyAction !== null}
          onClick={() => void handleManualSeed()}
        >
          <Send size={14} />
          {busyAction === 'seed'
            ? 'Mengirim Gelombang…'
            : pushCursor > 0 && pushTotal !== null
              ? `Lanjut Gelombang (Terkirim ${pushCursor} / ${pushTotal} URL)`
              : 'Initial Push Gelombang (200 URL)'}
        </button>
        <button
          type="button"
          className="btn secondary small"
          data-testid="admin-seo-audit-paywall-btn"
          disabled={busyAction !== null}
          onClick={() => void handleAuditPaywall()}
        >
          <ShieldCheck size={14} />
          {busyAction === 'audit' ? 'Mengaudit…' : 'Audit Paywall & Meta'}
        </button>
      </div>

      {notice && (
        <div className="notice adm-seo-notice" role="status">
          {notice}
        </div>
      )}

      {auditReport && (
        <div className="adm-seo-audit-grid" data-testid="admin-seo-audit-report">
          <div>
            <span>Total Diperiksa</span>
            <strong className="tabular-num">{auditReport.totalChecked}</strong>
          </div>
          <div>
            <span>Sampel Gratis</span>
            <strong className="tabular-num">{auditReport.freeSampleCount}</strong>
          </div>
          <div>
            <span>Soal Berbayar Terkunci</span>
            <strong className="tabular-num">{auditReport.paidCount}</strong>
          </div>
          <div>
            <span>Kebocoran Kunci</span>
            <strong className="tabular-num">{auditReport.leaksFound}</strong>
          </div>
          <div>
            <span>JSON-LD</span>
            <strong>{auditReport.jsonLdValid === false ? 'Perlu Cek' : 'Valid'}</strong>
          </div>
          <div>
            <span>Canonical</span>
            <strong>{auditReport.canonicalValid === false ? 'Perlu Cek' : 'Valid'}</strong>
          </div>
          <div>
            <span>Sumber Data</span>
            <strong>{formatSourceLabel(auditReport.source)}</strong>
          </div>
        </div>
      )}

      <div className="adm-seo-log-wrap">
        <h3>Log Riwayat Auto-Push (20 Entri Terakhir)</h3>
        {!status || status.logs.length === 0 ? (
          <p className="adm-seo-empty">
            Belum ada riwayat dorongan otomatis. Setiap unggah XLS, edit soal, atau
            simpan katalog akan tercatat di sini.
          </p>
        ) : (
          <div className="adm-seo-table-scroll">
            <table className="adm-seo-log-table">
              <thead>
                <tr>
                  <th>Waktu</th>
                  <th>Pemicu</th>
                  <th>Delta URL</th>
                  <th>IndexNow</th>
                  <th>WebSub Google</th>
                  <th>Catatan</th>
                </tr>
              </thead>
              <tbody>
                {status.logs.map(entry => (
                  <tr key={entry.id}>
                    <td className="tabular-num">{formatLogTime(entry.at)}</td>
                    <td>{entry.trigger}</td>
                    <td className="tabular-num">{entry.deltaCount}</td>
                    <td className="tabular-num">{entry.indexNowStatus}</td>
                    <td className="tabular-num">{entry.webSubStatus}</td>
                    <td>{entry.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminSeoAutoIndexPanel;
