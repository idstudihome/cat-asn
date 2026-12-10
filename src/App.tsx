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
  QrCode,
  Settings,
  ShieldCheck,
  Target,
  TrendingUp,
  User,
  WifiOff,
  Menu,
  X
} from 'lucide-react';
import {
  api,
  supabase,
  configured,
  isProdMode,
  siteUrl,
  writer,
  checkServerLoginGuard
} from './api';
import { demo } from './demo';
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
import {
  ALL_2027_QUESTIONS,
  PACKAGES_2027
} from './data/bank2027';
import {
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
  saveLocalAnswer,
  saveParticipantProfile,
  setAttemptFlags,
  setLocalVipRole,
  startLocalAttempt
} from './engine/localCatStorage';
import {
  buildBatchSubmitPayload,
  computeClockOffsetMs,
  computeServerRemainingSeconds,
  createDraftFromAttempt,
  persistExamDraftSync,
  recoverExamDraftSync,
  recordAwayReturn,
  recordAwayStart,
  saveAnswerInDraftSync,
  submitExamBatchWithRetry,
  toggleFlagInDraftSync
} from './engine/catExamEngine';
import type {
  Attempt,
  ExamSyncStatus,
  ManagedUser2027,
  Package,
  ParticipantProfile2027,
  PromoConfig2027,
  PublicContent2027,
  Question,
  SalesPackage2027,
  Testimonial2027
} from './types';
import type { Session } from '@supabase/supabase-js';

import TextMorph from './components/motion/TextMorph';
import TextScramble from './components/motion/TextScramble';
import { useLandingMotion } from './components/motion/useLandingMotion';

const Admin = lazy(() => import('./Admin'));
const AdaptiveHeroVanta = lazy(
  () => import('./components/motion/AdaptiveHeroVanta')
);
const LottieLightBadge = lazy(
  () => import('./components/motion/LottieLightBadge')
);

type Page = 'home' | 'history' | 'admin' | 'exam' | 'result' | 'demo' | 'bank2027';
type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

export default function App() {
  const prodMode = isProdMode();
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<{ role: string; enabled: boolean } | null>(null);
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
  const [page, setPage] = useState<Page>('home');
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
  const [authMessage, setAuthMessage] = useState('');
  const [pendingPackage, setPendingPackage] = useState<Package | null>(null);
  const [selectedLocalPkg, setSelectedLocalPkg] = useState<Package | null>(null);
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [seconds, setSeconds] = useState(0);
  const [online, setOnline] = useState(navigator.onLine);
  const [install, setInstall] = useState<InstallEvent | null>(null);
  const [sidebar, setSidebar] = useState(
    () => !!window.matchMedia?.('(min-width:1024px)')?.matches
  );
  const [desktop, setDesktop] = useState(
    () => !!window.matchMedia?.('(min-width:1024px)')?.matches
  );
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
  const [examTextScale, setExamTextScale] = useState<ExamTextScale>(() =>
    getSavedExamTextScale()
  );
  const [confirmNotice, setConfirmNotice] = useState('');
  const [participant, setParticipant] = useState<ParticipantProfile2027>(() =>
    getParticipantProfile()
  );
  const [syncStatus, setSyncStatus] = useState<ExamSyncStatus>('synced');
  const [telemetryNotice, setTelemetryNotice] = useState('');

  const anchor = useRef(performance.now());
  const clockOffsetRef = useRef(0);
  const awayStartRef = useRef<number | null>(null);
  const actionLock = useRef(false);
  const autoFinished = useRef('');
  const drawer = useRef<HTMLElement | null>(null);
  const mainContentRef = useRef<HTMLElement | null>(null);

  const isPremiumUser =
    (!!session && !!profile?.enabled) || (!prodMode && localRole !== null);
  const isAdminUser =
    (!!profile?.enabled && profile.role !== 'participant') ||
    (!prodMode && localRole === 'admin');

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
            answers: { ...a.answers, ...existingDraft.answers },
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
    setSyncStatus('synced');
    anchor.current = performance.now();
    setSeconds(
      computeServerRemainingSeconds(
        mergedAttempt.expires_at,
        clockOffsetRef.current
      )
    );
    if (mergedAttempt.status !== 'active') setPage('result');
  };

  async function run(fn: () => Promise<void>) {
    if (actionLock.current) return;
    actionLock.current = true;
    setBusy(true);
    setError('');
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Terjadi kesalahan. Coba kembali.');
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
    if (session) {
      api<{ role: string; enabled: boolean }>('profile')
        .then(async p => {
          if (!live) return;
          setProfile(p);
          if (p.enabled) await loadDashboard();
        })
        .catch(e => {
          if (live) setError(e.message);
        });
    }
    return () => {
      live = false;
    };
  }, [session?.user.id]);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    const handler = (e: Event) => {
      e.preventDefault();
      setInstall(e as InstallEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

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

  useEffect(() => {
    if (page !== 'exam' || !attempt || attempt.status !== 'active') return;
    const id = setInterval(
      () =>
        setSeconds(
          computeServerRemainingSeconds(
            attempt.expires_at,
            clockOffsetRef.current
          )
        ),
      500
    );
    return () => clearInterval(id);
  }, [page, attempt]);

  useEffect(() => {
    if (page !== 'exam' || !attempt || attempt.status !== 'active') return;
    const onVisibility = () => {
      if (document.hidden) {
        awayStartRef.current = Date.now();
        const currentDraft =
          recoverExamDraftSync(attempt.id) || createDraftFromAttempt(attempt);
        const updatedTelemetry = recordAwayStart(
          currentDraft.telemetry,
          'visibility'
        );
        persistExamDraftSync({
          ...currentDraft,
          telemetry: updatedTelemetry
        });
        setTelemetryNotice(
          `Integritas Sesi CAT: Perpindahan tab tercatat (${updatedTelemetry.tab_switch_count}x). Tetap fokus pada layar ujian.`
        );
      } else if (awayStartRef.current !== null) {
        awayStartRef.current = null;
        const currentDraft =
          recoverExamDraftSync(attempt.id) || createDraftFromAttempt(attempt);
        const updatedTelemetry = recordAwayReturn(
          currentDraft.telemetry,
          Date.now()
        );
        persistExamDraftSync({
          ...currentDraft,
          telemetry: updatedTelemetry
        });
      }
    };
    const onBlur = () => {
      if (document.hidden) return;
      const currentDraft =
        recoverExamDraftSync(attempt.id) || createDraftFromAttempt(attempt);
      const updatedTelemetry = recordAwayStart(currentDraft.telemetry, 'blur');
      persistExamDraftSync({
        ...currentDraft,
        telemetry: updatedTelemetry
      });
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
    };
  }, [page, attempt?.id, attempt?.status]);

  useEffect(() => {
    if (
      page === 'exam' &&
      attempt?.status === 'active' &&
      seconds === 0 &&
      !busy &&
      autoFinished.current !== attempt.id
    ) {
      autoFinished.current = attempt.id;
      run(async () => {
        if (attempt.is_local) {
          const a = finalizeLocalAttempt(attempt.id);
          setData(a);
          setHistory(getLocalHistory());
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
          const a = await submitExamBatchWithRetry<Attempt>(
            batchPayload,
            payload => api<Attempt>('submit_batch', payload),
            {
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
  }, [seconds, page, busy, attempt?.id, attempt?.is_local]);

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
              <span className="callout-counter-badge">
                {currentIdx + 1} / {testimonials.length}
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
    if (
      page === 'exam' &&
      dirty &&
      !window.confirm('Pilihan belum tersimpan. Tinggalkan perubahan ini?')
    ) {
      return;
    }
    setPage(p);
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
      const a = id.startsWith('local-')
        ? getLocalAttempt(id)
        : await api<Attempt>('get', { attempt_id: id });
      setIndex(0);
      setPage(a.status === 'active' ? 'exam' : 'result');
      setData(a);
    });
  }

  function startLocalPackageSession(pkg: Package) {
    const a = startLocalAttempt(pkg.id);
    setIndex(0);
    setFlags({});
    setLogin(false);
    setShowQris(false);
    setPendingPackage(null);
    setSelectedLocalPkg(null);
    setPage('exam');
    setData(a);
    setHistory(getLocalHistory());
  }

  async function start() {
    if (!pendingPackage) return;
    if (!isPremiumUser) {
      setPendingPackage(null);
      setLogin(true);
      return;
    }
    if (
      !prodMode &&
      (pendingPackage.id === 'pppk-kompetensi-25' ||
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
        request_id: crypto.randomUUID(),
        writer
      });
      setIndex(0);
      setFlags({});
      setPage('exam');
      setData(a);
      setPendingPackage(null);
    });
  }

  function navigate(i: number) {
    if (
      dirty &&
      !window.confirm('Pilihan belum tersimpan. Pindah soal dan buang perubahan?')
    ) {
      return;
    }
    setIndex(i);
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
          setIndex(Math.min(index + 1, a.questions.length - 1));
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
      const nextAttempt: Attempt = {
        ...attempt,
        revision: attempt.revision + 1,
        answers: {
          ...attempt.answers,
          ...(updatedDraft?.answers || {
            [q.code]: { option: picked, saved_at: new Date().toISOString() }
          })
        }
      };
      setAttempt(nextAttempt);
      setSyncStatus('local_saved');
      setIndex(Math.min(index + 1, nextAttempt.questions.length - 1));
      return;
    }
    await run(async () => {
      const a = await api<Attempt>('save', {
        attempt_id: attempt.id,
        code: q.code,
        option: picked,
        revision: attempt.revision,
        writer,
        request_id: crypto.randomUUID()
      });
      setData(a);
      if (a.mode === 'exam' && a.status === 'active') {
        setIndex(Math.min(index + 1, a.questions.length - 1));
      }
    });
  }

  async function finish() {
    if (!attempt) return;
    if (attempt.is_local) {
      try {
        setError('');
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
        const a = await submitExamBatchWithRetry<Attempt>(
          batchPayload,
          payload => api<Attempt>('submit_batch', payload),
          {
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

  function requirePremiumAccount(pkg?: Package) {
    if (pkg) setSelectedLocalPkg(pkg);
    if (!isPremiumUser) {
      setLogin(true);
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

  function activateLocalVip(
    role: 'participant' | 'admin',
    packageId?: string
  ) {
    if (isProdMode()) {
      setShowQris(false);
      setLogin(true);
      return;
    }
    setLocalVipRole(role, packageId);
    setLocalRole(role);
    setActiveUser(getActiveManagedUser());
    setParticipant(getParticipantProfile());
    setShowQris(false);
    setLogin(false);
    if (role === 'admin') {
      setPage('admin');
    } else if (selectedLocalPkg) {
      setPendingPackage(selectedLocalPkg);
    } else {
      setPage('home');
    }
  }

  function signOutAll() {
    if (
      page === 'exam' &&
      !window.confirm('Waktu tetap berjalan setelah keluar. Lanjutkan?')
    ) {
      return;
    }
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
      title: 'Simulasi Penuh CAT BKN · Passing Grade',
      mode: 'exam',
      duration: 6000,
      count: 110,
      official_format: true,
      exam_track: 'CPNS',
      badge: 'VIP · CAT BKN'
    }
  ];

  const pageLabels: Record<Page, string> = {
    home: isPremiumUser ? 'Dashboard VIP Anda' : 'Beranda',
    history: 'Riwayat & Evaluasi',
    admin: 'Panel Admin',
    exam: 'Ruang Ujian CAT BKN',
    result: 'Hasil Sesi CAT',
    demo: 'Ruang Belajar CAT BKN',
    bank2027: isPremiumUser
      ? 'Dashboard Bank Soal 2027'
      : 'Kisi-kisi 2027'
  };

  const activeMemberSalesPkg =
    salesPackages.find(sp => sp.id === activeUser?.packageId) ||
    salesPackages[0];

  const scopedMemberExamPackages: Package[] = (() => {
    if (!activeMemberSalesPkg) return PACKAGES_2027;
    const allowedIds = new Set(activeMemberSalesPkg.examPackageIds || []);
    const matched = PACKAGES_2027.filter(p => allowedIds.has(p.id));
    return matched.length > 0 ? matched : PACKAGES_2027;
  })();

  const timelinePackages: Package[] = isPremiumUser
    ? scopedMemberExamPackages
    : packages.length
      ? packages
      : defaults;

  const currentDemoQ = demo[demoIndex];
  const demoAnsweredCount = Object.keys(demoScores).length;
  const demoAccumulatedScore = Object.values(demoScores).reduce((a, b) => a + b, 0);
  const demoMaxPossible = demoAnsweredCount * 5;

  function checkCurrentDemoAnswer() {
    if (!demoChoice || !currentDemoQ) return;
    const chosenOpt = currentDemoQ.options.find(o => o.id === demoChoice);
    const earned = chosenOpt?.score ?? 0;
    setDemoScores(prev => ({ ...prev, [currentDemoQ.code]: earned }));
    setDemoChecked(true);
  }

  return (
    <div className={`app ${sidebar ? 'nav-open' : 'nav-collapsed'}`}>
      <a className="skip-link" href="#konten-utama">
        Lewati ke konten
      </a>
      {sidebar && !desktop && (
        <button
          className="scrim"
          aria-label="Tutup menu"
          onClick={() => setSidebar(false)}
        />
      )}
      <aside
        id="app-sidebar"
        ref={drawer}
        aria-label="Navigasi utama"
        className={`sidebar ${sidebar ? 'open' : ''}`}
      >
        <div className="sidebar-head">
          <a href="/" className="brand">
            <span className="brand-icon">
              <Check size={25} />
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
          {isPremiumUser ? 'DASHBOARD MEMBER VIP' : 'NAVIGASI UTAMA'}
        </div>
        <nav>
          <button
            className={page === 'home' ? 'active' : ''}
            onClick={() => go('home')}
          >
            <LayoutDashboard size={19} />
            {isPremiumUser ? 'Beranda' : 'Beranda'}
          </button>
          <button
            className={page === 'bank2027' ? 'active' : ''}
            onClick={() => go('bank2027')}
          >
            <Database size={19} />
            {isPremiumUser
              ? `Bank Soal (${ALL_2027_QUESTIONS.length})`
              : 'Kisi-kisi 2027'}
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
            Ruang Belajar
          </button>
          {isPremiumUser && (
            <button
              className={page === 'history' ? 'active' : ''}
              onClick={() => go('history')}
            >
              <TrendingUp size={19} />
              Riwayat belajar
            </button>
          )}
          {isAdminUser && (
            <button
              className={page === 'admin' ? 'active' : ''}
              onClick={() => go('admin')}
            >
              <ShieldCheck size={19} />
              Panel admin
            </button>
          )}
          {!isPremiumUser ? (
            <button
              type="button"
              onClick={() => {
                setSidebar(false);
                setLogin(true);
              }}
            >
              <User size={19} />
              Portal Akun & Kode Login
            </button>
          ) : (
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
          )}
        </nav>

        {!isPremiumUser ? (
          <div className="sidebar-promo-box">
            <span className="mini-promo-badge">{promo.discountBadge}</span>
            <strong>Buka Seluruh Modul & Simulasi CAT 2027</strong>
            <div className="sidebar-price-line">
              <del>{formatRupiah(promo.originalPrice)}</del>
              <span>{formatRupiah(promo.discountPrice)}</span>
            </div>
            <button
              type="button"
              className="btn gold small wide shimmer-btn"
              onClick={() => {
                setSidebar(false);
                setShowQris(true);
              }}
            >
              <QrCode size={14} /> Dapatkan Akses VIP (QRIS)
            </button>
          </div>
        ) : (
          <div className="sidebar-note">
            <strong>Member Aktif</strong>
            <p>
              <b>{ALL_2027_QUESTIONS.length} butir soal</b> tersedia di akun Anda.
            </p>
          </div>
        )}

        <div className="sidebar-bottom">
          <ShieldCheck size={16} />
          <span>
            Simulasi mandiri
            <br />
            <small>Bukan aplikasi resmi BKN</small>
          </span>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar-left">
            <a
              href="/"
              className="header-brand"
              onClick={e => {
                e.preventDefault();
                go('home');
              }}
            >
              <span className="brand-icon small-brand-icon">
                <Check size={18} />
              </span>
              <span className="header-brand-text">
                <strong>CAT SIAP ASN</strong>
                <small>
                  {isPremiumUser
                    ? activeUser?.name || participant.fullName
                    : 'Persiapan SSCASN 2027'}
                </small>
              </span>
            </a>
          </div>

          <div className="topbar-right">
            <nav className="desktop-top-nav" aria-label="Menu utama header">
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
                <span>Ruang Belajar</span>
              </button>
              {isPremiumUser && (
                <button
                  type="button"
                  className={page === 'history' ? 'active' : ''}
                  onClick={() => go('history')}
                >
                  <TrendingUp size={16} />
                  <span>Riwayat Belajar</span>
                </button>
              )}
              {isAdminUser && (
                <button
                  type="button"
                  className={page === 'admin' ? 'active' : ''}
                  onClick={() => go('admin')}
                >
                  <ShieldCheck size={16} />
                  <span>Admin</span>
                </button>
              )}
            </nav>

            <div className="top-actions">
              {!isPremiumUser && (
                <button
                  type="button"
                  className="btn gold small desktop-only-btn"
                  onClick={() => setShowQris(true)}
                >
                  <QrCode size={14} /> Dapatkan VIP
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
                <button className="btn small" onClick={() => setLogin(true)}>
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

        {!online && (
          <div className="notice warning">
            <WifiOff size={18} strokeWidth={1.75} />
            Koneksi sempat terputus. Jawaban Anda aman tersimpan di perangkat ini dan akan dikirim ulang otomatis.
          </div>
        )}
        {error && (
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
        {confirmNotice && (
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
        {session && profile && !profile.enabled && (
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
              {isPremiumUser ? (
                <section className="member-minimal-workspace">
                  <div className="member-minimal-main">
                    <div className="member-minimal-meta-row">
                      <span className="member-meta-status">
                        <CheckCircle2 size={14} strokeWidth={2} /> Paket Aktif
                      </span>
                      <span className="member-meta-sep" aria-hidden="true">·</span>
                      <span>
                        {activeMemberSalesPkg?.title ||
                          activeUser?.packageTitle ||
                          'Paket PPPK Guru & Bidang Lainnya'}
                      </span>
                      {activeUser?.loginCode && (
                        <>
                          <span className="member-meta-sep" aria-hidden="true">·</span>
                          <span className="tabular-num">
                            Kode <b>{activeUser.loginCode}</b>
                          </span>
                        </>
                      )}
                      {isAdminUser && (
                        <button
                          type="button"
                          className="btn secondary small"
                          onClick={() => go('admin')}
                        >
                          <Settings size={14} strokeWidth={1.75} /> Panel Admin
                        </button>
                      )}
                    </div>
                    <h1 className="gsap-mask-reveal">
                      Halo, {activeUser?.name || participant.fullName}
                    </h1>
                    <p>
                      Pilih simulasi CAT BKN atau buka bank soal untuk melanjutkan latihan Anda.
                    </p>

                    <div className="question-actions" style={{ marginTop: 14 }}>
                      <button
                        type="button"
                        className="btn"
                        onClick={() =>
                          setPendingPackage(
                            scopedMemberExamPackages[0] || PACKAGES_2027[0]
                          )
                        }
                      >
                        Mulai Simulasi CAT <ArrowRight size={16} strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        className="btn secondary"
                        onClick={() => go('bank2027')}
                      >
                        <Database size={16} strokeWidth={1.75} /> Bank Soal (
                        {ALL_2027_QUESTIONS.length} Butir)
                      </button>
                      <button
                        type="button"
                        className="btn secondary"
                        onClick={() => go('history')}
                      >
                        <TrendingUp size={16} strokeWidth={1.75} /> Riwayat Skor
                      </button>
                    </div>
                  </div>
                  <div className="member-minimal-summary">
                    <div className="member-mini-stat">
                      <span>Modul Paket</span>
                      <strong className="tabular-num">{scopedMemberExamPackages.length} Modul</strong>
                      <small>{activeMemberSalesPkg?.title}</small>
                    </div>
                    <div className="member-mini-stat">
                      <span>Bank Soal</span>
                      <strong className="tabular-num">{ALL_2027_QUESTIONS.length} Butir</strong>
                      <small>SKD & Kompetensi PPPK</small>
                    </div>
                  </div>
                </section>
              ) : (
                <section className="hero hero-motion high-craft-hero">
                  <Suspense
                    fallback={
                      <div
                        className="hero-adaptive-backdrop"
                        aria-hidden="true"
                      >
                        <div className="hero-mesh-aurora" />
                        <div className="hero-micro-grain" />
                      </div>
                    }
                  >
                    <AdaptiveHeroVanta active={isLandingMotionActive} />
                  </Suspense>
                  <div className="hero-copy">
                    <div className="hero-badge-cluster">
                      <span className="hero-label single-line-hero-label">
                        <span>
                          {publicContent.heroBadge} · SISA{' '}
                          <b className="tabular-num">{promo.quotaRemaining}</b>{' '}
                          SLOT HARI INI
                        </span>
                      </span>
                    </div>

                    <h1 className="gsap-mask-reveal">
                      {publicContent.heroTitle}
                    </h1>

                    <div className="hero-morph-focus-line">
                      <span>Fokus Jalur:</span>
                      <TextMorph
                        items={[
                          'CPNS & Teknis',
                          'PPPK Guru',
                          'Tenaga Kesehatan',
                          'PPPK Non-Guru'
                        ]}
                      />
                    </div>

                    <p>{publicContent.heroDescription}</p>

                    <div className="hero-promo-strip spotlight-surface">
                      <div>
                        <span className="hero-promo-kicker">
                          PILIHAN PAKET TERBARU SESUAI BIDANG
                        </span>
                        <div className="hero-price-pair">
                          <del className="tabular-num">
                            {formatRupiah(promo.originalPrice)}
                          </del>
                          <strong className="tabular-num">
                            Mulai{' '}
                            {formatRupiah(
                              Math.min(
                                ...salesPackages.map(p => p.discountPrice),
                                promo.discountPrice
                              )
                            )}
                          </strong>
                          <span className="hero-save-badge tabular-num">
                            Hemat {discountPct}%
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="hero-compact-actions">
                      <button
                        type="button"
                        className="btn gold shimmer-btn tactile-btn"
                        onClick={() => openQrisForPackage(undefined)}
                      >
                        <QrCode size={16} strokeWidth={1.75} />
                        <TextScramble
                          text="Dapatkan Paket"
                          durationMs={280}
                          triggerOnHover
                        />
                      </button>
                      <button
                        type="button"
                        className="btn secondary tactile-btn"
                        onClick={() => {
                          setDemoIndex(0);
                          setDemoChoice('');
                          setDemoChecked(false);
                          go('demo');
                        }}
                      >
                        Coba latihan gratis <ArrowRight size={16} strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        className="btn secondary tactile-btn"
                        onClick={() => go('bank2027')}
                      >
                        Kisi-kisi 2027
                      </button>
                    </div>
                    <span className="hero-foot">
                      {publicContent.heroFootnote}
                    </span>
                  </div>

                  <div className="hero-art" aria-hidden="true">
                    <div className="art-card hero-scorecard-preview high-craft-card">
                      <div className="preview-head">
                        <span>TARGET SKOR CAT 2027</span>
                        <strong className="tabular-num">
                          <TextScramble
                            text={publicContent.heroTargetScore}
                            durationMs={350}
                          />
                        </strong>
                      </div>
                      <div className="preview-rows">
                        <div className="preview-row">
                          <span>TWK (Ambang 65)</span>
                          <b className="tabular-num">115 · LULUS</b>
                        </div>
                        <div className="preview-row">
                          <span>TIU (Ambang 80)</span>
                          <b className="tabular-num">145 · LULUS</b>
                        </div>
                        <div className="preview-row">
                          <span>TKP (Ambang 166)</span>
                          <b className="tabular-num">198 · LULUS</b>
                        </div>
                      </div>
                      <strong>
                        Memenuhi Ambang Batas
                        <br />
                        Standar SKD CAT BKN
                      </strong>
                    </div>
                  </div>
                </section>
              )}

              {/* 2. RINGKASAN PROGRES & FORMAT UJIAN */}
              <section
                className="progress-visual-card minimal-progress-panel"
                aria-label="Ringkasan latihan"
              >
                <div className="minimal-section-bar">
                  <div className="minimal-section-title">
                    <h2>{isPremiumUser ? 'Progres Latihan Anda' : 'Format Standar CAT BKN'}</h2>
                  </div>
                  {isPremiumUser && (
                    <button
                      type="button"
                      className="btn secondary small"
                      onClick={() => go('history')}
                    >
                      <TrendingUp size={14} strokeWidth={1.75} /> Riwayat ({history.length})
                    </button>
                  )}
                </div>

                <div className="stats minimal-stats-row">
                  <Stat
                    icon={<BookOpen size={18} strokeWidth={1.75} />}
                    value={String(finished.length)}
                    label="Sesi diselesaikan"
                    detail={
                      finished.length
                        ? 'Lanjutkan jadwal latihan Anda'
                        : 'Mulai sesi pertama Anda'
                    }
                  />
                  <Stat
                    icon={<Target size={18} strokeWidth={1.75} />}
                    value={best === null ? '—' : `${best}%`}
                    label="Skor tertinggi"
                    detail="Persentase dari skor maksimal"
                  />
                  {isPremiumUser ? (
                    <Stat
                      icon={<Database size={18} strokeWidth={1.75} />}
                      value={`${ALL_2027_QUESTIONS.length} Butir`}
                      label="Bank Soal Aktif"
                      detail="SKD CPNS & Kompetensi PPPK"
                    />
                  ) : (
                    <Stat
                      icon={<ListChecks size={18} strokeWidth={1.75} />}
                      value="110"
                      label="Soal Simulasi SKD"
                      detail="100 menit · Ambang Batas 311/550"
                    />
                  )}
                </div>

                {best !== null && (
                  <div className="progress-chart-bars minimal-chart-grid">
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

              {/* 3. MEMBER VIP: MODUL SIMULASI AKTIF | PUBLIK: PILIHAN 4 PAKET BELAJAR */}
              {isPremiumUser ? (
                <section className="member-active-modules-section" aria-label="Modul simulasi aktif">
                  <div className="minimal-section-bar" style={{ marginTop: 22 }}>
                    <div className="minimal-section-title">
                      <h2>Simulasi & Latihan di Paket Anda</h2>
                      <p>{activeMemberSalesPkg?.title}</p>
                    </div>
                    <label className="member-track-switcher">
                      <span>Ganti fokus paket</span>
                      <select
                        aria-label="Pilih paket aktif"
                        value={activeMemberSalesPkg?.id || ''}
                        onChange={e => activateLocalVip('participant', e.target.value)}
                      >
                        {salesPackages.map(sp => (
                          <option key={sp.id} value={sp.id}>
                            {sp.title}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="member-modules-grid">
                    {scopedMemberExamPackages.map((pkg, idx) => (
                      <article key={pkg.id} className="member-module-card">
                        <div className="member-module-top">
                          <span className="member-module-index tabular-num">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="member-module-meta tabular-num">
                            {pkg.count} soal · {Math.round(pkg.duration / 60)} menit
                          </span>
                        </div>
                        <h3>{pkg.title}</h3>
                        {pkg.description && <p>{pkg.description}</p>}
                        <button
                          type="button"
                          className={`btn small ${pkg.mode === 'exam' ? '' : 'secondary'}`}
                          onClick={() => setPendingPackage(pkg)}
                        >
                          {pkg.mode === 'exam' ? 'Mulai Simulasi' : 'Mulai Latihan'}
                          <ArrowRight size={15} strokeWidth={1.75} />
                        </button>
                      </article>
                    ))}
                  </div>
                </section>
              ) : (
                <>
                  <div className="minimal-section-bar" style={{ marginTop: 22 }}>
                    <div className="minimal-section-title">
                      <h2 className="gsap-mask-reveal">
                        Pilih Paket Sesuai Bidang Formasi
                      </h2>
                      <p>
                        Empat jalur utama CPNS dan PPPK dengan soal terpisah per formasi.
                      </p>
                    </div>
                  </div>

                  <div
                    className="sales-packages-two-grid"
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
                      const targetChips = (sp.targetFields || '')
                        .split('·')
                        .map(s => s.trim())
                        .filter(Boolean);
                      return (
                        <article
                          key={sp.id}
                          className={`sales-package-card concise-pkg-card world-class-pkg-card pkg-modern-card high-craft-card spotlight-surface ${trackClass}`}
                        >
                          <div className="sales-pkg-head">
                            <span className="sales-pkg-badge">{sp.badge}</span>
                            {pkgSavePct > 0 && (
                              <span className="sales-pkg-save">
                                Hemat {pkgSavePct}%
                              </span>
                            )}
                          </div>

                          <div className="sales-pkg-title-group">
                            <h3>{sp.title}</h3>
                            <p className="sales-pkg-subtitle">{sp.subtitle}</p>
                          </div>

                          {targetChips.length > 0 && (
                            <div className="pkg-vacancy-section">
                              <span className="pkg-section-micro-label">
                                Formasi Terkait
                              </span>
                              <div
                                className="pkg-vacancy-chips"
                                aria-label="Lowongan formasi utama"
                              >
                                {targetChips.map((chip, cIdx) => (
                                  <span className="pkg-vacancy-chip" key={cIdx}>
                                    {chip}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="pkg-obtained-box">
                            <span className="pkg-obtained-label">
                              Cakupan Materi
                            </span>
                            <ul className="sales-pkg-features concise-feature-list">
                              {sp.features.map((feat, idx) => (
                                <li key={idx}>
                                  <CheckCircle2
                                    size={15}
                                    strokeWidth={2}
                                    className="pkg-feat-check"
                                    aria-hidden="true"
                                  />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <details className="pkg-formation-collapse">
                            <summary className="pkg-formation-summary">
                              <span>Informasi Formasi Lengkap</span>
                              <ChevronDown size={15} strokeWidth={1.75} />
                            </summary>
                            <div className="pkg-formation-body">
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
                          </details>

                          <div className="sales-pkg-footer">
                            <div className="sales-pkg-price-box">
                              <span className="price-caption">
                                Sekali Bayar
                              </span>
                              <div className="price-nums">
                                <del>{formatRupiah(sp.originalPrice)}</del>
                                <strong>{formatRupiah(sp.discountPrice)}</strong>
                              </div>
                            </div>
                            <button
                              type="button"
                              className="btn gold shimmer-btn pkg-dapatkan-btn"
                              aria-label={`DAPATKAN ${sp.title}`}
                              onClick={() => openQrisForPackage(sp.id)}
                            >
                              <QrCode size={15} strokeWidth={1.75} /> DAPATKAN
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </>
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
                          Bisa. Kerjakan 10 soal diagnostik gratis di menu Ruang Belajar tanpa perlu akun.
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
                          <span>Apa yang terjadi jika koneksi internet terputus saat simulasi?</span>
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
              {/* B. STICKY EXAM HEADER & TIMER/STATUS PRESISI (Maksimal 56px di HP) */}
              <header
                className="exam-sticky-topbar demo-sticky-topbar"
                aria-label="Header Ruang Belajar CAT BKN"
              >
                <div className="exam-topbar-left">
                  <span className="exam-active-q-pill tabular-num">
                    <strong>
                      {currentDemoQ.subTrack || currentDemoQ.category}
                    </strong>
                    <span className="exam-q-divider">•</span>
                    <span>
                      Soal {demoIndex + 1}/{demo.length}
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
                  <strong>Diagnostik 10 Soal</strong>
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
                aria-label="Ringkasan status jawaban ruang belajar"
              >
                <div className="compact-summary-row">
                  <div
                    className="timer cat-timer-box diagnostic-score-box compact-diagnostic-pill"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="diagnostic-score-icon">
                      {demoChecked || demoFinished ? (
                        <Suspense
                          fallback={<Target size={16} strokeWidth={1.75} />}
                        >
                          <LottieLightBadge
                            variant="celebration-badge"
                            loop={false}
                            size={22}
                          />
                        </Suspense>
                      ) : (
                        <Target size={16} strokeWidth={1.75} />
                      )}
                    </div>
                    <div className="diagnostic-score-meta">
                      <small>
                        SKOR DIAGNOSTIK ({demoAnsweredCount}/10 SOAL)
                      </small>
                      <strong className="tabular-num">
                        {demoAccumulatedScore} <span>/ {demo.length * 5}</span>
                      </strong>
                    </div>
                  </div>

                  <div className="cat-counters demo-clean-counters compact-counters-strip">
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
                      <b>{demo.length - demoAnsweredCount}</b>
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
                      <b>{Object.values(demoFlags).filter(Boolean).length}</b>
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
                          Rekapitulasi Skor Diagnostik CAT BKN 2027
                        </strong>
                        <p className="tabular-num">
                          Terjawab {demoAnsweredCount} dari {demo.length} soal •
                          Capaian saat ini:{' '}
                          <b>
                            {demoMaxPossible > 0
                              ? Math.round(
                                  (demoAccumulatedScore / (demo.length * 5)) *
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
                          : `${demoAccumulatedScore} / ${demo.length * 5} POIN`}
                      </span>
                    </div>

                    <div className="diagnostic-meter-grid">
                      {(() => {
                        const groups = [
                          {
                            key: 'SKD',
                            label: 'SKD CPNS (TWK, TIU, TKP)',
                            items: demo.filter(
                              d =>
                                d.category === 'TWK' ||
                                d.category === 'TIU' ||
                                d.category === 'TKP'
                            )
                          },
                          {
                            key: 'PPPK',
                            label: 'Kompetensi Teknis & Transisi PPPK',
                            items: demo.filter(
                              d =>
                                d.category !== 'TWK' &&
                                d.category !== 'TIU' &&
                                d.category !== 'TKP'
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
                  aria-label="Navigasi cepat subtes 10 soal"
                >
                  {demo.map((item, idx) => {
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
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* GRID RUANG BELAJAR IDENTIK SIMULASI CAT BKN */}
              <div className="exam-grid demo-exam-grid eye-comfort-grid">
                <section className="question-card cat-question-panel eye-comfort-card">
                  <div className="question-top cat-question-header eye-comfort-question-top">
                    <div className="cat-q-badges">
                      <span className="pill dark tabular-num">
                        SOAL NO. {demoIndex + 1}
                      </span>
                      <span className="pill">
                        {currentDemoQ.examTrack || 'CPNS'} ·{' '}
                        {currentDemoQ.subTrack || currentDemoQ.category}
                      </span>
                      <span className="pill">
                        {currentDemoQ.category} · {currentDemoQ.topic}
                      </span>
                      {currentDemoQ.regulationRef && (
                        <span className="cat-reg-badge">
                          {currentDemoQ.regulationRef}
                        </span>
                      )}
                    </div>
                    <span className="text-muted tabular-num">
                      {demoIndex + 1} / {demo.length}
                    </span>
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
                        className="btn secondary thumb-drawer-trigger mobile-only-drawer-btn tabular-num"
                        aria-label={`Daftar Soal (${demoIndex + 1}/${demo.length})`}
                        onClick={() => setDemoDrawerOpen(true)}
                      >
                        <span>
                          Daftar Soal ({demoIndex + 1}/{demo.length})
                        </span>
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
                    ) : demoIndex < demo.length - 1 ? (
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
                      {demoAnsweredCount}/{demo.length} Terjawab
                    </span>
                  </div>
                  <progress value={demoAnsweredCount} max={demo.length} />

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
                      Semua ({demo.length})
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
                      Belum ({demo.length - demoAnsweredCount})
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
                      Ragu-ragu (
                      {Object.values(demoFlags).filter(Boolean).length})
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
                    {demo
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
                    className="cat-demo-promo-card"
                    data-testid="demo-promo-card"
                  >
                    <div className="cat-demo-promo-glow" aria-hidden="true" />
                    <span className="cat-demo-promo-badge">
                      HEMAT {discountPct}% · PROMO TERBATAS
                    </span>
                    <h3>Akses Simulasi Penuh</h3>
                    <p>
                      Buka seluruh paket latihan, pembahasan lengkap, dan evaluasi ambang batas.
                    </p>
                    <div className="cat-demo-promo-price">
                      <del>{formatRupiah(promo.originalPrice)}</del>
                      <strong>{formatRupiah(promo.discountPrice)}</strong>
                    </div>
                    <div className="promo-center-cta-wrap">
                      <button
                        type="button"
                        className="btn-cool-promo centered-cool-promo"
                        onClick={() => openQrisForPackage(undefined)}
                      >
                        <span>Dapatkan Promo Terbatas!</span>
                        <ArrowRight size={15} strokeWidth={1.75} />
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
                          Terjawab {demoAnsweredCount} dari {demo.length} soal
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
                        Semua ({demo.length})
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
                        Belum ({demo.length - demoAnsweredCount})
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
                        Ragu-ragu (
                        {Object.values(demoFlags).filter(Boolean).length})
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
                        {demo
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
                      Selesaikan Uji Coba Diagnostik?
                    </h2>
                    <p>
                      Ringkasan pengerjaan 10 soal diagnostik Anda sebelum
                      melihat rekapitulasi skor akhir:
                    </p>
                    <div className="finish-summary-grid tabular-num">
                      <div className="finish-stat-chip is-answered">
                        <span>Sudah Dijawab</span>
                        <strong>{demoAnsweredCount}</strong>
                      </div>
                      <div className="finish-stat-chip is-flagged">
                        <span>Masih Ragu-ragu</span>
                        <strong>
                          {Object.values(demoFlags).filter(Boolean).length}
                        </strong>
                      </div>
                      <div className="finish-stat-chip is-unanswered">
                        <span>Belum Dijawab</span>
                        <strong>{demo.length - demoAnsweredCount}</strong>
                      </div>
                    </div>

                    <div className="question-actions finish-modal-actions">
                      {demo.length - demoAnsweredCount > 0 && (
                        <button
                          type="button"
                          className="btn secondary"
                          onClick={() => {
                            const firstUnansweredIdx = demo.findIndex(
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
            </div>
          )}

          {page === 'history' && (
            <>
              <div className="page-title">
                <div>
                  <span className="eyebrow">CATATAN LATIHAN</span>
                  <h1>Riwayat belajar</h1>
                  <p>
                    Lanjutkan sesi yang masih berjalan atau pelajari ulang
                    pembahasannya.
                  </p>
                </div>
                <button
                  className="btn secondary"
                  disabled={busy}
                  onClick={() => run(loadDashboard)}
                >
                  Muat ulang
                </button>
              </div>
              {!history.length ? (
                <div className="empty">
                  <BookOpen size={40} strokeWidth={1.75} />
                  <h2>Belum ada riwayat latihan.</h2>
                  <p>
                    Pilih salah satu modul di Beranda untuk memulai sesi latihan
                    pertama Anda.
                  </p>
                  <button className="btn" onClick={() => go('home')}>
                    Lihat paket
                  </button>
                </div>
              ) : (
                <div className="history-list">
                  {history.map(h => (
                    <article key={h.id}>
                      <span className="subject-icon">
                        <BookOpen />
                      </span>
                      <div>
                        <h3>
                          {h.title}{' '}
                          {h.is_local && (
                            <span className="pill" style={{ marginLeft: 6 }}>
                              Stasiun Lokal
                            </span>
                          )}
                        </h3>
                        <p>
                          {new Date(h.started_at!).toLocaleString('id-ID')} ·{' '}
                          {h.status === 'active'
                            ? 'Sedang berjalan'
                            : h.status === 'expired'
                              ? 'Waktu habis'
                              : 'Selesai'}
                        </p>
                      </div>
                      <strong>
                        {h.result ? `${h.result.total}/${h.result.maximum}` : '—'}
                      </strong>
                      <button
                        className="btn secondary"
                        disabled={busy}
                        onClick={() => openAttempt(h.id!)}
                      >
                        {h.status === 'active' ? 'Lanjutkan' : 'Lihat hasil'}
                        <ArrowRight size={16} />
                      </button>
                    </article>
                  ))}
                </div>
              )}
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

          <footer className="single-line-footer" data-testid="single-line-footer">
            <p className="footer-casual-slogan">
              Kenapa pakai CAT Siap ASN? Latihan terarah sesuai formasi dengan format CAT BKN dan pembahasan ringkas.
            </p>
          </footer>
        </main>

        {/* MENU BOTTOM NAVIGATION MOBILE (4 IKON PENTING: BERANDA, MODUL, RUANG BELAJAR, MASUK) */}
        {page !== 'exam' && (
          <nav
            className="mobile-bottom-dock"
            aria-label="Menu navigasi bawah mobile"
          >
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
              aria-label="Navigasi Ruang Belajar"
              className={`dock-item dock-center ${page === 'demo' ? 'active' : ''}`}
              onClick={() => {
                setDemoIndex(0);
                setDemoChoice('');
                setDemoChecked(false);
                go('demo');
              }}
            >
              <BookOpen size={20} />
              <span>Ruang Belajar</span>
            </button>
            <button
              type="button"
              aria-label="Navigasi Akun"
              className={`dock-item ${login || showQris || page === 'admin' || page === 'history' ? 'active' : ''}`}
              onClick={() => {
                if (isAdminUser) go('admin');
                else if (isPremiumUser) go('history');
                else setLogin(true);
              }}
            >
              <User size={20} />
              <span>
                {isAdminUser
                  ? 'Admin'
                  : isPremiumUser
                    ? 'Riwayat'
                    : 'Masuk'}
              </span>
            </button>
          </nav>
        )}
      </div>

      {/* PANEL LOGIN 1 POP-UP BERSIH, MODERN, PROFESIONAL & AMAN UNTUK ADMIN DAN PENGGUNA */}
      {login && (
        <div
          className="modal-overlay"
          role="presentation"
          onClick={() => setLogin(false)}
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
              onClick={() => setLogin(false)}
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
                    ? 'Pulihkan akun'
                    : selectedLocalPkg
                      ? `Buka Paket: ${selectedLocalPkg.title}`
                      : 'Masuk Ruang Belajar & Simulasi'}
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
                    Uji Coba 10 Soal Diagnostik Gratis tanpa login.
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
                    'Layanan autentikasi sedang dalam pemeliharaan sistem. Silakan gunakan fitur Uji Coba 10 Soal Diagnostik Gratis atau coba beberapa saat lagi.'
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

                if (!prodMode) {
                  // 1. Cek autentikasi Kode Login Lokal (peserta maupun admin melalui kolom login yang sama)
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

                  // 2. Cek apakah order sudah masuk namun belum disetujui Admin
                  if (isPendingApprovalUser(cleanIdentifier)) {
                    setError(
                      'Akun Anda sedang menunggu persetujuan Admin di Dashboard. Pastikan bukti pembayaran sudah dikirim via WhatsApp.'
                    );
                    return;
                  }

                  // 3. Jika tidak cocok di lokal dan Supabase tidak dikonfigurasi, catat percobaan & beri pesan aman
                  if (!configured || !supabase) {
                    const nextFail = failedLoginCount + 1;
                    setFailedLoginCount(nextFail);
                    if (nextFail >= 5) {
                      setLoginLockedUntil(Date.now() + 15000);
                      setError(
                        '5x percobaan kode tidak sesuai. Akses dikunci sementara selama 15 detik demi keamanan.'
                      );
                    } else {
                      setError(
                        'Email/No. WA atau Kode Masuk belum sesuai, atau akun belum disetujui Admin.'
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
                    const { error: e } =
                      await supabase.auth.resetPasswordForEmail(cleanIdentifier, {
                        redirectTo: `${siteUrl}/reset-password`
                      });
                    if (e) throw e;
                    setAuthMessage(
                      'Jika email terdaftar, tautan pemulihan akan dikirim ke email Anda.'
                    );
                    return;
                  }
                  await checkServerLoginGuard(cleanIdentifier, {
                    recordFailure: false
                  });
                  const { error: e } = await supabase.auth.signInWithPassword({
                    email: cleanIdentifier,
                    password: cleanCode
                  });
                  if (e) {
                    await checkServerLoginGuard(cleanIdentifier, {
                      recordFailure: true
                    }).catch(() => {});
                    throw new Error(
                      'Email atau Kode Masuk belum sesuai, atau order belum disetujui Admin.'
                    );
                  }
                  setFailedLoginCount(0);
                  setLogin(false);
                  setPassword('');
                  setShowPassword(false);
                });
              }}
            >
              <div className="secure-input-group">
                <label
                  htmlFor="login-identifier-input"
                  className="secure-input-label"
                >
                  Email / Nomor WhatsApp Terdaftar
                </label>
                <div className="secure-input-box">
                  <User size={16} className="secure-input-icon" />
                  <input
                    id="login-identifier-input"
                    autoFocus
                    type="text"
                    autoComplete="username"
                    spellCheck={false}
                    placeholder="nama@email.com atau 0812xxxxxxxx"
                    required
                    disabled={prodMode && !configured}
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {authMode === 'login' && (
                <div className="secure-input-group">
                  <div className="secure-label-row">
                    <label
                      htmlFor="login-code-input"
                      className="secure-input-label"
                    >
                      Kode Masuk (8 Angka) / Password
                    </label>
                    <button
                      type="button"
                      className="clean-forgot-code-btn"
                      aria-label="Lupa kode / password?"
                      onClick={() => {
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
                      autoComplete="current-password"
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
              )}

              {authMode === 'recover' && (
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
              )}

              <button
                className="btn wide secure-submit-btn"
                disabled={
                  busy ||
                  (prodMode && !configured) ||
                  (!configured &&
                    (!email.trim() ||
                      (authMode === 'login' && !password.trim())))
                }
              >
                <Lock size={15} />
                <span>
                  {busy
                    ? 'Memverifikasi Akses…'
                    : location.pathname === '/reset-password' && session
                      ? 'Simpan password'
                      : authMode === 'recover'
                        ? 'Kirim tautan pemulihan'
                        : 'Masuk ke ruang belajar'}
                </span>
              </button>
            </form>

            {authMessage && <p role="status">{authMessage}</p>}
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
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
                  <QrCode size={15} /> Dapatkan Akun VIP (QRIS)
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
            setLogin(true);
          }}
          onActivateVip={pkgId => activateLocalVip('participant', pkgId)}
          onConfirmNotice={msg => setConfirmNotice(msg)}
        />
      )}

      {pendingPackage && (
        <div className="modal-overlay">
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="start-title"
          >
            <h2 id="start-title">Siap memulai?</h2>
            <p>{pendingPackage.title}</p>
            <ul className="instruction-list">
              <li>
                {pendingPackage.count} soal ·{' '}
                {Math.round(pendingPackage.duration / 60)} menit (Format Timer CAT
                BKN JJ:MM:DD).
              </li>
              <li>
                Indikator warna standar CAT BKN: <b>Hijau</b> (Sudah Dijawab),{' '}
                <b>Merah</b> (Belum Dijawab), <b>Kuning</b> (Ragu-ragu).
              </li>
              <li>
                {pendingPackage.mode === 'learn'
                  ? 'Pembahasan langsung setelah diperiksa; jawaban lalu terkunci.'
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
      )}

      {confirmFinish && attempt && (
        <div className="modal-overlay">
          <section
            className="modal exam-finish-confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="finish-title"
          >
            <h2 id="finish-title">Selesaikan sesi ujian?</h2>
            <p>
              Periksa ringkasan status jawaban Anda sebelum mengumpulkan lembar
              ujian CAT:
            </p>
            <div className="finish-summary-grid tabular-num">
              <div className="finish-stat-chip is-answered">
                <span>Sudah Dijawab</span>
                <strong>{Object.keys(attempt.answers).length}</strong>
              </div>
              <div className="finish-stat-chip is-flagged">
                <span>Masih Ragu-ragu</span>
                <strong>
                  {attempt.questions.filter(item => flags[item.code]).length}
                </strong>
              </div>
              <div className="finish-stat-chip is-unanswered">
                <span>Belum Dijawab</span>
                <strong>
                  {attempt.questions.length -
                    Object.keys(attempt.answers).length}
                </strong>
              </div>
            </div>
            {dirty && (
              <p className="form-error">
                Ada pilihan belum tersimpan. Kembali dan simpan terlebih dahulu
                jika ingin menghitungnya.
              </p>
            )}
            <p className="small-note" style={{ marginTop: 8 }}>
              Setelah dikumpulkan, jawaban tidak dapat diubah dan hasil evaluasi
              Passing Grade akan langsung ditampilkan.
            </p>
            <div className="question-actions finish-modal-actions">
              {attempt.questions.length - Object.keys(attempt.answers).length >
                0 && (
                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => {
                    const firstEmptyIdx = attempt.questions.findIndex(
                      item => !attempt.answers[item.code]?.option
                    );
                    if (firstEmptyIdx !== -1) {
                      setIndex(firstEmptyIdx);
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
                Ya, Kumpulkan Sekarang
              </button>
            </div>
            {error && <p className="form-error">{error}</p>}
          </section>
        </div>
      )}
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
