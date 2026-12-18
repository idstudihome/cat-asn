import React, { useEffect, useState, useRef, lazy, Suspense } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Database,
  Eye,
  EyeOff,
  Flag,
  HelpCircle,
  KeyRound,
  LayoutDashboard,
  ListChecks,
  Lock,
  LogOut,
  MessageCircle,
  Phone,
  QrCode,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Target,
  TrendingUp,
  User,
  WifiOff,
  Menu,
  X
} from 'lucide-react';
import {
  api,
  clearActiveSessionToken,
  supabase,
  configured,
  isAuthRequiredError,
  isDeviceLimitError,
  isProdMode,
  isSessionRevokedOtherDeviceError,
  writer,
  safeRandomUUID,
  signInWithServerGuard,
  type ServerProfile
} from './api';
import {
  shuffleTrialQuestions,
  TRIAL_QUESTIONS_BY_TRACK,
  TRIAL_TRACKS
} from './demo';
import {
  SscasnExamView,
  SscasnResultView,
  SscasnQuestionBody,
  SscasnExplanation,
  getSavedExamTextScale,
  saveExamTextScale,
  stepExamTextScale,
  type ExamTextScale,
  type NavFilterTab
} from './components/SscasnExamView';
import BankExplorer2027 from './components/BankExplorer2027';
import QrisCheckoutModal from './components/QrisCheckoutModal';
import MemberLatihanView from './components/MemberLatihanView';
import MemberSimulasiView from './components/MemberSimulasiView';
import MemberAccountView from './components/MemberAccountView';
import HeroTestimonialCarousel from './components/HeroTestimonialCarousel';
import PackageCardBanner from './components/PackageCardBanner';
import PWAInstallButton from './components/PWAInstallButton';
import BackToTopButton from './components/BackToTopButton';
import {
  ALL_2027_QUESTIONS,
  PACKAGES_2027
} from './data/bank2027';
import {
  advanceLocalAttemptBlock,
  authenticateLocalUser,
  calculateDiscountPercent,
  finalizeLocalAttempt,
  formatRupiah,
  getActiveManagedUser,
  getAttemptFlags,
  getLocalAttempt,
  getLocalHistory,
  getLocalVipRole,
  getParticipantProfile,
  getPromoConfig,
  getPublicContent,
  getSalesPackages,
  getTestimonials,
  isPendingApprovalUser,
  isValidLoginIdentifier,
  resumeLocalAttemptWithRemainingSeconds,
  saveLocalAnswer,
  saveParticipantProfile,
  setAdminPreviewPackage,
  setAttemptFlags,
  setLocalVipRole,
  startLocalAttempt
} from './engine/localCatStorage';
import {
  CPNS_FORMATION_LIST,
  CPNS_FORMATION_RULES,
  getActiveExamBlock,
  getCpnsDurationSeconds,
  hasNextExamBlock,
  isPppkTrack
} from './engine/bknCompliance2027';
import {
  buildBatchSubmitPayload,
  clearExamDraft,
  computeClockOffsetMs,
  computeServerRemainingSeconds,
  createDraftFromAttempt,
  flushPendingBatchSubmits,
  getPendingBatchSubmits,
  persistExamDraftSync,
  recoverExamDraftSync,
  recordAwayReturn,
  recordAwayStart,
  saveAnswerInDraftSync,
  submitExamBatchWithRetry,
  toggleFlagInDraftSync
} from './engine/catExamEngine';
import {
  createMonotonicExamClock,
  createSerializedSaveQueue,
  mergeAnswersByTimestamp,
  sampleMonotonicExamClock,
  shouldAllowClientAutoPause,
  type MonotonicExamClock
} from './engine/examReliability';
import {
  clearActiveExamResume,
  computeResumedExpiresAt,
  exitAppFullscreen,
  loadActiveExamResume,
  requestAppFullscreen,
  saveActiveExamResume,
  setImmersiveExamChrome
} from './engine/examFocusGuard';
import type {
  Attempt,
  CpnsFormationCategory,
  ExamSyncStatus,
  ManagedUser2027,
  Package,
  ParticipantProfile2027,
  PppkTeknisScoringMode,
  PromoConfig2027,
  PublicContent2027,
  Question,
  SalesPackage2027,
  Testimonial2027,
  TrialTrackId
} from './types';
import type { Session } from '@supabase/supabase-js';

import { useLandingMotion } from './components/motion/useLandingMotion';
import LottieLightBadge from './components/motion/LottieLightBadge';

const Admin = lazy(() => import('./Admin'));

type Page =
  | 'home'
  | 'latihan'
  | 'simulasi'
  | 'account'
  | 'history'
  | 'admin'
  | 'exam'
  | 'result'
  | 'demo'
  | 'bank2027';

export default function App() {
  const prodMode = isProdMode();
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<ServerProfile | null>(null);
  const [localRole, setLocalRole] = useState<'participant' | 'admin' | null>(() =>
    isProdMode() ? null : getLocalVipRole()
  );
  const [activeUser, setActiveUser] = useState<ManagedUser2027 | null>(() =>
    isProdMode() ? null : getActiveManagedUser()
  );
  const [promo, setPromo] = useState<PromoConfig2027>(() => getPromoConfig());
  const [salesPackages, setSalesPackages] = useState<SalesPackage2027[]>(() =>
    getSalesPackages()
  );
  const [publicContent, setPublicContent] = useState<PublicContent2027>(() =>
    getPublicContent()
  );
  const [testimonials, setTestimonials] = useState<Testimonial2027[]>(() =>
    getTestimonials()
  );
  const [activeTestiIdx, setActiveTestiIdx] = useState(0);
  const [testiFading, setTestiFading] = useState(false);
  const [showQris, setShowQris] = useState(false);
  const [qrisInitialPackageId, setQrisInitialPackageId] = useState<
    string | undefined
  >(undefined);
  const [page, setPage] = useState<Page>(() =>
    !isProdMode() && getLocalVipRole() === 'admin' ? 'admin' : 'home'
  );
  const [packages, setPackages] = useState<Package[]>([]);
  const [history, setHistory] = useState<Partial<Attempt>[]>(() =>
    isProdMode() ? [] : getLocalHistory()
  );
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [login, setLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [failedLoginCount, setFailedLoginCount] = useState(0);
  const [loginLockedUntil, setLoginLockedUntil] = useState(0);
  const [authMode, setAuthMode] = useState<'login' | 'recover'>('login');
  const [recoverName, setRecoverName] = useState('');
  const [recoverWa, setRecoverWa] = useState('');
  const [authMessage, setAuthMessage] = useState('');
  const [pendingPackage, setPendingPackage] = useState<Package | null>(null);
  const [selectedLocalPkg, setSelectedLocalPkg] = useState<Package | null>(null);
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [seconds, setSeconds] = useState(0);
  const [online, setOnline] = useState(navigator.onLine);
  const [sidebar, setSidebar] = useState(
    () => !!window.matchMedia?.('(min-width:1024px)')?.matches
  );
  const [desktop, setDesktop] = useState(
    () => !!window.matchMedia?.('(min-width:1024px)')?.matches
  );
  const [demoTrack, setDemoTrack] = useState<TrialTrackId>('CPNS_UMUM');
  const [demoQuestions, setDemoQuestions] = useState<Question[]>(() =>
    shuffleTrialQuestions(TRIAL_QUESTIONS_BY_TRACK.CPNS_UMUM)
  );
  const [demoStarted, setDemoStarted] = useState(false);
  const [demoIndex, setDemoIndex] = useState(0);
  const [demoChoice, setDemoChoice] = useState('');
  const [demoChecked, setDemoChecked] = useState(false);
  const [demoScores, setDemoScores] = useState<Record<string, number>>({});
  const [demoFlags, setDemoFlags] = useState<Record<string, boolean>>({});
  const [demoScoreExpanded, setDemoScoreExpanded] = useState(false);
  const [demoDrawerOpen, setDemoDrawerOpen] = useState(false);
  const [demoNavFilter, setDemoNavFilter] = useState<NavFilterTab>('all');
  const [demoFinished, setDemoFinished] = useState(false);
  const [demoConfirmFinish, setDemoConfirmFinish] = useState(false);
  const [examPaused, setExamPaused] = useState(false);
  const [examTextScale, setExamTextScale] = useState<ExamTextScale>(() =>
    getSavedExamTextScale()
  );
  const [confirmNotice, setConfirmNotice] = useState('');
  const [participant, setParticipant] = useState<ParticipantProfile2027>(() =>
    getParticipantProfile()
  );
  const [syncStatus, setSyncStatus] = useState<ExamSyncStatus>('synced');
  const [telemetryNotice, setTelemetryNotice] = useState('');
  const [selectedCpnsFormation, setSelectedCpnsFormation] =
    useState<CpnsFormationCategory>('UMUM');
  const [selectedPppkTeknisMode, setSelectedPppkTeknisMode] =
    useState<PppkTeknisScoringMode>('BINARY_5_0');

  useEffect(() => {
    if (!pendingPackage) return;
    setSelectedPppkTeknisMode(
      pendingPackage.pppk_teknis_mode ||
        (pendingPackage.id === 'pppk-guru-2027' ? 'GURU_SJT_1_5' : 'BINARY_5_0')
    );
  }, [pendingPackage?.id, pendingPackage?.pppk_teknis_mode]);

  const anchor = useRef(performance.now());
  const clockOffsetRef = useRef(0);
  const monotonicClockRef = useRef<MonotonicExamClock | null>(null);
  const attemptRef = useRef<Attempt | null>(null);
  const syncAbortRef = useRef<AbortController | null>(null);
  const saveQueueRef = useRef(createSerializedSaveQueue());
  const flushingQueueRef = useRef(false);
  const awayStartRef = useRef<number | null>(null);
  const indexRef = useRef(0);
  const secondsRef = useRef(0);
  const pausedRemainingRef = useRef<number | null>(null);
  const examPausedRef = useRef(false);
  const actionLock = useRef(false);
  const autoFinished = useRef('');
  const drawer = useRef<HTMLElement | null>(null);
  const mainContentRef = useRef<HTMLElement | null>(null);

  attemptRef.current = attempt;
  indexRef.current = index;
  secondsRef.current = seconds;
  examPausedRef.current = examPaused;

  useEffect(() => {
    saveQueueRef.current = createSerializedSaveQueue();
    return () => {
      syncAbortRef.current?.abort();
      syncAbortRef.current = null;
      saveQueueRef.current.cancel();
    };
  }, []);

  const isPremiumUser =
    (!!session && !!profile?.enabled) || (!prodMode && localRole !== null);
  const isAdminUser =
    (!!profile?.enabled && profile.role !== 'participant') ||
    (!prodMode && localRole === 'admin');
  const isParticipantUser = isPremiumUser && !isAdminUser;

  // Pastikan Dashboard Admin selalu terpisah penuh dari Dashboard Pengguna
  useEffect(() => {
    if (isAdminUser && page !== 'admin') {
      setPage('admin');
    }
  }, [isAdminUser, page]);

  const isLandingMotionActive =
    page === 'home' &&
    !login &&
    !showQris &&
    !pendingPackage &&
    !confirmFinish;

  useLandingMotion(mainContentRef, isLandingMotionActive);

  const discountPct = calculateDiscountPercent(
    promo.originalPrice,
    promo.discountPrice
  );

  const setData = (a: Attempt) => {
    clockOffsetRef.current = computeClockOffsetMs(a.server_now);
    const existingDraft =
      a.mode === 'exam' && a.status === 'active'
        ? recoverExamDraftSync(a.id)
        : null;
    const mergedAttempt: Attempt =
      existingDraft && a.mode === 'exam' && a.status === 'active'
        ? {
            ...a,
            answers: mergeAnswersByTimestamp(a.answers, existingDraft.answers),
            clock_offset_ms: clockOffsetRef.current,
            telemetry: existingDraft.telemetry
          }
        : {
            ...a,
            clock_offset_ms: clockOffsetRef.current
          };
    if (mergedAttempt.mode === 'exam' && mergedAttempt.status === 'active') {
      const draft = createDraftFromAttempt(mergedAttempt);
      persistExamDraftSync(draft);
    }
    setAttempt(mergedAttempt);
    setFlags(
      existingDraft?.flags
        ? { ...getAttemptFlags(mergedAttempt.id), ...existingDraft.flags }
        : getAttemptFlags(mergedAttempt.id)
    );
    setSyncStatus(
      getPendingBatchSubmits().some(item => item.attempt_id === mergedAttempt.id)
        ? 'retry_queued'
        : 'synced'
    );
    anchor.current = performance.now();
    if (mergedAttempt.status === 'active') {
      const blockIdx = mergedAttempt.active_block_index ?? 0;
      const existingClock = monotonicClockRef.current;
      const shouldReuseLocalClock =
        Boolean(mergedAttempt.is_local) &&
        existingClock !== null &&
        existingClock.attemptId === mergedAttempt.id &&
        existingClock.blockIndex === blockIdx;
      const activeClock = shouldReuseLocalClock
        ? existingClock!
        : createMonotonicExamClock({
            attemptId: mergedAttempt.id,
            blockIndex: blockIdx,
            expiresAtIso: mergedAttempt.expires_at,
            serverNowIso: mergedAttempt.server_now
          });
      monotonicClockRef.current = activeClock;
      setSeconds(sampleMonotonicExamClock(activeClock).remainingSeconds);
    } else {
      monotonicClockRef.current = null;
      setSeconds(0);
      clearActiveExamResume();
      void clearExamDraft(mergedAttempt.id);
      void exitAppFullscreen();
      setExamPaused(false);
      pausedRemainingRef.current = null;
      setPage('result');
    }
  };

  async function run(fn: () => Promise<void>) {
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy(true);
    setError('');
    try {
      await fn();
    } catch (e) {
      if (isSessionRevokedOtherDeviceError(e)) {
        clearActiveSessionToken();
        setProfile(null);
        setSession(null);
        setLocalRole(null);
        setActiveUser(null);
        setAttempt(null);
        setConfirmFinish(false);
        clearActiveExamResume();
        void exitAppFullscreen();
        if (supabase) {
          void supabase.auth.signOut({ scope: 'local' }).catch(() => {});
        }
        setPage('home');
      }
      setError(
        e instanceof Error ? e.message : 'Terjadi kesalahan. Coba kembali.'
      );
    } finally {
      actionLock.current = false;
      setBusy(false);
    }
  }

  async function loadDashboard() {
    const localHist = prodMode ? [] : getLocalHistory();
    if (session && profile?.enabled) {
      const [p, h] = await Promise.all([
        api<Package[]>('packages'),
        api<Partial<Attempt>[]>('history')
      ]);
      setPackages(p);
      setHistory([...localHist, ...h]);
    } else {
      setHistory(localHist);
    }
  }

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (event === 'SIGNED_OUT') {
        setProfile(null);
        setAttempt(null);
        setPage('home');
        setPendingPackage(null);
        setConfirmFinish(false);
        setLogin(false);
        setError('');
        setHistory(getLocalHistory());
      }
      if (event === 'PASSWORD_RECOVERY') {
        setAuthMessage('Gunakan formulir ganti password di bawah.');
        setLogin(true);
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    let live = true;
    const accessToken = session?.access_token;
    if (session && accessToken) {
      api<ServerProfile>('profile', {}, { accessToken })
        .then(async p => {
          if (!live) return;
          setProfile(p);
          setError('');
          if (p.enabled) {
            if (p.role !== 'participant') {
              setPage('admin');
            } else {
              setActiveUser({
                id: session.user.id,
                name:
                  p.full_name ||
                  (session.user.user_metadata?.full_name as string) ||
                  p.email ||
                  session.user.email ||
                  'Peserta ASN',
                email: p.email || session.user.email || '',
                whatsapp: p.whatsapp || '',
                role: 'participant',
                packageId: p.package_id || '',
                packageTitle: p.package_title || '',
                loginCode: '',
                enabled: true,
                approvedAt: p.approved_at || new Date().toISOString()
              });
            }
            await loadDashboard();
          }
        })
        .catch(async e => {
          if (!live) return;
          if (isAuthRequiredError(e) || isSessionRevokedOtherDeviceError(e)) {
            clearActiveSessionToken();
            setProfile(null);
            setSession(null);
            setActiveUser(null);
            setLocalRole(null);
            if (supabase) {
              try {
                await supabase.auth.signOut({ scope: 'local' });
              } catch {
                // Abaikan bila token lokal sudah kedaluwarsa
              }
            }
          }
          setError(
            e instanceof Error
              ? e.message
              : 'Sesi login berakhir. Silakan masuk kembali.'
          );
        });
    } else if (!session) {
      setProfile(null);
    }
    return () => {
      live = false;
    };
  }, [session?.access_token]);

  async function flushQueuedSubmits() {
    if (!session || !configured || flushingQueueRef.current) return;
    if (getPendingBatchSubmits().length === 0) return;
    flushingQueueRef.current = true;
    const controller = new AbortController();
    syncAbortRef.current?.abort();
    syncAbortRef.current = controller;
    try {
      const res = await flushPendingBatchSubmits<Attempt>(
        payload =>
          api<Attempt>('submit_batch', payload, { signal: controller.signal }),
        {
          signal: controller.signal,
          onStatusChange: status => setSyncStatus(status)
        }
      );
      if (res.synced.length > 0) {
        const currentAttemptId = attemptRef.current?.id;
        const matched = res.synced.find(s => s.attemptId === currentAttemptId);
        if (matched) {
          setData(matched.result);
          setConfirmFinish(false);
        }
        if (profile?.enabled) {
          await loadDashboard().catch(() => {});
        }
      }
    } catch {
      // Transient flush failure stays queued for the next reconnect
    } finally {
      flushingQueueRef.current = false;
    }
  }

  useEffect(() => {
    const on = () => {
      setOnline(true);
      void flushQueuedSubmits();
    };
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, [session?.user.id, profile?.enabled]);

  useEffect(() => {
    if (online && session && profile?.enabled && getPendingBatchSubmits().length > 0) {
      void flushQueuedSubmits();
    }
  }, [online, session?.user.id, profile?.enabled]);

  useEffect(() => {
    const mq = window.matchMedia?.('(min-width:1024px)');
    if (!mq) return;
    const apply = () => {
      setDesktop(mq.matches);
      setSidebar(mq.matches);
    };
    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, []);

  useEffect(() => {
    if (!sidebar || desktop) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSidebar(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sidebar, desktop]);

  const [highlightedPkgId, setHighlightedPkgId] = useState<string | null>(null);
  const highlightPkgTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (highlightPkgTimerRef.current !== null) {
        window.clearTimeout(highlightPkgTimerRef.current);
      }
    };
  }, []);

  const handleFocusPackageFromHero = (packageId: string) => {
    setHighlightedPkgId(packageId);
    if (highlightPkgTimerRef.current !== null) {
      window.clearTimeout(highlightPkgTimerRef.current);
    }
    highlightPkgTimerRef.current = window.setTimeout(() => {
      setHighlightedPkgId(null);
      highlightPkgTimerRef.current = null;
    }, 3400);
    const targetCard = document.getElementById(`pkg-card-${packageId}`);
    if (targetCard && typeof targetCard.scrollIntoView === 'function') {
      const reduced =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      targetCard.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'center'
      });
    }
  };

  const activeDialog:
    | 'demoConfirmFinish'
    | 'confirmFinish'
    | 'pendingPackage'
    | 'showQris'
    | 'login'
    | null = demoConfirmFinish
    ? 'demoConfirmFinish'
    : confirmFinish
      ? 'confirmFinish'
      : pendingPackage
        ? 'pendingPackage'
        : showQris
          ? 'showQris'
          : login
            ? 'login'
            : null;
  const bodyScrollLocked = (sidebar && !desktop) || activeDialog !== null;

  useEffect(() => {
    if (!bodyScrollLocked) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [bodyScrollLocked]);

  useEffect(() => {
    if (sidebar && !desktop) {
      drawer.current?.querySelector<HTMLElement>('nav button')?.focus();
    }
  }, [sidebar, desktop]);

  // Auto-resume active unfinished local simulation using immutable expires_at timestamp
  useEffect(() => {
    if (prodMode) return;
    const savedResume = loadActiveExamResume();
    if (!savedResume || !savedResume.isLocal) return;
    let restored: Attempt | null = null;
    try {
      restored = getLocalAttempt(savedResume.attemptId);
    } catch {
      clearActiveExamResume();
      return;
    }
    if (!restored || restored.status !== 'active') {
      clearActiveExamResume();
      return;
    }
    const activeBlock = getActiveExamBlock(restored);
    const minIdx = activeBlock ? activeBlock.startIndex : 0;
    const maxIdx = activeBlock
      ? activeBlock.endIndex
      : Math.max(0, restored.questions.length - 1);
    const targetIdx = Math.min(maxIdx, Math.max(minIdx, savedResume.lastQuestionIndex));
    setIndex(targetIdx);
    setExamPaused(false);
    pausedRemainingRef.current = null;
    setSidebar(false);
    setError('');
    setConfirmNotice('');
    setTelemetryNotice('');
    setPage('exam');
    setData(restored);
    void requestAppFullscreen();
  }, []);

  // Auto-resume active unfinished server-backed simulation across tab refresh using server_now/expires_at
  useEffect(() => {
    if (!session || !profile?.enabled) return;
    const savedResume = loadActiveExamResume();
    if (!savedResume || savedResume.isLocal) return;
    if (attemptRef.current?.id === savedResume.attemptId) return;
    let live = true;
    const savedDraft = recoverExamDraftSync(savedResume.attemptId);
    api<Attempt>('get', {
      attempt_id: savedResume.attemptId,
      ...(savedDraft
        ? {
            writer,
            answers: savedDraft.answers,
            flags: savedDraft.flags,
            telemetry: savedDraft.telemetry
          }
        : {})
    })
      .then(restored => {
        if (!live) return;
        if (restored.status === 'active') {
          const activeBlock = getActiveExamBlock(restored);
          const minIdx = activeBlock ? activeBlock.startIndex : 0;
          const maxIdx = activeBlock
            ? activeBlock.endIndex
            : Math.max(0, restored.questions.length - 1);
          const targetIdx = Math.min(
            maxIdx,
            Math.max(minIdx, savedResume.lastQuestionIndex)
          );
          monotonicClockRef.current = null;
          setIndex(targetIdx);
          setExamPaused(false);
          pausedRemainingRef.current = null;
          setSidebar(false);
          setError('');
          setConfirmNotice('');
          setTelemetryNotice('');
          setPage('exam');
          setData(restored);
          void requestAppFullscreen();
        } else {
          clearActiveExamResume();
          setPage('result');
          setData(restored);
        }
      })
      .catch(() => {
        if (live) clearActiveExamResume();
      });
    return () => {
      live = false;
    };
  }, [session?.user.id, profile?.enabled]);

  // Distraction-free fullscreen mode for ALL CAT simulations + automatic fullscreen re-entry
  useEffect(() => {
    if (page !== 'exam') {
      setImmersiveExamChrome(false);
      void exitAppFullscreen();
      return;
    }
    setImmersiveExamChrome(true);
    void requestAppFullscreen();
    const reenterOnGesture = () => {
      if (page === 'exam') {
        void requestAppFullscreen();
      }
    };
    window.addEventListener('pointerdown', reenterOnGesture, { passive: true });
    window.addEventListener('keydown', reenterOnGesture, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', reenterOnGesture);
      window.removeEventListener('keydown', reenterOnGesture);
    };
  }, [page]);

  // Tamper-resistant monotonic countdown timer (pauses only when allowed on local simulations)
  useEffect(() => {
    if (
      page !== 'exam' ||
      !attempt ||
      attempt.status !== 'active' ||
      examPaused
    ) {
      return;
    }
    const blockIdx = attempt.active_block_index ?? 0;
    if (
      !monotonicClockRef.current ||
      monotonicClockRef.current.attemptId !== attempt.id ||
      monotonicClockRef.current.blockIndex !== blockIdx
    ) {
      monotonicClockRef.current = createMonotonicExamClock({
        attemptId: attempt.id,
        blockIndex: blockIdx,
        expiresAtIso: attempt.expires_at,
        serverNowIso: attempt.server_now
      });
    }
    const tick = () => {
      const clock = monotonicClockRef.current;
      if (!clock) return;
      const sample = sampleMonotonicExamClock(clock);
      setSeconds(prev =>
        prev === sample.remainingSeconds ? prev : sample.remainingSeconds
      );
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [page, attempt?.id, attempt?.status, attempt?.active_block_index, attempt?.expires_at, examPaused]);

  // Persist last opened question index continuously during active simulation
  useEffect(() => {
    if (page !== 'exam' || !attempt || attempt.status !== 'active') return;
    saveActiveExamResume({
      attemptId: attempt.id,
      packageId: attempt.package_id,
      isLocal: Boolean(attempt.is_local),
      lastQuestionIndex: index,
      remainingSeconds: secondsRef.current,
      paused: examPausedRef.current,
      pausedAt: examPausedRef.current ? Date.now() : null
    });
  }, [page, attempt?.id, attempt?.status, index]);

  // Sinkronisasi draf jawaban Blok 1/aktif ke server secara periodik & saat tab disembunyikan (anti-hilang data jika expired saat offline)
  useEffect(() => {
    if (
      page !== 'exam' ||
      !attempt ||
      attempt.status !== 'active' ||
      attempt.is_local ||
      attempt.mode !== 'exam' ||
      !configured
    ) {
      return;
    }
    const pushDraftToServer = () => {
      if (!navigator.onLine) return;
      const draft = recoverExamDraftSync(attempt.id);
      if (!draft || Object.keys(draft.answers).length === 0) return;
      void api('sync_draft', {
        attempt_id: attempt.id,
        writer,
        answers: draft.answers,
        flags: draft.flags,
        telemetry: draft.telemetry
      }).catch(() => {});
    };
    const onVisSync = () => {
      if (document.hidden) pushDraftToServer();
    };
    const intervalId = window.setInterval(pushDraftToServer, 45000);
    document.addEventListener('visibilitychange', onVisSync);
    window.addEventListener('pagehide', pushDraftToServer);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisSync);
      window.removeEventListener('pagehide', pushDraftToServer);
    };
  }, [page, attempt?.id, attempt?.status, attempt?.is_local, attempt?.mode]);

  // Integrity telemetry & Auto-Pause (strictly local only; server-backed exams keep monotonic timer running)
  useEffect(() => {
    if (page !== 'exam' || !attempt || attempt.status !== 'active') return;
    const allowPause = shouldAllowClientAutoPause({
      isLocal: attempt.is_local,
      mode: attempt.mode
    });

    const pauseSimulation = (reason: 'visibility' | 'blur') => {
      awayStartRef.current = Date.now();
      const currentDraft =
        recoverExamDraftSync(attempt.id) || createDraftFromAttempt(attempt);
      const updatedTelemetry = recordAwayStart(currentDraft.telemetry, reason);
      persistExamDraftSync({
        ...currentDraft,
        currentIndex: indexRef.current,
        telemetry: updatedTelemetry
      });

      if (allowPause) {
        const frozenSeconds =
          pausedRemainingRef.current !== null
            ? pausedRemainingRef.current
            : secondsRef.current;
        pausedRemainingRef.current = frozenSeconds;
        examPausedRef.current = true;
        setExamPaused(true);
        saveActiveExamResume({
          attemptId: attempt.id,
          packageId: attempt.package_id,
          isLocal: Boolean(attempt.is_local),
          lastQuestionIndex: indexRef.current,
          remainingSeconds: frozenSeconds,
          paused: true,
          pausedAt: Date.now()
        });
      }
    };

    const resumeSimulation = () => {
      if (document.hidden) return;
      void requestAppFullscreen();

      if (
        allowPause &&
        examPausedRef.current &&
        pausedRemainingRef.current !== null
      ) {
        const restoredSeconds = pausedRemainingRef.current;
        pausedRemainingRef.current = null;
        examPausedRef.current = false;
        setExamPaused(false);

        const nowIso = new Date().toISOString();
        const nextExpiresAt = computeResumedExpiresAt(
          restoredSeconds,
          Date.now(),
          clockOffsetRef.current
        );
        monotonicClockRef.current = createMonotonicExamClock({
          attemptId: attempt.id,
          blockIndex: attempt.active_block_index ?? 0,
          expiresAtIso: nextExpiresAt,
          serverNowIso: nowIso
        });
        setSeconds(restoredSeconds);
        setAttempt(prev =>
          prev
            ? {
                ...prev,
                expires_at: nextExpiresAt,
                server_now: nowIso
              }
            : prev
        );
        if (attempt.is_local) {
          resumeLocalAttemptWithRemainingSeconds(attempt.id, restoredSeconds, {
            allowExtendPastCurrentExpiry: true
          });
        }
        saveActiveExamResume({
          attemptId: attempt.id,
          packageId: attempt.package_id,
          isLocal: Boolean(attempt.is_local),
          lastQuestionIndex: indexRef.current,
          remainingSeconds: restoredSeconds,
          paused: false,
          pausedAt: null
        });
      } else if (!allowPause && monotonicClockRef.current) {
        // Immediately sample monotonic/wall elapsed progress on return to screen
        const sample = sampleMonotonicExamClock(monotonicClockRef.current);
        setSeconds(sample.remainingSeconds);
      }

      if (awayStartRef.current !== null) {
        awayStartRef.current = null;
        const currentDraft =
          recoverExamDraftSync(attempt.id) || createDraftFromAttempt(attempt);
        const updatedTelemetry = recordAwayReturn(
          currentDraft.telemetry,
          Date.now()
        );
        persistExamDraftSync({
          ...currentDraft,
          currentIndex: indexRef.current,
          telemetry: updatedTelemetry
        });
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        pauseSimulation('visibility');
      } else {
        resumeSimulation();
      }
    };
    const onBlur = () => {
      pauseSimulation('blur');
    };
    const onFocus = () => {
      resumeSimulation();
    };
    const onPageHide = () => {
      pauseSimulation('visibility');
    };
    const onPageShow = () => {
      resumeSimulation();
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, [page, attempt?.id, attempt?.status, attempt?.is_local, attempt?.mode, attempt?.active_block_index]);

  useEffect(() => {
    const expiryKey = attempt
      ? `${attempt.id}:${attempt.active_block_index ?? 0}`
      : '';
    if (
      page === 'exam' &&
      attempt?.status === 'active' &&
      seconds === 0 &&
      !busy &&
      autoFinished.current !== expiryKey
    ) {
      autoFinished.current = expiryKey;
      run(async () => {
        if (attempt.is_local) {
          if (hasNextExamBlock(attempt)) {
            const nextAttempt = advanceLocalAttemptBlock(attempt.id);
            const nextBlock = getActiveExamBlock(nextAttempt);
            setData(nextAttempt);
            if (nextBlock) {
              setIndex(nextBlock.startIndex);
            }
            setConfirmFinish(false);
            setHistory(getLocalHistory());
          } else {
            const a = finalizeLocalAttempt(attempt.id);
            setData(a);
            setHistory(getLocalHistory());
          }
        } else if (attempt.mode === 'exam' && hasNextExamBlock(attempt)) {
          const currentDraft =
            recoverExamDraftSync(attempt.id) || createDraftFromAttempt(attempt);
          const nextAttempt = await api<Attempt>('advance_block', {
            attempt_id: attempt.id,
            writer,
            answers: currentDraft.answers,
            flags: currentDraft.flags,
            telemetry: currentDraft.telemetry
          });
          monotonicClockRef.current = null;
          setData(nextAttempt);
          const nextBlock = getActiveExamBlock(nextAttempt);
          if (nextAttempt.status === 'active' && nextBlock) {
            setIndex(nextBlock.startIndex);
          }
          setConfirmFinish(false);
        } else if (attempt.mode === 'exam') {
          const currentDraft =
            recoverExamDraftSync(attempt.id) || createDraftFromAttempt(attempt);
          const batchPayload = buildBatchSubmitPayload({
            attemptId: attempt.id,
            writer,
            idempotencyKey: currentDraft.idempotencyKey,
            answers: currentDraft.answers,
            flags: currentDraft.flags,
            telemetry: currentDraft.telemetry
          });
          const controller = new AbortController();
          syncAbortRef.current?.abort();
          syncAbortRef.current = controller;
          const a = await submitExamBatchWithRetry<Attempt>(
            batchPayload,
            payload =>
              api<Attempt>('submit_batch', payload, {
                signal: controller.signal
              }),
            {
              signal: controller.signal,
              onStatusChange: status => setSyncStatus(status)
            }
          );
          setData(a);
        } else {
          const a = await api<Attempt>('get', { attempt_id: attempt.id });
          setData(a);
        }
      }).catch(() => {});
    }
  }, [seconds, page, busy, attempt?.id, attempt?.is_local, attempt?.active_block_index]);

  useEffect(() => {
    if (!activeDialog) return;
    const dialog = document.querySelector<HTMLElement>('[role=dialog]');
    if (!dialog) return;
    const previous = document.activeElement as HTMLElement | null;
    const selector =
      'button:not(:disabled),input:not(:disabled),select,textarea,a[href]';
    dialog.querySelector<HTMLElement>(selector)?.focus();
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      if (activeDialog === 'demoConfirmFinish') setDemoConfirmFinish(false);
      else if (activeDialog === 'confirmFinish') setConfirmFinish(false);
      else if (activeDialog === 'pendingPackage') setPendingPackage(null);
      else if (activeDialog === 'showQris') setShowQris(false);
      else if (activeDialog === 'login') setLogin(false);
    };
    const trap = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const list = Array.from(dialog.querySelectorAll<HTMLElement>(selector));
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener('keydown', onEscape);
    dialog.addEventListener('keydown', trap);
    return () => {
      window.removeEventListener('keydown', onEscape);
      dialog.removeEventListener('keydown', trap);
      previous?.focus();
    };
  }, [activeDialog]);

  const q = attempt?.questions[index];
  const saved = q ? attempt?.answers[q.code]?.option : undefined;
  const dirty = !!picked && picked !== saved;

  useEffect(() => {
    setPicked(q ? attempt?.answers[q.code]?.option || '' : '');
  }, [q?.code, attempt?.id, saved]);

  useEffect(() => {
    if (page !== 'exam') return;
    const before = (e: BeforeUnloadEvent) => {
      if (dirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', before);
    return () => window.removeEventListener('beforeunload', before);
  }, [dirty, page]);

  useEffect(() => {
    if ((page !== 'home' && page !== 'demo') || testimonials.length <= 1) return;
    let fadeTimeout: ReturnType<typeof setTimeout> | null = null;
    const intervalId = setInterval(() => {
      setTestiFading(true);
      fadeTimeout = setTimeout(() => {
        setActiveTestiIdx(prev => (prev + 1) % testimonials.length);
        setTestiFading(false);
      }, 340);
    }, 4200);
    return () => {
      clearInterval(intervalId);
      if (fadeTimeout) clearTimeout(fadeTimeout);
    };
  }, [page, testimonials.length]);

  function splitTestimonialAuthor(rawName: string): {
    personName: string;
    profession: string;
    separator: string;
  } {
    const emDashIdx = rawName.indexOf(' — ');
    if (emDashIdx !== -1) {
      return {
        personName: rawName.slice(0, emDashIdx),
        profession: rawName.slice(emDashIdx + 3),
        separator: ' — '
      };
    }
    const hyphenIdx = rawName.indexOf(' - ');
    if (hyphenIdx !== -1) {
      return {
        personName: rawName.slice(0, hyphenIdx),
        profession: rawName.slice(hyphenIdx + 3),
        separator: ' - '
      };
    }
    return { personName: rawName, profession: '', separator: '' };
  }

  function renderSpeechBubbleTestimonial(
    sectionTestId: string,
    cardTestId?: string
  ) {
    if (testimonials.length === 0) return null;
    const currentIdx = activeTestiIdx % testimonials.length;
    const currentTesti = testimonials[currentIdx] || testimonials[0];
    const { personName, profession, separator } = splitTestimonialAuthor(
      currentTesti.name
    );
    return (
      <section
        className="ugc-testimonial-stage speech-bubble-stage"
        aria-label="Testimoni peserta CAT Siap ASN"
        data-testid={sectionTestId}
      >
        <article
          className={`ugc-testimonial-card speech-bubble-card callout-testimonial-card ${
            testiFading ? 'is-fading-out' : 'is-fading-in'
          }`}
          data-testid={cardTestId}
          aria-live="polite"
        >
          <div className="ugc-speech-bubble callout-speech-bubble">
            <div className="callout-bubble-top">
              <span className="callout-verified-badge">
                <CheckCircle2 size={12} /> ULASAN PESERTA TERVERIFIKASI
              </span>
            </div>
            <p className="ugc-testimonial-text">“{currentTesti.text}”</p>
          </div>
          <div className="ugc-testimonial-name callout-author-bar">
            <span className="ugc-author-icon" aria-hidden="true">
              <User size={15} />
            </span>
            <span className="ugc-author-meta">
              <strong className="ugc-author-person">{personName}</strong>
              {profession && (
                <span className="ugc-author-profession">
                  {separator}
                  {profession}
                </span>
              )}
            </span>
          </div>
        </article>
      </section>
    );
  }

  function go(p: Page) {
    setPage(p);
    if (p === 'demo') {
      setDemoStarted(false);
    }
    setSidebar(false);
    setError('');
    try {
      window.scrollTo(0, 0);
    } catch {
      // Ignore in test environments without window.scrollTo
    }
    setPromo(getPromoConfig());
    setTestimonials(getTestimonials());
    if (p === 'home' || p === 'history') {
      if (profile?.enabled) run(loadDashboard);
      else setHistory(getLocalHistory());
    }
  }

  async function openAttempt(id: string) {
    await run(async () => {
      const savedResume = loadActiveExamResume();
      let a: Attempt;
      if (id.startsWith('local-')) {
        a = getLocalAttempt(id);
      } else {
        a = await api<Attempt>('get', { attempt_id: id });
      }
      if (a.status !== 'active' && savedResume?.attemptId === id) {
        clearActiveExamResume();
      }
      const activeBlock = getActiveExamBlock(a);
      const minIdx = activeBlock ? activeBlock.startIndex : 0;
      const maxIdx = activeBlock
        ? activeBlock.endIndex
        : Math.max(0, a.questions.length - 1);
      const resumeIdx =
        a.status === 'active' && savedResume?.attemptId === id
          ? Math.min(maxIdx, Math.max(minIdx, savedResume.lastQuestionIndex))
          : minIdx;
      monotonicClockRef.current = null;
      setIndex(resumeIdx);
      setExamPaused(false);
      pausedRemainingRef.current = null;
      setError('');
      setConfirmNotice('');
      setTelemetryNotice('');
      setSidebar(false);
      if (a.status === 'active') {
        void requestAppFullscreen();
      }
      setPage(a.status === 'active' ? 'exam' : 'result');
      setData(a);
    });
  }

  function startLocalPackageSession(pkg: Package) {
    void requestAppFullscreen();
    const a = startLocalAttempt(pkg.id, {
      cpnsFormation: selectedCpnsFormation,
      pppkTeknisMode: selectedPppkTeknisMode
    });
    const activeBlock = getActiveExamBlock(a);
    const initialSeconds =
      activeBlock?.durationSeconds ??
      (isPppkTrack(pkg.exam_track, pkg.id)
        ? pkg.duration
        : pkg.official_format
          ? getCpnsDurationSeconds(selectedCpnsFormation, pkg.duration)
          : pkg.duration);
    setIndex(activeBlock?.startIndex ?? 0);
    setFlags({});
    setExamPaused(false);
    pausedRemainingRef.current = null;
    setError('');
    setConfirmNotice('');
    setTelemetryNotice('');
    setSidebar(false);
    setLogin(false);
    setShowQris(false);
    setPendingPackage(null);
    setSelectedLocalPkg(null);
    setPage('exam');
    setData(a);
    saveActiveExamResume({
      attemptId: a.id,
      packageId: pkg.id,
      isLocal: true,
      lastQuestionIndex: activeBlock?.startIndex ?? 0,
      remainingSeconds: initialSeconds,
      paused: false,
      pausedAt: null
    });
    setHistory(getLocalHistory());
  }

  async function start() {
    if (!pendingPackage) return;
    if (!isPremiumUser) {
      setPendingPackage(null);
      setLogin(true);
      return;
    }
    void requestAppFullscreen();
    if (
      !prodMode &&
      (pendingPackage.id === 'pppk-resmi-145' ||
        pendingPackage.id === 'pppk-kompetensi-25' ||
        pendingPackage.id === 'pppk-guru-2027' ||
        pendingPackage.id === 'pppk-nakes-2027' ||
        pendingPackage.id === 'teknis-lainnya-2027' ||
        pendingPackage.id === 'pppk-ke-pns-2027' ||
        pendingPackage.id === 'non-guru-ke-asn-2027' ||
        pendingPackage.id === 'non-guru-asn-2027' ||
        localRole !== null ||
        !configured)
    ) {
      startLocalPackageSession(pendingPackage);
      return;
    }
    await run(async () => {
      const a = await api<Attempt>('start', {
        package_id: pendingPackage.id,
        formation_category: selectedCpnsFormation,
        pppk_teknis_mode: selectedPppkTeknisMode,
        request_id: safeRandomUUID(),
        writer
      });
      const activeBlock = getActiveExamBlock(a);
      const startIndex = activeBlock?.startIndex ?? 0;
      monotonicClockRef.current = null;
      setIndex(startIndex);
      setFlags({});
      setExamPaused(false);
      pausedRemainingRef.current = null;
      setError('');
      setConfirmNotice('');
      setTelemetryNotice('');
      setSidebar(false);
      setPage('exam');
      setData(a);
      saveActiveExamResume({
        attemptId: a.id,
        packageId: pendingPackage.id,
        isLocal: false,
        lastQuestionIndex: startIndex,
        remainingSeconds: computeServerRemainingSeconds(
          a.expires_at,
          computeClockOffsetMs(a.server_now)
        ),
        paused: false,
        pausedAt: null
      });
      setPendingPackage(null);
    });
  }

  function navigate(i: number) {
    if (!attempt) {
      setIndex(Math.max(0, i));
      return;
    }
    const activeBlock = getActiveExamBlock(attempt);
    const minIdx = activeBlock ? activeBlock.startIndex : 0;
    const maxIdx = activeBlock
      ? activeBlock.endIndex
      : Math.max(0, attempt.questions.length - 1);
    setIndex(Math.min(maxIdx, Math.max(minIdx, i)));
  }

  function toggleFlag(code: string) {
    if (!attempt) return;
    const next = { ...flags, [code]: !flags[code] };
    setFlags(next);
    setAttemptFlags(attempt.id, next);
    if (attempt.mode === 'exam' && attempt.status === 'active') {
      if (!recoverExamDraftSync(attempt.id)) {
        persistExamDraftSync(createDraftFromAttempt(attempt));
      }
      toggleFlagInDraftSync(attempt.id, code);
    }
  }

  async function save() {
    if (!q || !attempt || !picked) return;
    if (attempt.is_local) {
      try {
        setError('');
        const a = saveLocalAnswer(attempt.id, q.code, picked);
        if (a.mode === 'exam' && a.status === 'active') {
          if (!recoverExamDraftSync(a.id)) {
            persistExamDraftSync(createDraftFromAttempt(a));
          }
          saveAnswerInDraftSync(a.id, q.code, picked, index);
        }
        setData(a);
        if (a.mode === 'exam' && a.status === 'active') {
          const activeBlock = getActiveExamBlock(a);
          const maxBlockIdx = activeBlock
            ? activeBlock.endIndex
            : a.questions.length - 1;
          setIndex(Math.min(index + 1, maxBlockIdx));
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Terjadi kesalahan.');
      }
      return;
    }
    if (attempt.mode === 'exam' && attempt.status === 'active') {
      if (!recoverExamDraftSync(attempt.id)) {
        persistExamDraftSync(createDraftFromAttempt(attempt));
      }
      const updatedDraft = saveAnswerInDraftSync(
        attempt.id,
        q.code,
        picked,
        index
      );
      const savedNowIso = new Date().toISOString();
      const chosenOption = picked;
      const chosenCode = q.code;
      setAttempt(prev => {
        if (!prev || prev.id !== attempt.id) return prev;
        return {
          ...prev,
          revision: prev.revision + 1,
          answers: mergeAnswersByTimestamp(
            prev.answers,
            updatedDraft?.answers || {
              [chosenCode]: { option: chosenOption, saved_at: savedNowIso }
            }
          )
        };
      });
      setSyncStatus('local_saved');
      const activeBlock = getActiveExamBlock(attempt);
      const maxBlockIdx = activeBlock
        ? activeBlock.endIndex
        : attempt.questions.length - 1;
      setIndex(Math.min(index + 1, maxBlockIdx));
      return;
    }
    const targetAttemptId = attempt.id;
    const targetCode = q.code;
    const targetOption = picked;
    saveQueueRef.current.enqueue(targetCode, targetOption, async () => {
      await run(async () => {
        const latestRevision = attemptRef.current?.revision ?? attempt.revision;
        const a = await api<Attempt>('save', {
          attempt_id: targetAttemptId,
          code: targetCode,
          option: targetOption,
          revision: latestRevision,
          writer,
          request_id: safeRandomUUID()
        });
        setData(a);
        if (a.mode === 'exam' && a.status === 'active') {
          const activeBlock = getActiveExamBlock(a);
          const maxBlockIdx = activeBlock
            ? activeBlock.endIndex
            : a.questions.length - 1;
          setIndex(prev => Math.min(prev + 1, maxBlockIdx));
        }
      });
    });
  }

  async function finish() {
    if (!attempt) return;
    if (attempt.is_local) {
      try {
        setError('');
        if (hasNextExamBlock(attempt)) {
          const nextAttempt = advanceLocalAttemptBlock(attempt.id);
          const nextBlock = getActiveExamBlock(nextAttempt);
          setData(nextAttempt);
          if (nextBlock) {
            setIndex(nextBlock.startIndex);
          }
          setConfirmFinish(false);
          setHistory(getLocalHistory());
          return;
        }
        const a = finalizeLocalAttempt(attempt.id);
        setData(a);
        setConfirmFinish(false);
        setHistory(getLocalHistory());
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Terjadi kesalahan.');
      }
      return;
    }
    await run(async () => {
      if (attempt.mode === 'exam' && hasNextExamBlock(attempt)) {
        const currentDraft =
          recoverExamDraftSync(attempt.id) || createDraftFromAttempt(attempt);
        const nextAttempt = await api<Attempt>('advance_block', {
          attempt_id: attempt.id,
          writer,
          answers: currentDraft.answers,
          flags: currentDraft.flags,
          telemetry: currentDraft.telemetry
        });
        monotonicClockRef.current = null;
        setData(nextAttempt);
        const nextBlock = getActiveExamBlock(nextAttempt);
        if (nextAttempt.status === 'active' && nextBlock) {
          setIndex(nextBlock.startIndex);
          saveActiveExamResume({
            attemptId: nextAttempt.id,
            packageId: nextAttempt.package_id,
            isLocal: false,
            lastQuestionIndex: nextBlock.startIndex,
            remainingSeconds: computeServerRemainingSeconds(
              nextAttempt.expires_at,
              computeClockOffsetMs(nextAttempt.server_now)
            ),
            paused: false,
            pausedAt: null
          });
        }
        setConfirmFinish(false);
        return;
      }
      if (attempt.mode === 'exam') {
        const currentDraft =
          recoverExamDraftSync(attempt.id) || createDraftFromAttempt(attempt);
        const batchPayload = buildBatchSubmitPayload({
          attemptId: attempt.id,
          writer,
          idempotencyKey: currentDraft.idempotencyKey,
          answers: currentDraft.answers,
          flags: currentDraft.flags,
          telemetry: currentDraft.telemetry
        });
        const controller = new AbortController();
        syncAbortRef.current?.abort();
        syncAbortRef.current = controller;
        const a = await submitExamBatchWithRetry<Attempt>(
          batchPayload,
          payload =>
            api<Attempt>('submit_batch', payload, {
              signal: controller.signal
            }),
          {
            signal: controller.signal,
            onStatusChange: status => setSyncStatus(status)
          }
        );
        setData(a);
      } else {
        const a = await api<Attempt>('finalize', {
          attempt_id: attempt.id,
          writer
        });
        setData(a);
      }
      setConfirmFinish(false);
      await loadDashboard();
    });
  }

  const finished = history.filter(h => h.result);
  const best = finished.length
    ? Math.max(
        ...finished.map(h => Math.round((h.result!.total / h.result!.maximum) * 100))
      )
    : null;

  function openLoginModal() {
    setEmail('');
    setPassword('');
    setRecoverName('');
    setRecoverWa('');
    setError('');
    setAuthMessage('');
    setShowPassword(false);
    setAuthMode('login');
    setLogin(true);
  }

  function requirePremiumAccount(pkg?: Package) {
    if (pkg) setSelectedLocalPkg(pkg);
    if (!isPremiumUser) {
      openLoginModal();
      return;
    }
    if (pkg) {
      setPendingPackage(pkg);
    }
  }

  function packageClick(p: Package) {
    requirePremiumAccount(p);
  }

  function openQrisForPackage(pkgId?: string) {
    setQrisInitialPackageId(pkgId);
    setShowQris(true);
  }

  function switchAdminPreviewPackage(packageId: string) {
    if (isProdMode() || !isAdminUser) {
      return;
    }
    const updatedAdmin = setAdminPreviewPackage(packageId);
    if (updatedAdmin) {
      setActiveUser(updatedAdmin);
    }
  }

  function signOutAll() {
    syncAbortRef.current?.abort();
    syncAbortRef.current = null;
    saveQueueRef.current.cancel();
    saveQueueRef.current = createSerializedSaveQueue();
    clearActiveSessionToken();
    setLocalVipRole(null);
    setLocalRole(null);
    setActiveUser(null);
    const client = supabase;
    if (session && client) {
      run(async () => {
        await client.auth.signOut();
      });
    } else {
      setPage('home');
    }
  }

  const defaults: Package[] = [
    {
      id: 'twk-30',
      title: 'Fokus TWK · Penalaran Kebangsaan',
      mode: 'learn',
      duration: 6000,
      count: 30,
      official_format: false,
      exam_track: 'CPNS',
      badge: 'VIP · SKD CPNS'
    },
    {
      id: 'tiu-35',
      title: 'Fokus TIU · Numerik & Silogisme',
      mode: 'learn',
      duration: 6000,
      count: 35,
      official_format: false,
      exam_track: 'CPNS',
      badge: 'VIP · SKD CPNS'
    },
    {
      id: 'tkp-45',
      title: 'Fokus TKP · Dilema Birokrasi & AI',
      mode: 'learn',
      duration: 6000,
      count: 45,
      official_format: false,
      exam_track: 'CPNS',
      badge: 'VIP · SKD CPNS'
    },
    {
      id: 'latihan-100',
      title: 'Akselerasi Intensif · Semua Subtes',
      mode: 'learn',
      duration: 6000,
      count: 100,
      official_format: false,
      exam_track: 'CPNS',
      badge: 'VIP · INTENSIF'
    },
    {
      id: 'simulasi-110',
      title: 'Tryout Penuh CAT BKN · Passing Grade',
      mode: 'exam',
      duration: 6000,
      count: 110,
      official_format: true,
      exam_track: 'CPNS',
      badge: 'VIP · CAT BKN'
    }
  ];

  const pageLabels: Record<Page, string> = {
    home: 'Beranda',
    latihan: 'Latihan FR 2024–2025',
    simulasi: 'Tryout CAT 2027',
    account: 'Akun & Riwayat Belajar',
    history: 'Akun & Riwayat Belajar',
    admin: 'Panel Admin',
    exam: 'Ruang Ujian CAT BKN',
    result: 'Hasil Sesi CAT',
    demo: 'Uji Coba CAT BKN',
    bank2027: isPremiumUser
      ? 'Dashboard Bank Soal 2027'
      : 'Kisi-kisi 2027'
  };

  // Produk peserta HANYA berasal dari order yang sudah diverifikasi Admin (tanpa fallback ke paket lain)
  const verifiedMemberPackageIds: string[] = (() => {
    if (isAdminUser) return salesPackages.map(sp => sp.id);
    const idSet = new Set<string>();
    if (session && profile?.enabled) {
      (profile.verified_package_ids || []).forEach(id => {
        if (id) idSet.add(id);
      });
      if (profile.package_id) idSet.add(profile.package_id);
    }
    if (
      !prodMode &&
      activeUser &&
      activeUser.enabled &&
      activeUser.approvedAt &&
      activeUser.packageId
    ) {
      idSet.add(activeUser.packageId);
    }
    return Array.from(idSet);
  })();

  const verifiedSalesPackages: SalesPackage2027[] = salesPackages.filter(sp =>
    verifiedMemberPackageIds.includes(sp.id)
  );

  const activeMemberSalesPkg: SalesPackage2027 | null =
    verifiedSalesPackages[0] || null;

  const scopedMemberExamPackages: Package[] = (() => {
    if (isAdminUser) return PACKAGES_2027;
    if (verifiedSalesPackages.length === 0) return [];
    const allowedIds = new Set<string>();
    verifiedSalesPackages.forEach(sp => {
      (sp.examPackageIds || []).forEach(eid => allowedIds.add(eid));
    });
    return PACKAGES_2027.filter(p => allowedIds.has(p.id));
  })();

  const timelinePackages: Package[] = isParticipantUser
    ? scopedMemberExamPackages
    : packages.length
      ? packages
      : defaults;

  const activeDemoQuestions = demoQuestions;
  const activeDemoTrackMeta =
    TRIAL_TRACKS.find(t => t.id === demoTrack) || TRIAL_TRACKS[0];
  const currentDemoQ = activeDemoQuestions[demoIndex] || activeDemoQuestions[0];
  const demoAnsweredCount = activeDemoQuestions.filter(
    item => demoScores[item.code] !== undefined
  ).length;
  const demoFlaggedCount = activeDemoQuestions.filter(
    item => !!demoFlags[item.code]
  ).length;
  const demoAccumulatedScore = activeDemoQuestions.reduce(
    (sum, item) => sum + (demoScores[item.code] ?? 0),
    0
  );
  const demoMaxPossible = demoAnsweredCount * 5;

  function selectDemoTrack(nextTrack: TrialTrackId) {
    setDemoTrack(nextTrack);
    setDemoQuestions(shuffleTrialQuestions(TRIAL_QUESTIONS_BY_TRACK[nextTrack]));
    setDemoStarted(true);
    setDemoIndex(0);
    setDemoChoice('');
    setDemoChecked(false);
    setDemoScores({});
    setDemoFlags({});
    setDemoFinished(false);
    setDemoScoreExpanded(false);
    setDemoNavFilter('all');
    try {
      window.scrollTo(0, 0);
    } catch {
      // Ignore in jsdom
    }
  }

  function checkCurrentDemoAnswer() {
    if (!demoChoice || !currentDemoQ) return;
    const chosenOpt = currentDemoQ.options.find(o => o.id === demoChoice);
    const earned = chosenOpt?.score ?? 0;
    setDemoScores(prev => ({ ...prev, [currentDemoQ.code]: earned }));
    setDemoChecked(true);
  }

  const isExamFullscreen = page === 'exam';

  return (
    <div
      className={`app ${sidebar && !isExamFullscreen ? 'nav-open' : 'nav-collapsed'} ${
        isExamFullscreen ? 'exam-fullscreen-active' : ''
      }`}
    >
      <a className="skip-link" href="#konten-utama">
        Lewati ke konten
      </a>
      {sidebar && !desktop && !isExamFullscreen && (
        <button
          className="scrim"
          aria-label="Tutup menu"
          onClick={() => setSidebar(false)}
        />
      )}
      {!isExamFullscreen && (
      <aside
        id="app-sidebar"
        ref={drawer}
        aria-label="Navigasi utama"
        className={`sidebar ${sidebar ? 'open' : ''}`}
      >
        <div className="sidebar-head">
          <a href="/" className="brand">
            <span className="brand-icon brand-icon-svg-wrap">
              <img
                src="/icon.svg?v=2027d"
                alt=""
                aria-hidden="true"
                className="brand-mark-img"
                width={32}
                height={32}
              />
            </span>
            <span>
              CAT<span className="brand-sub">SIAP ASN</span>
            </span>
          </a>
          <button
            className="nav-close"
            aria-label="Tutup panel navigasi"
            onClick={() => setSidebar(false)}
          >
            <X size={18} />
          </button>
        </div>
        <div className="workspace-label">
          {isAdminUser
            ? 'DASHBOARD ADMIN'
            : isPremiumUser
            ? 'DASHBOARD PENGGUNA'
            : 'NAVIGASI UTAMA'}
        </div>
        <nav>
          {isAdminUser ? (
            <>
              <button
                className={page === 'admin' ? 'active' : ''}
                onClick={() => go('admin')}
              >
                <ShieldCheck size={19} />
                Dashboard Admin
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebar(false);
                  signOutAll();
                }}
              >
                <LogOut size={19} />
                Keluar Akun
              </button>
            </>
          ) : isPremiumUser ? (
            <>
              <button
                className={page === 'home' ? 'active' : ''}
                onClick={() => go('home')}
              >
                <LayoutDashboard size={19} />
                Beranda
              </button>
              <button
                className={page === 'latihan' ? 'active' : ''}
                onClick={() => go('latihan')}
              >
                <BookOpen size={19} />
                Latihan
              </button>
              <button
                className={page === 'simulasi' ? 'active' : ''}
                onClick={() => go('simulasi')}
              >
                <Target size={19} />
                Tryout
              </button>
              <button
                className={
                  page === 'account' || page === 'history' ? 'active' : ''
                }
                onClick={() => go('account')}
              >
                <User size={19} />
                Akun
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebar(false);
                  signOutAll();
                }}
              >
                <LogOut size={19} />
                Keluar Akun
              </button>
            </>
          ) : (
            <>
              <button
                className={page === 'home' ? 'active' : ''}
                onClick={() => go('home')}
              >
                <LayoutDashboard size={19} />
                Beranda
              </button>
              <button
                className={page === 'bank2027' ? 'active' : ''}
                onClick={() => go('bank2027')}
              >
                <Database size={19} />
                Kisi-kisi 2027
              </button>
              <button
                className={page === 'demo' ? 'active' : ''}
                onClick={() => {
                  setDemoIndex(0);
                  setDemoChoice('');
                  setDemoChecked(false);
                  go('demo');
                }}
              >
                <BookOpen size={19} />
                Uji Coba
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebar(false);
                  openLoginModal();
                }}
              >
                <User size={19} />
                Akun Saya
              </button>
            </>
          )}
        </nav>

        {!isPremiumUser ? (
          <div className="sidebar-promo-box sidebar-promo-minimal" data-testid="sidebar-promo-box">
            <div className="sidebar-promo-top">
              <span className="mini-promo-badge">Hemat {discountPct}%</span>
              <span className="sidebar-promo-tag">Promo Terbatas</span>
            </div>
            <strong>Buka Modul &amp; Tryout CAT 2027</strong>
            <div className="sidebar-price-line">
              <span>{formatRupiah(promo.discountPrice)}</span>
              <del>{formatRupiah(promo.originalPrice)}</del>
            </div>
            <button
              type="button"
              className="btn gold small wide sidebar-promo-cta"
              onClick={() => {
                setSidebar(false);
                setShowQris(true);
              }}
            >
              <span>Dapatkan Promo!</span>
              <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        ) : isAdminUser ? (
          <div className="sidebar-note">
            <strong>Mode Admin Pengelola</strong>
            <p>
              Kelola order realtime, akun member, paket, testimoni &amp; bank soal.
            </p>
          </div>
        ) : (
          <div className="sidebar-note">
            <strong>Produk Terverifikasi</strong>
            <p>
              {activeMemberSalesPkg ? (
                <>
                  <b>{activeMemberSalesPkg.title}</b> siap diakses kapan saja.
                </>
              ) : (
                'Menunggu verifikasi pembayaran oleh Admin.'
              )}
            </p>
          </div>
        )}

        <div className="sidebar-bottom" data-testid="sidebar-trust-banner">
          <ShieldCheck size={16} aria-hidden="true" />
          <span>Jalur Terpercaya Lulus CPNS Nomor 1 di Indonesia</span>
        </div>
      </aside>
      )}

      <div className="main">
        {!isExamFullscreen && (
        <header className="topbar">
          <div className="topbar-left">
            <a
              href="/"
              className="header-brand"
              onClick={e => {
                e.preventDefault();
                go(isAdminUser ? 'admin' : 'home');
              }}
            >
              <span className="brand-icon small-brand-icon brand-icon-svg-wrap">
                <img
                  src="/icon.svg?v=2027d"
                  alt=""
                  aria-hidden="true"
                  className="brand-mark-img"
                  width={26}
                  height={26}
                />
              </span>
              <span className="header-brand-text">
                <strong>CAT SIAP ASN</strong>
                <small>
                  {isAdminUser
                    ? 'Panel Pengelola · Admin'
                    : isPremiumUser
                      ? activeUser?.name || participant.fullName
                      : 'Persiapan SSCASN 2027'}
                </small>
              </span>
            </a>
          </div>

          <div className="topbar-right">
            <nav className="desktop-top-nav" aria-label="Menu utama header">
              {isAdminUser ? (
                <button
                  type="button"
                  className={page === 'admin' ? 'active' : ''}
                  onClick={() => go('admin')}
                >
                  <ShieldCheck size={16} />
                  <span>Dashboard Admin</span>
                </button>
              ) : isPremiumUser ? (
                <>
                  <button
                    type="button"
                    className={page === 'home' ? 'active' : ''}
                    onClick={() => go('home')}
                  >
                    <LayoutDashboard size={16} />
                    <span>Beranda</span>
                  </button>
                  <button
                    type="button"
                    className={page === 'latihan' ? 'active' : ''}
                    onClick={() => go('latihan')}
                  >
                    <BookOpen size={16} />
                    <span>Latihan</span>
                  </button>
                  <button
                    type="button"
                    className={page === 'simulasi' ? 'active' : ''}
                    onClick={() => go('simulasi')}
                  >
                    <Target size={16} />
                    <span>Tryout</span>
                  </button>
                  <button
                    type="button"
                    className={
                      page === 'account' || page === 'history' ? 'active' : ''
                    }
                    onClick={() => go('account')}
                  >
                    <User size={16} />
                    <span>Akun</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className={page === 'home' ? 'active' : ''}
                    onClick={() => go('home')}
                  >
                    <LayoutDashboard size={16} />
                    <span>Beranda</span>
                  </button>
                  <button
                    type="button"
                    className={page === 'bank2027' ? 'active' : ''}
                    onClick={() => go('bank2027')}
                  >
                    <Database size={16} />
                    <span>Modul</span>
                  </button>
                  <button
                    type="button"
                    className={page === 'demo' ? 'active' : ''}
                    onClick={() => {
                      setDemoIndex(0);
                      setDemoChoice('');
                      setDemoChecked(false);
                      go('demo');
                    }}
                  >
                    <BookOpen size={16} />
                    <span>Uji Coba</span>
                  </button>
                </>
              )}
            </nav>

            <div className="top-actions">
              <PWAInstallButton compact />
              {!isPremiumUser && (
                <button
                  type="button"
                  className="btn gold small desktop-only-btn"
                  onClick={() => setShowQris(true)}
                >
                  <QrCode size={14} /> Dapatkan Promo!
                </button>
              )}
              {isPremiumUser ? (
                <>
                  <span className="avatar">
                    {session?.user.email?.slice(0, 1).toUpperCase() ||
                      activeUser?.email?.slice(0, 1).toUpperCase() ||
                      'V'}
                  </span>
                  <button
                    className="icon"
                    title="Keluar"
                    aria-label="Keluar"
                    onClick={signOutAll}
                  >
                    <LogOut size={18} />
                  </button>
                </>
              ) : (
                <button className="btn small" onClick={openLoginModal}>
                  <User size={15} /> Masuk
                </button>
              )}
            </div>

            <button
              type="button"
              className="icon mobile-menu transparent-hamburger"
              aria-label="Buka menu"
              aria-expanded={sidebar}
              aria-controls="app-sidebar"
              onClick={() => setSidebar(!sidebar)}
            >
              <Menu size={22} />
            </button>
          </div>
        </header>
        )}

        {!isExamFullscreen && !online && (
          <div className="notice warning">
            <WifiOff size={18} strokeWidth={1.75} />
            Koneksi sempat terputus. Jawaban Anda aman tersimpan di perangkat ini dan akan dikirim ulang otomatis.
          </div>
        )}
        {!isExamFullscreen && error && (
          <div className="notice error" role="alert">
            {error}
            <button
              className="icon"
              aria-label="Tutup pesan"
              onClick={() => setError('')}
            >
              <X size={16} strokeWidth={1.75} />
            </button>
          </div>
        )}
        {!isExamFullscreen && confirmNotice && (
          <div
            className="notice modern-confirm-notice"
            role="status"
            data-testid="confirm-admin-notice"
          >
            <div className="modern-notice-content">
              <span className="modern-notice-pulse" aria-hidden="true" />
              <CheckCircle2 size={18} strokeWidth={1.75} />
              <strong>{confirmNotice}</strong>
            </div>
            <button
              className="icon"
              aria-label="Tutup pemberitahuan"
              onClick={() => setConfirmNotice('')}
            >
              <X size={16} strokeWidth={1.75} />
            </button>
          </div>
        )}
        {!isExamFullscreen && session && profile && !profile.enabled && (
          <div className="notice warning">
            Akun Anda sedang menunggu aktivasi pengelola. Sambil menunggu, Anda tetap bisa mencoba latihan diagnostik 10 soal.
          </div>
        )}

        <main
          id="konten-utama"
          ref={mainContentRef}
          className="content"
          inert={sidebar && !desktop ? true : undefined}
        >
          {page === 'home' && (
            <>
              {/* 1. HERO: PROPOSISI NILAI JELAS DALAM 3 DETIK + CTA UTAMA & SEKUNDER */}
              {isParticipantUser ? (
                <section className="member-minimal-workspace">
                  <div className="member-minimal-main">
                    <div className="member-minimal-meta-row">
                      <span className="member-meta-status">
                        <CheckCircle2 size={14} strokeWidth={2} />{' '}
                        {activeMemberSalesPkg
                          ? 'Produk Terverifikasi Admin'
                          : 'Menunggu Verifikasi Admin'}
                      </span>
                      {activeMemberSalesPkg && (
                        <>
                          <span className="member-meta-sep" aria-hidden="true">·</span>
                          <span>{activeMemberSalesPkg.title}</span>
                        </>
                      )}
                      {activeUser?.enabled && (
                        <>
                          <span className="member-meta-sep" aria-hidden="true">·</span>
                          <span>Akses Aktif · Terverifikasi</span>
                        </>
                      )}
                    </div>
                    <h1 className="gsap-mask-reveal">
                      Halo, {activeUser?.name || participant.fullName}
                    </h1>
                    <p>
                      {activeMemberSalesPkg
                        ? `Hanya paket yang sudah Anda order & diverifikasi Admin yang aktif di akun ini (${verifiedSalesPackages.map(sp => sp.title).join(', ')}).`
                        : 'Belum ada produk terverifikasi di akun Anda. Silakan pilih paket atau konfirmasi pembayaran ke Admin agar produk segera aktif.'}
                    </p>

                    {activeMemberSalesPkg ? (
                      <div className="question-actions" style={{ marginTop: 14 }}>
                        <button
                          type="button"
                          className="btn"
                          onClick={() => go('latihan')}
                        >
                          <BookOpen size={16} strokeWidth={1.75} /> Mulai Latihan
                        </button>
                        <button
                          type="button"
                          className="btn secondary"
                          onClick={() => go('simulasi')}
                        >
                          <Target size={16} strokeWidth={1.75} /> Tryout CAT 2027{' '}
                          <ArrowRight size={15} strokeWidth={1.75} />
                        </button>
                        <button
                          type="button"
                          className="btn secondary"
                          onClick={() => go('account')}
                        >
                          <User size={16} strokeWidth={1.75} /> Akun &amp; Unduh PDF
                        </button>
                      </div>
                    ) : (
                      <div className="question-actions" style={{ marginTop: 14 }}>
                        <button
                          type="button"
                          className="btn gold"
                          onClick={() => openQrisForPackage(salesPackages[0]?.id)}
                        >
                          <QrCode size={16} strokeWidth={1.75} /> Order Paket Sekarang
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="member-minimal-summary">
                    <div className="member-mini-stat">
                      <span>Produk Aktif</span>
                      <strong className="tabular-num">{scopedMemberExamPackages.length} Modul</strong>
                      <small>{activeMemberSalesPkg?.title || 'Belum terverifikasi'}</small>
                    </div>
                    <div className="member-mini-stat">
                      <span>Bank Soal</span>
                      <strong className="tabular-num">{ALL_2027_QUESTIONS.length} Butir</strong>
                      <small>SKD & Kompetensi PPPK</small>
                    </div>
                  </div>
                </section>
              ) : (
                <HeroTestimonialCarousel
                  onSelectPackage={handleFocusPackageFromHero}
                />
              )}

              {/* 2. RINGKASAN PROGRES MEMBER (dihilangkan total dari Beranda publik web & mobile) */}
              {isPremiumUser && (
                <section
                  className="progress-visual-card minimal-progress-panel pro-progress-card"
                  aria-label="Ringkasan latihan"
                  data-testid="pro-progress-card"
                >
                  <div className="pro-card-header">
                    <div className="pro-card-heading">
                      <h2>Progres Latihan Anda</h2>
                    </div>
                    <button
                      type="button"
                      className="btn secondary small"
                      onClick={() => go('history')}
                    >
                      <TrendingUp size={15} strokeWidth={1.75} aria-hidden="true" />{' '}
                      Riwayat ({history.length})
                    </button>
                  </div>

                  <div className="pro-metrics-strip">
                    <div className="pro-metric-cell">
                      <span className="pro-metric-label">Sesi diselesaikan</span>
                      <strong className="pro-metric-value tabular-num">
                        {String(finished.length)}
                      </strong>
                      <span className="pro-metric-detail">
                        {finished.length
                          ? 'Lanjutkan jadwal latihan Anda'
                          : 'Mulai sesi pertama Anda'}
                      </span>
                    </div>
                    <div className="pro-metric-cell">
                      <span className="pro-metric-label">Skor tertinggi</span>
                      <strong className="pro-metric-value tabular-num">
                        {best === null ? '—' : `${best}%`}
                      </strong>
                      <span className="pro-metric-detail">
                        Persentase dari skor maksimal
                      </span>
                    </div>
                    <div className="pro-metric-cell pro-metric-cell-wide">
                      <span className="pro-metric-label">Bank Soal Aktif</span>
                      <strong className="pro-metric-value tabular-num">
                        {ALL_2027_QUESTIONS.length} Butir
                      </strong>
                      <span className="pro-metric-detail">
                        SKD CPNS · Kompetensi PPPK
                      </span>
                    </div>
                  </div>

                  {best !== null && (
                    <div className="progress-chart-bars minimal-chart-grid pro-progress-bars">
                      <div className="chart-bar-row">
                        <div className="chart-bar-meta">
                          <strong>TWK</strong>
                          <span className="tabular-num">Ambang 65</span>
                        </div>
                        <div className="chart-track">
                          <div
                            className="chart-fill twk-fill"
                            style={{
                              width: `${Math.min(100, Math.max(45, best))}%`
                            }}
                          />
                        </div>
                      </div>
                      <div className="chart-bar-row">
                        <div className="chart-bar-meta">
                          <strong>TIU</strong>
                          <span className="tabular-num">Ambang 80</span>
                        </div>
                        <div className="chart-track">
                          <div
                            className="chart-fill tiu-fill"
                            style={{
                              width: `${Math.min(100, Math.max(50, best + 4))}%`
                            }}
                          />
                        </div>
                      </div>
                      <div className="chart-bar-row">
                        <div className="chart-bar-meta">
                          <strong>TKP & SJT</strong>
                          <span className="tabular-num">Ambang 166</span>
                        </div>
                        <div className="chart-track">
                          <div
                            className="chart-fill tkp-fill"
                            style={{
                              width: `${Math.min(100, Math.max(60, best + 8))}%`
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </section>
              )}

              {/* 3. MEMBER VIP: HANYA PRODUK TERVERIFIKASI ADMIN | PUBLIK: PILIHAN 4 PAKET BELAJAR */}
              {isParticipantUser ? (
                <section
                  className="member-active-modules-section pro-modules-section"
                  aria-label="Modul tryout aktif"
                >
                  <div className="pro-section-head">
                    <div>
                      <h2>Produk &amp; Modul Terverifikasi Anda</h2>
                      <p className="pro-section-sub">
                        {verifiedSalesPackages.length > 0
                          ? verifiedSalesPackages.map(sp => sp.title).join(' · ')
                          : 'Belum ada produk terverifikasi Admin pada akun ini.'}
                      </p>
                    </div>
                  </div>

                  {scopedMemberExamPackages.length === 0 ? (
                    <div className="admin-empty-box">
                      <p>
                        Pesanan Anda belum diverifikasi Admin. Setelah Admin menyetujui order Anda, produk dan seluruh modul tryout akan otomatis tampil di sini.
                      </p>
                    </div>
                  ) : (
                    <div className="member-modules-grid pro-modules-grid">
                      {scopedMemberExamPackages.map((pkg, idx) => (
                        <article
                          key={pkg.id}
                          className="member-module-card pro-module-card"
                        >
                          <div className="pro-module-meta-line tabular-num">
                            <span>{String(idx + 1).padStart(2, '0')}</span>
                            <span aria-hidden="true">·</span>
                            <span>{pkg.count} soal</span>
                            <span aria-hidden="true">·</span>
                            <span>{Math.round(pkg.duration / 60)} menit</span>
                            <span aria-hidden="true">·</span>
                            <span>{pkg.mode === 'exam' ? 'Standar CAT BKN' : 'Mode Latihan'}</span>
                          </div>
                          <h3 className="pro-module-title">{pkg.title}</h3>
                          {pkg.description && (
                            <p className="pro-module-desc">{pkg.description}</p>
                          )}
                          <div className="pro-module-actions">
                            <button
                              type="button"
                              className={`btn small pro-module-btn ${pkg.mode === 'exam' ? '' : 'secondary'}`}
                              onClick={() => setPendingPackage(pkg)}
                            >
                              {pkg.mode === 'exam' ? 'Mulai Tryout' : 'Mulai Latihan'}
                              <ArrowRight size={16} strokeWidth={1.9} aria-hidden="true" />
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              ) : (
                <section className="pro-packages-section" aria-label="Pilihan paket belajar">
                  <div className="pro-section-head">
                    <div>
                      <h2>Pilih Paket Sesuai Bidang Formasi</h2>
                      <p className="pro-section-sub">
                        Empat jalur utama CPNS dan PPPK dengan soal terpisah per formasi.
                      </p>
                    </div>
                  </div>

                  <div
                    className="sales-packages-two-grid pro-packages-grid"
                    data-testid="sales-packages-grid"
                  >
                    {salesPackages.map(sp => {
                      const pkgSavePct = calculateDiscountPercent(
                        sp.originalPrice,
                        sp.discountPrice
                      );
                      const trackClass =
                        sp.trackType === 'pppk_guru_bidang'
                          ? 'guru-track'
                          : sp.trackType === 'pppk_nakes'
                            ? 'nakes-track'
                            : sp.trackType === 'cpns_teknis'
                              ? 'cpns-track'
                              : 'nonguru-track';
                      const isHighlighted = highlightedPkgId === sp.id;
                      return (
                        <article
                          key={sp.id}
                          id={`pkg-card-${sp.id}`}
                          data-package-id={sp.id}
                          className={`sales-package-card pkg-modern-card pro-pkg-card wc-pkg-card ${trackClass}${isHighlighted ? ' is-hero-focused' : ''}`}
                        >
                          <PackageCardBanner
                            trackType={sp.trackType}
                            title={sp.title}
                            savePct={pkgSavePct}
                            pkgId={sp.id}
                          />

                          <div className="wc-pkg-body">
                            <div className="pro-pkg-title-block">
                              <h3>{sp.title}</h3>
                              <p className="pro-pkg-subtitle">{sp.subtitle}</p>
                            </div>

                            <details className="pkg-formation-collapse pro-pkg-details">
                              <summary className="pkg-formation-summary pro-pkg-summary">
                                <span>Informasi Formasi &amp; Fasilitas</span>
                                <ChevronDown size={16} strokeWidth={1.9} aria-hidden="true" />
                              </summary>
                              <div className="pkg-formation-body pro-pkg-details-body">
                                <div className="pkg-details-features-block">
                                  <strong className="pkg-details-block-heading">Fasilitas Paket:</strong>
                                  <ul className="pro-pkg-features pro-pkg-features-inside">
                                    {sp.features.map((feat, idx) => (
                                      <li key={idx}>
                                        <CheckCircle2
                                          size={15}
                                          strokeWidth={2}
                                          className="pro-pkg-check"
                                          aria-hidden="true"
                                        />
                                        <span>{feat}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <div className="pkg-details-insights-block">
                                  <div className="pkg-insight-row">
                                    <strong>Formasi:</strong>
                                    <span>{sp.targetFields}</span>
                                  </div>
                                  {sp.passingGradeSummary && (
                                    <div className="pkg-insight-row">
                                      <strong>Ambang Batas:</strong>
                                      <span>{sp.passingGradeSummary}</span>
                                    </div>
                                  )}
                                  {sp.bestStrategy && (
                                    <div className="pkg-insight-row">
                                      <strong>Fokus Penilaian:</strong>
                                      <span>{sp.bestStrategy}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </details>

                            <div className="pro-pkg-footer">
                              <div className="pro-pkg-price">
                                <div className="pro-pkg-price-meta">
                                  <span>Sekali Bayar</span>
                                  <del className="tabular-num">
                                    {formatRupiah(sp.originalPrice)}
                                  </del>
                                </div>
                                <strong className="pro-pkg-price-now tabular-num">
                                  {formatRupiah(sp.discountPrice)}
                                </strong>
                              </div>
                              <button
                                type="button"
                                className="btn pro-pkg-buy-btn wc-pkg-buy-btn pkg-buy-action-btn"
                                aria-label={`Dapatkan Promo! ${sp.title}`}
                                title={`Dapatkan Promo! ${sp.title}`}
                                onClick={() => openQrisForPackage(sp.id)}
                              >
                                <ShoppingBag
                                  size={16}
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                                <span>Dapatkan Promo!</span>
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 4. TESTIMONI & FAQ RINGKAS (KHUSUS HALAMAN PUBLIK) */}
              {!isPremiumUser && (
                <>
                  {renderSpeechBubbleTestimonial(
                    'dashboard-testimonial-section',
                    'active-testimonial-card'
                  )}

                  <section
                    className="compact-faq-section"
                    aria-label="Pertanyaan umum peserta"
                  >
                    <div className="minimal-section-bar">
                      <div className="minimal-section-title">
                        <h2>Pertanyaan Umum</h2>
                      </div>
                    </div>
                    <div className="compact-faq-list">
                      <details className="compact-faq-item">
                        <summary>
                          <span>Apakah bisa mencoba soal sebelum membeli paket?</span>
                          <ChevronDown size={15} strokeWidth={1.75} />
                        </summary>
                        <p>
                          Bisa. Kerjakan 10 soal diagnostik per jalur tes di menu Uji Coba tanpa perlu akun.
                        </p>
                      </details>
                      <details className="compact-faq-item">
                        <summary>
                          <span>Bagaimana cara menerima Kode Masuk 8 Angka setelah bayar QRIS?</span>
                          <ChevronDown size={15} strokeWidth={1.75} />
                        </summary>
                        <p>
                          Setelah memindai QRIS dan mengirim bukti lewat WhatsApp konfirmasi, admin mengaktifkan akun dan mengirimkan kode masuk 8 angka Anda.
                        </p>
                      </details>
                      <details className="compact-faq-item">
                        <summary>
                          <span>Apa yang terjadi jika koneksi internet terputus saat tryout?</span>
                          <ChevronDown size={15} strokeWidth={1.75} />
                        </summary>
                        <p>
                          Jawaban tersimpan otomatis di perangkat dan disinkronkan kembali begitu koneksi pulih.
                        </p>
                      </details>
                    </div>
                  </section>
                </>
              )}
            </>
          )}

          {page === 'bank2027' && (
            <BankExplorer2027
              participant={participant}
              onUpdateParticipant={patch =>
                setParticipant(saveParticipantProfile(patch))
              }
              isPremiumUser={isPremiumUser}
              onRequireAccount={pkg => requirePremiumAccount(pkg)}
              onStartLocalPackage={pkg => requirePremiumAccount(pkg)}
              promo={promo}
              onOpenQris={() => openQrisForPackage(undefined)}
              timelinePackages={timelinePackages}
              activeSalesPackageTitle={activeMemberSalesPkg?.title}
              onSelectStepPackage={pkg => packageClick(pkg)}
            />
          )}

          {page === 'demo' && (
            <div
              className={`cat-exam-wrapper eye-comfort-exam-room scale-${examTextScale}`}
              data-testid="demo-exam-room"
            >
              {!demoStarted ? (
                <section
                  className="trial-picker-screen"
                  aria-label="Pilih Jenis Tes Uji Coba CAT BKN"
                  data-testid="trial-track-selector"
                >
                  <div className="trial-picker-head">
                    <h1>Pilih Jenis Tes Uji Coba</h1>
                    <p>
                      Pilih jalur formasi di bawah ini untuk mulai mengerjakan soal sesuai bidang tes Anda.
                    </p>
                  </div>
                  <div
                    className="trial-picker-grid"
                    role="list"
                    aria-label="Daftar jenis tes uji coba"
                  >
                    {TRIAL_TRACKS.map(track => (
                      <button
                        key={track.id}
                        type="button"
                        data-testid={`trial-track-btn-${track.id}`}
                        className="trial-picker-card trial-picker-card-navy"
                        onClick={() => selectDemoTrack(track.id)}
                      >
                        <div className="trial-picker-card-body">
                          <strong>{track.label}</strong>
                          <p>{track.subtitle}</p>
                          <span className="trial-picker-subtests">
                            {track.subtestsLabel}
                          </span>
                        </div>
                        <span className="trial-picker-cta trial-picker-cta-amber">
                          Mulai <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              ) : (
                <>
                  <div className="trial-active-bar" data-testid="trial-active-bar">
                    <button
                      type="button"
                      className="trial-back-btn"
                      data-testid="trial-change-track-btn"
                      onClick={() => setDemoStarted(false)}
                    >
                      <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
                      <span>Ganti Jenis Tes</span>
                    </button>
                    <div className="trial-active-title">
                      <strong>{activeDemoTrackMeta.label}</strong>
                    </div>
                  </div>

              {/* B. STICKY EXAM HEADER & STATUS PRESISI */}
              <header
                className="exam-sticky-topbar demo-sticky-topbar"
                aria-label="Header Uji Coba CAT BKN"
              >
                <div className="exam-topbar-left">
                  <span className="exam-active-q-pill tabular-num">
                    <strong>
                      {currentDemoQ.subTrack || currentDemoQ.category}
                    </strong>
                    <span className="exam-q-divider">•</span>
                    <span>
                      Soal {demoIndex + 1}/{activeDemoQuestions.length}
                    </span>
                  </span>
                  <span
                    className={`exam-sync-micro-badge ${
                      online ? 'is-green' : 'is-amber'
                    }`}
                  >
                    <span className="sync-dot" aria-hidden="true" />
                    <span className="sync-text">
                      {online ? 'Tersimpan' : 'Offline Lokal'}
                    </span>
                  </span>
                </div>

                <div
                  className="exam-timer-pill timer-normal tabular-num"
                  role="status"
                  aria-live="polite"
                >
                  <Clock3 size={14} strokeWidth={2} aria-hidden="true" />
                  <strong>
                    Uji Coba · CAT {currentDemoQ.examEdition || '2025'}
                  </strong>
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
                      disabled={examTextScale === 'normal'}
                      onClick={() => {
                        const next = stepExamTextScale(examTextScale, 'down');
                        setExamTextScale(next);
                        saveExamTextScale(next);
                      }}
                    >
                      A-
                    </button>
                    <button
                      type="button"
                      className="scale-btn"
                      aria-label="Perbesar ukuran teks soal (A+)"
                      disabled={examTextScale === 'large'}
                      onClick={() => {
                        const next = stepExamTextScale(examTextScale, 'up');
                        setExamTextScale(next);
                        saveExamTextScale(next);
                      }}
                    >
                      A+
                    </button>
                  </div>

                  <button
                    type="button"
                    className="exam-header-finish-btn"
                    onClick={() => setDemoConfirmFinish(true)}
                  >
                    <span>Selesai</span>
                  </button>
                </div>
              </header>

              {/* C. KOTAK SKOR DIAGNOSTIK YANG CERDAS & TIDAK MEMAKAN LAYAR */}
              <section
                className="cat-status-bar demo-status-bar compact-exam-summary-bar"
                aria-label="Ringkasan status jawaban uji coba"
              >
                <div className="compact-summary-row">
                  <div
                    className="timer cat-timer-box diagnostic-score-box compact-diagnostic-pill"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="diagnostic-score-icon">
                      {demoChecked || demoFinished ? (
                        <LottieLightBadge
                          variant="celebration-badge"
                          loop={false}
                          size={22}
                        />
                      ) : (
                        <Target size={16} strokeWidth={1.75} />
                      )}
                    </div>
                    <div className="diagnostic-score-meta">
                      <small>
                        SKOR UJI COBA ({demoAnsweredCount}/
                        {activeDemoQuestions.length} SOAL)
                      </small>
                      <strong className="tabular-num">
                        {demoAccumulatedScore}{' '}
                        <span>/ {activeDemoQuestions.length * 5}</span>
                      </strong>
                    </div>
                  </div>

                  <div className="cat-counters demo-clean-counters compact-counters-strip desktop-only-counters">
                    <span className="cat-counter green tabular-num">
                      <i>
                        <Check size={11} strokeWidth={2.5} aria-hidden="true" />
                      </i>
                      <span className="cat-counter-label">Sudah Dijawab:</span>
                      <b>{demoAnsweredCount}</b>
                    </span>
                    <span className="cat-counter red tabular-num">
                      <i>
                        <AlertTriangle
                          size={11}
                          strokeWidth={2.25}
                          aria-hidden="true"
                        />
                      </i>
                      <span className="cat-counter-label">Belum Dijawab:</span>
                      <b>{activeDemoQuestions.length - demoAnsweredCount}</b>
                    </span>
                    <span className="cat-counter yellow tabular-num">
                      <i>
                        <HelpCircle
                          size={11}
                          strokeWidth={2.25}
                          aria-hidden="true"
                        />
                      </i>
                      <span className="cat-counter-label">Ragu-ragu:</span>
                      <b>{demoFlaggedCount}</b>
                    </span>
                  </div>

                  <button
                    type="button"
                    className="summary-toggle-detail-btn"
                    aria-expanded={demoScoreExpanded || demoFinished}
                    onClick={() => setDemoScoreExpanded(prev => !prev)}
                  >
                    <span>
                      {demoScoreExpanded || demoFinished
                        ? 'Tutup Rincian'
                        : 'Rincian Skor'}
                    </span>
                  </button>
                </div>

                {(demoScoreExpanded || demoFinished) && (
                  <div
                    className="diagnostic-expanded-scorecard"
                    data-testid="diagnostic-expanded-scorecard"
                  >
                    <div className="diagnostic-scorecard-head">
                      <div>
                        <strong>
                          Rekapitulasi Skor Uji Coba · {activeDemoTrackMeta.label}
                        </strong>
                        <p className="tabular-num">
                          Terjawab {demoAnsweredCount} dari{' '}
                          {activeDemoQuestions.length} soal • Capaian saat ini:{' '}
                          <b>
                            {demoMaxPossible > 0
                              ? Math.round(
                                  (demoAccumulatedScore /
                                    (activeDemoQuestions.length * 5)) *
                                    100
                                )
                              : 0}
                            %
                          </b>{' '}
                          (Target Aman ≥ 75%)
                        </p>
                      </div>
                      <span
                        className={`pill tabular-num ${
                          demoAccumulatedScore >= 35 ? 'pg-pass' : 'pg-fail'
                        }`}
                      >
                        {demoAccumulatedScore >= 35
                          ? 'MEMENUHI TARGET DIAGNOSTIK'
                          : `${demoAccumulatedScore} / ${activeDemoQuestions.length * 5} POIN`}
                      </span>
                    </div>

                    <div className="diagnostic-meter-grid">
                      {(() => {
                        const groups = [
                          {
                            key: 'CAT2025',
                            label: 'FR CAT 2025 (4 Soal)',
                            items: activeDemoQuestions.filter(
                              d => d.examEdition === '2025'
                            )
                          },
                          {
                            key: 'CAT2026',
                            label: 'FR CAT 2026 (3 Soal)',
                            items: activeDemoQuestions.filter(
                              d => d.examEdition === '2026'
                            )
                          },
                          {
                            key: 'CAT2027',
                            label: 'Prediksi CAT 2027 (3 Soal)',
                            items: activeDemoQuestions.filter(
                              d => d.examEdition === '2027'
                            )
                          }
                        ];
                        return groups.map(grp => {
                          const earned = grp.items.reduce(
                            (sum, item) => sum + (demoScores[item.code] ?? 0),
                            0
                          );
                          const maxPts = grp.items.length * 5;
                          const pct =
                            maxPts > 0
                              ? Math.round((earned / maxPts) * 100)
                              : 0;
                          return (
                            <div
                              key={grp.key}
                              className="diagnostic-meter-card"
                            >
                              <div className="diagnostic-meter-top">
                                <span>{grp.label}</span>
                                <strong className="tabular-num">
                                  {earned}/{maxPts} ({pct}%)
                                </strong>
                              </div>
                              <div
                                className="result-subtest-meter"
                                aria-hidden="true"
                              >
                                <span style={{ width: `${pct}%` }} />
                              </div>
                            </div>
                          );
                        });
                      })()}
                    </div>
                  </div>
                )}

                <div
                  className="demo-stepper cat-inline-stepper"
                  role="navigation"
                  aria-label="Navigasi cepat 10 soal uji coba"
                >
                  {activeDemoQuestions.map((item, idx) => {
                    const answeredScore = demoScores[item.code];
                    const isCurrent = idx === demoIndex;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        className={`demo-step-pill ${
                          isCurrent ? 'current' : ''
                        } ${answeredScore !== undefined ? 'done' : ''}`}
                        onClick={() => {
                          setDemoIndex(idx);
                          setDemoChoice('');
                          setDemoChecked(false);
                        }}
                      >
                        <span className="step-num tabular-num">{idx + 1}</span>{' '}
                        <span className="step-cat">
                          {item.subTrack === 'PPPK_KE_ASN'
                            ? 'PPPK→PNS'
                            : item.subTrack === 'NON_GURU_ASN'
                              ? 'Non-Guru'
                              : item.subTrack || item.category}
                        </span>
                        <span
                          className={`step-edition-dot is-${
                            item.examEdition || '2025'
                          }`}
                        >
                          {item.examEdition === '2027'
                            ? '27'
                            : item.examEdition === '2026'
                              ? '26'
                              : '25'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* GRID UJI COBA IDENTIK SIMULASI CAT BKN */}
              <div className="exam-grid demo-exam-grid eye-comfort-grid">
                <section className="question-card cat-question-panel eye-comfort-card">
                  <div className="question-top cat-question-header eye-comfort-question-top">
                    <div className="cat-q-badges">
                      <span className="pill dark tabular-num">
                        SOAL NO. {demoIndex + 1}
                      </span>
                      <span
                        className={`pill edition-pill is-${
                          currentDemoQ.examEdition || '2025'
                        }`}
                      >
                        CAT {currentDemoQ.examEdition || '2025'}
                      </span>
                      {currentDemoQ.regulationRef && (
                        <span className="cat-reg-badge">
                          {currentDemoQ.regulationRef}
                        </span>
                      )}
                    </div>
                  </div>

                  <QuestionBody
                    q={currentDemoQ}
                    picked={demoChoice}
                    disabled={demoChecked}
                    reviewMode={demoChecked}
                    textScale={examTextScale}
                    onPick={setDemoChoice}
                  />

                  {demoChecked && (
                    <Explanation q={currentDemoQ} picked={demoChoice} />
                  )}

                  <div className="cat-save-bar">
                    <div className="save-state" aria-live="polite">
                      {demoChecked ? (
                        <span className="save-state-inline">
                          <CheckCircle2
                            size={15}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />{' '}
                          Jawaban telah diperiksa · Bobot poin tercatat di skor
                          diagnostik
                        </span>
                      ) : demoChoice ? (
                        <span className="save-state-inline">
                          <AlertTriangle
                            size={15}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />{' '}
                          Pilihan dipilih — Klik &ldquo;Periksa jawaban&rdquo;
                          untuk melihat bedah pembahasan
                        </span>
                      ) : (
                        'Pilih salah satu opsi jawaban di atas'
                      )}
                    </div>
                    <span className="cat-shortcut-hint">
                      Mode Latihan Diagnostik
                    </span>
                  </div>

                  {/* F. BOTTOM ACTION BAR (THUMB-ZONE) & TOMBOL RAGU-RAGU */}
                  <div className="question-actions cat-action-bar exam-thumb-action-bar">
                    <button
                      type="button"
                      className="btn secondary thumb-nav-btn"
                      disabled={demoIndex === 0}
                      onClick={() => {
                        setDemoIndex(Math.max(0, demoIndex - 1));
                        setDemoChoice('');
                        setDemoChecked(false);
                      }}
                    >
                      <ChevronLeft size={16} strokeWidth={1.75} />{' '}
                      <span>Sebelumnya</span>
                    </button>

                    <div className="thumb-center-actions">
                      <button
                        type="button"
                        className={`btn amber thumb-flag-btn ${
                          demoFlags[currentDemoQ.code] ? 'flagged-active' : ''
                        }`}
                        onClick={() =>
                          setDemoFlags(prev => ({
                            ...prev,
                            [currentDemoQ.code]: !prev[currentDemoQ.code]
                          }))
                        }
                      >
                        <Flag size={15} strokeWidth={1.75} />{' '}
                        <span>
                          {demoFlags[currentDemoQ.code]
                            ? 'Ditandai Ragu-ragu'
                            : 'Ragu-ragu'}
                        </span>
                      </button>

                      <button
                        type="button"
                        className="btn secondary thumb-drawer-trigger mobile-only-drawer-btn"
                        aria-label="Daftar Soal"
                        onClick={() => setDemoDrawerOpen(true)}
                      >
                        <span>Daftar Soal</span>
                      </button>
                    </div>

                    {!demoChecked ? (
                      <button
                        type="button"
                        className="btn thumb-primary-btn"
                        disabled={!demoChoice}
                        onClick={checkCurrentDemoAnswer}
                      >
                        <span>Periksa jawaban</span>{' '}
                        <CheckCircle2 size={17} strokeWidth={1.75} />
                      </button>
                    ) : demoIndex < activeDemoQuestions.length - 1 ? (
                      <button
                        type="button"
                        className="btn thumb-primary-btn"
                        onClick={() => {
                          setDemoIndex(demoIndex + 1);
                          setDemoChoice('');
                          setDemoChecked(false);
                        }}
                      >
                        <span>Soal berikutnya</span>{' '}
                        <ChevronRight size={17} strokeWidth={1.75} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn gold thumb-primary-btn"
                        onClick={() => setDemoConfirmFinish(true)}
                      >
                        <span>Kumpulkan</span>{' '}
                        <CheckCircle2 size={17} strokeWidth={1.75} />
                      </button>
                    )}
                  </div>

                  <div className="demo-card-subfooter">
                    <button
                      type="button"
                      className="btn secondary demo-packages-link-btn"
                      onClick={() => go('home')}
                    >
                      Pilih paket belajar{' '}
                      <ArrowRight size={16} strokeWidth={1.75} />
                    </button>
                  </div>
                </section>

                {/* PANEL KANAN ATAS: NAVIGASI NOMOR SOAL (DESKTOP STICKY) */}
                <aside
                  className="navigator cat-navigator demo-number-navigator desktop-sticky-navigator"
                  aria-label="Navigasi nomor soal"
                >
                  <div className="nav-heading">
                    <h2>Navigasi Nomor Soal</h2>
                    <span className="tabular-num">
                      {demoAnsweredCount}/{activeDemoQuestions.length} Terjawab
                    </span>
                  </div>
                  <progress
                    value={demoAnsweredCount}
                    max={activeDemoQuestions.length}
                  />

                  <div
                    className="drawer-filter-tabs"
                    role="tablist"
                    aria-label="Filter daftar soal diagnostik"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={demoNavFilter === 'all'}
                      className={`filter-tab-btn tabular-num ${
                        demoNavFilter === 'all' ? 'active' : ''
                      }`}
                      onClick={() => setDemoNavFilter('all')}
                    >
                      Semua ({activeDemoQuestions.length})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={demoNavFilter === 'unanswered'}
                      className={`filter-tab-btn tabular-num ${
                        demoNavFilter === 'unanswered' ? 'active' : ''
                      }`}
                      onClick={() => setDemoNavFilter('unanswered')}
                    >
                      Belum ({activeDemoQuestions.length - demoAnsweredCount})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={demoNavFilter === 'flagged'}
                      className={`filter-tab-btn tabular-num ${
                        demoNavFilter === 'flagged' ? 'active' : ''
                      }`}
                      onClick={() => setDemoNavFilter('flagged')}
                    >
                      Ragu-ragu ({demoFlaggedCount})
                    </button>
                  </div>

                  <div className="legend cat-legend compact-one-line-legend">
                    <span>
                      <i className="cat-box-green" /> Dijawab
                    </span>
                    <span>
                      <i className="cat-box-yellow" /> Ragu
                    </span>
                    <span>
                      <i className="cat-box-empty" /> Belum
                    </span>
                  </div>

                  <div className="number-grid eye-comfort-number-grid">
                    {activeDemoQuestions
                      .map((item, idx) => ({ item, idx }))
                      .filter(({ item }) => {
                        if (demoNavFilter === 'unanswered')
                          return demoScores[item.code] === undefined;
                        if (demoNavFilter === 'flagged')
                          return !!demoFlags[item.code];
                        return true;
                      })
                      .map(({ item, idx }) => {
                        const isDone = demoScores[item.code] !== undefined;
                        const isFlagged = !!demoFlags[item.code];
                        const stateClass = isFlagged
                          ? 'flagged cat-flagged'
                          : isDone
                            ? 'answered cat-answered'
                            : 'cat-unanswered';
                        return (
                          <button
                            key={item.code}
                            type="button"
                            aria-label={`Nomor ${idx + 1}${
                              isDone ? ', sudah dijawab' : ', belum dijawab'
                            }${isFlagged ? ', ragu-ragu' : ''}`}
                            aria-current={
                              idx === demoIndex ? 'step' : undefined
                            }
                            className={`${stateClass} ${
                              idx === demoIndex ? 'current' : ''
                            } tabular-num`}
                            onClick={() => {
                              setDemoIndex(idx);
                              setDemoChoice('');
                              setDemoChecked(false);
                            }}
                          >
                            <span className="num-label">{idx + 1}</span>
                            {isFlagged && (
                              <span className="flag-dot" aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                  </div>
                </aside>

                {/* KARTU PROMO + TESTIMONI DI BAWAHNYA (DI DESKTOP DI BAWAH NOMOR KANAN, DI MOBILE DI BAGIAN BAWAH HALAMAN) */}
                <div
                  className="demo-promo-testimonial-col"
                  data-testid="demo-promo-testimonial-col"
                >
                  <div
                    className="cat-demo-promo-card cat-demo-promo-minimal"
                    data-testid="demo-promo-card"
                  >
                    <div className="cat-demo-promo-top">
                      <span className="cat-demo-promo-badge">
                        Hemat {discountPct}%
                      </span>
                      <span className="cat-demo-promo-subtag">Promo Terbatas</span>
                    </div>
                    <h3>Buka Modul &amp; Tryout CAT 2027</h3>
                    <p>
                      Akses paket latihan lengkap, pembahasan mudah dipahami, dan evaluasi ambang batas.
                    </p>
                    <div className="cat-demo-promo-price">
                      <strong>{formatRupiah(promo.discountPrice)}</strong>
                      <del>{formatRupiah(promo.originalPrice)}</del>
                    </div>
                    <div className="promo-center-cta-wrap">
                      <button
                        type="button"
                        className="btn-cool-promo centered-cool-promo"
                        onClick={() => openQrisForPackage(undefined)}
                      >
                        <span>Dapatkan Promo!</span>
                        <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {renderSpeechBubbleTestimonial(
                    'demo-testimonial-section',
                    'demo-active-testimonial-card'
                  )}
                </div>
              </div>

              {/* E. MOBILE & TABLET BOTTOM SHEET DRAWER (< 1024px) UNTUK DIAGNOSTIK 10 SOAL */}
              {demoDrawerOpen && (
                <div
                  className="exam-sheet-overlay"
                  role="presentation"
                  onClick={() => setDemoDrawerOpen(false)}
                >
                  <section
                    className="exam-bottom-sheet"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Daftar Nomor Soal Diagnostik"
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="sheet-drag-handle" aria-hidden="true" />
                    <div className="sheet-header">
                      <div>
                        <h3>Daftar Nomor Soal</h3>
                        <p className="tabular-num">
                          Terjawab {demoAnsweredCount} dari{' '}
                          {activeDemoQuestions.length} soal
                        </p>
                      </div>
                      <button
                        type="button"
                        className="sheet-close-btn"
                        aria-label="Tutup daftar soal"
                        onClick={() => setDemoDrawerOpen(false)}
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div
                      className="drawer-status-summary-grid tabular-num"
                      data-testid="demo-drawer-status-summary"
                    >
                      <div className="drawer-status-tile is-answered">
                        <i aria-hidden="true">
                          <Check size={12} strokeWidth={2.6} />
                        </i>
                        <span className="drawer-status-label">Sudah Dijawab</span>
                        <strong>{demoAnsweredCount}</strong>
                      </div>
                      <div className="drawer-status-tile is-unanswered">
                        <i aria-hidden="true">
                          <AlertTriangle size={12} strokeWidth={2.4} />
                        </i>
                        <span className="drawer-status-label">Belum Dijawab</span>
                        <strong>
                          {activeDemoQuestions.length - demoAnsweredCount}
                        </strong>
                      </div>
                      <div className="drawer-status-tile is-flagged">
                        <i aria-hidden="true">
                          <HelpCircle size={12} strokeWidth={2.4} />
                        </i>
                        <span className="drawer-status-label">Ragu-ragu</span>
                        <strong>{demoFlaggedCount}</strong>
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
                        aria-selected={demoNavFilter === 'all'}
                        className={`filter-tab-btn tabular-num ${
                          demoNavFilter === 'all' ? 'active' : ''
                        }`}
                        onClick={() => setDemoNavFilter('all')}
                      >
                        Semua ({activeDemoQuestions.length})
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={demoNavFilter === 'unanswered'}
                        className={`filter-tab-btn tabular-num ${
                          demoNavFilter === 'unanswered' ? 'active' : ''
                        }`}
                        onClick={() => setDemoNavFilter('unanswered')}
                      >
                        Belum ({activeDemoQuestions.length - demoAnsweredCount})
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={demoNavFilter === 'flagged'}
                        className={`filter-tab-btn tabular-num ${
                          demoNavFilter === 'flagged' ? 'active' : ''
                        }`}
                        onClick={() => setDemoNavFilter('flagged')}
                      >
                        Ragu-ragu ({demoFlaggedCount})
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
                      <div className="number-grid eye-comfort-number-grid">
                        {activeDemoQuestions
                          .map((item, idx) => ({ item, idx }))
                          .filter(({ item }) => {
                            if (demoNavFilter === 'unanswered')
                              return demoScores[item.code] === undefined;
                            if (demoNavFilter === 'flagged')
                              return !!demoFlags[item.code];
                            return true;
                          })
                          .map(({ item, idx }) => {
                            const isDone = demoScores[item.code] !== undefined;
                            const isFlagged = !!demoFlags[item.code];
                            const stateClass = isFlagged
                              ? 'flagged cat-flagged'
                              : isDone
                                ? 'answered cat-answered'
                                : 'cat-unanswered';
                            return (
                              <button
                                key={item.code}
                                type="button"
                                aria-label={`Pilih soal nomor ${idx + 1}`}
                                className={`${stateClass} ${
                                  idx === demoIndex ? 'current' : ''
                                } tabular-num`}
                                onClick={() => {
                                  setDemoIndex(idx);
                                  setDemoChoice('');
                                  setDemoChecked(false);
                                  setDemoDrawerOpen(false);
                                }}
                              >
                                <span className="num-label">{idx + 1}</span>
                                {isFlagged && (
                                  <span
                                    className="flag-dot"
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* MODAL KONFIRMASI SELESAI UJI COBA DIAGNOSTIK 10 SOAL */}
              {demoConfirmFinish && (
                <div className="modal-overlay" role="presentation">
                  <section
                    className="modal exam-finish-confirm-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="demo-finish-title"
                  >
                    <h2 id="demo-finish-title">
                      Selesaikan Uji Coba {activeDemoTrackMeta.label}?
                    </h2>
                    <p>
                      Ringkasan pengerjaan {activeDemoQuestions.length} soal uji
                      coba Anda sebelum melihat rekapitulasi skor akhir:
                    </p>
                    <div className="finish-summary-grid tabular-num">
                      <div className="finish-stat-chip is-answered">
                        <span>Sudah Dijawab</span>
                        <strong>{demoAnsweredCount}</strong>
                      </div>
                      <div className="finish-stat-chip is-flagged">
                        <span>Masih Ragu-ragu</span>
                        <strong>{demoFlaggedCount}</strong>
                      </div>
                      <div className="finish-stat-chip is-unanswered">
                        <span>Belum Dijawab</span>
                        <strong>
                          {activeDemoQuestions.length - demoAnsweredCount}
                        </strong>
                      </div>
                    </div>

                    <div className="question-actions finish-modal-actions">
                      {activeDemoQuestions.length - demoAnsweredCount > 0 && (
                        <button
                          type="button"
                          className="btn secondary"
                          onClick={() => {
                            const firstUnansweredIdx =
                              activeDemoQuestions.findIndex(
                                item => demoScores[item.code] === undefined
                              );
                            if (firstUnansweredIdx !== -1) {
                              setDemoIndex(firstUnansweredIdx);
                              setDemoChoice('');
                              setDemoChecked(false);
                            }
                            setDemoConfirmFinish(false);
                          }}
                        >
                          Cek Soal Belum Dijawab
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn secondary"
                        onClick={() => setDemoConfirmFinish(false)}
                      >
                        Kembali
                      </button>
                      <button
                        type="button"
                        className="btn"
                        onClick={() => {
                          setDemoFinished(true);
                          setDemoScoreExpanded(true);
                          setDemoConfirmFinish(false);
                        }}
                      >
                        Ya, Kumpulkan Sekarang
                      </button>
                    </div>
                  </section>
                </div>
              )}
                </>
              )}
            </div>
          )}

          {page === 'latihan' && isPremiumUser && activeMemberSalesPkg && (
            <MemberLatihanView
              orderedPackage={activeMemberSalesPkg}
              allSalesPackages={salesPackages}
              isAdmin={isAdminUser}
              textScale={examTextScale}
              onStepTextScale={dir => {
                const next = stepExamTextScale(
                  examTextScale,
                  dir === -1 ? 'down' : 'up'
                );
                setExamTextScale(next);
                saveExamTextScale(next);
              }}
            />
          )}

          {page === 'simulasi' && isPremiumUser && (
            <MemberSimulasiView
              orderedPackage={activeMemberSalesPkg}
              allSalesPackages={salesPackages}
              isAdmin={isAdminUser}
              packages={PACKAGES_2027}
              busy={busy}
              onStartPackage={pkg => setPendingPackage(pkg)}
              onGoLatihan={() => go('latihan')}
            />
          )}

          {(page === 'account' || page === 'history') && isPremiumUser && (
            <MemberAccountView
              activeUser={activeUser}
              sessionEmail={session?.user.email}
              serverProfile={profile}
              isAdmin={isAdminUser}
              orderedPackage={activeMemberSalesPkg}
              participant={participant}
              history={history}
              whatsappAdmin={
                publicContent.whatsappAdmin || promo.whatsappNumber
              }
              examTextScale={examTextScale}
              onChangeExamTextScale={scale => {
                setExamTextScale(scale);
                saveExamTextScale(scale);
              }}
              onSaveParticipant={nextProfile => {
                setParticipant(nextProfile);
                saveParticipantProfile(nextProfile);
              }}
              onOpenAttempt={id => openAttempt(id)}
              onGoLatihan={() => go('latihan')}
              onGoSimulasi={() => go('simulasi')}
              onGoAdmin={() => go('admin')}
              onLogout={signOutAll}
            />
          )}

          {page === 'history' && !isPremiumUser && (
            <>
              <div className="page-title">
                <div>
                  <span className="eyebrow">CATATAN LATIHAN</span>
                  <h1>Riwayat belajar</h1>
                  <p>
                    Masuk ke akun Anda untuk melihat riwayat belajar dan
                    pembahasan.
                  </p>
                </div>
                <button className="btn" onClick={openLoginModal}>
                  Masuk Akun
                </button>
              </div>
            </>
          )}

          {page === 'exam' && attempt && q && (
            <SscasnExamView
              attempt={attempt}
              q={q}
              index={index}
              picked={picked}
              saved={saved}
              dirty={dirty}
              busy={busy}
              online={online}
              seconds={seconds}
              flags={flags}
              syncStatus={syncStatus}
              telemetryNotice={telemetryNotice}
              participant={participant}
              textScale={examTextScale}
              onChangeTextScale={setExamTextScale}
              onPick={setPicked}
              onNavigate={navigate}
              onToggleFlag={toggleFlag}
              onSave={save}
              onConfirmFinish={() => setConfirmFinish(true)}
              onTakeover={() =>
                run(async () => {
                  const a = await api<Attempt>('takeover', {
                    attempt_id: attempt.id,
                    writer
                  });
                  setData(a);
                })
              }
            />
          )}

          {page === 'result' && attempt?.result && (
            <SscasnResultView
              attempt={attempt}
              participant={participant}
              onGoHome={() => go('home')}
              onRetryPackage={pkgId => {
                const pkg =
                  PACKAGES_2027.find(p => p.id === pkgId) || PACKAGES_2027[0];
                requirePremiumAccount(pkg);
              }}
            />
          )}

          {page === 'admin' && isAdminUser && (
            <Suspense fallback={<p>Memuat panel admin…</p>}>
              <Admin
                hasServerSession={Boolean(session)}
                onError={setError}
                onPromoUpdated={updated => setPromo(updated)}
                onSalesPackagesUpdated={pkgs => setSalesPackages(pkgs)}
                onPublicContentUpdated={content => setPublicContent(content)}
                onTestimonialsUpdated={items => {
                  setTestimonials(items);
                  setActiveTestiIdx(0);
                }}
                onPreviewQris={() => openQrisForPackage(salesPackages[0]?.id)}
              />
            </Suspense>
          )}

          {!isExamFullscreen && (
            <footer
              className="single-line-footer"
              data-testid="single-line-footer"
            >
              <p className="footer-casual-slogan">
                Latihan dan Tryout terarah sesuai formasi dengan format CAT BKN dan tips pembahasan praktis.
              </p>
            </footer>
          )}
        </main>

        {/* MENU BOTTOM NAVIGATION MOBILE: 4 MENU TERFOKUS */}
        {page !== 'exam' && (
          <nav
            className="mobile-bottom-dock"
            aria-label="Menu navigasi bawah mobile"
          >
            {isAdminUser ? (
              <>
                <button
                  type="button"
                  aria-label="Navigasi Dashboard Admin"
                  className={`dock-item ${page === 'admin' ? 'active' : ''}`}
                  onClick={() => go('admin')}
                >
                  <ShieldCheck size={20} />
                  <span>Admin</span>
                </button>
                <button
                  type="button"
                  aria-label="Keluar Akun Admin"
                  className="dock-item"
                  onClick={signOutAll}
                >
                  <LogOut size={20} />
                  <span>Keluar</span>
                </button>
              </>
            ) : isPremiumUser ? (
              <>
                <button
                  type="button"
                  aria-label="Navigasi Beranda"
                  className={`dock-item ${page === 'home' ? 'active' : ''}`}
                  onClick={() => go('home')}
                >
                  <LayoutDashboard size={20} />
                  <span>Beranda</span>
                </button>
                <button
                  type="button"
                  aria-label="Navigasi Latihan"
                  className={`dock-item ${page === 'latihan' ? 'active' : ''}`}
                  onClick={() => go('latihan')}
                >
                  <BookOpen size={20} />
                  <span>Latihan</span>
                </button>
                <button
                  type="button"
                  aria-label="Navigasi Tryout"
                  className={`dock-item ${page === 'simulasi' ? 'active' : ''}`}
                  onClick={() => go('simulasi')}
                >
                  <Target size={20} />
                  <span>Tryout</span>
                </button>
                <button
                  type="button"
                  aria-label="Navigasi Akun"
                  className={`dock-item ${
                    page === 'account' || page === 'history' ? 'active' : ''
                  }`}
                  onClick={() => go('account')}
                >
                  <User size={20} />
                  <span>Akun</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  aria-label="Navigasi Beranda"
                  className={`dock-item ${page === 'home' ? 'active' : ''}`}
                  onClick={() => go('home')}
                >
                  <LayoutDashboard size={20} />
                  <span>Beranda</span>
                </button>
                <button
                  type="button"
                  aria-label="Navigasi Modul"
                  className={`dock-item ${page === 'bank2027' ? 'active' : ''}`}
                  onClick={() => go('bank2027')}
                >
                  <Database size={20} />
                  <span>Modul</span>
                </button>
                <button
                  type="button"
                  aria-label="Navigasi Uji Coba"
                  className={`dock-item dock-center ${page === 'demo' ? 'active' : ''}`}
                  onClick={() => {
                    setDemoIndex(0);
                    setDemoChoice('');
                    setDemoChecked(false);
                    go('demo');
                  }}
                >
                  <BookOpen size={20} />
                  <span>Uji Coba</span>
                </button>
                <button
                  type="button"
                  aria-label="Navigasi Masuk"
                  className={`dock-item ${login || showQris ? 'active' : ''}`}
                  onClick={openLoginModal}
                >
                  <User size={20} />
                  <span>Masuk</span>
                </button>
              </>
            )}
          </nav>
        )}
      </div>

      {/* PANEL LOGIN 1 POP-UP BERSIH, MODERN, PROFESIONAL & AMAN UNTUK ADMIN DAN PENGGUNA */}
      {login && (
        <div
          className="modal-overlay"
          role="presentation"
          onClick={() => {
            setLogin(false);
            setAuthMode('login');
          }}
        >
          <section
            className="modal unified-login-modal clean-secure-login-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="icon close"
              aria-label="Tutup login"
              onClick={() => {
                setLogin(false);
                setAuthMode('login');
              }}
            >
              <X />
            </button>

            <div className="unified-login-head">
              <span className="brand-icon secure-login-badge-icon">
                <ShieldCheck size={22} />
              </span>
              <div className="unified-login-head-copy">
                <h2 id="login-title">
                  {authMode === 'recover'
                    ? 'Lupa Kode Masuk'
                    : selectedLocalPkg
                      ? `Buka Paket: ${selectedLocalPkg.title}`
                      : 'Masuk'}
                </h2>
              </div>
            </div>

            {prodMode && !configured && (
              <div
                className="notice"
                role="status"
                data-testid="prod-maintenance-status"
              >
                <div>
                  <strong>Status Layanan Pemeliharaan Sistem</strong>
                  <p>
                    Koneksi server autentikasi sedang dalam pemeliharaan
                    terjadwal (Fail-Closed). Anda tetap dapat menggunakan fitur
                    Uji Coba 10 Soal Diagnostik tanpa login.
                  </p>
                </div>
              </div>
            )}

            <form
              className="secure-login-form"
              onSubmit={e => {
                e.preventDefault();
                setError('');

                // Fail-closed in production when Supabase is not configured
                if (prodMode && (!configured || !supabase)) {
                  setError(
                    'Layanan autentikasi sedang dalam pemeliharaan sistem. Silakan gunakan fitur Uji Coba 10 Soal Diagnostik atau coba beberapa saat lagi.'
                  );
                  return;
                }

                // 0. Proteksi Anti-Brute Force / Rate Limiting Sisi Klien
                const nowMs = Date.now();
                if (loginLockedUntil > nowMs) {
                  const waitSec = Math.ceil((loginLockedUntil - nowMs) / 1000);
                  setError(
                    `Terlalu banyak percobaan gagal. Demi keamanan akun, tunggu ${waitSec} detik lagi.`
                  );
                  return;
                }

                const cleanIdentifier = email.trim();
                const cleanCode = password.trim();

                if (!isValidLoginIdentifier(cleanIdentifier)) {
                  setError(
                    'Wajib masuk menggunakan Email atau Nomor HP/WA yang terdaftar beserta Kode Masuk yang sudah diaktivasi Admin.'
                  );
                  return;
                }
                if (cleanCode.length < 6) {
                  setError(
                    'Masukkan Kode Masuk yang sudah diaktivasi oleh Admin.'
                  );
                  return;
                }

                if (!prodMode) {
                  // 1. Cek autentikasi wajib Email/No. HP + Kode Masuk yang sudah diaktivasi Admin
                  const matchedLocal = authenticateLocalUser(
                    cleanIdentifier,
                    cleanCode
                  );
                  if (matchedLocal) {
                    setFailedLoginCount(0);
                    setLoginLockedUntil(0);
                    setLocalRole(matchedLocal.role);
                    setActiveUser(matchedLocal);
                    setParticipant(getParticipantProfile());
                    setLogin(false);
                    setPassword('');
                    setShowPassword(false);
                    if (matchedLocal.role === 'admin') {
                      setPage('admin');
                    } else if (selectedLocalPkg) {
                      setPendingPackage(selectedLocalPkg);
                    } else {
                      setPage('home');
                    }
                    return;
                  }

                  // 2. Cek apakah order sudah masuk namun belum disetujui/diaktivasi Admin
                  if (isPendingApprovalUser(cleanIdentifier)) {
                    setError(
                      'Akun Anda belum diaktivasi Admin. Pastikan bukti pembayaran sudah dikirim via WhatsApp untuk mendapatkan kode masuk.'
                    );
                    return;
                  }

                  // 3. Jika tidak cocok di lokal dan Supabase tidak dikonfigurasi (atau akun sandbox @siapasn.local), catat percobaan & beri pesan aman
                  const isLocalSandboxAccount = /@siapasn\.local$/i.test(cleanIdentifier);
                  if (!configured || !supabase || isLocalSandboxAccount) {
                    const nextFail = failedLoginCount + 1;
                    setFailedLoginCount(nextFail);
                    if (nextFail >= 5) {
                      setLoginLockedUntil(Date.now() + 15000);
                      setError(
                        '5x percobaan kode tidak sesuai. Akses dikunci sementara selama 15 detik demi keamanan.'
                      );
                    } else {
                      setError(
                        'Email/No. HP atau Kode Masuk belum sesuai, atau akun belum diaktivasi Admin.'
                      );
                    }
                    return;
                  }
                }

                run(async () => {
                  if (!supabase) {
                    throw new Error(
                      'Layanan autentikasi sedang dalam pemeliharaan sistem.'
                    );
                  }
                  if (location.pathname === '/reset-password' && session) {
                    const { error: e } = await supabase.auth.updateUser({
                      password: cleanCode
                    });
                    if (e) throw e;
                    setAuthMessage(
                      'Password diperbarui. Anda dapat kembali masuk.'
                    );
                    return;
                  }
                  if (authMode === 'recover') {
                    return;
                  }
                  const { accessToken, deviceStatus } =
                    await signInWithServerGuard(cleanIdentifier, cleanCode);
                  const latestSession = (await supabase.auth.getSession()).data.session;
                  if (latestSession) {
                    setSession(latestSession);
                  }
                  const verifiedProfile = await api<ServerProfile>(
                    'profile',
                    {},
                    { accessToken }
                  );
                  setProfile(verifiedProfile);
                  if (verifiedProfile.enabled && verifiedProfile.role === 'participant') {
                    setActiveUser({
                      id: latestSession?.user?.id || 'srv-member',
                      name:
                        verifiedProfile.full_name ||
                        verifiedProfile.email ||
                        cleanIdentifier,
                      email: verifiedProfile.email || cleanIdentifier,
                      whatsapp: verifiedProfile.whatsapp || '',
                      role: 'participant',
                      packageId: verifiedProfile.package_id || '',
                      packageTitle: verifiedProfile.package_title || '',
                      loginCode: '',
                      enabled: true,
                      approvedAt:
                        verifiedProfile.approved_at || new Date().toISOString()
                    });
                  }
                  setFailedLoginCount(0);
                  setLoginLockedUntil(0);
                  setLogin(false);
                  setPassword('');
                  setShowPassword(false);
                  if (
                    deviceStatus &&
                    !deviceStatus.unlimited &&
                    deviceStatus.switched
                  ) {
                    const prevDev =
                      deviceStatus.previous_device_label || 'perangkat sebelumnya';
                    const rem = deviceStatus.remaining_switches ?? 0;
                    const lim = deviceStatus.switch_limit ?? 3;
                    setConfirmNotice(
                      `Akun masuk dari perangkat baru (sesi di ${prevDev} otomatis keluar). Sisa kuota pindah 30 hari: ${rem}/${lim}x.`
                    );
                  }
                  if (verifiedProfile.enabled) {
                    if (verifiedProfile.role !== 'participant') {
                      setPage('admin');
                    } else if (selectedLocalPkg) {
                      setPendingPackage(selectedLocalPkg);
                    } else {
                      setPage('home');
                    }
                  }
                });
              }}
            >
              {authMode === 'login' ? (
                <>
                  <div className="secure-input-group">
                    <label
                      htmlFor="login-identifier-input"
                      className="secure-input-label"
                    >
                      Email / Nomor WA
                    </label>
                    <div className="secure-input-box">
                      <User size={16} className="secure-input-icon" />
                      <input
                        id="login-identifier-input"
                        autoFocus
                        type="text"
                        autoComplete="off"
                        spellCheck={false}
                        placeholder="nama@email.com atau 0812xxxxxxxx"
                        required
                        disabled={prodMode && !configured}
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="secure-input-group">
                    <div className="secure-label-row">
                      <label
                        htmlFor="login-code-input"
                        className="secure-input-label"
                      >
                        Kode / Password
                      </label>
                      <button
                        type="button"
                        className="clean-forgot-code-btn"
                        aria-label="Lupa kode / password?"
                        onClick={() => {
                          const typed = email.trim();
                          if (/^(\+?62|08)\d{6,}$/.test(typed.replace(/[\s-]/g, '')) && !recoverWa) {
                            setRecoverWa(typed);
                          }
                          setAuthMode('recover');
                          setAuthMessage('');
                          setError('');
                        }}
                      >
                        Lupa kode?
                      </button>
                    </div>
                    <div className="secure-input-box">
                      <KeyRound size={16} className="secure-input-icon" />
                      <input
                        id="login-code-input"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        spellCheck={false}
                        placeholder="Masukkan kode masuk Anda"
                        required
                        minLength={6}
                        disabled={prodMode && !configured}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        className="secure-eye-toggle"
                        aria-label={
                          showPassword
                            ? 'Sembunyikan kode masuk'
                            : 'Tampilkan kode masuk'
                        }
                        onClick={() => setShowPassword(prev => !prev)}
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn wide secure-submit-btn"
                    disabled={
                      busy ||
                      (prodMode && !configured) ||
                      (!configured && (!email.trim() || !password.trim()))
                    }
                  >
                    <Lock size={15} />
                    <span>
                      {busy
                        ? 'Memverifikasi Akses…'
                        : location.pathname === '/reset-password' && session
                          ? 'Simpan password'
                          : 'Masuk ke ruang belajar'}
                    </span>
                  </button>
                </>
              ) : (
                (() => {
                  const rawAdminWa = (
                    import.meta.env.VITE_ADMIN_WHATSAPP ||
                    publicContent.whatsappAdmin ||
                    promo.whatsappNumber ||
                    '6285111581115'
                  ).replace(/\D/g, '');
                  const normalizedAdminWa = rawAdminWa.startsWith('0')
                    ? `62${rawAdminWa.slice(1)}`
                    : rawAdminWa || '6285111581115';
                  const cleanName = recoverName.trim();
                  const cleanWa = recoverWa.trim();
                  const canOpenWa =
                    cleanName.length >= 2 &&
                    cleanWa.replace(/\D/g, '').length >= 8;
                  const waMessage = [
                    'Halo Admin CAT Siap ASN,',
                    'Saya lupa kode masuk akun saya. Mohon bantuan pengecekan / kirim ulang kode:',
                    `Nama: ${cleanName}`,
                    `No. WA: ${cleanWa}`
                  ].join('\n');
                  const waHref = `https://wa.me/${normalizedAdminWa}?text=${encodeURIComponent(waMessage)}`;

                  return (
                    <>
                      <div className="secure-input-group">
                        <label
                          htmlFor="recover-name-input"
                          className="secure-input-label"
                        >
                          Nama Lengkap
                        </label>
                        <div className="secure-input-box">
                          <User size={16} className="secure-input-icon" />
                          <input
                            id="recover-name-input"
                            autoFocus
                            type="text"
                            autoComplete="name"
                            placeholder="Nama sesuai pendaftaran"
                            value={recoverName}
                            onChange={e => setRecoverName(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="secure-input-group">
                        <label
                          htmlFor="recover-wa-input"
                          className="secure-input-label"
                        >
                          Nomor WhatsApp Terdaftar
                        </label>
                        <div className="secure-input-box">
                          <Phone size={16} className="secure-input-icon" />
                          <input
                            id="recover-wa-input"
                            type="tel"
                            autoComplete="tel"
                            placeholder="0812xxxxxxxx"
                            value={recoverWa}
                            onChange={e => setRecoverWa(e.target.value)}
                          />
                        </div>
                      </div>

                      {canOpenWa ? (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn wide secure-submit-btn recover-wa-btn"
                          data-testid="forgot-code-wa-link"
                        >
                          <MessageCircle size={16} />
                          <span>Hubungi Admin via WhatsApp</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="btn wide secure-submit-btn"
                          disabled
                          data-testid="forgot-code-wa-disabled"
                        >
                          <MessageCircle size={16} />
                          <span>Isi Nama &amp; No. WA untuk Chat Admin</span>
                        </button>
                      )}

                      <div className="recover-back-row">
                        <button
                          type="button"
                          className="clean-forgot-code-btn"
                          aria-label="Kembali ke login"
                          onClick={() => {
                            setAuthMode('login');
                            setAuthMessage('');
                            setError('');
                          }}
                        >
                          ← Kembali ke form masuk
                        </button>
                      </div>
                    </>
                  );
                })()
              )}
            </form>

            {authMessage && <p role="status">{authMessage}</p>}
            {error && (
              <div className="form-error-stack" role="alert">
                <p className="form-error">{error}</p>
                {isDeviceLimitError(error) && (
                  <a
                    href={`https://wa.me/${(() => {
                      const raw = (
                        publicContent.whatsappAdmin ||
                        promo.whatsappNumber ||
                        '6285111581115'
                      ).replace(/[^0-9]/g, '');
                      return raw.startsWith('0')
                        ? `62${raw.slice(1)}`
                        : raw || '6285111581115';
                    })()}?text=${encodeURIComponent(
                      `Halo Admin CAT Siap ASN,\nKuota pindah perangkat (3x/30 hari) pada akun saya (${email.trim() || '-'}) sudah habis. Mohon bantuan Reset Perangkat agar saya bisa masuk kembali.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn wide secondary small"
                    data-testid="device-limit-wa-btn"
                  >
                    <MessageCircle size={15} />
                    <span>Minta Reset Perangkat via WhatsApp</span>
                  </a>
                )}
              </div>
            )}

            {/* Kotak Penawaran & Tombol Dapatkan Paket di dalam Modal Login */}
            <div className="login-buy-callout clean-login-buy">
              <div className="login-buy-price-row">
                <div>
                  <small>Belum punya Kode Masuk?</small>
                  <div className="login-price-numbers">
                    <del>{formatRupiah(promo.originalPrice)}</del>
                    <strong>{formatRupiah(promo.discountPrice)}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn gold small shimmer-btn login-vip-cta-btn"
                  onClick={() => {
                    setLogin(false);
                    openQrisForPackage(undefined);
                  }}
                >
                  <QrCode size={15} /> Dapatkan Promo!
                </button>
              </div>
            </div>

            <div className="login-footer-bottom-bar">
              <p className="small-note login-protected-note">
                Data sesi terproteksi dan tidak memerlukan kredensial akun
                SSCASN BKN Anda.
              </p>
            </div>
          </section>
        </div>
      )}

      {/* POPUP PEMBAYARAN QRIS PER PAKET & KONFIRMASI WHATSAPP 6285111581115 */}
      {showQris && (
        <QrisCheckoutModal
          promo={promo}
          salesPackages={salesPackages}
          initialPackageId={qrisInitialPackageId}
          onClose={() => setShowQris(false)}
          onOpenLogin={() => {
            setShowQris(false);
            openLoginModal();
          }}
          onConfirmNotice={msg => setConfirmNotice(msg)}
        />
      )}

      {pendingPackage && (() => {
        const isPendingPppk = isPppkTrack(
          pendingPackage.exam_track,
          pendingPackage.id
        );
        const cpnsRule = CPNS_FORMATION_RULES[selectedCpnsFormation];
        const effectiveMinutes = isPendingPppk
          ? Math.round(pendingPackage.duration / 60)
          : pendingPackage.official_format
            ? Math.round(
                getCpnsDurationSeconds(
                  selectedCpnsFormation,
                  pendingPackage.duration
                ) / 60
              )
            : Math.round(pendingPackage.duration / 60);

        return (
          <div className="modal-overlay">
            <section
              className="modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="start-title"
            >
              <h2 id="start-title">Siap memulai?</h2>
              <p>{pendingPackage.title}</p>

              {!isPendingPppk && pendingPackage.official_format && (
                <div
                  style={{
                    margin: '12px 0',
                    padding: '12px',
                    borderRadius: '10px',
                    background: 'var(--bg-muted, #f4f6f8)',
                    border: '1px solid var(--border, #dce3ea)'
                  }}
                >
                  <label
                    htmlFor="cpns-formation-select"
                    style={{
                      display: 'block',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      marginBottom: '6px'
                    }}
                  >
                    Kategori Formasi SKD CPNS (KepmenPANRB 321/2024)
                  </label>
                  <select
                    id="cpns-formation-select"
                    data-testid="cpns-formation-select"
                    value={selectedCpnsFormation}
                    onChange={e =>
                      setSelectedCpnsFormation(
                        e.target.value as CpnsFormationCategory
                      )
                    }
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border, #cbd5e1)',
                      background: '#fff',
                      fontSize: '0.92rem'
                    }}
                  >
                    {CPNS_FORMATION_LIST.map(item => (
                      <option key={item.id} value={item.id}>
                        {item.shortLabel} — {item.label}
                      </option>
                    ))}
                  </select>
                  <p
                    className="small-note"
                    style={{ marginTop: '6px', marginBottom: 0 }}
                  >
                    <b>Ketentuan Resmi:</b> {cpnsRule.ruleSummary}
                  </p>
                </div>
              )}

              {isPendingPppk && (
                <div
                  style={{
                    margin: '12px 0',
                    padding: '12px',
                    borderRadius: '10px',
                    background: 'var(--bg-muted, #f4f6f8)',
                    border: '1px solid var(--border, #dce3ea)'
                  }}
                >
                  <label
                    htmlFor="pppk-teknis-mode-select"
                    style={{
                      display: 'block',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      marginBottom: '6px'
                    }}
                  >
                    Skema Pembobotan Kompetensi Teknis PPPK
                  </label>
                  <select
                    id="pppk-teknis-mode-select"
                    data-testid="pppk-teknis-mode-select"
                    value={selectedPppkTeknisMode}
                    onChange={e =>
                      setSelectedPppkTeknisMode(
                        e.target.value as PppkTeknisScoringMode
                      )
                    }
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--border, #cbd5e1)',
                      background: '#fff',
                      fontSize: '0.92rem'
                    }}
                  >
                    <option value="BINARY_5_0">
                      Umum / Nakes / Non-Guru / Teknis (Benar +5 · Salah/Kosong 0)
                    </option>
                    <option value="GURU_SJT_1_5">
                      Formasi Guru Instansi Daerah (SJT Berjenjang 1–5 · Kosong 0)
                    </option>
                  </select>
                  <p
                    className="small-note"
                    style={{ marginTop: '6px', marginBottom: 0 }}
                  >
                    <b>Standar PPPK BKN:</b> Manajerial, Sosiokultural, dan
                    Wawancara menggunakan 4 opsi skala 1–4. Kelulusan berbasis{' '}
                    <b>Pemeringkatan (Ranking Terbaik)</b>.
                  </p>
                </div>
              )}

              <ul className="instruction-list">
                <li>
                  {pendingPackage.count} soal ·{' '}
                  {pendingPackage.supports_two_stage_blocks
                    ? pendingPackage.id === 'pppk-resmi-145'
                      ? 'Blok 1 Kompetensi 120 menit + Blok 2 Wawancara Terkunci 10 menit'
                      : `Blok 1 Kompetensi ${Math.max(10, effectiveMinutes - 10)} menit + Blok 2 Wawancara Terkunci 10 menit`
                    : `${effectiveMinutes} menit`}{' '}
                  (Format Timer CAT BKN JJ:MM:DD).
                </li>
                <li>
                  Indikator warna standar CAT BKN: <b>Hijau</b> (Sudah Dijawab),{' '}
                  <b>Merah</b> (Belum Dijawab), <b>Kuning</b> (Ragu-ragu).
                </li>
                <li>
                  {pendingPackage.mode === 'learn'
                    ? 'Pembahasan langsung setelah diperiksa; jawaban lalu terkunci.'
                    : isPendingPppk
                      ? 'Blok 1 akan terkunci otomatis sebelum masuk Blok 2 Wawancara; hasil pemeringkatan & pembahasan dibuka setelah selesai.'
                      : 'Pembahasan & tabel Passing Grade dibuka setelah selesai; jawaban dapat diubah sebelum batas waktu.'}
                </li>
                <li>
                  PIN Sesi CAT Peserta: <b>{participant.pinSession}</b> · Nomor
                  Peserta: <b>{participant.participantNumber}</b>
                </li>
                <li>Anda dapat melanjutkan sesi melalui Riwayat belajar.</li>
              </ul>
              <div className="question-actions">
                <button
                  className="btn secondary"
                  onClick={() => setPendingPackage(null)}
                >
                  Nanti dulu
                </button>
                <button
                  className="btn"
                  disabled={busy || (!!session && configured && !online)}
                  onClick={start}
                >
                  {busy ? 'Menyiapkan…' : 'Mulai sekarang'}
                  <ArrowRight size={16} />
                </button>
              </div>
              {error && <p className="form-error">{error}</p>}
            </section>
          </div>
        );
      })()}

      {confirmFinish && attempt && (() => {
        const isStageTransition = hasNextExamBlock(attempt);
        const activeBlock = getActiveExamBlock(attempt);
        const scopedQuestions = activeBlock
          ? attempt.questions.slice(
              activeBlock.startIndex,
              activeBlock.endIndex + 1
            )
          : attempt.questions;
        const scopedAnswered = scopedQuestions.filter(
          item => !!attempt.answers[item.code]?.option
        ).length;
        const scopedFlagged = scopedQuestions.filter(
          item => !!flags[item.code]
        ).length;
        const scopedUnanswered = Math.max(
          0,
          scopedQuestions.length - scopedAnswered
        );

        return (
          <div className="modal-overlay">
            <section
              className="modal exam-finish-confirm-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="finish-title"
            >
              <h2 id="finish-title">
                {isStageTransition
                  ? 'Selesaikan Blok 1 & Lanjut Wawancara?'
                  : 'Selesaikan sesi ujian?'}
              </h2>
              <p>
                {isStageTransition
                  ? 'Periksa status jawaban Blok 1 (Kompetensi Teknis, Manajerial, Sosiokultural) sebelum berpindah ke Blok 2 Wawancara:'
                  : 'Periksa ringkasan status jawaban Anda sebelum mengumpulkan lembar ujian CAT:'}
              </p>
              <div className="finish-summary-grid tabular-num">
                <div className="finish-stat-chip is-answered">
                  <span>Sudah Dijawab</span>
                  <strong>{scopedAnswered}</strong>
                </div>
                <div className="finish-stat-chip is-flagged">
                  <span>Masih Ragu-ragu</span>
                  <strong>{scopedFlagged}</strong>
                </div>
                <div className="finish-stat-chip is-unanswered">
                  <span>Belum Dijawab</span>
                  <strong>{scopedUnanswered}</strong>
                </div>
              </div>
              {dirty && (
                <p className="form-error">
                  Ada pilihan belum tersimpan. Kembali dan simpan terlebih dahulu
                  jika ingin menghitungnya.
                </p>
              )}
              <p className="small-note" style={{ marginTop: 8 }}>
                {isStageTransition
                  ? 'Sesuai aturan CAT BKN PPPK, setelah lanjut ke Blok 2 Wawancara (10 menit), soal Blok 1 akan dikunci permanen dan tidak dapat diubah lagi.'
                  : 'Setelah dikumpulkan, jawaban tidak dapat diubah dan hasil evaluasi resmi akan langsung ditampilkan.'}
              </p>
              <div className="question-actions finish-modal-actions">
                {scopedUnanswered > 0 && (
                  <button
                    type="button"
                    className="btn secondary"
                    onClick={() => {
                      const offset = activeBlock?.startIndex ?? 0;
                      const relIdx = scopedQuestions.findIndex(
                        item => !attempt.answers[item.code]?.option
                      );
                      if (relIdx !== -1) {
                        setIndex(offset + relIdx);
                      }
                      setConfirmFinish(false);
                    }}
                  >
                    Cek Soal Belum Dijawab
                  </button>
                )}
                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => setConfirmFinish(false)}
                >
                  Kembali
                </button>
                <button
                  type="button"
                  className="btn"
                  disabled={busy || (!attempt.is_local && !online)}
                  onClick={finish}
                >
                  {isStageTransition
                    ? 'Ya, Kunci Blok 1 & Mulai Wawancara'
                    : 'Ya, Kumpulkan Sekarang'}
                </button>
              </div>
              {error && <p className="form-error">{error}</p>}
            </section>
          </div>
        );
      })()}
      <BackToTopButton hidden={isExamFullscreen} />
    </div>
  );
}

function Stat({
  icon,
  value,
  label,
  detail
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  detail: string;
}) {
  return (
    <article className="stat">
      <span className="stat-icon">{icon}</span>
      <div>
        <span className="stat-label">{label}</span>
        <strong>{value}</strong>
        <small>{detail}</small>
      </div>
    </article>
  );
}

export function QuestionBody(props: {
  q: Question;
  picked: string;
  disabled: boolean;
  reviewMode?: boolean;
  textScale?: ExamTextScale;
  onPick: (s: string) => void;
}) {
  return <SscasnQuestionBody {...props} />;
}

export function Explanation(props: { q: Question; picked: string }) {
  return <SscasnExplanation {...props} />;
}
