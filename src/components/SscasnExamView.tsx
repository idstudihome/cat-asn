import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileCheck2,
  Flag,
  HelpCircle,
  LayoutGrid,
  Lock,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  X
} from 'lucide-react';
import {
  CPNS_FORMATION_RULES,
  PPPK_OFFICIAL_BLUEPRINT,
  getActiveExamBlock,
  getQuestionMaxScore,
  hasNextExamBlock,
  isGraduatedQuestion,
  isPppkTrack,
  normalizeCpnsFormation
} from '../engine/bknCompliance2027';
import { clockHMS } from '../engine/localCatStorage';
import type {
  Attempt,
  ExamSyncStatus,
  ParticipantProfile2027,
  Question
} from '../types';
import { FiguralDiagram, FiguralTileSvg } from './FiguralDiagram';

export type ExamTextScale = 'normal' | 'comfort' | 'large';

const EXAM_TEXT_SCALE_KEY = 'cat_siap_asn_exam_text_scale_v1';

export function getSavedExamTextScale(): ExamTextScale {
  if (typeof window === 'undefined') return 'comfort';
  try {
    const raw = window.localStorage.getItem(EXAM_TEXT_SCALE_KEY);
    if (raw === 'normal' || raw === 'comfort' || raw === 'large') return raw;
  } catch {
    // Ignore storage access errors
  }
  return 'comfort';
}

export function saveExamTextScale(scale: ExamTextScale): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(EXAM_TEXT_SCALE_KEY, scale);
  } catch {
    // Ignore storage access errors
  }
}

export function stepExamTextScale(
  current: ExamTextScale,
  direction: 'down' | 'up'
): ExamTextScale {
  const order: ExamTextScale[] = ['normal', 'comfort', 'large'];
  const idx = order.indexOf(current);
  const nextIdx =
    direction === 'down'
      ? Math.max(0, idx - 1)
      : Math.min(order.length - 1, idx + 1);
  return order[nextIdx];
}

export function SscasnQuestionBody({
  q,
  picked,
  disabled,
  reviewMode = false,
  textScale = 'comfort',
  onPick
}: {
  q: Question;
  picked: string;
  disabled: boolean;
  reviewMode?: boolean;
  textScale?: ExamTextScale;
  onPick: (s: string) => void;
}) {
  const maxScore = getQuestionMaxScore(q);

  return (
    <fieldset
      className={`question-field eye-comfort-field scale-${textScale}`}
      data-text-scale={textScale}
    >
      <legend className="eye-comfort-stem">{q.stem}</legend>
      {q.visual && <FiguralDiagram visual={q.visual} />}
      <div className="options eye-comfort-options">
        {q.options.map(o => {
          const isSelected = picked === o.id;
          const isBestOption = (o.score ?? -1) === maxScore;
          const reviewClass = reviewMode
            ? isBestOption
              ? 'review-correct'
              : isSelected
                ? 'review-wrong'
                : 'review-neutral'
            : '';

          return (
            <label
              key={o.id}
              className={`option eye-comfort-option ${
                o.visualTile ? 'opt-has-visual' : ''
              } ${isSelected ? 'selected' : ''} ${
                disabled ? 'locked' : ''
              } ${reviewClass}`.trim()}
            >
              <input
                aria-label={`${o.id} ${o.text}`}
                type="radio"
                name={q.code}
                value={o.id}
                checked={isSelected}
                disabled={disabled}
                onChange={() => onPick(o.id)}
              />
              <span className="option-letter eye-comfort-letter">{o.id}</span>
              {o.visualTile && (
                <span className="opt-visual-preview">
                  <FiguralTileSvg
                    tile={o.visualTile}
                    size={58}
                    label={`Gambar opsi ${o.id}`}
                  />
                </span>
              )}
              <span className="option-text-body">{o.text}</span>
              {reviewMode && isBestOption ? (
                <span className="option-state-pill correct-pill">
                  <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                  <span>Skor {maxScore}</span>
                </span>
              ) : reviewMode && isSelected && !isBestOption ? (
                <span className="option-state-pill wrong-pill">
                  <span>
                    Pilihan Anda ({o.score ?? 0}/{maxScore})
                  </span>
                </span>
              ) : isSelected ? (
                <span className="option-check-indicator" aria-hidden="true">
                  <Check size={16} strokeWidth={2.5} />
                </span>
              ) : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function SscasnExplanation({
  q,
  picked
}: {
  q: Question;
  picked: string;
}) {
  const maxScore = getQuestionMaxScore(q);
  const selected = q.options.find(o => o.id === picked);
  const best = q.options.find(o => o.score === maxScore);
  const isGraduated = isGraduatedQuestion(q);

  return (
    <section
      className="explanation warm-paper-explanation"
      aria-live="polite"
      data-testid="exam-explanation-box"
    >
      <div className="explain-title">
        <BookOpen size={20} />
        <strong>
          {isGraduated
            ? `Bobot pilihan Anda: ${selected?.score ?? 0}/${maxScore}`
            : selected?.score === maxScore
              ? 'Tepat! Mari pahami alasannya.'
              : 'Belum tepat? Ini cara memahaminya.'}
        </strong>
      </div>
      <p className="best-answer">
        {isGraduated
          ? `Pilihan paling kuat (Skor ${maxScore})`
          : 'Jawaban yang tepat'}
        :{' '}
        <b>
          {best?.id}. {best?.text}
        </b>
      </p>
      <p>
        {q.explanation ||
          'Pembahasan tersedia setelah jawaban dikonfirmasi server.'}
      </p>
      {isGraduated && (
        <details className="tkp-weights-details">
          <summary>Lihat bobot dan alasan setiap pilihan</summary>
          {q.options.map(o => (
            <p key={o.id}>
              <b>
                {o.id} · {o.score ?? 0}/{maxScore}
              </b>{' '}
              — {o.reason || o.text}
            </p>
          ))}
        </details>
      )}
      <div className="tip">
        <Sparkles size={17} />
        <p>
          <b>Ingat cara ini</b>
          <br />
          {q.tip ||
            'Pahami alasan jawaban sebelum berpindah ke soal berikutnya.'}
        </p>
      </div>
    </section>
  );
}

export type NavFilterTab = 'all' | 'unanswered' | 'flagged';

type ExamProps = {
  attempt: Attempt;
  q: Question;
  index: number;
  picked: string;
  saved: string | undefined;
  dirty: boolean;
  busy: boolean;
  online: boolean;
  seconds: number;
  flags: Record<string, boolean>;
  participant: ParticipantProfile2027;
  syncStatus?: ExamSyncStatus;
  telemetryNotice?: string;
  textScale?: ExamTextScale;
  onChangeTextScale?: (next: ExamTextScale) => void;
  onPick: (opt: string) => void;
  onNavigate: (nextIndex: number) => void;
  onToggleFlag: (code: string) => void;
  onSave: () => void;
  onConfirmFinish: () => void;
  onTakeover?: () => void;
};

export function SscasnExamView({
  attempt,
  q,
  index,
  picked,
  saved,
  dirty,
  busy,
  online,
  seconds,
  flags,
  participant,
  syncStatus = 'local_saved',
  telemetryNotice,
  textScale: controlledScale,
  onChangeTextScale,
  onPick,
  onNavigate,
  onToggleFlag,
  onSave,
  onConfirmFinish,
  onTakeover
}: ExamProps) {
  const [internalScale, setInternalScale] = useState<ExamTextScale>(() =>
    getSavedExamTextScale()
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [navFilter, setNavFilter] = useState<NavFilterTab>('all');
  const [metaExpanded, setMetaExpanded] = useState(false);

  const activeScale = controlledScale ?? internalScale;

  const updateScale = (dir: 'down' | 'up') => {
    const next = stepExamTextScale(activeScale, dir);
    setInternalScale(next);
    saveExamTextScale(next);
    onChangeTextScale?.(next);
  };

  const activeBlock = getActiveExamBlock(attempt);
  const hasNextBlock = hasNextExamBlock(attempt);
  const blockStart = activeBlock ? activeBlock.startIndex : 0;
  const blockEnd = activeBlock
    ? activeBlock.endIndex
    : Math.max(0, attempt.questions.length - 1);
  const blockQuestionsWithIndex = attempt.questions
    .map((item, i) => ({ item, i }))
    .slice(blockStart, blockEnd + 1);

  const totalQuestions = blockQuestionsWithIndex.length;
  const blockQuestionNumber = Math.max(1, index - blockStart + 1);
  const answeredCount = blockQuestionsWithIndex.filter(
    ({ item }) => !!attempt.answers[item.code]?.option
  ).length;
  const flaggedCount = blockQuestionsWithIndex.filter(
    ({ item }) => !!flags[item.code]
  ).length;
  const unansweredCount = Math.max(0, totalQuestions - answeredCount);
  const canSubmitAnswer =
    !!picked &&
    !busy &&
    (attempt.mode === 'exam' || attempt.is_local || online) &&
    seconds > 0;
  const optionLocked =
    busy || seconds === 0 || (attempt.mode === 'learn' && !!saved);
  const optionIds = q.options.map(o => o.id.toUpperCase());
  const optionRangeLabel =
    optionIds.length > 0
      ? `${optionIds[0]}–${optionIds[optionIds.length - 1]}`
      : 'A–E';

  // Keyboard shortcuts for authentic desktop CAT convenience (A-D/E to pick, R to flag)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
        return;
      }
      const key = e.key.toUpperCase();
      if (optionIds.includes(key) && !optionLocked) {
        onPick(key);
      } else if (key === 'R' && !busy) {
        onToggleFlag(q.code);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [q.code, optionIds.join(','), optionLocked, busy, drawerOpen, onPick, onToggleFlag]);

  // Group subtest start indices within the active block for quick jump bar
  const subtestGroups: { label: string; startIndex: number; count: number }[] =
    [];
  blockQuestionsWithIndex.forEach(({ item, i }) => {
    const key = item.subTrack || item.category;
    const last = subtestGroups[subtestGroups.length - 1];
    if (!last || last.label !== key) {
      subtestGroups.push({ label: key, startIndex: i, count: 1 });
    } else {
      last.count += 1;
    }
  });

  const isOfflineOrQueued =
    !online || syncStatus === 'retry_queued' || syncStatus === 'syncing';
  const shortSyncText = !online
    ? 'Mode Offline (Tersimpan)'
    : syncStatus === 'retry_queued'
      ? 'Antre Sinkronisasi'
      : syncStatus === 'syncing'
        ? 'Menyinkronkan…'
        : 'Tersimpan';

  const timerTierClass =
    seconds <= 180
      ? 'timer-critical'
      : seconds <= 600
        ? 'timer-warning'
        : 'timer-normal';

  const filteredQuestions = blockQuestionsWithIndex.filter(({ item }) => {
    if (navFilter === 'unanswered') return !attempt.answers[item.code]?.option;
    if (navFilter === 'flagged') return !!flags[item.code];
    return true;
  });

  return (
    <div
      className={`cat-exam-wrapper eye-comfort-exam-room scale-${activeScale}`}
      data-testid="cat-exam-room"
    >
      {/* B. STICKY EXAM HEADER & TIMER PRESISI (Maksimal 56px di HP) */}
      <header
        className="exam-sticky-topbar"
        aria-label="Bar Kontrol Utama Ruang Ujian"
      >
        <div className="exam-topbar-left">
          <span className="exam-active-q-pill tabular-num">
            <strong>{q.subTrack || q.category}</strong>
            <span className="exam-q-divider">•</span>
            <span>
              Soal {blockQuestionNumber}/{totalQuestions}
            </span>
          </span>
          <span
            className={`exam-sync-micro-badge ${
              isOfflineOrQueued ? 'is-amber' : 'is-green'
            }`}
            title={
              isOfflineOrQueued
                ? 'Jawaban aman di perangkat dan menunggu sinkronisasi'
                : 'Jawaban tersimpan otomatis di perangkat'
            }
          >
            <span className="sync-dot" aria-hidden="true" />
            <span className="sync-text">{shortSyncText}</span>
          </span>
        </div>

        <div
          className={`exam-timer-pill tabular-num ${timerTierClass}`}
          role="timer"
          aria-label="Sisa waktu ujian"
        >
          <Clock3 size={15} strokeWidth={2} aria-hidden="true" />
          <strong>{clockHMS(seconds)}</strong>
        </div>

        <div className="exam-topbar-right">
          <div
            className="exam-text-scale-control"
            role="group"
            aria-label="Pengatur ukuran teks soal"
          >
            <button
              type="button"
              className="scale-btn"
              aria-label="Perkecil ukuran teks soal (A-)"
              disabled={activeScale === 'normal'}
              onClick={() => updateScale('down')}
            >
              A-
            </button>
            <button
              type="button"
              className="scale-btn"
              aria-label="Perbesar ukuran teks soal (A+)"
              disabled={activeScale === 'large'}
              onClick={() => updateScale('up')}
            >
              A+
            </button>
          </div>

          <button
            type="button"
            className="exam-header-finish-btn"
            disabled={busy}
            onClick={onConfirmFinish}
          >
            <FileCheck2 size={14} aria-hidden="true" />
            <span>{hasNextBlock ? 'Lanjut Blok 2' : 'Selesai'}</span>
          </button>
        </div>
      </header>

      {/* C. COMPACT 1-ROW PROGRESS SUMMARY BAR (Status counters desktop-only; mobile shows them inside Daftar Soal) */}
      <section
        className="cat-status-bar compact-exam-summary-bar"
        aria-label="Ringkasan Status Jawaban"
      >
        <div className="compact-summary-row">
          <div className="cat-counters compact-counters-strip desktop-only-counters">
            <span className="cat-counter green tabular-num">
              <i aria-hidden="true">
                <Check size={11} strokeWidth={2.6} />
              </i>{' '}
              Sudah Dijawab: <b>{answeredCount}</b>
            </span>
            <span className="cat-counter red tabular-num">
              <i aria-hidden="true">
                <AlertTriangle size={11} strokeWidth={2.5} />
              </i>{' '}
              Belum Dijawab: <b>{unansweredCount}</b>
            </span>
            <span className="cat-counter yellow tabular-num">
              <i aria-hidden="true">
                <HelpCircle size={11} strokeWidth={2.5} />
              </i>{' '}
              Ragu-ragu: <b>{flaggedCount}</b>
            </span>
          </div>

          <button
            type="button"
            className="summary-toggle-detail-btn"
            aria-expanded={metaExpanded}
            onClick={() => setMetaExpanded(prev => !prev)}
          >
            <span>{metaExpanded ? 'Tutup Info Sesi' : 'Info Sesi'}</span>
          </button>
        </div>

        {metaExpanded && (
          <div className="exam-collapsible-session-meta">
            <div className="session-meta-item">
              <small>MODUL UJIAN</small>
              <strong>{attempt.title}</strong>
            </div>
            <div className="session-meta-item">
              <small>PESERTA & NIK</small>
              <strong>
                {participant.fullName} ({participant.participantNumber})
              </strong>
            </div>
            <div className="session-meta-item">
              <small>PIN SESI CAT</small>
              <strong>{attempt.pin_session || participant.pinSession}</strong>
            </div>
          </div>
        )}

        {attempt.exam_blocks && attempt.exam_blocks.length > 1 && (
          <div
            className="cat-subtest-tabs"
            role="status"
            aria-label="Tahapan Blok Waktu CAT BKN PPPK"
            data-testid="pppk-stage-blocks-bar"
          >
            {attempt.exam_blocks.map((block, bIdx) => {
              const isCurrent = bIdx === (attempt.active_block_index ?? 0);
              const isLocked = Boolean(block.locked);
              return (
                <span
                  key={block.id}
                  className={`cat-sub-tab ${isCurrent ? 'active' : ''}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    opacity: isLocked ? 0.65 : 1,
                    cursor: 'default'
                  }}
                >
                  {isLocked && <Lock size={13} aria-hidden="true" />}
                  <span>
                    {block.label} ({Math.round(block.durationSeconds / 60)}m)
                    {isLocked ? ' · Terkunci' : isCurrent ? ' · Aktif' : ''}
                  </span>
                </span>
              );
            })}
          </div>
        )}

        {subtestGroups.length > 1 && (
          <div
            className="cat-subtest-tabs"
            role="navigation"
            aria-label="Pindah Subtes"
          >
            {subtestGroups.map(g => {
              const isCurrentSub =
                index >= g.startIndex && index < g.startIndex + g.count;
              return (
                <button
                  key={`${g.label}-${g.startIndex}`}
                  type="button"
                  className={`cat-sub-tab ${isCurrentSub ? 'active' : ''}`}
                  onClick={() => onNavigate(g.startIndex)}
                >
                  {g.label} ({g.startIndex + 1}–{g.startIndex + g.count})
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Distraction-free fullscreen simulation: zero notifications/telemetry banners */}
      {void telemetryNotice}

      <div className="exam-grid eye-comfort-grid">
        <section className="question-card cat-question-panel eye-comfort-card">
          <div className="question-top eye-comfort-question-top">
            <div className="cat-q-badges">
              <span className="pill dark tabular-num">
                SOAL NO. {index + 1}
              </span>
              <span className="pill">
                {q.subTrack || q.category} · {q.topic}
              </span>
              {q.regulationRef && (
                <span className="cat-reg-badge">{q.regulationRef}</span>
              )}
            </div>
            <span className="question-progress-fraction tabular-num">
              Soal <b>{blockQuestionNumber}</b> / {totalQuestions}
            </span>
          </div>

          <SscasnQuestionBody
            q={q}
            picked={picked}
            disabled={optionLocked}
            reviewMode={Boolean(saved && attempt.mode === 'learn')}
            textScale={activeScale}
            onPick={onPick}
          />

          {saved && attempt.mode === 'learn' && (
            <SscasnExplanation q={q} picked={saved} />
          )}

          <div className="cat-save-bar">
            <div className="save-state" aria-live="polite">
              {busy ? (
                'Menyinkronkan jawaban…'
              ) : dirty ? (
                <>
                  <AlertTriangle
                    size={14}
                    style={{ verticalAlign: 'text-bottom', marginRight: 5 }}
                  />
                  Pilihan belum disimpan. Klik tombol lanjutkan untuk menyimpan.
                </>
              ) : saved ? (
                <>
                  <CheckCircle2
                    size={14}
                    style={{ verticalAlign: 'text-bottom', marginRight: 5 }}
                  />
                  {`Jawaban (${saved}) tersimpan instan di perangkat`}
                </>
              ) : (
                `Pilih salah satu opsi jawaban ${optionRangeLabel}`
              )}
            </div>
            <span className="cat-shortcut-hint">
              Pintasan: [{optionRangeLabel}] Pilih Opsi · [R] Ragu-ragu
            </span>
          </div>

          {/* F. BOTTOM ACTION BAR (THUMB-ZONE) & TOMBOL RAGU-RAGU */}
          <div className="question-actions cat-action-bar exam-thumb-action-bar">
            <button
              type="button"
              className="btn secondary thumb-nav-btn"
              disabled={index <= blockStart || busy}
              onClick={() => onNavigate(Math.max(blockStart, index - 1))}
            >
              <ChevronLeft size={16} /> <span>Sebelumnya</span>
            </button>

            <div className="thumb-center-actions">
              <button
                type="button"
                className={`btn amber thumb-flag-btn ${
                  flags[q.code] ? 'flagged-active' : ''
                }`}
                disabled={busy}
                onClick={() => onToggleFlag(q.code)}
              >
                <Flag size={15} />{' '}
                <span>{flags[q.code] ? 'Ragu Aktif' : 'Ragu-ragu'}</span>
              </button>

              <button
                type="button"
                className="btn secondary thumb-drawer-trigger mobile-only-drawer-btn"
                aria-label="Daftar Soal"
                onClick={() => setDrawerOpen(true)}
              >
                <LayoutGrid size={15} aria-hidden="true" />
                <span>Daftar Soal</span>
              </button>
            </div>

            {attempt.mode === 'learn' && saved ? (
              index < blockEnd ? (
                <button
                  type="button"
                  className="btn thumb-primary-btn"
                  disabled={busy}
                  onClick={() => onNavigate(index + 1)}
                >
                  <span>Selanjutnya</span> <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn gold thumb-primary-btn"
                  disabled={busy}
                  onClick={onConfirmFinish}
                >
                  <span>{hasNextBlock ? 'Lanjut Blok 2' : 'Kumpulkan'}</span>{' '}
                  <FileCheck2 size={16} />
                </button>
              )
            ) : canSubmitAnswer ? (
              <button
                type="button"
                className="btn thumb-primary-btn"
                disabled={!canSubmitAnswer}
                onClick={onSave}
              >
                <span>
                  {attempt.mode === 'learn'
                    ? 'Periksa jawaban'
                    : index === blockEnd
                      ? hasNextBlock
                        ? 'Simpan & Lanjut Blok 2'
                        : 'Simpan & Selesai'
                      : 'Simpan dan Lanjutkan'}
                </span>{' '}
                <ArrowRight size={16} />
              </button>
            ) : index < blockEnd ? (
              <button
                type="button"
                className="btn secondary thumb-primary-btn"
                disabled={busy}
                onClick={() => onNavigate(index + 1)}
              >
                <span>Selanjutnya</span> <ChevronRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                className="btn gold thumb-primary-btn"
                disabled={busy}
                onClick={onConfirmFinish}
              >
                <span>{hasNextBlock ? 'Lanjut Blok 2' : 'Kumpulkan'}</span>{' '}
                <FileCheck2 size={16} />
              </button>
            )}
          </div>
        </section>

        {/* E. PANEL NAVIGASI NOMOR SOAL DESKTOP SIDEBAR (>= 1024px) */}
        <aside
          className="navigator cat-navigator desktop-sticky-navigator"
          aria-label="Navigasi nomor soal"
        >
          <div className="nav-heading">
            <h2>Daftar Nomor Soal</h2>
            <span className="tabular-num">
              {answeredCount}/{totalQuestions} Terjawab
            </span>
          </div>
          <progress value={answeredCount} max={totalQuestions} />

          <div
            className="drawer-filter-tabs"
            role="tablist"
            aria-label="Filter daftar nomor soal"
          >
            <button
              type="button"
              role="tab"
              aria-selected={navFilter === 'all'}
              className={`filter-tab-btn tabular-num ${
                navFilter === 'all' ? 'active' : ''
              }`}
              onClick={() => setNavFilter('all')}
            >
              Semua ({totalQuestions})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={navFilter === 'unanswered'}
              className={`filter-tab-btn tabular-num ${
                navFilter === 'unanswered' ? 'active' : ''
              }`}
              onClick={() => setNavFilter('unanswered')}
            >
              Belum ({unansweredCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={navFilter === 'flagged'}
              className={`filter-tab-btn tabular-num ${
                navFilter === 'flagged' ? 'active' : ''
              }`}
              onClick={() => setNavFilter('flagged')}
            >
              Ragu-ragu ({flaggedCount})
            </button>
          </div>

          <div className="legend cat-legend compact-one-line-legend">
            <span>
              <i className="cat-box-green" /> Dijawab
            </span>
            <span>
              <i className="cat-box-yellow" /> Ragu-ragu
            </span>
            <span>
              <i className="cat-box-empty" /> Belum
            </span>
          </div>

          <div className="number-grid eye-comfort-number-grid">
            {filteredQuestions.map(({ item, i }) => {
              const ans = attempt.answers[item.code]?.option;
              const isFlagged = !!flags[item.code];
              const stateClass = isFlagged
                ? 'flagged cat-flagged'
                : ans
                  ? 'answered cat-answered'
                  : 'cat-unanswered';
              return (
                <button
                  key={item.code}
                  type="button"
                  aria-label={`Soal ${i + 1}${
                    ans ? `, terjawab (${ans})` : ', belum dijawab'
                  }${isFlagged ? ', ditandai ragu-ragu' : ''}`}
                  aria-current={i === index ? 'step' : undefined}
                  className={`${stateClass} ${
                    i === index ? 'current' : ''
                  } tabular-num`}
                  onClick={() => onNavigate(i)}
                >
                  <span className="num-label">{i + 1}</span>
                  {ans && <small className="ans-badge">{ans}</small>}
                  {isFlagged && <span className="flag-dot" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="btn secondary wide finish-sidebar-btn"
            disabled={busy}
            onClick={onConfirmFinish}
          >
            <FileCheck2 size={16} />{' '}
            {hasNextBlock
              ? 'Selesai Blok 1 & Lanjut Wawancara'
              : 'Selesai Ujian / Kumpulkan'}
          </button>

          {!attempt.is_local && onTakeover && (
            <button
              type="button"
              className="text-button"
              disabled={busy}
              onClick={onTakeover}
            >
              Ambil alih sesi di tab ini
            </button>
          )}
        </aside>
      </div>

      {/* E. MOBILE & TABLET BOTTOM SHEET DRAWER (< 1024px) */}
      {drawerOpen && (
        <div
          className="exam-sheet-overlay"
          role="presentation"
          onClick={() => setDrawerOpen(false)}
        >
          <section
            className="exam-bottom-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Daftar Nomor Soal"
            onClick={e => e.stopPropagation()}
          >
            <div className="sheet-drag-handle" aria-hidden="true" />
            <div className="sheet-header">
              <div>
                <h3>Daftar Nomor Soal</h3>
                <p className="tabular-num">
                  Terjawab {answeredCount} dari {totalQuestions} soal
                </p>
              </div>
              <button
                type="button"
                className="sheet-close-btn"
                aria-label="Tutup daftar soal"
                onClick={() => setDrawerOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div
              className="drawer-status-summary-grid tabular-num"
              data-testid="exam-drawer-status-summary"
            >
              <div className="drawer-status-tile is-answered">
                <i aria-hidden="true">
                  <Check size={12} strokeWidth={2.6} />
                </i>
                <span className="drawer-status-label">Sudah Dijawab</span>
                <strong>{answeredCount}</strong>
              </div>
              <div className="drawer-status-tile is-unanswered">
                <i aria-hidden="true">
                  <AlertTriangle size={12} strokeWidth={2.4} />
                </i>
                <span className="drawer-status-label">Belum Dijawab</span>
                <strong>{unansweredCount}</strong>
              </div>
              <div className="drawer-status-tile is-flagged">
                <i aria-hidden="true">
                  <HelpCircle size={12} strokeWidth={2.4} />
                </i>
                <span className="drawer-status-label">Ragu-ragu</span>
                <strong>{flaggedCount}</strong>
              </div>
            </div>

            <div
              className="drawer-filter-tabs"
              role="tablist"
              aria-label="Filter soal di drawer"
            >
              <button
                type="button"
                role="tab"
                aria-selected={navFilter === 'all'}
                className={`filter-tab-btn tabular-num ${
                  navFilter === 'all' ? 'active' : ''
                }`}
                onClick={() => setNavFilter('all')}
              >
                Semua ({totalQuestions})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={navFilter === 'unanswered'}
                className={`filter-tab-btn tabular-num ${
                  navFilter === 'unanswered' ? 'active' : ''
                }`}
                onClick={() => setNavFilter('unanswered')}
              >
                Belum ({unansweredCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={navFilter === 'flagged'}
                className={`filter-tab-btn tabular-num ${
                  navFilter === 'flagged' ? 'active' : ''
                }`}
                onClick={() => setNavFilter('flagged')}
              >
                Ragu-ragu ({flaggedCount})
              </button>
            </div>

            <div className="legend cat-legend compact-one-line-legend">
              <span>
                <i className="cat-box-green" /> Dijawab
              </span>
              <span>
                <i className="cat-box-yellow" /> Ragu-ragu
              </span>
              <span>
                <i className="cat-box-empty" /> Belum
              </span>
            </div>

            <div className="sheet-grid-scroll">
              {filteredQuestions.length === 0 ? (
                <p className="sheet-empty-filter">
                  Tidak ada nomor soal pada kategori filter ini.
                </p>
              ) : (
                <div className="number-grid eye-comfort-number-grid">
                  {filteredQuestions.map(({ item, i }) => {
                    const ans = attempt.answers[item.code]?.option;
                    const isFlagged = !!flags[item.code];
                    const stateClass = isFlagged
                      ? 'flagged cat-flagged'
                      : ans
                        ? 'answered cat-answered'
                        : 'cat-unanswered';
                    return (
                      <button
                        key={item.code}
                        type="button"
                        aria-label={`Pilih soal nomor ${i + 1}`}
                        className={`${stateClass} ${
                          i === index ? 'current' : ''
                        } tabular-num`}
                        onClick={() => {
                          onNavigate(i);
                          setDrawerOpen(false);
                        }}
                      >
                        <span className="num-label">{i + 1}</span>
                        {ans && <small className="ans-badge">{ans}</small>}
                        {isFlagged && (
                          <span className="flag-dot" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export function SscasnResultView({
  attempt,
  participant,
  onGoHome,
  onRetryPackage
}: {
  attempt: Attempt;
  participant: ParticipantProfile2027;
  onGoHome: () => void;
  onRetryPackage?: (pkgId: string) => void;
}) {
  const res = attempt.result;
  if (!res) return null;

  const isPppk =
    res.ranking_mode === true ||
    isPppkTrack(res.exam_track || attempt.exam_track, attempt.package_id);
  const cpnsFormation = normalizeCpnsFormation(
    res.cpns_formation || attempt.cpns_formation
  );
  const cpnsRule = CPNS_FORMATION_RULES[cpnsFormation];
  const subMax = res.subtest_max || {};

  const teknisScore = res.TEKNIS ?? res.TWK + res.TIU;
  const mansosScore = (res.MANAJERIAL ?? 0) + (res.SOSIOKULTURAL ?? 0);
  const wawancaraScore = res.WAWANCARA ?? 0;

  const teknisMax = subMax.TEKNIS ?? (res.counts.TEKNIS || 0) * 5;
  const mansosMax =
    (subMax.MANAJERIAL ?? (res.counts.MANAJERIAL || 0) * 4) +
    (subMax.SOSIOKULTURAL ?? (res.counts.SOSIOKULTURAL || 0) * 4);
  const wawancaraMax = subMax.WAWANCARA ?? (res.counts.WAWANCARA || 0) * 4;
  const isGuruSjt =
    (res.pppk_teknis_mode || attempt.pppk_teknis_mode) === 'GURU_SJT_1_5';

  // Build Passing Grade / Ranking comparison rows
  const subtestRows: {
    code: string;
    name: string;
    score: number;
    max: number;
    pg: number | null;
    rule: string;
  }[] = isPppk
    ? [
        {
          code: 'TEKNIS',
          name: 'Kompetensi Teknis Jabatan',
          score: teknisScore,
          max: teknisMax,
          pg: null,
          rule: isGuruSjt
            ? 'SJT Guru Instansi Daerah · Gradasi 1–5 · Kosong 0'
            : 'Benar +5 · Salah / Kosong 0'
        },
        {
          code: 'MANSOS',
          name: 'Kompetensi Manajerial & Sosiokultural',
          score: mansosScore,
          max: mansosMax,
          pg: null,
          rule: '4 Opsi (A–D) · Gradasi Bobot 1–4 · Kosong 0'
        },
        {
          code: 'WAWANCARA',
          name: 'Wawancara Berbasis Komputer (Blok 2)',
          score: wawancaraScore,
          max: wawancaraMax,
          pg: null,
          rule: '4 Opsi (A–D) · Gradasi Bobot 1–4 · Kosong 0'
        }
      ]
    : [
        {
          code: 'TWK',
          name: 'Tes Wawasan Kebangsaan (TWK)',
          score: res.TWK,
          max: subMax.TWK ?? (res.counts.TWK || 0) * 5,
          pg: attempt.official_format ? cpnsRule.twkMin : null,
          rule: 'Benar +5 · Salah / Kosong 0'
        },
        {
          code: 'TIU',
          name: 'Tes Intelegensi Umum (TIU)',
          score: res.TIU,
          max: subMax.TIU ?? (res.counts.TIU || 0) * 5,
          pg: attempt.official_format ? cpnsRule.tiuMin : null,
          rule: 'Benar +5 · Salah / Kosong 0'
        },
        {
          code: 'TKP',
          name: 'Tes Karakteristik Pribadi (TKP)',
          score: res.TKP,
          max: subMax.TKP ?? (res.counts.TKP || 0) * 5,
          pg: attempt.official_format ? cpnsRule.tkpMin : null,
          rule: 'Skala Gradasi 1–5 · Kosong 0'
        },
        ...(attempt.official_format && cpnsRule.cumulativeMin !== null
          ? [
              {
                code: 'KUMULATIF',
                name: `Nilai Kumulatif SKD (${cpnsRule.shortLabel})`,
                score: res.total,
                max: res.maximum,
                pg: cpnsRule.cumulativeMin,
                rule: 'Total TWK + TIU + TKP (Formasi Khusus)'
              }
            ]
          : [])
      ];

  const statCards = isPppk
    ? [
        {
          label: 'TEKNIS',
          score: teknisScore,
          max: teknisMax,
          note: isGuruSjt
            ? 'SJT Guru · Bobot 1–5'
            : 'Benar +5 · salah/kosong 0'
        },
        {
          label: 'MANSOS',
          score: mansosScore,
          max: mansosMax,
          note: '4 opsi · skala 1–4 · kosong 0'
        },
        {
          label: 'WAWANCARA',
          score: wawancaraScore,
          max: wawancaraMax,
          note: 'Blok 2 (10m) · skala 1–4'
        }
      ]
    : (['TWK', 'TIU', 'TKP'] as const).map(c => ({
        label: c,
        score: res[c],
        max: subMax[c] ?? (res.counts[c] || 0) * 5,
        note:
          c === 'TKP'
            ? 'Skala gradasi 1–5 · kosong 0'
            : 'Benar +5 · salah/kosong 0'
      }));

  return (
    <div className="cat-result-wrapper">
      <div className="page-title">
        <div>
          <span className="eyebrow">
            REKAPITULASI HASIL CAT BKN 2025–2027 ·{' '}
            {isPppk ? 'SELEKSI KOMPETENSI PPPK' : cpnsRule.shortLabel.toUpperCase()}
          </span>
          <h1>Kenali hasil, lanjutkan belajar.</h1>
          <p>
            {attempt.title} ·{' '}
            {attempt.status === 'expired'
              ? 'Waktu sesi telah habis'
              : 'Sesi selesai'}
          </p>
        </div>
        <div className="result-top-actions">
          {attempt.package_id && onRetryPackage && (
            <button
              className="btn"
              onClick={() => onRetryPackage(attempt.package_id!)}
            >
              Tryout Ulang Paket Ini
            </button>
          )}
          <button className="btn secondary" onClick={onGoHome}>
            Kembali ke beranda
          </button>
        </div>
      </div>

      {/* Kartu Live Score & Status Ambang Batas / Pemeringkatan Resmi */}
      <section className="result-hero">
        <div>
          <span className="hero-label">SKOR TOTAL CAT</span>
          <h2 className="tabular-num">
            {res.total}
            <small> / {res.maximum}</small>
          </h2>
          <p className="tabular-num">
            {res.answered} dari {res.count} soal dijawab (
            {res.maximum > 0 ? Math.round((res.total / res.maximum) * 100) : 0}%
            capaian skor)
          </p>
        </div>
        <div>
          <div className="cat-verdict-pill">
            {isPppk ? (
              <span className="verdict-badge neutral">
                <Award size={18} /> PEMERINGKATAN (RANKING TERBAIK)
              </span>
            ) : res.passed === true ? (
              <span className="verdict-badge pass">
                <CheckCircle2 size={18} /> LULUS AMBANG BATAS (PASSING GRADE)
              </span>
            ) : res.passed === false ? (
              <span className="verdict-badge fail">
                <AlertTriangle size={18} /> BELUM MEMENUHI AMBANG BATAS
              </span>
            ) : (
              <span className="verdict-badge neutral">
                <Award size={18} /> SESI LATIHAN FOKUS MATERI
              </span>
            )}
          </div>
          <h3>
            {isPppk
              ? 'Skor PPPK masuk pemeringkatan terbaik formasi'
              : attempt.official_format
                ? res.passed
                  ? `Memenuhi ambang batas ${cpnsRule.shortLabel}`
                  : `Belum memenuhi syarat ${cpnsRule.shortLabel}`
                : 'Setiap latihan menambah pemahaman.'}
          </h3>
          <p>
            {isPppk
              ? res.pg_summary || PPPK_OFFICIAL_BLUEPRINT.rankingPolicy
              : attempt.official_format
                ? `${cpnsRule.label}: ${cpnsRule.ruleSummary}. Hasil tryout ini merupakan evaluasi persiapan CAT BKN.`
                : 'Paket latihan khusus tidak dinilai memakai ambang batas resmi.'}
          </p>
        </div>
      </section>

      {/* Statistik 3 Kartu Subtes dengan Progress Bar Halus */}
      <section className="stats">
        {statCards.map(card => {
          const pct =
            card.max > 0
              ? Math.min(100, Math.round((card.score / card.max) * 100))
              : 0;
          return (
            <article className="stat" key={card.label}>
              <span className="stat-icon">
                <Target />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <span className="stat-label">{card.label}</span>
                <strong className="tabular-num">
                  {card.score} / {card.max}
                </strong>
                <div className="result-subtest-meter" aria-hidden="true">
                  <span style={{ width: `${pct}%` }} />
                </div>
                <small>{card.note}</small>
              </div>
            </article>
          );
        })}
      </section>

      {/* Tabel Resmi Perbandingan Nilai Peserta vs Ambang Batas / Pemeringkatan CAT BKN */}
      <section className="question-card cat-scorecard">
        <div className="scorecard-head">
          <div>
            <span className="eyebrow">SERTIFIKAT SIMULASI CAT BKN 2025–2027</span>
            <h3>
              {isPppk
                ? 'Rincian Nilai Subtes & Evaluasi Pemeringkatan PPPK'
                : `Rincian Nilai Subtes & Evaluasi Passing Grade (${cpnsRule.shortLabel})`}
            </h3>
          </div>
          <div className="scorecard-participant">
            <UserCheck size={16} />
            <span>
              {participant.fullName} · <b>{participant.participantNumber}</b>
            </span>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Subtes Seleksi</th>
                <th>Skor Anda</th>
                <th>{isPppk ? 'Sistem Kelulusan' : 'Ambang Batas (PG)'}</th>
                <th>Skor Maksimum</th>
                <th>Kaidah Penilaian</th>
                <th>Status Subtes</th>
              </tr>
            </thead>
            <tbody>
              {subtestRows.map(row => {
                const activeSub = row.max > 0;
                const hasPg = !isPppk && row.pg !== null;
                const subPassed = activeSub && hasPg && row.score >= (row.pg ?? 0);
                return (
                  <tr key={row.code}>
                    <td>
                      <b>{row.name}</b>
                    </td>
                    <td>
                      <strong className="tabular-score">{row.score}</strong>
                    </td>
                    <td className="tabular-num">
                      {isPppk
                        ? 'Pemeringkatan'
                        : hasPg
                          ? `≥ ${row.pg}`
                          : 'Tanpa PG Khusus'}
                    </td>
                    <td className="tabular-num">{row.max}</td>
                    <td>{row.rule}</td>
                    <td>
                      {!activeSub ? (
                        <span className="pill">Tidak Diujikan</span>
                      ) : hasPg ? (
                        <span
                          className={`pill ${subPassed ? 'pg-pass' : 'pg-fail'}`}
                        >
                          {subPassed ? 'MEMENUHI PG' : 'DI BAWAH PG'}
                        </span>
                      ) : (
                        <span className="pill tabular-num">
                          {Math.round((row.score / row.max) * 100)}% Capaian
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <h2 className="review-title">Pelajari kembali jawaban Anda</h2>
      <div className="review-list">
        {attempt.questions.map((item, i) => {
          const pickedOpt = attempt.answers[item.code]?.option || '';
          const optScore =
            item.options.find(o => o.id === pickedOpt)?.score ?? 0;
          const qMax = getQuestionMaxScore(item);
          return (
            <details key={item.code}>
              <summary>
                <span className="tabular-num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <b>
                    {item.subTrack || item.category} · {item.topic}{' '}
                    {item.regulationRef ? `(${item.regulationRef})` : ''}
                  </b>
                  <p>{item.stem}</p>
                </div>
                <span
                  className={`pill tabular-num ${
                    !pickedOpt
                      ? 'pg-fail'
                      : optScore === qMax
                        ? 'pg-pass'
                        : ''
                  }`}
                >
                  {pickedOpt
                    ? `Dijawab (${pickedOpt} · +${optScore}/${qMax})`
                    : 'Kosong (0)'}
                </span>
              </summary>
              <div className="review-body">
                <SscasnQuestionBody
                  q={item}
                  picked={pickedOpt}
                  disabled
                  reviewMode
                  onPick={() => {}}
                />
                <SscasnExplanation q={item} picked={pickedOpt} />
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
