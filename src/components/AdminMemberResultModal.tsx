import React, { useEffect } from 'react';
import { Award, Calendar, CheckCircle2, FileText, X } from 'lucide-react';
import {
  formatReportDateTime,
  type MemberReportGroup
} from '../utils/adminReports';

type AdminMemberResultModalProps = {
  member: MemberReportGroup | null;
  onClose: () => void;
};

function getToneClass(
  tone: 'pass' | 'fail' | 'ranking' | 'active' | 'neutral'
): string {
  switch (tone) {
    case 'pass':
      return 'pg-pass';
    case 'fail':
      return 'pg-fail';
    case 'ranking':
      return 'gold-pill';
    case 'active':
      return 'admin-result-tone-active';
    default:
      return '';
  }
}

export function AdminMemberResultModal({
  member,
  onClose
}: AdminMemberResultModalProps) {
  useEffect(() => {
    if (!member) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [member, onClose]);

  if (!member) return null;

  return (
    <div
      className="modal-overlay admin-result-modal-overlay"
      role="presentation"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal admin-result-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-member-result-title"
        data-testid="admin-member-result-modal"
      >
        <div className="admin-result-modal-head">
          <div className="admin-result-modal-identity">
            <span className="admin-result-modal-kicker">
              Rincian Hasil Tes Member
            </span>
            <h3 id="admin-member-result-title">{member.name}</h3>
            <p className="admin-result-modal-meta">
              <span>{member.email}</span>
              {member.whatsapp && <span>· WA: {member.whatsapp}</span>}
              {member.packageTitle && <span>· {member.packageTitle}</span>}
            </p>
          </div>
          <button
            type="button"
            className="btn ghost small admin-result-modal-close"
            aria-label="Tutup rincian hasil tes"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="admin-result-modal-summary">
          <div className="admin-result-stat">
            <span>Total Sesi</span>
            <strong className="tabular-num">{member.attemptCount}</strong>
          </div>
          <div className="admin-result-stat">
            <span>Skor Terbaik</span>
            <strong className="tabular-num">
              {member.bestScore !== null
                ? member.bestMax !== null
                  ? `${member.bestScore}/${member.bestMax}`
                  : String(member.bestScore)
                : '—'}
            </strong>
          </div>
          <div className="admin-result-stat">
            <span>Rata-rata</span>
            <strong className="tabular-num">
              {member.avgPct !== null ? `${member.avgPct}%` : '—'}
            </strong>
          </div>
          <div className="admin-result-stat">
            <span>{member.pgEligibleCount > 0 ? 'Lulus PG' : 'Selesai'}</span>
            <strong className="tabular-num">
              {member.pgEligibleCount > 0
                ? `${member.passedCount}/${member.pgEligibleCount}`
                : `${member.submittedCount}/${member.attemptCount}`}
            </strong>
          </div>
        </div>

        <div className="admin-result-modal-body">
          <div className="admin-result-list-heading">
            <FileText size={15} aria-hidden="true" />
            <span>Riwayat Pengerjaan ({member.attempts.length} Sesi)</span>
          </div>

          <div className="admin-result-attempt-list">
            {member.attempts.map(attempt => {
              const barWidth = attempt.scorePct ?? 0;
              return (
                <article
                  key={attempt.id}
                  className="admin-result-attempt-card"
                >
                  <div className="admin-result-attempt-top">
                    <div className="admin-result-attempt-title-wrap">
                      <h4>{attempt.title}</h4>
                      <div className="admin-result-attempt-meta">
                        <span className="tabular-num">
                          <Calendar size={12} aria-hidden="true" />{' '}
                          {formatReportDateTime(attempt.timestamp)}
                        </span>
                        <span className="admin-order-id tabular-num">
                          ID: {attempt.id.slice(0, 8)}
                        </span>
                        {attempt.answered !== null &&
                          attempt.questionCount !== null && (
                            <span className="tabular-num">
                              <CheckCircle2 size={12} aria-hidden="true" />{' '}
                              Terjawab {attempt.answered}/{attempt.questionCount}
                            </span>
                          )}
                      </div>
                    </div>
                    <span
                      className={`pill ${getToneClass(attempt.statusTone)}`}
                    >
                      {attempt.statusLabel}
                    </span>
                  </div>

                  <div className="admin-result-score-row">
                    <div className="admin-result-score-value tabular-num">
                      <Award size={15} aria-hidden="true" />
                      <strong>
                        {attempt.scoreTotal !== null
                          ? attempt.scoreMax !== null
                            ? `${attempt.scoreTotal} / ${attempt.scoreMax}`
                            : String(attempt.scoreTotal)
                          : 'Belum ada nilai'}
                      </strong>
                      {attempt.scorePct !== null && (
                        <span className="admin-result-score-pct">
                          ({attempt.scorePct}%)
                        </span>
                      )}
                    </div>
                    {attempt.scorePct !== null && (
                      <div
                        className="admin-result-bar-track"
                        aria-hidden="true"
                      >
                        <div
                          className={`admin-result-bar-fill is-${attempt.statusTone}`}
                          style={{ width: `${barWidth}%` }}
                        />
                      </div>
                    )}
                  </div>

                  {attempt.subtests.length > 0 && (
                    <div className="admin-result-subtest-grid">
                      {attempt.subtests.map(sub => (
                        <div
                          key={`${attempt.id}-${sub.key}`}
                          className="admin-result-subtest-chip"
                        >
                          <span>{sub.label}</span>
                          <strong className="tabular-num">
                            {sub.max !== undefined
                              ? `${sub.score}/${sub.max}`
                              : sub.score}
                          </strong>
                        </div>
                      ))}
                    </div>
                  )}

                  {attempt.result?.pg_summary && (
                    <p className="admin-result-pg-note">
                      {attempt.result.pg_summary}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <div className="admin-result-modal-foot">
          <button
            type="button"
            className="btn secondary small"
            onClick={onClose}
          >
            Tutup Rincian
          </button>
        </div>
      </div>
    </div>
  );
}
