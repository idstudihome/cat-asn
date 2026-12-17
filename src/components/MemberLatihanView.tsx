import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  HelpCircle,
  LayoutGrid,
  Loader2,
  Pause,
  RotateCcw,
  Shuffle,
  Volume2,
  X,
  Zap
} from 'lucide-react';
import {
  buildPracticalAudioScript,
  getOrderedPracticeQuestions,
  getPackagePracticeMeta
} from '../data/memberPracticeBanks';
import { matchesLatihanSourceFilter } from '../data/frRecallCpns2025Bank';
import { subscribeQuestionsUpdated } from '../engine/localCatStorage';
import {
  checkServerTtsConfigured,
  fetchGeminiTtsAudio,
  pauseBrowserSpeech,
  resumeBrowserSpeech,
  speakIndonesianBrowser,
  stopBrowserSpeech,
  warmBrowserVoices
} from '../engine/ttsAudioClient';
import type { Question, SalesPackage2027 } from '../types';
import type { ExamTextScale, NavFilterTab } from './SscasnExamView';
import { FiguralDiagram, FiguralTileSvg } from './FiguralDiagram';

const PRACTICE_PROGRESS_PREFIX = 'cat_siap_asn_practice_progress_v1:';

export interface PracticeProgressRecord {
  schemaVersion: 1 | 2;
  packageId: string;
  packageTitle: string;
  scores: Record<string, number>;
  choices: Record<string, string>;
  flags: Record<string, boolean>;
  questionOrder?: string[];
  lastQuestionCode?: string;
  lastQuestionIndex?: number;
  bookmarkCode?: string;
  subtestFilter?: string;
  updatedAt: string;
}

export function loadPracticeProgress(
  packageId: string
): PracticeProgressRecord | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(
      `${PRACTICE_PROGRESS_PREFIX}${packageId}`
    );
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PracticeProgressRecord>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      schemaVersion: 2,
      packageId,
      packageTitle:
        typeof parsed.packageTitle === 'string' ? parsed.packageTitle : '',
      scores:
        parsed.scores && typeof parsed.scores === 'object'
          ? (parsed.scores as Record<string, number>)
          : {},
      choices:
        parsed.choices && typeof parsed.choices === 'object'
          ? (parsed.choices as Record<string, string>)
          : {},
      flags:
        parsed.flags && typeof parsed.flags === 'object'
          ? (parsed.flags as Record<string, boolean>)
          : {},
      questionOrder: Array.isArray(parsed.questionOrder)
        ? parsed.questionOrder.filter((c): c is string => typeof c === 'string')
        : undefined,
      lastQuestionCode:
        typeof parsed.lastQuestionCode === 'string'
          ? parsed.lastQuestionCode
          : undefined,
      lastQuestionIndex:
        typeof parsed.lastQuestionIndex === 'number' &&
        Number.isFinite(parsed.lastQuestionIndex)
          ? Math.max(0, Math.floor(parsed.lastQuestionIndex))
          : undefined,
      bookmarkCode:
        typeof parsed.bookmarkCode === 'string' ? parsed.bookmarkCode : undefined,
      subtestFilter:
        typeof parsed.subtestFilter === 'string' && parsed.subtestFilter
          ? parsed.subtestFilter
          : 'ALL',
      updatedAt:
        typeof parsed.updatedAt === 'string'
          ? parsed.updatedAt
          : new Date().toISOString()
    };
  } catch {
    return null;
  }
}

function reconstructQuestionsWithSavedOrder(
  freshPool: Question[],
  savedOrder?: string[]
): Question[] {
  if (!savedOrder || savedOrder.length === 0) return freshPool;
  const byCode = new Map(freshPool.map(q => [q.code, q]));
  const ordered: Question[] = [];
  const seen = new Set<string>();

  for (const code of savedOrder) {
    const hit = byCode.get(code);
    if (hit && !seen.has(hit.code)) {
      ordered.push(hit);
      seen.add(hit.code);
    }
  }
  // Soal baru yang ditambahkan Admin atau bank terbaru otomatis ikut masuk di akhir urutan
  for (const item of freshPool) {
    if (!seen.has(item.code)) {
      ordered.push(item);
      seen.add(item.code);
    }
  }
  return ordered;
}

export function savePracticeProgress(record: PracticeProgressRecord): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      `${PRACTICE_PROGRESS_PREFIX}${record.packageId}`,
      JSON.stringify(record)
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function clearPracticeProgress(packageId: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(`${PRACTICE_PROGRESS_PREFIX}${packageId}`);
  } catch {
    // Ignore
  }
}

type Props = {
  orderedPackage: SalesPackage2027;
  allSalesPackages: SalesPackage2027[];
  isAdmin: boolean;
  textScale: ExamTextScale;
  onStepTextScale: (dir: -1 | 1) => void;
  onProgressChanged?: () => void;
};

export default function MemberLatihanView({
  orderedPackage,
  allSalesPackages,
  isAdmin,
  textScale,
  onStepTextScale,
  onProgressChanged
}: Props) {
  const [selectedPkgId, setSelectedPkgId] = useState(orderedPackage.id);
  const activeSalesPkg = useMemo(() => {
    if (!isAdmin) return orderedPackage;
    return (
      allSalesPackages.find(p => p.id === selectedPkgId) || orderedPackage
    );
  }, [allSalesPackages, isAdmin, orderedPackage, selectedPkgId]);

  const meta = useMemo(
    () => getPackagePracticeMeta(activeSalesPkg),
    [activeSalesPkg]
  );

  const [bankVersion, setBankVersion] = useState(0);

  // Full unshuffled base bank for subtest list (updates automatically when Admin adds Latihan questions)
  const fullPackageBank = useMemo(
    () => getOrderedPracticeQuestions(activeSalesPkg.id, { shuffle: false }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeSalesPkg.id, bankVersion]
  );

  const availableSubtests = useMemo(() => {
    const set = new Set<string>();
    fullPackageBank.forEach(q => set.add(q.subTrack || q.category));
    return ['ALL', ...Array.from(set)];
  }, [fullPackageBank]);

  const initialSaved = useMemo(
    () => loadPracticeProgress(activeSalesPkg.id),
    [activeSalesPkg.id]
  );

  const initialHydration = useMemo(() => {
    const base = getOrderedPracticeQuestions(activeSalesPkg.id, {
      shuffle: false,
      subtestFilter: initialSaved?.subtestFilter || 'ALL'
    });
    const list =
      initialSaved?.questionOrder && initialSaved.questionOrder.length > 0
        ? reconstructQuestionsWithSavedOrder(base, initialSaved.questionOrder)
        : base;
    let idx = 0;
    const savedBookmark =
      initialSaved?.bookmarkCode || initialSaved?.lastQuestionCode || '';
    if (savedBookmark && list.length > 0) {
      const found = list.findIndex(q => q.code === savedBookmark);
      if (found >= 0) {
        idx = found;
      } else if (typeof initialSaved?.lastQuestionIndex === 'number') {
        idx = Math.min(Math.max(0, initialSaved.lastQuestionIndex), list.length - 1);
      }
    }
    const targetQ = list[idx];
    const done = list.filter(q => initialSaved?.scores?.[q.code] !== undefined).length;
    const unfinished = done < list.length;
    const showNotice =
      Boolean(targetQ) &&
      unfinished &&
      (idx > 0 || done > 0 || Boolean(initialSaved?.bookmarkCode));
    return {
      list,
      idx,
      targetQ,
      bookmarkCode: targetQ && unfinished ? targetQ.code : '',
      resumedNotice: showNotice && targetQ ? { questionNumber: idx + 1, code: targetQ.code } : null,
      picked: targetQ && initialSaved?.choices?.[targetQ.code] ? initialSaved.choices[targetQ.code] : '',
      checked: Boolean(targetQ && initialSaved?.choices?.[targetQ.code])
    };
  }, [activeSalesPkg.id, initialSaved]);

  const [subtestFilter, setSubtestFilter] = useState<string>(
    () => initialSaved?.subtestFilter || 'ALL'
  );
  const [sourceFilter, setSourceFilter] = useState<
    'ALL' | 'FR_2025' | 'POTENSI_2027'
  >('ALL');
  const [shuffleNonce, setShuffleNonce] = useState<number>(0);
  const [questions, setQuestions] = useState<Question[]>(() => initialHydration.list);

  const sourceCounts = useMemo(() => {
    const scoped =
      subtestFilter === 'ALL'
        ? fullPackageBank
        : fullPackageBank.filter(
            q => q.subTrack === subtestFilter || q.category === subtestFilter
          );
    return {
      all: scoped.length,
      fr2025: scoped.filter(q => matchesLatihanSourceFilter(q, 'FR_2025')).length,
      potensi2027: scoped.filter(q =>
        matchesLatihanSourceFilter(q, 'POTENSI_2027')
      ).length
    };
  }, [fullPackageBank, subtestFilter]);

  const [currentIdx, setCurrentIdx] = useState<number>(() => initialHydration.idx);
  const [picked, setPicked] = useState<string>(() => initialHydration.picked);
  const [checked, setChecked] = useState<boolean>(() => initialHydration.checked);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [navFilter, setNavFilter] = useState<NavFilterTab>('all');
  const [bookmarkCode, setBookmarkCode] = useState<string>(
    () => initialHydration.bookmarkCode
  );
  const [resumedNotice, setResumedNotice] = useState<{
    questionNumber: number;
    code: string;
  } | null>(() => initialHydration.resumedNotice);

  const [scores, setScores] = useState<Record<string, number>>(() => {
    return initialSaved?.scores || {};
  });
  const [choices, setChoices] = useState<Record<string, string>>(() => {
    return initialSaved?.choices || {};
  });
  const [flags, setFlags] = useState<Record<string, boolean>>(() => {
    return initialSaved?.flags || {};
  });

  // Refs for synchronous auto-bookmarking on unload/visibilitychange/unmount
  const latestStateRef = useRef({
    packageId: activeSalesPkg.id,
    packageTitle: activeSalesPkg.title,
    questions,
    currentIdx,
    scores,
    choices,
    flags,
    subtestFilter
  });
  latestStateRef.current = {
    packageId: activeSalesPkg.id,
    packageTitle: activeSalesPkg.title,
    questions,
    currentIdx,
    scores,
    choices,
    flags,
    subtestFilter
  };

  // Subscribe to real-time Admin Bank Soal updates
  useEffect(() => {
    return subscribeQuestionsUpdated(() => {
      setBankVersion(v => v + 1);
    });
  }, []);

  // Audio playback state (Gemini 3.8 TTS primary + Indonesian Web Speech fallback)
  const [audioStatus, setAudioStatus] = useState<
    'idle' | 'loading' | 'playing' | 'paused' | 'error'
  >('idle');
  const [audioError, setAudioError] = useState('');
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioModeRef = useRef<'gemini' | 'speech' | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const serverTtsConfiguredRef = useRef<boolean | null>(null);
  const lastShuffleNonceRef = useRef<number>(0);

  const stopAudio = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.removeAttribute('src');
      audioRef.current = null;
    }
    stopBrowserSpeech();
    audioModeRef.current = null;
    setAudioStatus('idle');
    setAudioError('');
  };

  // Hydrate or reshuffle questions while preserving auto-bookmarked position on reopen
  useEffect(() => {
    stopAudio();
    const isExplicitReshuffle = shuffleNonce !== lastShuffleNonceRef.current;
    lastShuffleNonceRef.current = shuffleNonce;

    const saved = loadPracticeProgress(activeSalesPkg.id);
    const nextScores = saved?.scores || {};
    const nextChoices = saved?.choices || {};
    const nextFlags = saved?.flags || {};

    const nextQuestions = isExplicitReshuffle
      ? getOrderedPracticeQuestions(activeSalesPkg.id, {
          shuffle: true,
          shuffleOptions: true,
          subtestFilter,
          sourceFilter
        })
      : reconstructQuestionsWithSavedOrder(
          getOrderedPracticeQuestions(activeSalesPkg.id, {
            shuffle: false,
            subtestFilter,
            sourceFilter
          }),
          saved?.questionOrder
        );

    setQuestions(nextQuestions);
    setScores(nextScores);
    setChoices(nextChoices);
    setFlags(nextFlags);

    let targetIdx = 0;
    const targetBookmark = !isExplicitReshuffle
      ? saved?.bookmarkCode || saved?.lastQuestionCode || ''
      : '';

    if (targetBookmark && nextQuestions.length > 0) {
      const foundIdx = nextQuestions.findIndex(q => q.code === targetBookmark);
      if (foundIdx >= 0) {
        targetIdx = foundIdx;
      } else if (typeof saved?.lastQuestionIndex === 'number') {
        targetIdx = Math.min(
          Math.max(0, saved.lastQuestionIndex),
          nextQuestions.length - 1
        );
      }
    }

    setCurrentIdx(targetIdx);
    const targetQ = nextQuestions[targetIdx];
    const doneCount = nextQuestions.filter(q => nextScores[q.code] !== undefined).length;
    const isUnfinished = doneCount < nextQuestions.length;

    if (
      !isExplicitReshuffle &&
      targetQ &&
      isUnfinished &&
      (targetIdx > 0 || doneCount > 0 || Boolean(saved?.bookmarkCode))
    ) {
      setBookmarkCode(targetQ.code);
      setResumedNotice({ questionNumber: targetIdx + 1, code: targetQ.code });
    } else {
      setBookmarkCode(targetQ && isUnfinished ? targetQ.code : '');
      setResumedNotice(null);
    }

    if (targetQ && nextChoices[targetQ.code]) {
      setPicked(nextChoices[targetQ.code]);
      setChecked(true);
    } else {
      setPicked('');
      setChecked(false);
    }

    if (isExplicitReshuffle && targetQ) {
      savePracticeProgress({
        schemaVersion: 2,
        packageId: activeSalesPkg.id,
        packageTitle: activeSalesPkg.title,
        scores: nextScores,
        choices: nextChoices,
        flags: nextFlags,
        questionOrder: nextQuestions.map(q => q.code),
        lastQuestionCode: targetQ.code,
        lastQuestionIndex: 0,
        bookmarkCode: isUnfinished ? targetQ.code : '',
        subtestFilter,
        updatedAt: new Date().toISOString()
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSalesPkg.id, subtestFilter, sourceFilter, shuffleNonce, bankVersion]);

  // Auto-bookmark current question if user stops/exits before finishing all questions
  useEffect(() => {
    const flushAutoBookmark = () => {
      const snap = latestStateRef.current;
      const activeQ = snap.questions[snap.currentIdx];
      if (!activeQ || snap.questions.length === 0) return;
      const done = snap.questions.filter(q => snap.scores[q.code] !== undefined).length;
      const unfinished = done < snap.questions.length;
      savePracticeProgress({
        schemaVersion: 2,
        packageId: snap.packageId,
        packageTitle: snap.packageTitle,
        scores: snap.scores,
        choices: snap.choices,
        flags: snap.flags,
        questionOrder: snap.questions.map(q => q.code),
        lastQuestionCode: activeQ.code,
        lastQuestionIndex: snap.currentIdx,
        bookmarkCode: unfinished ? activeQ.code : '',
        subtestFilter: snap.subtestFilter,
        updatedAt: new Date().toISOString()
      });
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushAutoBookmark();
      }
    };

    window.addEventListener('beforeunload', flushAutoBookmark);
    window.addEventListener('pagehide', flushAutoBookmark);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      flushAutoBookmark();
      window.removeEventListener('beforeunload', flushAutoBookmark);
      window.removeEventListener('pagehide', flushAutoBookmark);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  // Warm browser speech voices & detect server Gemini TTS availability cleanly on mount
  useEffect(() => {
    let active = true;
    warmBrowserVoices();
    void checkServerTtsConfigured().then(configured => {
      if (active) serverTtsConfiguredRef.current = configured;
    });
    return () => {
      active = false;
      abortRef.current?.abort();
      if (audioRef.current) {
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
        audioRef.current = null;
      }
      stopBrowserSpeech();
    };
  }, []);

  const currentQ = questions[currentIdx] || questions[0];

  const persistProgress = (
    nextScores: Record<string, number>,
    nextChoices: Record<string, string>,
    nextFlags: Record<string, boolean>,
    targetIdx = currentIdx,
    targetQuestions = questions
  ) => {
    const targetQ = targetQuestions[targetIdx];
    const doneCount = targetQuestions.filter(q => nextScores[q.code] !== undefined).length;
    const unfinished = doneCount < targetQuestions.length;
    const nextBookmark = unfinished && targetQ ? targetQ.code : '';
    setBookmarkCode(nextBookmark);
    savePracticeProgress({
      schemaVersion: 2,
      packageId: activeSalesPkg.id,
      packageTitle: activeSalesPkg.title,
      scores: nextScores,
      choices: nextChoices,
      flags: nextFlags,
      questionOrder: targetQuestions.map(q => q.code),
      lastQuestionCode: targetQ?.code,
      lastQuestionIndex: targetIdx,
      bookmarkCode: nextBookmark,
      subtestFilter,
      updatedAt: new Date().toISOString()
    });
    onProgressChanged?.();
  };

  const selectQuestionIndex = (idx: number) => {
    if (idx < 0 || idx >= questions.length) return;
    stopAudio();
    setCurrentIdx(idx);
    setResumedNotice(null);
    const target = questions[idx];
    if (target && choices[target.code]) {
      setPicked(choices[target.code]);
      setChecked(true);
    } else {
      setPicked('');
      setChecked(false);
    }
    setDrawerOpen(false);
    persistProgress(scores, choices, flags, idx, questions);
  };

  const handleCheckAnswer = () => {
    if (!currentQ || !picked) return;
    const chosen = currentQ.options.find(o => o.id === picked);
    const earned = chosen?.score ?? 0;
    const nextScores = { ...scores, [currentQ.code]: earned };
    const nextChoices = { ...choices, [currentQ.code]: picked };
    setScores(nextScores);
    setChoices(nextChoices);
    setChecked(true);
    persistProgress(nextScores, nextChoices, flags, currentIdx, questions);
  };

  const handleToggleFlag = () => {
    if (!currentQ) return;
    const nextFlags = { ...flags, [currentQ.code]: !flags[currentQ.code] };
    setFlags(nextFlags);
    persistProgress(scores, choices, nextFlags, currentIdx, questions);
  };

  const handleResetSession = () => {
    stopAudio();
    clearPracticeProgress(activeSalesPkg.id);
    setScores({});
    setChoices({});
    setFlags({});
    setPicked('');
    setChecked(false);
    setBookmarkCode('');
    setResumedNotice(null);
    setShuffleNonce(n => n + 1);
    onProgressChanged?.();
  };

  const handlePlayPauseAudio = async () => {
    if (!currentQ) return;

    if (audioStatus === 'playing') {
      if (audioModeRef.current === 'gemini' && audioRef.current) {
        audioRef.current.pause();
        setAudioStatus('paused');
        return;
      }
      if (audioModeRef.current === 'speech') {
        pauseBrowserSpeech();
        setAudioStatus('paused');
        return;
      }
    }

    if (audioStatus === 'paused') {
      if (audioModeRef.current === 'gemini' && audioRef.current) {
        try {
          await audioRef.current.play();
          setAudioStatus('playing');
        } catch {
          setAudioStatus('error');
          setAudioError('Klik ulang ikon suara untuk melanjutkan.');
        }
        return;
      }
      if (audioModeRef.current === 'speech') {
        resumeBrowserSpeech();
        setAudioStatus('playing');
        return;
      }
    }

    stopAudio();
    setAudioError('');
    const spokenScript = buildPracticalAudioScript(currentQ);

    const startBrowserFallback = (): boolean => {
      audioRef.current = null;
      const started = speakIndonesianBrowser(spokenScript, {
        onStart: () => {
          audioModeRef.current = 'speech';
          setAudioStatus('playing');
          setAudioError('');
        },
        onEnd: () => {
          audioModeRef.current = null;
          setAudioStatus('idle');
        },
        onError: msg => {
          audioModeRef.current = null;
          setAudioStatus('error');
          setAudioError(msg);
        }
      });
      if (started) {
        audioModeRef.current = 'speech';
        setAudioStatus('playing');
        return true;
      }
      return false;
    };

    // If server Gemini TTS key is not yet configured, trigger native Indonesian speech
    // synchronously inside the click gesture (avoids iOS/Chrome gesture expiry & 503 logs)
    if (serverTtsConfiguredRef.current === false) {
      if (!startBrowserFallback()) {
        setAudioStatus('error');
        setAudioError(
          'Browser ini belum mendukung suara sistem. Aktifkan GEMINI_API_KEY untuk audio Gemini 3.8 TTS.'
        );
      }
      return;
    }

    setAudioStatus('loading');

    // Prepare Audio instance inside click gesture so mobile browsers allow playback after async fetch
    const audio = new Audio();
    audio.preload = 'auto';
    audioRef.current = audio;

    const controller = new AbortController();
    abortRef.current = controller;

    const result = await fetchGeminiTtsAudio(
      currentQ.code,
      spokenScript,
      controller.signal
    );

    if (controller.signal.aborted) return;

    if (result.ok) {
      try {
        audioModeRef.current = 'gemini';
        audio.src = result.audioUrl;
        audio.onended = () => {
          audioModeRef.current = null;
          setAudioStatus('idle');
        };
        audio.onerror = () => {
          audioModeRef.current = null;
          setAudioStatus('error');
          setAudioError('Audio tidak dapat diputar di perangkat ini.');
        };
        await audio.play();
        setAudioStatus('playing');
        return;
      } catch {
        audioRef.current = null;
      }
    }

    // Fallback to native Indonesian Web Speech when server Gemini TTS is unavailable, quota-limited, or offline
    if (
      !result.ok &&
      (result.code === 'MISSING_API_KEY' ||
        result.code === 'INVALID_API_KEY' ||
        result.code === 'QUOTA_EXCEEDED' ||
        result.code === 'NETWORK_ERROR' ||
        result.code === 'UPSTREAM_ERROR')
    ) {
      if (
        result.code === 'MISSING_API_KEY' ||
        result.code === 'INVALID_API_KEY'
      ) {
        serverTtsConfiguredRef.current = false;
      }
      if (startBrowserFallback()) return;
    }

    audioRef.current = null;
    audioModeRef.current = null;
    setAudioStatus('error');
    setAudioError(
      !result.ok
        ? result.error
        : 'Gagal memutar suara di perangkat ini. Coba klik sekali lagi.'
    );
  };

  const answeredCount = questions.filter(q => scores[q.code] !== undefined).length;
  const unansweredCount = Math.max(0, questions.length - answeredCount);
  const flaggedCount = questions.filter(q => !!flags[q.code]).length;
  const totalScore = questions.reduce((sum, q) => sum + (scores[q.code] ?? 0), 0);

  const filteredNavItems = questions
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => {
      if (navFilter === 'unanswered') return scores[item.code] === undefined;
      if (navFilter === 'flagged') return !!flags[item.code];
      return true;
    });

  if (!currentQ) {
    return (
      <section className="member-section-shell">
        <h1>Latihan Paket Anda</h1>
        <p className="text-muted">Belum ada soal pada filter ini.</p>
      </section>
    );
  }

  const bestOption = [...currentQ.options].sort(
    (a, b) => (b.score ?? 0) - (a.score ?? 0)
  )[0];
  const chosenOption = currentQ.options.find(o => o.id === picked);
  const isGraduated =
    currentQ.category === 'TKP' ||
    currentQ.options.some(o => (o.score ?? 0) > 0 && (o.score ?? 0) < 5);

  return (
    <section
      className={`member-latihan-shell text-scale-${textScale}`}
      data-testid="member-latihan-view"
    >
      {/* Clean Compact Header — Untimed CAT BKN Practice */}
      <header className="member-view-header member-view-header-compact">
        <div className="member-view-header-copy">
          <h1>{meta.packageTitle}</h1>
          <p className="latihan-untimed-meta">
            <span>Mode Latihan CAT BKN</span>
            <span aria-hidden="true">·</span>
            <span>Tanpa Timer</span>
            <span aria-hidden="true">·</span>
            <span>Akses Kapan Saja</span>
            <span aria-hidden="true">·</span>
            <span>Penanda Otomatis Tersimpan</span>
          </p>
        </div>

        <div className="member-view-header-actions">
          {isAdmin && (
            <label className="member-admin-pkg-select">
              <span className="sr-only">Pilih paket latihan</span>
              <select
                value={activeSalesPkg.id}
                onChange={e => {
                  setSelectedPkgId(e.target.value);
                  setSubtestFilter('ALL');
                  setSourceFilter('ALL');
                }}
                aria-label="Pratinjau paket latihan"
              >
                {allSalesPackages.map(sp => (
                  <option key={sp.id} value={sp.id}>
                    {sp.title}
                  </option>
                ))}
              </select>
            </label>
          )}
          <button
            type="button"
            className="btn secondary small"
            data-testid="latihan-reshuffle-btn"
            onClick={() => setShuffleNonce(n => n + 1)}
          >
            <Shuffle size={15} aria-hidden="true" />
            <span>Acak Ulang</span>
          </button>
          <button
            type="button"
            className="btn secondary small"
            onClick={handleResetSession}
            title="Ulangi progres latihan dari awal"
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </header>

      {resumedNotice && (
        <div
          className="latihan-bookmark-banner"
          role="status"
          data-testid="latihan-auto-bookmark-banner"
        >
          <div className="latihan-bookmark-banner-copy">
            <Bookmark size={15} aria-hidden="true" />
            <span className="tabular-num">
              Melanjutkan dari penanda otomatis terakhir:{' '}
              <strong>Soal #{resumedNotice.questionNumber}</strong> ({resumedNotice.code}) ·
              Progres tersimpan otomatis saat berhenti.
            </span>
          </div>
          <button
            type="button"
            className="latihan-bookmark-dismiss"
            onClick={() => setResumedNotice(null)}
            aria-label="Tutup pemberitahuan penanda"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Subtest Filter Segmented Control + Font Size + Quiet Score Readout */}
      <div className="latihan-toolbar">
        <div className="latihan-filter-groups">
          <div
            className="latihan-subtest-tabs"
            role="tablist"
            aria-label="Filter subtes latihan"
          >
            {availableSubtests.map(sub => (
              <button
                key={sub}
                type="button"
                role="tab"
                aria-selected={subtestFilter === sub}
                className={`latihan-tab-btn ${subtestFilter === sub ? 'active' : ''}`}
                onClick={() => setSubtestFilter(sub)}
              >
                {sub === 'ALL'
                  ? `Semua (${fullPackageBank.length})`
                  : sub.replace(/_/g, ' ')}
              </button>
            ))}
          </div>

          <div
            className="latihan-source-filter"
            role="group"
            aria-label="Filter sumber soal latihan"
            data-testid="latihan-source-filter"
          >
            <button
              type="button"
              className={`latihan-source-btn tabular-num ${
                sourceFilter === 'ALL' ? 'active' : ''
              }`}
              onClick={() => setSourceFilter('ALL')}
            >
              Semua ({sourceCounts.all})
            </button>
            <button
              type="button"
              className={`latihan-source-btn tabular-num ${
                sourceFilter === 'FR_2025' ? 'active' : ''
              }`}
              data-testid="latihan-filter-fr2025"
              onClick={() => setSourceFilter('FR_2025')}
            >
              Recall FR 2025 ({sourceCounts.fr2025})
            </button>
            <button
              type="button"
              className={`latihan-source-btn tabular-num ${
                sourceFilter === 'POTENSI_2027' ? 'active' : ''
              }`}
              data-testid="latihan-filter-potensi2027"
              onClick={() => setSourceFilter('POTENSI_2027')}
            >
              Potensi 2027 ({sourceCounts.potensi2027})
            </button>
          </div>
        </div>

        <div className="latihan-toolbar-right">
          <div className="latihan-quiet-progress tabular-num">
            <span>
              Dikuasai <strong>{answeredCount}/{questions.length}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Poin <strong>{totalScore}</strong>
            </span>
          </div>
          <div
            className="text-scale-group compact-scale-group"
            role="group"
            aria-label="Ukuran huruf soal"
          >
            <button
              type="button"
              className="scale-btn"
              aria-label="Perkecil huruf soal"
              disabled={textScale === 'normal'}
              onClick={() => onStepTextScale(-1)}
            >
              A-
            </button>
            <button
              type="button"
              className="scale-btn"
              aria-label="Perbesar huruf soal"
              disabled={textScale === 'large'}
              onClick={() => onStepTextScale(1)}
            >
              A+
            </button>
          </div>
        </div>
      </div>

      {/* Main Two-Column Practice Stage */}
      <div className="exam-grid demo-exam-grid eye-comfort-grid latihan-stage-grid">
        <section className="question-card cat-question-panel eye-comfort-card">
          <div className="latihan-q-header">
            <div className="member-quiet-meta">
              <strong className="latihan-q-num tabular-num">
                Soal {currentIdx + 1} / {questions.length}
              </strong>
              <span aria-hidden="true">·</span>
              <span>{currentQ.subTrack || currentQ.category}</span>
              <span aria-hidden="true">·</span>
              <span>{currentQ.code}</span>
              {bookmarkCode === currentQ.code && unansweredCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span
                    className="latihan-bookmark-inline"
                    data-testid="latihan-active-bookmark-indicator"
                  >
                    <Bookmark size={12} aria-hidden="true" />
                    <span>Ditandai otomatis</span>
                  </span>
                </>
              )}
            </div>
            <div className="latihan-q-topic-line">{currentQ.topic}</div>
          </div>

          <p className="stem" data-testid="latihan-question-stem">
            {currentQ.stem}
          </p>

          {currentQ.visual && <FiguralDiagram visual={currentQ.visual} />}

          <div
            className="options"
            role="radiogroup"
            aria-label={`Pilihan jawaban soal ${currentIdx + 1}`}
          >
            {currentQ.options.map(opt => {
              const isSelected = picked === opt.id;
              const isBest = bestOption?.id === opt.id;
              const stateCls = checked
                ? isBest
                  ? 'correct correct-opt'
                  : isSelected
                    ? 'wrong wrong-opt'
                    : ''
                : isSelected
                  ? 'selected'
                  : '';

              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={checked}
                  className={`opt ${opt.visualTile ? 'opt-has-visual' : ''} ${stateCls}`.trim()}
                  onClick={() => setPicked(opt.id)}
                >
                  <span className="opt-key">{opt.id}</span>
                  {opt.visualTile && (
                    <span className="opt-visual-preview">
                      <FiguralTileSvg
                        tile={opt.visualTile}
                        size={60}
                        label={`Gambar opsi ${opt.id}`}
                      />
                    </span>
                  )}
                  <span className="opt-text">{opt.text}</span>
                  {checked && typeof opt.score === 'number' && (
                    <span className="opt-score-note tabular-num">
                      {opt.score === 5
                        ? 'Skor 5 · Terbaik'
                        : isGraduated
                          ? `Skor ${opt.score}`
                          : ''}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Practical Explanation + Fast Method + Gemini 3.8 TTS Audio Player */}
          {checked && (
            <section
              className="latihan-explanation-card"
              data-testid="latihan-explanation-panel"
              aria-label="Pembahasan praktis dan cara tercepat"
            >
              <div className="latihan-exp-top">
                <div className="latihan-exp-verdict">
                  {chosenOption?.id === bestOption?.id ? (
                    <span className="verdict-ok">
                      <CheckCircle2 size={17} aria-hidden="true" />
                      <span>
                        Tepat ({bestOption?.id} · +{chosenOption?.score ?? 5} poin)
                      </span>
                    </span>
                  ) : (
                    <span className="verdict-review">
                      <AlertTriangle size={17} aria-hidden="true" />
                      <span>
                        Jawaban Anda {picked} (+{chosenOption?.score ?? 0}) · Kunci Terbaik: <strong>{bestOption?.id}</strong>
                      </span>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  className={`latihan-audio-icon-btn ${
                    audioStatus === 'playing' ? 'is-playing' : ''
                  }`}
                  data-testid="latihan-tts-play-btn"
                  disabled={audioStatus === 'loading'}
                  onClick={handlePlayPauseAudio}
                  title={
                    audioStatus === 'playing'
                      ? 'Jeda suara'
                      : audioStatus === 'paused'
                        ? 'Lanjutkan suara'
                        : 'Putar suara pembahasan'
                  }
                  aria-label={
                    audioStatus === 'playing'
                      ? 'Jeda audio pembahasan'
                      : audioStatus === 'paused'
                        ? 'Lanjutkan audio pembahasan'
                        : 'Putar audio pembahasan'
                  }
                >
                  {audioStatus === 'loading' ? (
                    <Loader2 size={18} className="spin-icon" aria-hidden="true" />
                  ) : audioStatus === 'playing' ? (
                    <Pause size={18} aria-hidden="true" />
                  ) : (
                    <Volume2 size={18} aria-hidden="true" />
                  )}
                </button>
              </div>

              {audioError && (
                <p className="latihan-audio-error" role="alert">
                  {audioError}
                </p>
              )}

              {currentQ.tip && (
                <div className="latihan-fast-tip">
                  <div className="latihan-fast-tip-head">
                    <Zap size={15} aria-hidden="true" />
                    <span>Cara Tercepat</span>
                  </div>
                  <p>{currentQ.tip}</p>
                </div>
              )}

              <div className="latihan-practical-body">
                <strong>Pembahasan</strong>
                <p>
                  {currentQ.explanation ||
                    'Pilih jawaban yang paling tepat sesuai ketentuan CAT BKN.'}
                </p>
                {bestOption && (
                  <p className="latihan-best-answer-line">
                    Kunci: <strong>{bestOption.id}. {bestOption.text}</strong>
                  </p>
                )}
              </div>

              {isGraduated && (
                <details className="tkp-weights-details">
                  <summary>Lihat pemetaan bobot tiap opsi (1–5)</summary>
                  {currentQ.options.map(o => (
                    <p key={o.id}>
                      <strong>
                        {o.id} ({o.score ?? 0}/5)
                      </strong>{' '}
                      — {o.reason || o.text}
                    </p>
                  ))}
                </details>
              )}
            </section>
          )}

          {/* Action Bar */}
          <div
            className="exam-thumb-footer latihan-action-footer"
            data-testid="latihan-action-footer"
          >
            <div className="thumb-secondary-group">
              <button
                type="button"
                className="latihan-act-btn latihan-act-secondary thumb-nav-btn"
                disabled={currentIdx === 0}
                onClick={() => selectQuestionIndex(currentIdx - 1)}
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>
              <button
                type="button"
                className={`latihan-act-btn latihan-act-flag thumb-flag-btn ${
                  flags[currentQ.code] ? 'active-flag' : ''
                }`}
                aria-pressed={Boolean(flags[currentQ.code])}
                onClick={handleToggleFlag}
              >
                <Flag size={15} aria-hidden="true" />
                <span>{flags[currentQ.code] ? 'Ragu Aktif' : 'Ragu-ragu'}</span>
              </button>
              <button
                type="button"
                className="latihan-act-btn latihan-act-drawer thumb-drawer-btn"
                aria-label="Daftar Soal"
                onClick={() => setDrawerOpen(true)}
              >
                <LayoutGrid size={15} aria-hidden="true" />
                <span>Daftar Soal</span>
              </button>
            </div>

            <div className="latihan-primary-slot">
              {!checked ? (
                <button
                  type="button"
                  className="latihan-act-btn latihan-act-primary thumb-primary-btn"
                  data-testid="latihan-check-btn"
                  disabled={!picked}
                  onClick={handleCheckAnswer}
                >
                  <span>Periksa Jawaban</span>
                  <Check size={16} aria-hidden="true" />
                </button>
              ) : currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  className="latihan-act-btn latihan-act-primary thumb-primary-btn"
                  data-testid="latihan-next-btn"
                  onClick={() => selectQuestionIndex(currentIdx + 1)}
                >
                  <span>Soal Berikutnya</span>
                  <ChevronRight size={17} aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  className="latihan-act-btn latihan-act-primary thumb-primary-btn"
                  onClick={() => setShuffleNonce(n => n + 1)}
                >
                  <Shuffle size={15} aria-hidden="true" />
                  <span>Acak &amp; Latih Lagi</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Desktop Sticky Navigator */}
        <aside
          className="navigator cat-navigator desktop-sticky-navigator"
          aria-label="Navigasi nomor soal latihan"
        >
          <div className="nav-heading">
            <h2>Daftar Nomor Soal</h2>
            <span className="tabular-num">
              {answeredCount}/{questions.length}
            </span>
          </div>
          <progress value={answeredCount} max={Math.max(1, questions.length)} />

          <div
            className="drawer-filter-tabs"
            role="tablist"
            aria-label="Filter nomor soal latihan"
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
              Semua ({questions.length})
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
              Ragu ({flaggedCount})
            </button>
          </div>

          <div className="number-grid eye-comfort-number-grid">
            {filteredNavItems.map(({ item, idx }) => {
              const isDone = scores[item.code] !== undefined;
              const isFlag = !!flags[item.code];
              const isBookmarked = bookmarkCode === item.code && unansweredCount > 0;
              const cls = isFlag
                ? 'flagged cat-flagged'
                : isDone
                  ? 'answered cat-answered'
                  : 'cat-unanswered';
              return (
                <button
                  key={item.code}
                  type="button"
                  aria-current={idx === currentIdx ? 'step' : undefined}
                  title={isBookmarked ? `Soal #${idx + 1} · Penanda terakhir` : undefined}
                  className={`${cls} ${idx === currentIdx ? 'current' : ''} ${
                    isBookmarked ? 'cat-bookmarked' : ''
                  } tabular-num`}
                  onClick={() => selectQuestionIndex(idx)}
                >
                  <span className="num-label">{idx + 1}</span>
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Sheet Drawer with Status Summary strictly inside Daftar Soal */}
      {drawerOpen && (
        <div
          className="exam-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Daftar Nomor Soal Latihan"
        >
          <button
            type="button"
            className="exam-drawer-scrim"
            aria-label="Tutup daftar soal"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="exam-bottom-sheet">
            <div className="sheet-handle-bar" aria-hidden="true" />
            <div className="sheet-header">
              <div>
                <h3>Daftar Nomor Soal</h3>
                <p className="tabular-num">
                  Terjawab {answeredCount} dari {questions.length} soal
                </p>
              </div>
              <button
                type="button"
                className="icon sheet-close-btn"
                aria-label="Tutup daftar soal"
                onClick={() => setDrawerOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div
              className="drawer-status-summary-grid"
              data-testid="latihan-drawer-status-summary"
            >
              <div className="drawer-status-tile green tabular-num">
                <i>
                  <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                </i>
                <span>Sudah Dijawab</span>
                <strong>{answeredCount}</strong>
              </div>
              <div className="drawer-status-tile red tabular-num">
                <i>
                  <AlertTriangle size={12} strokeWidth={2.25} aria-hidden="true" />
                </i>
                <span>Belum Dijawab</span>
                <strong>{unansweredCount}</strong>
              </div>
              <div className="drawer-status-tile yellow tabular-num">
                <i>
                  <HelpCircle size={12} strokeWidth={2.25} aria-hidden="true" />
                </i>
                <span>Ragu-ragu</span>
                <strong>{flaggedCount}</strong>
              </div>
            </div>

            <div className="drawer-filter-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={navFilter === 'all'}
                className={`filter-tab-btn tabular-num ${
                  navFilter === 'all' ? 'active' : ''
                }`}
                onClick={() => setNavFilter('all')}
              >
                Semua ({questions.length})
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

            <div className="number-grid sheet-number-grid">
              {filteredNavItems.map(({ item, idx }) => {
                const isDone = scores[item.code] !== undefined;
                const isFlag = !!flags[item.code];
                const isBookmarked = bookmarkCode === item.code && unansweredCount > 0;
                const cls = isFlag
                  ? 'flagged cat-flagged'
                  : isDone
                    ? 'answered cat-answered'
                    : 'cat-unanswered';
                return (
                  <button
                    key={item.code}
                    type="button"
                    className={`${cls} ${idx === currentIdx ? 'current' : ''} ${
                      isBookmarked ? 'cat-bookmarked' : ''
                    } tabular-num`}
                    onClick={() => selectQuestionIndex(idx)}
                  >
                    <span className="num-label">{idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
