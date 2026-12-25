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

interface SeoStatusPayload {
  ok: boolean;
  enabled: boolean;
  indexNowConfigured: boolean;
  totalQuestionUrls: number;
  totalSitemapUrls: number;
  feedEntriesCount: number;
  logs: AutoIndexLogEntry[];
}

interface PaywallAuditReport {
  totalChecked: number;
  freeSampleCount: number;
  paidCount: number;
  leaksFound: number;
  missingDescriptionCount: number;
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

export const AdminSeoAutoIndexPanel: React.FC = () => {
  const [status, setStatus] = useState<SeoStatusPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [notice, setNotice] = useState<string>('');
  const [auditReport, setAuditReport] = useState<PaywallAuditReport | null>(null);

  const loadStatus = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/seo-admin', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as SeoStatusPayload;
        if (data?.ok) setStatus(data);
      }
    } catch {
      setNotice('Gagal memuat status SEO/Auto-Indexing dari server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  const callSeoAction = useCallback(async (payload: Record<string, unknown>) => {
    const token = await getFreshAccessToken().catch(() => '');
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    return fetch('/api/seo-admin', {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });
  }, []);

  const handleToggle = async () => {
    if (!status || busyAction) return;
    setBusyAction('toggle');
    setNotice('');
    try {
      const nextEnabled = !status.enabled;
      const res = await callSeoAction({ action: 'toggle', enabled: nextEnabled });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        enabled?: boolean;
        logs?: AutoIndexLogEntry[];
      } | null;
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
        setNotice('Gagal mengubah status Auto-Push.');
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
      const res = await callSeoAction({ action: 'push_all' });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        result?: { deltaCount?: number; logEntry?: { note?: string } };
        logs?: AutoIndexLogEntry[];
      } | null;
      if (res.ok && data?.ok) {
        setStatus(prev =>
          prev && Array.isArray(data.logs) ? { ...prev, logs: data.logs } : prev
        );
        setNotice(
          data.result?.logEntry?.note ||
            `Initial push selesai diproses (${data.result?.deltaCount ?? 0} URL).`
        );
      } else {
        setNotice('Initial push gagal dijalankan. Pastikan INDEXNOW_KEY dan izin admin aktif.');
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
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        report?: PaywallAuditReport;
      } | null;
      if (res.ok && data?.ok && data.report) {
        setAuditReport(data.report);
        setNotice(
          data.report.leaksFound === 0
            ? `Audit lulus: 0 kebocoran pada ${data.report.paidCount} soal berbayar.`
            : `Ditemukan ${data.report.leaksFound} indikasi kebocoran paywall!`
        );
      } else {
        setNotice('Audit paywall gagal dijalankan.');
      }
    } catch {
      setNotice('Gagal menghubungi endpoint audit.');
    } finally {
      setBusyAction(null);
    }
  };

  const enabled = status?.enabled ?? true;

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
            <span className="adm2-status-text is-ok">
              <Globe size={14} /> Live
            </span>
          </div>
          <strong className="tabular-num">
            {status ? `${status.totalSitemapUrls.toLocaleString('id-ID')} URL` : '—'}
          </strong>
          <small className="tabular-num">
            {status ? `${status.totalQuestionUrls.toLocaleString('id-ID')} soal + 13 halaman inti` : 'Memuat jumlah…'}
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
            ? 'Mengirim…'
            : 'Initial Push Semua URL (Sekali Pakai Awal)'}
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
            <span>Soal Berbayar</span>
            <strong className="tabular-num">{auditReport.paidCount}</strong>
          </div>
          <div>
            <span>Kebocoran Kunci</span>
            <strong className="tabular-num">{auditReport.leaksFound}</strong>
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
