import { useEffect, useMemo, useState } from 'react';
import { BellRing, RotateCcw, Save, ShieldCheck } from 'lucide-react';
import type { PurchaseNoticeItem } from '../../types';
import {
  PURCHASE_NOTICE_PACKAGE_OPTIONS,
  classifyNoticePackageGroup,
  cloneDefaultPurchaseNotices,
  maskBuyerName,
  sanitizePurchaseNotices,
  type NoticePackageGroup
} from '../../engine/purchaseNotices';

type FilterGroup = 'all' | NoticePackageGroup;

export interface AdminPurchaseNoticesPanelProps {
  items: PurchaseNoticeItem[];
  onSave: (next: PurchaseNoticeItem[]) => Promise<void> | void;
}

export default function AdminPurchaseNoticesPanel({
  items,
  onSave
}: AdminPurchaseNoticesPanelProps) {
  const [draft, setDraft] = useState<PurchaseNoticeItem[]>(() =>
    items.map(item => ({ ...item }))
  );
  const [filter, setFilter] = useState<FilterGroup>('all');
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    setDraft(items.map(item => ({ ...item })));
  }, [items]);

  const counts = useMemo(() => {
    const out: Record<FilterGroup, number> = {
      all: draft.length,
      skd: 0,
      guru: 0,
      nakes: 0,
      teknis: 0,
      ukom: 0,
      kedinasan: 0,
      other: 0
    };
    for (const item of draft) {
      out[classifyNoticePackageGroup(item.packageName)] += 1;
    }
    return out;
  }, [draft]);

  const visibleEntries = useMemo(() => {
    return draft
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => filter === 'all' || classifyNoticePackageGroup(item.packageName) === filter);
  }, [draft, filter]);

  const handleFieldChange = (
    targetId: string,
    patch: Partial<Pick<PurchaseNoticeItem, 'buyerName' | 'packageName'>>
  ) => {
    setStatusMessage('');
    setDraft(prev =>
      prev.map(entry => (entry.id === targetId ? { ...entry, ...patch } : entry))
    );
  };

  const handleAutoMask = (targetId: string) => {
    setStatusMessage('');
    setDraft(prev =>
      prev.map(entry =>
        entry.id === targetId
          ? { ...entry, buyerName: maskBuyerName(entry.buyerName) || entry.buyerName }
          : entry
      )
    );
  };

  const handleResetDefault = () => {
    setDraft(cloneDefaultPurchaseNotices());
    setFilter('all');
    setStatusMessage(
      'Daftar dikembalikan ke 65 data bawaan (25 SKD, 13 Guru, 12 Nakes, 5 Teknis, 5 UKOM, 5 Kedinasan). Klik Simpan untuk menerapkan.'
    );
  };

  const handleSave = async () => {
    const sanitized = sanitizePurchaseNotices(draft);
    if (!sanitized || sanitized.length === 0) {
      setStatusMessage('Isi minimal satu nama pembeli dan paket sebelum menyimpan.');
      return;
    }
    setSaving(true);
    setStatusMessage('');
    try {
      await onSave(sanitized);
      setDraft(sanitized.map(item => ({ ...item })));
      setStatusMessage(`Tersimpan ${sanitized.length} notice pembeli & langsung disinkronkan.`);
    } catch {
      setStatusMessage('Gagal menyimpan notice pembeli. Silakan coba kembali.');
    } finally {
      setSaving(false);
    }
  };

  const filterOptions: { key: FilterGroup; label: string; count: number }[] = [
    { key: 'all', label: 'Semua', count: counts.all },
    { key: 'skd', label: 'SKD', count: counts.skd },
    { key: 'guru', label: 'Guru', count: counts.guru },
    { key: 'nakes', label: 'Nakes', count: counts.nakes },
    { key: 'teknis', label: 'Teknis', count: counts.teknis },
    { key: 'ukom', label: 'UKOM', count: counts.ukom },
    { key: 'kedinasan', label: 'Kedinasan', count: counts.kedinasan }
  ];
  if (counts.other > 0) {
    filterOptions.push({ key: 'other', label: 'Lainnya', count: counts.other });
  }

  return (
    <section
      className="question-card admin-section-card adm-notice-panel"
      data-testid="admin-purchase-notices-panel"
    >
      <div className="admin-section-header-bar">
        <div>
          <h2 className="adm-notice-heading">
            <BellRing size={18} aria-hidden="true" />
            Kelola Notice Pembeli ({draft.length})
          </h2>
          <p>
            Ubah hanya nama pembeli (tersensor) dan paket produk. Notifikasi tampil acak dengan
            durasi realistis pada menu Beranda, Modul, dan Uji Coba.
          </p>
        </div>
        <div className="admin-inline-actions">
          <button
            type="button"
            className="btn secondary"
            onClick={handleResetDefault}
            disabled={saving}
          >
            <RotateCcw size={15} /> Reset 65 Default
          </button>
          <button
            type="button"
            className="btn"
            onClick={handleSave}
            disabled={saving}
            data-testid="admin-purchase-notices-save"
          >
            <Save size={15} /> {saving ? 'Menyimpan...' : 'Simpan Notice Pembeli'}
          </button>
        </div>
      </div>

      <div className="adm-notice-filters" role="tablist" aria-label="Filter paket notice pembeli">
        {filterOptions.map(opt => (
          <button
            key={opt.key}
            type="button"
            role="tab"
            aria-selected={filter === opt.key}
            className={`adm-notice-filter-btn ${filter === opt.key ? 'is-active' : ''}`}
            onClick={() => setFilter(opt.key)}
          >
            {opt.label} <span>({opt.count})</span>
          </button>
        ))}
      </div>

      {statusMessage && (
        <p className="adm-notice-status" role="status">
          {statusMessage}
        </p>
      )}

      <div className="adm-notice-list">
        <div className="adm-notice-list-head" aria-hidden="true">
          <span>#</span>
          <span>Nama Pembeli (Tersensor)</span>
          <span>Paket Produk</span>
        </div>
        {visibleEntries.map(({ item, index }) => {
          const packageChoices = PURCHASE_NOTICE_PACKAGE_OPTIONS.includes(item.packageName)
            ? PURCHASE_NOTICE_PACKAGE_OPTIONS
            : [item.packageName, ...PURCHASE_NOTICE_PACKAGE_OPTIONS];

          return (
            <div
              key={item.id}
              className="adm-notice-row"
              data-testid={`adm-notice-row-${index + 1}`}
            >
              <span className="adm-notice-index">{index + 1}</span>
              <div className="adm-notice-name-cell">
                <input
                  type="text"
                  maxLength={48}
                  value={item.buyerName}
                  aria-label={`Nama pembeli notice ${index + 1}`}
                  placeholder="Contoh: Moh. R*****"
                  onChange={e => handleFieldChange(item.id, { buyerName: e.target.value })}
                />
                <button
                  type="button"
                  className="adm-notice-mask-btn"
                  title="Sensor otomatis bagian belakang nama"
                  aria-label={`Sensor otomatis nama pembeli ${index + 1}`}
                  onClick={() => handleAutoMask(item.id)}
                >
                  <ShieldCheck size={14} aria-hidden="true" />
                  <span>Sensor</span>
                </button>
              </div>
              <select
                value={item.packageName}
                aria-label={`Paket notice ${index + 1}`}
                onChange={e => handleFieldChange(item.id, { packageName: e.target.value })}
              >
                {packageChoices.map(pkg => (
                  <option key={pkg} value={pkg}>
                    {pkg}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>
    </section>
  );
}
