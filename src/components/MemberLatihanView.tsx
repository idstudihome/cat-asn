import React, { useEffect, useMemo, useRef, useState } from 'react';
import { recordVisitIntent } from '../services/visitTracker';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Clock3,
  FileText,
  Flag,
  HelpCircle,
  Info,
  Laptop,
  LayoutGrid,
  List,
  ListOrdered,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Trophy,
  Volume2,
  X,
  Zap
} from 'lucide-react';
import { DEFAULT_EXAM_AVAILABILITY_RANGE } from '../utils/examDetailMeta';
import {
  buildPracticalAudioScript,
  getOrderedPracticeQuestions,
  getPackagePracticeMeta
} from '../data/memberPracticeBanks';
import { matchesLatihanSourceFilter } from '../data/frRecallCpns2025Bank';
import { subscribeQuestionsUpdated } from '../engine/localCatStorage';
import { resolvePackageDomainId } from '../engine/bankDomains';
import {
  RichOptionVisualPreview,
  RichStemAndStimulus,
  RichTextBlock,
  hasRichOptionVisuals,
  resolveOptionVisual
} from './RichQuestionRenderer';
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
import { getSubtestDisplayMeta, type ExamTextScale } from './SscasnExamView';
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
  participantName?: string;
  textScale: ExamTextScale;
  onStepTextScale: (dir: -1 | 1) => void;
  onProgressChanged?: () => void;
  onExitLatihan?: () => void;
};

export default function MemberLatihanView({
  orderedPackage,
  allSalesPackages,
  isAdmin,
  participantName,
  textScale,
  onStepTextScale,
  onProgressChanged,
  onExitLatihan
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

  const activeDomainId = useMemo(
    () => resolvePackageDomainId(activeSalesPkg),
    [activeSalesPkg]
  );

  // Full unshuffled base bank for subtest list (updates automatically when Admin adds Latihan questions)
  const fullPackageBank = useMemo(
    () =>
      getOrderedPracticeQuestions(activeSalesPkg.id, {
        shuffle: false,
        bankTrackId: activeSalesPkg.bankTrackId,
        domainId: activeDomainId
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeSalesPkg.id, activeSalesPkg.bankTrackId, activeDomainId, bankVersion]
  );

  const { availableSubtests, subtestCounts } = useMemo(() => {
    const counts: Record<string, number> = { ALL: fullPackageBank.length };
    const set = new Set<string>();
    fullPackageBank.forEach(q => {
      const key = q.subTrack || q.category;
      set.add(key);
      counts[key] = (counts[key] || 0) + 1;
    });
    return {
      availableSubtests: ['ALL', ...Array.from(set)],
      subtestCounts: counts
    };
  }, [fullPackageBank]);

  const initialSaved = useMemo(
    () => loadPracticeProgress(activeSalesPkg.id),
    [activeSalesPkg.id]
  );

  const initialHydration = useMemo(() => {
    const base = getOrderedPracticeQuestions(activeSalesPkg.id, {
      shuffle: false,
      subtestFilter: initialSaved?.subtestFilter || 'ALL',
      bankTrackId: activeSalesPkg.bankTrackId,
      domainId: activeDomainId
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
  }, [activeSalesPkg.id, activeSalesPkg.bankTrackId, initialSaved]);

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
  const [navFilter] = useState<'all' | 'unanswered' | 'flagged'>('all');
  const [showCards] = useState(false);
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const [detailModalSource, setDetailModalSource] = useState<
    'ALL' | 'FR_2025' | 'POTENSI_2027' | null
  >(null);
  const stageSectionRef = useRef<HTMLDivElement | null>(null);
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
  const lastFilterSignatureRef = useRef<string>(`${subtestFilter}::${sourceFilter}`);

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
    const currentFilterSig = `${subtestFilter}::${sourceFilter}`;
    const isFilterChanged = currentFilterSig !== lastFilterSignatureRef.current;
    lastFilterSignatureRef.current = currentFilterSig;

    const saved = loadPracticeProgress(activeSalesPkg.id);
    const nextScores = saved?.scores || {};
    const nextChoices = saved?.choices || {};
    const nextFlags = saved?.flags || {};

    const nextQuestions = isExplicitReshuffle
      ? getOrderedPracticeQuestions(activeSalesPkg.id, {
          shuffle: true,
          shuffleOptions: true,
          subtestFilter,
          sourceFilter,
          bankTrackId: activeSalesPkg.bankTrackId,
          domainId: activeDomainId
        })
      : reconstructQuestionsWithSavedOrder(
          getOrderedPracticeQuestions(activeSalesPkg.id, {
            shuffle: false,
            subtestFilter,
            sourceFilter,
            bankTrackId: activeSalesPkg.bankTrackId,
            domainId: activeDomainId
          }),
          saved?.questionOrder
        );

    setQuestions(nextQuestions);
    setScores(nextScores);
    setChoices(nextChoices);
    setFlags(nextFlags);

    let targetIdx = 0;
    const targetBookmark =
      !isExplicitReshuffle && !isFilterChanged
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
      (targetIdx > 0 || doneCount > 0)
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
  }, [activeSalesPkg.id, activeSalesPkg.bankTrackId, activeDomainId, subtestFilter, sourceFilter, shuffleNonce, bankVersion]);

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
          'Browser ini belum mendukung suara sistem dan audio server sedang tidak tersedia.'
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
        recordVisitIntent('audio_play');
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

  const latihanCards: {
    id: 'ALL' | 'FR_2025' | 'POTENSI_2027';
    title: string;
    count: number;
    passingLabel: string;
    description: string;
  }[] = [
    {
      id: 'ALL',
      title: `Latihan Lengkap ${meta.trackLabel}`,
      count: sourceCounts.all,
      passingLabel: 'Pembahasan + Audio',
      description: `Modul latihan penuh ${meta.packageTitle} mencakup semua subtes tanpa batas waktu.`
    },
    {
      id: 'FR_2025',
      title: `Recall FR 2025 · ${meta.trackLabel}`,
      count: sourceCounts.fr2025,
      passingLabel: 'Target Skor ≥ 80%',
      description: `Kumpulan soal Field Report (FR) aktual yang sering muncul pada seleksi CAT BKN.`
    },
    {
      id: 'POTENSI_2027',
      title: `Potensi Tinggi 2027 · ${meta.trackLabel}`,
      count: sourceCounts.potensi2027,
      passingLabel: 'Cara Tercepat + Pembahasan',
      description: `Soal prediksi pembaruan regulasi dan penalaran HOTS persiapan seleksi ASN 2027.`
    }
  ];

  const activeDetailCard = detailModalSource
    ? latihanCards.find(c => c.id === detailModalSource) || latihanCards[0]
    : null;

  const progressPct =
    questions.length > 0
      ? Math.min(100, Math.round((answeredCount / questions.length) * 100))
      : 0;

  const currentSubtestMeta = getSubtestDisplayMeta(
    currentQ.subTrack || currentQ.category
  );
  const avatarInitial = (participantName || 'P').trim().slice(0, 1).toUpperCase();
  const isFlaggedCurrent = Boolean(flags[currentQ.code]);

  // Group contiguous subtests for clean < Daftar Soal > switcher
  const latihanGroups: {
    key: string;
    label: string;
    startIdx: number;
    endIdx: number;
    items: { item: Question; idx: number }[];
  }[] = [];
  questions.forEach((item, idx) => {
    const key = (item.subTrack || item.category || 'SOAL').toUpperCase();
    const last = latihanGroups[latihanGroups.length - 1];
    if (!last || last.key !== key) {
      latihanGroups.push({
        key,
        label: getSubtestDisplayMeta(key).label,
        startIdx: idx,
        endIdx: idx,
        items: [{ item, idx }]
      });
    } else {
      last.endIdx = idx;
      last.items.push({ item, idx });
    }
  });

  const safeGroupIdx = Math.min(
    Math.max(0, activeGroupIdx),
    Math.max(0, latihanGroups.length - 1)
  );
  const currentGroup = latihanGroups[safeGroupIdx] || {
    key: currentQ.subTrack || currentQ.category,
    label: currentSubtestMeta.label,
    startIdx: 0,
    endIdx: Math.max(0, questions.length - 1),
    items: questions.map((item, idx) => ({ item, idx }))
  };

  const renderLatihanGrid = (
    items: { item: Question; idx: number }[],
    closeOnSelect: boolean
  ) => (
    <div className="clean-num-grid" role="grid" aria-label="Daftar nomor soal latihan">
      {items.map(({ item, idx }) => {
        const isDone = scores[item.code] !== undefined;
        const isFlag = Boolean(flags[item.code]);
        const isCurrent = idx === currentIdx;
        const statusCls = isCurrent
          ? 'is-active'
          : isDone
            ? 'is-answered'
            : 'is-unanswered';
        return (
          <button
            key={item.code}
            type="button"
            aria-current={isCurrent ? 'step' : undefined}
            className={`clean-num-btn tabular-num ${statusCls}${isFlag ? ' is-flagged' : ''}`}
            onClick={() => {
              selectQuestionIndex(idx);
              if (closeOnSelect) setDrawerOpen(false);
            }}
          >
            {idx + 1}
          </button>
        );
      })}
    </div>
  );

  // Silence unused state variable references preserved for clean future expansion
  void showCards;
  void progressPct;
  void filteredNavItems;
  void flaggedCount;
  void bookmarkCode;

  return (
    <section
      className={`member-latihan-shell clean-cat-room clean-latihan-room text-scale-${textScale}`}
      data-testid="member-latihan-view"
    >
      {/* A. ULTRA-CLEAN WHITE TOPBAR: Brand | Soal | Tanpa Timer & Poin | Avatar */}
      <header
        ref={stageSectionRef}
        className="clean-cat-topbar"
        aria-label="Bar Utama Latihan Soal"
      >
        <div className="clean-cat-topbar-inner">
          {onExitLatihan ? (
            <button
              type="button"
              className="clean-cat-brand clean-cat-brand-btn"
              data-testid="latihan-back-home-btn"
              aria-label="Kembali ke beranda"
              onClick={onExitLatihan}
            >
              <ChevronLeft size={17} strokeWidth={2.4} aria-hidden="true" />
              <span>
                CAT <em>Siap ASN</em>
              </span>
            </button>
          ) : (
            <span className="clean-cat-brand">
              CAT <span>Siap ASN</span>
            </span>
          )}

          <button
            type="button"
            className="clean-soal-pill-btn"
            data-testid="latihan-soal-modal-trigger"
            aria-label="Buka daftar soal dan filter latihan"
            onClick={() => setDrawerOpen(true)}
          >
            <LayoutGrid size={15} strokeWidth={2.2} aria-hidden="true" />
            <span>Soal</span>
          </button>

          <div
            className="clean-score-pill tabular-num"
            role="status"
            aria-label="Mode latihan tanpa timer dan total poin"
          >
            <span className="clean-score-mode-label">Tanpa Timer</span>
            <span aria-hidden="true">·</span>
            <strong>Poin {totalScore}</strong>
          </div>

          <button
            type="button"
            className="clean-avatar-btn"
            title={`${participantName || 'Peserta'} — Pengaturan latihan`}
            aria-label="Buka ringkasan dan filter latihan"
            onClick={() => setDrawerOpen(true)}
          >
            {avatarInitial}
          </button>
        </div>
      </header>

      {/* B. CENTERED WORKSPACE */}
      <div className="clean-cat-main">
        {resumedNotice && (
          <div
            className="latihan-bookmark-banner clean-bookmark-banner"
            role="status"
            data-testid="latihan-auto-bookmark-banner"
          >
            <div className="latihan-bookmark-banner-copy">
              <Bookmark size={14} aria-hidden="true" />
              <span className="tabular-num">
                Melanjutkan penanda otomatis: <strong>Soal #{resumedNotice.questionNumber}</strong> ({resumedNotice.code})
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

        <section className="clean-question-card" aria-label="Panel soal latihan">
          <h2 className="clean-subtest-heading">{currentSubtestMeta.title}</h2>

          <div className="clean-qno-row">
            <strong className="clean-qno-label tabular-num">
              Soal No. {currentIdx + 1}
            </strong>
            {isFlaggedCurrent && (
              <span className="clean-flagged-tag">Ragu-ragu</span>
            )}
          </div>

          {currentQ.richContent ? (
            <RichStemAndStimulus
              stem={currentQ.stem}
              richContent={currentQ.richContent}
              legacyVisual={currentQ.visual}
              imageUrl={currentQ.imageUrl}
              imageAlt={currentQ.imageAlt}
              code={currentQ.code}
              stemClassName="clean-stem"
              stemTestId="latihan-question-stem"
            />
          ) : (
            <>
              <p className="clean-stem" data-testid="latihan-question-stem">
                {currentQ.stem}
              </p>

              {currentQ.imageUrl && (
                <figure className="figural-image-frame" data-testid="figural-image-frame">
                  <img
                    src={currentQ.imageUrl}
                    alt={currentQ.imageAlt || `Diagram figural ${currentQ.code}`}
                    className="figural-image-asset"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              )}

              {currentQ.visual && <FiguralDiagram visual={currentQ.visual} />}
            </>
          )}

          <div
            className={`options clean-radio-options ${
              hasRichOptionVisuals(currentQ.options, currentQ.richContent)
                ? 'rich-opt-grid'
                : ''
            }`.trim()}
            role="radiogroup"
            aria-label={`Pilihan jawaban soal ${currentIdx + 1}`}
          >
            {currentQ.options.map(opt => {
              const isSelected = picked === opt.id;
              const isBest = bestOption?.id === opt.id;
              const useRichOpt = hasRichOptionVisuals(currentQ.options, currentQ.richContent);
              const resolvedVisual = resolveOptionVisual(opt, currentQ.richContent);
              const hasLegacyTileOnly = Boolean(
                opt.visualTile && !opt.visual && !currentQ.richContent?.option_visuals?.[opt.id.toUpperCase()]
              );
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
                  className={`opt clean-radio-opt ${resolvedVisual ? 'opt-has-visual' : ''} ${useRichOpt ? 'rich-opt-card' : ''} ${stateCls}`.trim()}
                  onClick={() => setPicked(opt.id)}
                >
                  <span className="clean-radio-circle" aria-hidden="true">
                    <span className="clean-radio-dot" />
                  </span>
                  {useRichOpt && (
                    <span className="rich-opt-letter-badge" aria-hidden="true">
                      {opt.id}
                    </span>
                  )}
                  {resolvedVisual && (
                    hasLegacyTileOnly && opt.visualTile ? (
                      <span className="opt-visual-preview">
                        <FiguralTileSvg
                          tile={opt.visualTile}
                          size={60}
                          label={`Gambar opsi ${opt.id}`}
                        />
                      </span>
                    ) : (
                      <RichOptionVisualPreview
                        visual={resolvedVisual}
                        alt={`Gambar opsi ${opt.id}: ${opt.text || ''}`.trim()}
                      />
                    )
                  )}
                  <span className="opt-text">
                    {currentQ.richContent ? <RichTextBlock text={opt.text} inline /> : opt.text}
                  </span>
                  {checked && typeof opt.score === 'number' && (
                    <span className="opt-score-note tabular-num">
                      {opt.score === 5
                        ? 'Skor 5'
                        : isGraduated
                          ? `Skor ${opt.score}`
                          : ''}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation & Icon-Only Audio Button after checking answer */}
          {checked && (
            <section
              className="latihan-explanation-card clean-explanation-card"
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
                        Jawaban Anda {picked} (+{chosenOption?.score ?? 0}) · Kunci: <strong>{bestOption?.id}</strong>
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

          {/* ONLY 2 CLEAN PILL BUTTONS */}
          <div className="clean-primary-actions" data-testid="latihan-action-footer">
            {!checked ? (
              <button
                type="button"
                className="clean-btn-save"
                data-testid="latihan-check-btn"
                disabled={!picked}
                onClick={handleCheckAnswer}
              >
                <Check size={16} aria-hidden="true" />
                <span>Periksa Jawaban</span>
              </button>
            ) : currentIdx < questions.length - 1 ? (
              <button
                type="button"
                className="clean-btn-save"
                data-testid="latihan-next-btn"
                onClick={() => selectQuestionIndex(currentIdx + 1)}
              >
                <span>Soal Berikutnya</span>
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                className="clean-btn-save"
                onClick={() => setShuffleNonce(n => n + 1)}
              >
                <Shuffle size={15} aria-hidden="true" />
                <span>Acak &amp; Latih Lagi</span>
              </button>
            )}

            <button
              type="button"
              className="clean-btn-skip"
              disabled={currentIdx >= questions.length - 1}
              onClick={() => {
                if (currentIdx < questions.length - 1) {
                  selectQuestionIndex(currentIdx + 1);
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
          aria-label="Navigasi daftar nomor soal latihan"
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
              {latihanGroups.length > 1 && (
                <small className="tabular-num">
                  {currentGroup.key} ({currentGroup.startIdx + 1} - {currentGroup.endIdx + 1})
                </small>
              )}
            </div>
            <button
              type="button"
              className="clean-group-arrow"
              aria-label="Kelompok soal berikutnya"
              disabled={safeGroupIdx >= latihanGroups.length - 1}
              onClick={() =>
                setActiveGroupIdx(i => Math.min(latihanGroups.length - 1, i + 1))
              }
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {renderLatihanGrid(currentGroup.items, false)}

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
        </section>
      </div>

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
            aria-label="Daftar Soal dan Filter Latihan"
            data-testid="latihan-soal-modal"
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
              <h3>Latihan {activeSalesPkg.title.replace(/^Paket\s+/i, '')}</h3>
              <p>
                <BookOpen size={14} aria-hidden="true" />
                <span>{participantName || meta.packageTitle}</span>
              </p>
            </div>

            <div
              className="clean-modal-stats-row tabular-num"
              data-testid="latihan-drawer-status-summary"
            >
              <div className="clean-stat-box is-total">
                <span>TOTAL</span>
                <strong>{questions.length}</strong>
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

            {/* Compact Subtest & Source Filters tucked neatly inside modal */}
            <div className="clean-modal-filter-block">
              {isAdmin && (
                <select
                  className="clean-modal-pkg-select"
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
              )}

              <div className="clean-modal-chips-row" role="group" aria-label="Filter sumber soal" data-testid="latihan-source-filter">
                <button
                  type="button"
                  className={`clean-util-chip ${sourceFilter === 'ALL' ? 'is-selected' : ''}`}
                  onClick={() => setSourceFilter('ALL')}
                >
                  Semua ({sourceCounts.all})
                </button>
                <button
                  type="button"
                  className={`clean-util-chip ${sourceFilter === 'FR_2025' ? 'is-selected' : ''}`}
                  data-testid="latihan-filter-fr2025"
                  onClick={() => setSourceFilter('FR_2025')}
                >
                  Recall FR ({sourceCounts.fr2025})
                </button>
                <button
                  type="button"
                  className={`clean-util-chip ${sourceFilter === 'POTENSI_2027' ? 'is-selected' : ''}`}
                  data-testid="latihan-filter-potensi2027"
                  onClick={() => setSourceFilter('POTENSI_2027')}
                >
                  Potensi 2027 ({sourceCounts.potensi2027})
                </button>
              </div>

              <div className="clean-modal-chips-row" role="tablist" aria-label="Filter subtes latihan" data-testid="latihan-subtest-filter">
                {availableSubtests.map(sub => {
                  const count = subtestCounts[sub] ?? 0;
                  return (
                    <button
                      key={sub}
                      type="button"
                      role="tab"
                      aria-selected={subtestFilter === sub}
                      className={`clean-util-chip ${subtestFilter === sub ? 'is-selected' : ''}`}
                      onClick={() => {
                        setSubtestFilter(sub);
                        setActiveGroupIdx(0);
                      }}
                    >
                      {sub === 'ALL'
                        ? `Semua Jenis (${count})`
                        : `${sub.replace(/_/g, ' ')} (${count})`}
                    </button>
                  );
                })}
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
                    Soal {currentGroup.startIdx + 1} - {currentGroup.endIdx + 1}
                  </span>
                </div>
                <button
                  type="button"
                  className="clean-subtest-box-arrow"
                  aria-label="Subtes berikutnya"
                  disabled={safeGroupIdx >= latihanGroups.length - 1}
                  onClick={() =>
                    setActiveGroupIdx(i =>
                      Math.min(latihanGroups.length - 1, i + 1)
                    )
                  }
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {renderLatihanGrid(currentGroup.items, true)}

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
                onClick={handleToggleFlag}
              >
                <Flag size={13} aria-hidden="true" />
                <span>{isFlaggedCurrent ? 'Ragu Aktif' : 'Tandai Ragu'}</span>
              </button>

              <div className="clean-util-scale" role="group" aria-label="Ukuran huruf soal">
                <button
                  type="button"
                  disabled={textScale === 'normal'}
                  onClick={() => onStepTextScale(-1)}
                  aria-label="Perkecil huruf soal"
                >
                  A-
                </button>
                <button
                  type="button"
                  disabled={textScale === 'large'}
                  onClick={() => onStepTextScale(1)}
                  aria-label="Perbesar huruf soal"
                >
                  A+
                </button>
              </div>

              <button
                type="button"
                className="clean-util-chip"
                onClick={() => {
                  handleResetSession();
                  setDrawerOpen(false);
                }}
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Reset</span>
              </button>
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
                className="clean-modal-btn-primary"
                data-testid="latihan-reshuffle-btn"
                onClick={() => {
                  setShuffleNonce(n => n + 1);
                  setDrawerOpen(false);
                }}
              >
                <Shuffle size={15} aria-hidden="true" />
                <span>Acak Soal</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* Keep legacy detail modal handler harmlessly available */}
      {activeDetailCard && (
        <div
          className="modal-overlay exam-detail-overlay"
          role="presentation"
          onClick={() => setDetailModalSource(null)}
        >
          <section
            className="exam-detail-shell"
            role="dialog"
            aria-modal="true"
            onClick={e => e.stopPropagation()}
          >
            <div className="exam-detail-main-card">
              <div className="exam-detail-main-body">
                <h3>{activeDetailCard.title}</h3>
                <p>{activeDetailCard.description}</p>
                <button
                  type="button"
                  className="exam-detail-back-btn"
                  onClick={() => setDetailModalSource(null)}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>Kembali</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
