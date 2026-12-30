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
  ChevronsRight,
  Clock3,
  FileCheck2,
  Flag,
  HelpCircle,
  LayoutGrid,
  List,
  Lock,
  Save,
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
import {
  RichOptionVisualPreview,
  RichStemAndStimulus,
  RichTextBlock,
  hasRichOptionVisuals,
  resolveOptionVisual
} from './RichQuestionRenderer';
import QuestionCountdownBar, {
  getTimerTier,
  resolveTryoutTotalDurationSeconds
} from './QuestionCountdownBar';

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
  const useRichOptions = hasRichOptionVisuals(q.options, q.richContent);
  const hasRichContent = Boolean(q.richContent);

  return (
    <fieldset
      className={`question-field eye-comfort-field scale-${textScale}`}
      data-text-scale={textScale}
    >
      {hasRichContent ? (
        <RichStemAndStimulus
          stem={q.stem}
          richContent={q.richContent}
          legacyVisual={q.visual}
          imageUrl={q.imageUrl}
          imageAlt={q.imageAlt}
          code={q.code}
          asLegend
          stemClassName="eye-comfort-stem"
        />
      ) : (
        <>
          <legend className="eye-comfort-stem">{q.stem}</legend>
          {q.imageUrl && (
            <figure className="figural-image-frame" data-testid="figural-image-frame">
              <img
                src={q.imageUrl}
                alt={q.imageAlt || `Diagram figural ${q.code}`}
                className="figural-image-asset"
                loading="lazy"
                decoding="async"
              />
            </figure>
          )}
          {q.visual && <FiguralDiagram visual={q.visual} />}
        </>
      )}
      <div
        className={`options eye-comfort-options ${
          useRichOptions ? 'rich-opt-grid' : ''
        }`.trim()}
      >
        {q.options.map(o => {
          const isSelected = picked === o.id;
          const isBestOption = (o.score ?? -1) === maxScore;
          const resolvedVisual = resolveOptionVisual(o, q.richContent);
          const hasLegacyTileOnly = Boolean(o.visualTile && !o.visual && !q.richContent?.option_visuals?.[o.id.toUpperCase()]);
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
                resolvedVisual ? 'opt-has-visual' : ''
              } ${useRichOptions ? 'rich-opt-card' : ''} ${
                isSelected ? 'selected' : ''
              } ${disabled ? 'locked' : ''} ${reviewClass}`.trim()}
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
              {resolvedVisual && (
                hasLegacyTileOnly && o.visualTile ? (
                  <span className="opt-visual-preview">
                    <FiguralTileSvg
                      tile={o.visualTile}
                      size={58}
                      label={`Gambar opsi ${o.id}`}
                    />
                  </span>
                ) : (
                  <RichOptionVisualPreview
                    visual={resolvedVisual}
                    alt={`Gambar opsi ${o.id}: ${o.text || ''}`.trim()}
                  />
                )
              )}
              <span className="option-text-body">
                {hasRichContent ? <RichTextBlock text={o.text} inline /> : o.text}
              </span>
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
  onSave: (options?: { openConfirmAfterSave?: boolean }) => void | Promise<void>;
  onConfirmFinish: () => void;
  onTakeover?: () => void;
};

export function getSubtestDisplayMeta(rawKey?: string): {
  title: string;
  label: string;
} {
  const key = (rawKey || '').trim().toUpperCase();
  switch (key) {
    case 'TWK':
      return {
        title: 'Tes Wawasan Kebangsaan',
        label: 'Tes Wawasan Kebangsaan (TWK)'
      };
    case 'TIU':
      return {
        title: 'Tes Intelegensi Umum',
        label: 'Tes Intelegensi Umum (TIU)'
      };
    case 'TKP':
      return {
        title: 'Tes Karakteristik Pribadi',
        label: 'Tes Karakteristik Pribadi (TKP)'
      };
    case 'TEKNIS':
      return { title: 'Kompetensi Teknis', label: 'Kompetensi Teknis' };
    case 'MANAJERIAL':
      return { title: 'Kompetensi Manajerial', label: 'Kompetensi Manajerial' };
    case 'SOSIOKULTURAL':
      return {
        title: 'Kompetensi Sosiokultural',
        label: 'Kompetensi Sosiokultural'
      };
    case 'WAWANCARA':
      return { title: 'Wawancara', label: 'Wawancara Berbasis Komputer' };
    default: {
      const pretty = key ? key.replace(/_/g, ' ') : 'Materi Ujian';
      return { title: pretty, label: pretty };
    }
  }
}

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
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);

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
  const unansweredCount = Math.max(0, totalQuestions - answeredCount);
  const canSubmitAnswer =
    !!picked &&
    !busy &&
    (attempt.mode === 'exam' || attempt.is_local || online) &&
    seconds > 0;
  const optionLocked =
    busy || seconds === 0 || (attempt.mode === 'learn' && !!saved);
  const optionIds = q.options.map(o => o.id.toUpperCase());

  // Group contiguous subtests inside the active block for < Subtest > switcher
  const subtestGroups: {
    key: string;
    label: string;
    startIndex: number;
    endIndex: number;
    items: { item: Question; i: number }[];
  }[] = [];
  blockQuestionsWithIndex.forEach(entry => {
    const key = (entry.item.subTrack || entry.item.category || 'SOAL').toUpperCase();
    const last = subtestGroups[subtestGroups.length - 1];
    if (!last || last.key !== key) {
      subtestGroups.push({
        key,
        label: getSubtestDisplayMeta(key).label,
        startIndex: entry.i,
        endIndex: entry.i,
        items: [entry]
      });
    } else {
      last.endIndex = entry.i;
      last.items.push(entry);
    }
  });

  // Sync viewed subtest group whenever current question index changes
  useEffect(() => {
    const found = subtestGroups.findIndex(
      g => index >= g.startIndex && index <= g.endIndex
    );
    if (found >= 0) {
      setActiveGroupIdx(found);
    }
  }, [index, subtestGroups.length]);

  const safeGroupIdx = Math.min(
    Math.max(0, activeGroupIdx),
    Math.max(0, subtestGroups.length - 1)
  );
  const currentGroup = subtestGroups[safeGroupIdx] || {
    key: q.subTrack || q.category,
    label: getSubtestDisplayMeta(q.subTrack || q.category).label,
    startIndex: blockStart,
    endIndex: blockEnd,
    items: blockQuestionsWithIndex
  };

  // Keyboard shortcuts for desktop convenience (A-E to pick, R to flag, Esc to close modal)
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

  const totalDurationSeconds = resolveTryoutTotalDurationSeconds(attempt, seconds);
  const overallTimerPct = Math.max(
    0,
    Math.min(100, (Math.max(0, seconds) / Math.max(1, totalDurationSeconds)) * 100)
  );
  const topbarTier = getTimerTier(overallTimerPct, seconds, totalDurationSeconds);
  const timerTierClass =
    topbarTier === 'critical'
      ? 'timer-critical'
      : topbarTier === 'warning'
        ? 'timer-warning'
        : 'timer-normal';

  const currentSubtestMeta = getSubtestDisplayMeta(q.subTrack || q.category);
  const avatarInitial = (participant.fullName || 'P').trim().slice(0, 1).toUpperCase();
  const formattedClock = clockHMS(seconds).replace(/:/g, ' : ');
  const isFlaggedCurrent = Boolean(flags[q.code]);

  const isLastInBlock = index >= blockEnd;

  const handlePrimaryClick = () => {
    if (attempt.mode === 'learn' && saved) {
      if (!isLastInBlock) {
        onNavigate(index + 1);
      } else {
        onConfirmFinish();
      }
      return;
    }
    if (attempt.mode === 'exam' && isLastInBlock && saved && !dirty) {
      onConfirmFinish();
      return;
    }
    if (canSubmitAnswer) {
      onSave(
        attempt.mode === 'exam' && isLastInBlock
          ? { openConfirmAfterSave: true }
          : undefined
      );
      return;
    }
    if (!isLastInBlock && !picked) {
      onNavigate(index + 1);
      return;
    }
    if (isLastInBlock) {
      onConfirmFinish();
    }
  };

  const primaryLabel =
    attempt.mode === 'learn' && saved
      ? !isLastInBlock
        ? 'Selanjutnya'
        : hasNextBlock
          ? 'Lanjut Blok 2'
          : 'Selesai'
      : attempt.mode === 'learn'
        ? 'Periksa Jawaban'
        : isLastInBlock
          ? hasNextBlock
            ? 'Simpan & Lanjut Blok 2'
            : 'Simpan & Kumpulkan'
          : 'Simpan & Lanjutkan';

  const renderGridButtons = (
    items: { item: Question; i: number }[],
    closeOnSelect: boolean
  ) => (
    <div className="clean-num-grid" role="grid" aria-label="Daftar nomor soal">
      {items.map(({ item, i }) => {
        const ans = attempt.answers[item.code]?.option;
        const isFlagged = Boolean(flags[item.code]);
        const isCurrent = i === index;
        const statusCls = isCurrent
          ? 'is-active'
          : ans
            ? 'is-answered'
            : 'is-unanswered';
        return (
          <button
            key={item.code}
            type="button"
            aria-label={`Soal ${i + 1}${ans ? `, terjawab (${ans})` : ', belum dijawab'}${isFlagged ? ', ditandai ragu-ragu' : ''}`}
            aria-current={isCurrent ? 'step' : undefined}
            className={`clean-num-btn tabular-num ${statusCls}${isFlagged ? ' is-flagged' : ''}`}
            onClick={() => {
              onNavigate(i);
              if (closeOnSelect) setDrawerOpen(false);
            }}
          >
            {i + 1}
          </button>
        );
      })}
    </div>
  );

  // Silence unused props lint while preserving contract compatibility
  void online;
  void syncStatus;
  void telemetryNotice;

  return (
    <div
      className={`clean-cat-room cat-exam-wrapper eye-comfort-exam-room scale-${activeScale}`}
      data-testid="cat-exam-room"
    >
      {/* A. ULTRA-CLEAN WHITE TOPBAR: Brand | Soal | Timer | Avatar */}
      <header className="clean-cat-topbar" aria-label="Bar Utama Tryout CAT">
        <div className="clean-cat-topbar-inner">
          <span className="clean-cat-brand">
            CAT <span>Siap ASN</span>
          </span>

          <button
            type="button"
            className="clean-soal-pill-btn"
            data-testid="exam-soal-modal-trigger"
            aria-label="Buka daftar soal"
            onClick={() => setDrawerOpen(true)}
          >
            <LayoutGrid size={15} strokeWidth={2.2} aria-hidden="true" />
            <span>Soal</span>
          </button>

          <div
            className={`clean-timer-pill tabular-num ${timerTierClass}`}
            data-testid="exam-timer-pill"
            role="timer"
            aria-label="Sisa waktu ujian"
          >
            <strong>{formattedClock}</strong>
          </div>

          <button
            type="button"
            className="clean-avatar-btn"
            title={`${participant.fullName || 'Peserta'} — Pengaturan soal`}
            aria-label="Buka ringkasan dan pengaturan soal"
            onClick={() => setDrawerOpen(true)}
          >
            {avatarInitial}
          </button>
        </div>
        {/* Balok waktu menyusut halus tepat di bawah bar atas pada semua tryout */}
        <div
          className="clean-topbar-timer-track"
          aria-hidden="true"
        >
          <div
            className={`clean-topbar-timer-fill is-${topbarTier}`}
            style={{ width: `${overallTimerPct.toFixed(2)}%` }}
          />
        </div>
      </header>

      {/* B. CENTERED WORKSPACE: QUESTION CARD + DAFTAR SOAL */}
      <main className="clean-cat-main">
        <section className="clean-question-card" aria-label="Panel soal ujian">
          <h2 className="clean-subtest-heading">{currentSubtestMeta.title}</h2>

          <div className="clean-qno-row">
            <strong className="clean-qno-label tabular-num">
              Soal No. {blockQuestionNumber}
            </strong>
            {isFlaggedCurrent && (
              <span className="clean-flagged-tag">Ragu-ragu</span>
            )}
          </div>

          <QuestionCountdownBar
            questionKey={`${attempt.id}:${index}:${q.code}`}
            category={q.subTrack || q.category}
            paused={Boolean(saved && attempt.mode === 'learn')}
            fallbackSeconds={Math.max(
              30,
              Math.min(
                120,
                Math.round(
                  totalDurationSeconds /
                    Math.max(1, blockQuestionsWithIndex.length)
                )
              )
            )}
          />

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

          {dirty && !busy && (
            <p className="clean-save-hint" aria-live="polite">
              Pilihan belum tersimpan. Tekan &ldquo;{primaryLabel}&rdquo;.
            </p>
          )}

          <div className="clean-primary-actions">
            <button
              type="button"
              className="clean-btn-save"
              disabled={busy || (attempt.mode === 'learn' && !saved && !picked)}
              onClick={handlePrimaryClick}
            >
              <Save size={16} aria-hidden="true" />
              <span>{primaryLabel}</span>
            </button>

            <button
              type="button"
              className="clean-btn-skip"
              disabled={busy || index >= blockEnd}
              onClick={() => {
                if (index < blockEnd) {
                  onNavigate(index + 1);
                }
              }}
            >
              <span>Lewatkan</span>
              <ChevronsRight size={16} aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* COMPACT BELOW-CARD DAFTAR SOAL */}
        <section
          className="clean-daftar-card"
          aria-label="Navigasi daftar nomor soal"
        >
          <div className="clean-daftar-head">
            <button
              type="button"
              className="clean-group-arrow"
              aria-label="Kelompok soal sebelumnya"
              disabled={safeGroupIdx <= 0}
              onClick={() => setActiveGroupIdx(i => Math.max(0, i - 1))}
            >
              <ChevronLeft size={20} />
            </button>
            <div className="clean-daftar-title-wrap">
              <h3>Daftar Soal</h3>
              {subtestGroups.length > 1 && (
                <small className="tabular-num">
                  {currentGroup.key} ({currentGroup.startIndex - blockStart + 1} -{' '}
                  {currentGroup.endIndex - blockStart + 1})
                </small>
              )}
            </div>
            <button
              type="button"
              className="clean-group-arrow"
              aria-label="Kelompok soal berikutnya"
              disabled={safeGroupIdx >= subtestGroups.length - 1}
              onClick={() =>
                setActiveGroupIdx(i => Math.min(subtestGroups.length - 1, i + 1))
              }
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {renderGridButtons(currentGroup.items, false)}

          <div className="clean-legend-row" aria-label="Keterangan warna nomor soal">
            <span>
              <i className="clean-dot is-answered" aria-hidden="true" />
              Dijawab
            </span>
            <span>
              <i className="clean-dot is-unanswered" aria-hidden="true" />
              Belum
            </span>
            <span>
              <i className="clean-dot is-active" aria-hidden="true" />
              Aktif
            </span>
          </div>

          <div className="clean-finish-wrap">
            <button
              type="button"
              className="clean-btn-finish"
              disabled={busy}
              onClick={onConfirmFinish}
            >
              {hasNextBlock ? 'LANJUT BLOK 2' : 'SELESAI'}
            </button>
          </div>
        </section>
      </main>

      {/* C. SOAL POPUP MODAL (MATCHES REFERENCE IMAGE 1450acbe.png) */}
      {drawerOpen && (
        <div
          className="clean-soal-overlay"
          role="presentation"
          onClick={() => setDrawerOpen(false)}
        >
          <section
            className="clean-soal-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Daftar Soal dan Ringkasan Tryout"
            data-testid="exam-soal-modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="clean-modal-close"
              aria-label="Tutup daftar soal"
              onClick={() => setDrawerOpen(false)}
            >
              <X size={20} />
            </button>

            <div className="clean-modal-header-card">
              <h3>{attempt.title}</h3>
              <p>
                <UserCheck size={14} aria-hidden="true" />
                <span>{participant.fullName || 'Peserta CAT Siap ASN'}</span>
              </p>
            </div>

            <div
              className="clean-modal-stats-row tabular-num"
              data-testid="exam-drawer-status-summary"
            >
              <div className="clean-stat-box is-total">
                <span>TOTAL</span>
                <strong>{totalQuestions}</strong>
              </div>
              <div className="clean-stat-box is-answered">
                <span>DIJAWAB</span>
                <strong>{answeredCount}</strong>
              </div>
              <div className="clean-stat-box is-unanswered">
                <span>BELUM</span>
                <strong>{unansweredCount}</strong>
              </div>
            </div>

            <div className="clean-modal-grid-card">
              <div className="clean-modal-subtest-nav">
                <button
                  type="button"
                  className="clean-subtest-box-arrow"
                  aria-label="Subtes sebelumnya"
                  disabled={safeGroupIdx <= 0}
                  onClick={() => setActiveGroupIdx(i => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={18} />
                </button>
                <div className="clean-modal-subtest-title">
                  <strong>{currentGroup.label}</strong>
                  <span className="tabular-num">
                    Soal {currentGroup.startIndex - blockStart + 1} -{' '}
                    {currentGroup.endIndex - blockStart + 1}
                  </span>
                </div>
                <button
                  type="button"
                  className="clean-subtest-box-arrow"
                  aria-label="Subtes berikutnya"
                  disabled={safeGroupIdx >= subtestGroups.length - 1}
                  onClick={() =>
                    setActiveGroupIdx(i =>
                      Math.min(subtestGroups.length - 1, i + 1)
                    )
                  }
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {renderGridButtons(currentGroup.items, true)}

              <div className="clean-legend-row">
                <span>
                  <i className="clean-dot is-answered" aria-hidden="true" />
                  Dijawab
                </span>
                <span>
                  <i className="clean-dot is-unanswered" aria-hidden="true" />
                  Belum
                </span>
                <span>
                  <i className="clean-dot is-active" aria-hidden="true" />
                  Aktif
                </span>
              </div>
            </div>

            <div className="clean-modal-utility-row">
              <button
                type="button"
                className={`clean-util-chip ${isFlaggedCurrent ? 'is-flagged' : ''}`}
                disabled={busy}
                onClick={() => onToggleFlag(q.code)}
              >
                <Flag size={13} aria-hidden="true" />
                <span>{isFlaggedCurrent ? 'Ragu Aktif' : 'Tandai Ragu'}</span>
              </button>

              <div
                className="clean-util-scale"
                role="group"
                aria-label="Ukuran teks soal"
              >
                <button
                  type="button"
                  disabled={activeScale === 'normal'}
                  onClick={() => updateScale('down')}
                  aria-label="Perkecil ukuran teks"
                >
                  A-
                </button>
                <button
                  type="button"
                  disabled={activeScale === 'large'}
                  onClick={() => updateScale('up')}
                  aria-label="Perbesar ukuran teks"
                >
                  A+
                </button>
              </div>

              {!attempt.is_local && onTakeover && (
                <button
                  type="button"
                  className="clean-util-chip"
                  disabled={busy}
                  onClick={onTakeover}
                >
                  <Lock size={13} aria-hidden="true" />
                  <span>Ambil alih</span>
                </button>
              )}
            </div>

            <div className="clean-modal-footer-btns">
              <button
                type="button"
                className="clean-modal-btn-close"
                onClick={() => setDrawerOpen(false)}
              >
                Tutup
              </button>
              <button
                type="button"
                className="clean-modal-btn-finish"
                disabled={busy}
                onClick={() => {
                  setDrawerOpen(false);
                  onConfirmFinish();
                }}
              >
                {hasNextBlock ? 'Lanjut Blok 2' : 'Selesai Tryout'}
              </button>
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
