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
  LayoutGrid,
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
  CatApiError,
  clearActiveSessionToken,
  fetchPublicCatalogFromServer,
  sanitizeDeviceLabel,
  setActiveSessionToken,
  supabase,
  configured,
  isAuthRequiredError,
  isDeviceLimitError,
  isProdMode,
  isSessionRevokedOtherDeviceError,
  writer,
  safeRandomUUID,
  signInWithGoogleOAuth,
  type DeviceSessionStatus,
  type ServerProfile,
  type ServerUserOrderSummary
} from './api';
import {
  shuffleTrialQuestions,
  TRIAL_QUESTIONS_BY_TRACK,
  TRIAL_TRACKS
} from './demo';
import { resolveEffectiveAdminRole } from './engine/adminRbac';
import {
  recordVisitIntent,
  setTrackerSuppressed,
  trackPublicPageview
} from './services/visitTracker';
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
import QrisCheckoutModal, {
  PENDING_CHECKOUT_PKG_STORAGE_KEY,
  type ConfirmOrderNoticeMeta
} from './components/QrisCheckoutModal';
import MemberLatihanView from './components/MemberLatihanView';
import MemberSimulasiView from './components/MemberSimulasiView';
import MemberAccountView from './components/MemberAccountView';
import HeroTestimonialCarousel from './components/HeroTestimonialCarousel';
import { WhatsappTestimonialCard } from './components/WhatsappTestimonialCard';
import PackageShowcase from './components/PackageShowcase';
import BrandLogoMark from './components/BrandLogoMark';
import AnimatedBrandWordmark from './components/AnimatedBrandWordmark';
import PWAInstallButton from './components/PWAInstallButton';
import BackToTopButton from './components/BackToTopButton';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import PurchaseNoticeToast from './components/PurchaseNoticeToast';
import HomeFaqSection from './components/HomeFaqSection';
import ExamDetailPrepareView from './components/ExamDetailPrepareView';
import MemberHomeDashboard from './components/MemberHomeDashboard';
import QuestionCountdownBar, {
  formatCountdownCompact,
  getTimerTier
} from './components/QuestionCountdownBar';
import TrialTtsButton from './components/TrialTtsButton';
import {
  expandVerifiedPackageIdsWithLegacy,
  resolvePackageIdWithLegacy
} from './engine/packageCatalog';
import {
  ALL_2027_QUESTIONS,
  PACKAGES_2027
} from './data/bank2027';
import {
  advanceLocalAttemptBlock,
  authenticateLocalUser,
  calculateDiscountPercent,
  finalizeLocalAttempt,
  CATALOG_SYNC_CHANNEL_NAME,
  CATALOG_UPDATED_EVENT_NAME,
  formatRupiah,
  getActiveManagedUser,
  getAttemptFlags,
  getFaqItems,
  getHeroSlides,
  getLocalAttempt,
  getLocalHistory,
  getLocalOrdersByEmail,
  getLocalVipRole,
  getParticipantProfile,
  getPromoConfig,
  getPublicContent,
  getPurchaseNoticeMode,
  getPurchaseNotices,
  getRealPurchaseNotices,
  getSalesPackages,
  getTestimonials,
  isStaleLegacyTestimonialsSeed,
  isPendingApprovalUser,
  isValidLoginIdentifier,
  pruneMemberLocalOrdersFromServer,
  resumeLocalAttemptWithRemainingSeconds,
  saveFaqItems,
  saveHeroSlides,
  saveLocalAnswer,
  saveParticipantProfile,
  savePromoConfig,
  savePublicContent,
  savePurchaseNoticeMode,
  savePurchaseNotices,
  saveRealPurchaseNotices,
  saveSalesPackages,
  saveTestimonials,
  setAdminPreviewPackage,
  setAttemptFlags,
  setLocalVipRole,
  startLocalAttempt,
  updateMemberContactInfo
} from './engine/localCatStorage';
import { LegalIdentityStrip } from './components/LegalIdentityStrip';
import {
  computePublicCatalogDigest,
  subscribeRemotePublicCatalog
} from './engine/publicCatalogSync';
import { isLegacy35PurchaseNoticesSeed } from './engine/purchaseNotices';
import {
  CPNS_FORMATION_LIST,
  CPNS_FORMATION_RULES,
  getActiveExamBlock,
  getCpnsDurationSeconds,
  hasNextExamBlock,
  isPppkTrack,
  isSkbRankingPackage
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
  HeroSlideConfig,
  ManagedUser2027,
  OrderRecord2027,
  Package,
  ParticipantProfile2027,
  PppkTeknisScoringMode,
  PromoConfig2027,
  PublicContent2027,
  PurchaseNoticeItem,
  PurchaseNoticeMode,
  Question,
  SalesPackage2027,
  Testimonial2027,
  TrialTrackId
} from './types';
import type { Session } from '@supabase/supabase-js';

import { useLandingMotion } from './components/motion/useLandingMotion';
import LottieLightBadge from './components/motion/LottieLightBadge';

import {
  SEO_PACKAGE_ROUTES,
  SEO_PILLAR_ROUTES,
  isPrivateSeoPath
} from './engine/seoCatalog';

const Admin = lazy(() => import('./Admin'));
const PublicSeoRouteView = lazy(() => import('./components/PublicSeoRouteView'));

function isUjiCobaPathname(pathname: string): boolean {
  const clean =
    String(pathname || '/')
      .split('?')[0]
      .split('#')[0]
      .replace(/\/+$/, '')
      .toLowerCase() || '/';
  return clean === '/uji-coba';
}

function isPublicSeoPathname(pathname: string): boolean {
  const clean =
    String(pathname || '/')
      .split('?')[0]
      .split('#')[0]
      .replace(/\/+$/, '') || '/';
  if (clean === '/' || clean.toLowerCase() === '/index.html') return false;
  if (isUjiCobaPathname(clean)) return false;
  if (isPrivateSeoPath(clean)) return false;
  return true;
}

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
  | 'bank2027'
  | 'seo';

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
  const [heroSlides, setHeroSlides] = useState<HeroSlideConfig[]>(() =>
    getHeroSlides()
  );
  const [testimonials, setTestimonials] = useState<Testimonial2027[]>(() =>
    getTestimonials()
  );
  const [purchaseNotices, setPurchaseNotices] = useState<PurchaseNoticeItem[]>(() =>
    getPurchaseNotices()
  );
  const [purchaseNoticeMode, setPurchaseNoticeMode] = useState<PurchaseNoticeMode>(() =>
    getPurchaseNoticeMode()
  );
  const [realPurchaseNotices, setRealPurchaseNotices] = useState<PurchaseNoticeItem[]>(() =>
    getRealPurchaseNotices()
  );
  const [faqItems, setFaqItems] = useState(() => getFaqItems());
  const [activeTestiIdx, setActiveTestiIdx] = useState(0);
  const [testiFading, setTestiFading] = useState(false);
  const [showQris, setShowQris] = useState(false);
  const [qrisInitialPackageId, setQrisInitialPackageId] = useState<
    string | undefined
  >(undefined);
  const [seoLoc, setSeoLoc] = useState<{ pathname: string; search: string }>(() => ({
    pathname: typeof window !== 'undefined' ? window.location.pathname : '/',
    search: typeof window !== 'undefined' ? window.location.search : ''
  }));
  const [page, setPage] = useState<Page>(() => {
    if (typeof window !== 'undefined') {
      if (isUjiCobaPathname(window.location.pathname)) return 'demo';
      if (isPublicSeoPathname(window.location.pathname)) return 'seo';
    }
    return !isProdMode() && getLocalVipRole() === 'admin' ? 'admin' : 'home';
  });

  const isAdminUserRef = useRef(false);
  const prevEffectiveAdminRoleRef = useRef<'owner' | 'admin' | null>(null);

  useEffect(() => {
    const onPopState = () => {
      const nextPath = window.location.pathname;
      const nextSearch = window.location.search;
      setSeoLoc({ pathname: nextPath, search: nextSearch });
      if (isUjiCobaPathname(nextPath)) {
        setPage('demo');
      } else if (isPublicSeoPathname(nextPath)) {
        setPage('seo');
      } else if (nextPath.toLowerCase().startsWith('/admin') && isAdminUserRef.current) {
        setPage('admin');
      } else if (nextPath === '/' || nextPath === '') {
        setPage(prev => (prev === 'seo' || prev === 'demo' ? 'home' : prev));
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Live-sync catalog, QRIS, hero slides & public content across tabs and views
  useEffect(() => {
    const syncCatalogFromStorage = () => {
      setPromo(getPromoConfig());
      setSalesPackages(getSalesPackages());
      setPublicContent(getPublicContent());
      setHeroSlides(getHeroSlides());
      setTestimonials(getTestimonials());
      setPurchaseNotices(getPurchaseNotices());
      setPurchaseNoticeMode(getPurchaseNoticeMode());
      setRealPurchaseNotices(getRealPurchaseNotices());
      setFaqItems(getFaqItems());
    };
    const handleStorage = (e: StorageEvent) => {
      if (!e.key || e.key === 'cat_siap_asn_2027_v1') {
        syncCatalogFromStorage();
      }
    };
    const handleLocalEvent = () => syncCatalogFromStorage();
    window.addEventListener('storage', handleStorage);
    window.addEventListener(CATALOG_UPDATED_EVENT_NAME, handleLocalEvent);
    let channel: BroadcastChannel | null = null;
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        channel = new BroadcastChannel(CATALOG_SYNC_CHANNEL_NAME);
        channel.onmessage = () => syncCatalogFromStorage();
      }
    } catch {
      channel = null;
    }
    let lastAppliedRevision = 0;
    const unsubscribeRemote = subscribeRemotePublicCatalog(
      remote => {
        const rev = remote.revision ?? 0;
        const currentDigest = computePublicCatalogDigest(
          getSalesPackages(),
          getPromoConfig(),
          {
            publicContent: getPublicContent(),
            heroSlides: getHeroSlides(),
            testimonials: getTestimonials(),
            faqItems: getFaqItems(),
            purchaseNotices: getPurchaseNotices(),
            purchaseNoticeMode: getPurchaseNoticeMode(),
            realPurchaseNotices: getRealPurchaseNotices()
          }
        );
        const nextDigest = computePublicCatalogDigest(
          remote.salesPackages,
          remote.promoConfig,
          {
            publicContent: remote.publicContent ?? getPublicContent(),
            heroSlides: remote.heroSlides ?? getHeroSlides(),
            testimonials: remote.testimonials ?? getTestimonials(),
            faqItems: remote.faqItems ?? getFaqItems(),
            purchaseNotices: remote.purchaseNotices ?? getPurchaseNotices(),
            purchaseNoticeMode: remote.purchaseNoticeMode ?? getPurchaseNoticeMode(),
            realPurchaseNotices: remote.realPurchaseNotices ?? getRealPurchaseNotices()
          }
        );
        if (nextDigest === currentDigest && rev <= lastAppliedRevision) return;
        lastAppliedRevision = Math.max(lastAppliedRevision, rev);
        if (remote.salesPackages.length > 0) {
          const savedPkgs = saveSalesPackages(remote.salesPackages, { silentEvent: true });
          setSalesPackages(savedPkgs);
        }
        if (remote.promoConfig && Object.keys(remote.promoConfig).length > 0) {
          const savedPromo = savePromoConfig(remote.promoConfig, { silentEvent: true });
          setPromo(savedPromo);
        }
        if (remote.publicContent && Object.keys(remote.publicContent).length > 0) {
          const savedContent = savePublicContent(remote.publicContent);
          setPublicContent(savedContent);
        }
        if (remote.heroSlides && remote.heroSlides.length > 0) {
          const savedSlides = saveHeroSlides(remote.heroSlides);
          setHeroSlides(savedSlides);
        }
        if (remote.testimonials && remote.testimonials.length > 0) {
          if (!isStaleLegacyTestimonialsSeed(remote.testimonials)) {
            const savedTestis = saveTestimonials(remote.testimonials);
            setTestimonials(savedTestis);
          }
        }
        if (remote.faqItems && remote.faqItems.length > 0) {
          const savedFaq = saveFaqItems(remote.faqItems, { silentEvent: true });
          setFaqItems(savedFaq);
        }
        if (
          remote.purchaseNotices &&
          remote.purchaseNotices.length > 0 &&
          !isLegacy35PurchaseNoticesSeed(remote.purchaseNotices)
        ) {
          const savedNotices = savePurchaseNotices(remote.purchaseNotices, {
            silentEvent: true
          });
          setPurchaseNotices(savedNotices);
        }
        if (remote.purchaseNoticeMode) {
          const savedMode = savePurchaseNoticeMode(remote.purchaseNoticeMode, {
            silentEvent: true
          });
          setPurchaseNoticeMode(savedMode);
        }
        if (Array.isArray(remote.realPurchaseNotices)) {
          const savedReal = saveRealPurchaseNotices(remote.realPurchaseNotices, {
            silentEvent: true
          });
          setRealPurchaseNotices(savedReal);
        }
      },
      {
        fallbackFetcher: configured ? fetchPublicCatalogFromServer : undefined
      }
    );
    return () => {
      unsubscribeRemote();
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(CATALOG_UPDATED_EVENT_NAME, handleLocalEvent);
      try {
        channel?.close();
      } catch {
        // Ignore already-closed channel
      }
    };
  }, []);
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
  const [demoSelectedLabel, setDemoSelectedLabel] = useState<string>('');
  const [demoQuestions, setDemoQuestions] = useState<Question[]>(() =>
    shuffleTrialQuestions(TRIAL_QUESTIONS_BY_TRACK.CPNS_UMUM, Math.random, {
      preserveOptionLetters: true
    })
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
  const [demoSessionKey, setDemoSessionKey] = useState(0);
  const [demoTotalSeconds, setDemoTotalSeconds] = useState(500);
  const [demoSecondsLeft, setDemoSecondsLeft] = useState(500);
  const [examPaused, setExamPaused] = useState(false);
  const [examTextScale, setExamTextScale] = useState<ExamTextScale>(() =>
    getSavedExamTextScale()
  );
  const [confirmNotice, setConfirmNotice] = useState('');
  const [confirmNoticeMeta, setConfirmNoticeMeta] =
    useState<ConfirmOrderNoticeMeta | null>(null);
  const [memberLocalOrders, setMemberLocalOrders] = useState<OrderRecord2027[]>([]);

  useEffect(() => {
    if (!confirmNotice) {
      setConfirmNoticeMeta(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConfirmNotice('');
        setConfirmNoticeMeta(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmNotice]);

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
        (pendingPackage.id === 'pppk-guru-2027' ||
        pendingPackage.id === 'pppk-guru-paket-2' ||
        pendingPackage.id === 'pppk-guru-paket-b-2027'
          ? 'GURU_SJT_1_5'
          : 'BINARY_5_0')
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

  const effectiveAdminRole = resolveEffectiveAdminRole({
    profileRole: profile?.role,
    profileEnabled: profile?.enabled,
    prodMode,
    localRole
  });
  const isOwnerUser = effectiveAdminRole === 'owner';
  const isStaffAdminUser = effectiveAdminRole === 'admin';
  const isAdminUser = isOwnerUser || isStaffAdminUser;
  const isPremiumUser =
    (!!session && !!profile?.enabled) || (!prodMode && localRole !== null);
  const isParticipantUser = isPremiumUser && !isAdminUser;
  const isSignedInParticipant =
    Boolean(session && profile && profile.role === 'participant') ||
    (!prodMode && localRole === 'participant');

  isAdminUserRef.current = isAdminUser;

  // Rute publik SEO (/kisi-kisi, /paket, /soal, 404) selalu punya prioritas tertinggi.
  // - `owner`: otomatis diarahkan ke Dashboard Admin sekali saat login (tetap bebas pratinjau Beranda/Modul/Uji Coba).
  // - `admin`: TIDAK pernah dipaksa keluar dari Beranda, Modul, Uji Coba, atau rute SEO.
  const isOnPublicSeoRoute =
    page === 'seo' || isPublicSeoPathname(seoLoc.pathname);
  useEffect(() => {
    const prevRole = prevEffectiveAdminRoleRef.current;
    prevEffectiveAdminRoleRef.current = effectiveAdminRole;
    if (isOwnerUser && prevRole !== 'owner' && !isOnPublicSeoRoute && page !== 'admin') {
      setPage('admin');
    }
  }, [effectiveAdminRole, isOwnerUser, isOnPublicSeoRoute, page]);

  // Headless Visitor Intelligence (0 elemen visual di publik, otomatis nonaktif untuk owner/admin & /admin)
  useEffect(() => {
    setTrackerSuppressed(isAdminUser);
    if (isAdminUser || page === 'admin') return;
    const virtualPath =
      page === 'seo'
        ? seoLoc.pathname
        : page === 'home'
          ? '/'
          : page === 'bank2027'
            ? '/modul'
            : page === 'demo'
              ? '/uji-coba'
              : `/${page}`;
    const virtualSearch = page === 'seo' ? seoLoc.search : window.location.search;
    trackPublicPageview(virtualPath, virtualSearch);
    if (page === 'bank2027' || virtualPath.toLowerCase().startsWith('/paket')) {
      recordVisitIntent('package_view');
    }
  }, [isAdminUser, page, seoLoc.pathname, seoLoc.search]);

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
        setMemberLocalOrders([]);
        setHistory(getLocalHistory());
      }
      if (event === 'PASSWORD_RECOVERY') {
        setAuthMessage('Gunakan formulir ganti password di bawah.');
        setLogin(true);
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const isPendingApproval =
    Boolean(session && profile && !profile.enabled && profile.role === 'participant');

  async function applyVerifiedProfile(
    p: ServerProfile,
    activeSession: typeof session,
    deviceStatus?: DeviceSessionStatus | null
  ) {
    setProfile(p);
    setError('');
    if (Array.isArray(p.pending_orders)) {
      const targetEmail = (p.email || activeSession?.user.email || '')
        .trim()
        .toLowerCase();
      if (targetEmail) {
        try {
          setMemberLocalOrders(
            pruneMemberLocalOrdersFromServer(targetEmail, p.pending_orders)
          );
        } catch {
          setMemberLocalOrders([]);
        }
      }
    }
    if (
      deviceStatus &&
      !deviceStatus.unlimited &&
      deviceStatus.switched
    ) {
      const prevDev =
        sanitizeDeviceLabel(deviceStatus.previous_device_label) ||
        'perangkat sebelumnya';
      const rem = deviceStatus.remaining_switches ?? 0;
      const lim = deviceStatus.switch_limit ?? 3;
      setConfirmNotice(
        `Akun masuk dari perangkat baru (sesi di ${prevDev} otomatis keluar). Sisa kuota pindah 30 hari: ${rem}/${lim}x.`
      );
    }
    if (p.enabled) {
      if (p.role !== 'participant') {
        setPage(prev =>
          prev === 'seo' ||
          (typeof window !== 'undefined' && isPublicSeoPathname(window.location.pathname))
            ? 'seo'
            : 'admin'
        );
      } else if (activeSession) {
        setActiveUser({
          id: activeSession.user.id,
          name:
            p.full_name ||
            (activeSession.user.user_metadata?.full_name as string) ||
            p.email ||
            activeSession.user.email ||
            'Peserta ASN',
          email: p.email || activeSession.user.email || '',
          whatsapp: p.whatsapp || '',
          role: 'participant',
          authProvider: p.auth_provider === 'email' ? 'email' : 'google',
          packageId: p.package_id || '',
          packageTitle: p.package_title || '',
          ownedPackageIds: p.verified_package_ids || [],
          loginCode: '',
          enabled: true,
          approvedAt: p.approved_at || new Date().toISOString()
        });
      }
      await loadDashboard();
    } else {
      // Pastikan akses paket berbayar terkunci penuh selama menunggu persetujuan Admin
      setActiveUser(null);
      setPendingPackage(null);
      if (p.role === 'participant') {
        setPage(prev =>
          prev === 'admin' || prev === 'latihan' || prev === 'simulasi'
            ? 'home'
            : prev
        );
      }
    }
    // Buka kembali popup order untuk paket yang dipilih sebelum redirect Google OAuth (tervalidasi)
    try {
      const pendingPkgId = sessionStorage.getItem(PENDING_CHECKOUT_PKG_STORAGE_KEY);
      if (pendingPkgId) {
        sessionStorage.removeItem(PENDING_CHECKOUT_PKG_STORAGE_KEY);
        const validPkg = salesPackages.find(item => item.id === pendingPkgId);
        const alreadyOwned =
          p.enabled &&
          (p.verified_package_ids || []).includes(pendingPkgId);
        if (validPkg && !alreadyOwned && p.role === 'participant') {
          setQrisInitialPackageId(validPkg.id);
          setShowQris(true);
        } else if (alreadyOwned && p.role === 'participant') {
          setShowQris(false);
          setPage(prev =>
            prev === 'seo' ||
            (typeof window !== 'undefined' && isPublicSeoPathname(window.location.pathname))
              ? 'seo'
              : 'home'
          );
        }
      }
    } catch {
      // Abaikan bila sessionStorage dibatasi
    }
  }

  async function refreshCurrentServerProfile(bindDevice = false) {
    const accessToken = session?.access_token;
    if (!session || !accessToken) return;
    if (bindDevice) {
      try {
        const res = await api<{
          profile: ServerProfile;
          session_token?: string;
          device_status?: DeviceSessionStatus | null;
        }>('oauth_complete_login', {}, { accessToken });
        if (res.session_token) {
          setActiveSessionToken(res.session_token);
        }
        await applyVerifiedProfile(res.profile, session, res.device_status);
        return;
      } catch (err) {
        const msg = err instanceof Error ? err.message : '';
        if (!/UNKNOWN_ACTION/i.test(msg)) {
          throw err;
        }
      }
    }
    const p = await api<ServerProfile>('profile', {}, { accessToken });
    await applyVerifiedProfile(p, session);
  }

  useEffect(() => {
    let live = true;
    const accessToken = session?.access_token;
    if (session && accessToken) {
      const bindOnLogin = true;
      (async () => {
        if (bindOnLogin) {
          try {
            const res = await api<{
              profile: ServerProfile;
              session_token?: string;
              device_status?: DeviceSessionStatus | null;
            }>('oauth_complete_login', {}, { accessToken });
            if (!live) return;
            if (res.session_token) {
              setActiveSessionToken(res.session_token);
            }
            await applyVerifiedProfile(res.profile, session, res.device_status);
            return;
          } catch (err) {
            const msg = err instanceof Error ? err.message : '';
            if (!/UNKNOWN_ACTION/i.test(msg)) {
              throw err;
            }
          }
        }
        const p = await api<ServerProfile>('profile', {}, { accessToken });
        if (!live) return;
        await applyVerifiedProfile(p, session);
      })().catch(async e => {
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

  function renderSpeechBubbleTestimonial(
    sectionTestId: string,
    cardTestId?: string
  ) {
    if (testimonials.length === 0) return null;
    return (
      <WhatsappTestimonialCard
        testimonials={testimonials}
        activeIdx={activeTestiIdx}
        fading={testiFading}
        sectionTestId={sectionTestId}
        cardTestId={cardTestId}
        dualDesktop={sectionTestId === 'dashboard-testimonial-section'}
        onSelectIndex={nextIdx => {
          setTestiFading(false);
          setActiveTestiIdx(nextIdx);
        }}
      />
    );
  }

  function navigateSeoPath(nextPath: string) {
    try {
      const target = new URL(nextPath, window.location.origin);
      if (window.location.pathname + window.location.search !== target.pathname + target.search) {
        window.history.pushState({}, '', target.pathname + target.search);
      }
      setSeoLoc({ pathname: target.pathname, search: target.search });
      setPage(isPublicSeoPathname(target.pathname) ? 'seo' : 'home');
      window.scrollTo(0, 0);
    } catch {
      setPage('home');
    }
    setSidebar(false);
    setError('');
  }

  function go(p: Page) {
    if (typeof window !== 'undefined') {
      try {
        const curPath = window.location.pathname;
        if (p === 'demo') {
          if (!isUjiCobaPathname(curPath)) {
            window.history.pushState({}, '', '/uji-coba');
            setSeoLoc({ pathname: '/uji-coba', search: '' });
          }
        } else if (
          p !== 'seo' &&
          (isPublicSeoPathname(curPath) || isUjiCobaPathname(curPath))
        ) {
          window.history.pushState({}, '', '/');
          setSeoLoc({ pathname: '/', search: '' });
        }
      } catch {
        // Ignore history restrictions
      }
    }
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
    setSalesPackages(getSalesPackages());
    setPublicContent(getPublicContent());
    setHeroSlides(getHeroSlides());
    setTestimonials(getTestimonials());
    setPurchaseNotices(getPurchaseNotices());
    setPurchaseNoticeMode(getPurchaseNoticeMode());
    setRealPurchaseNotices(getRealPurchaseNotices());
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
      (isPppkTrack(pkg.exam_track, pkg.id) || isSkbRankingPackage(pkg.id)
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
    if (
      !isAdminUser &&
      !scopedMemberExamPackages.some(p => p.id === pendingPackage.id)
    ) {
      setError('Paket ini tidak termasuk dalam bidang yang Anda beli.');
      setPendingPackage(null);
      return;
    }
    void requestAppFullscreen();
    if (
      !prodMode &&
      (pendingPackage.id === 'pppk-resmi-145' ||
        pendingPackage.id === 'pppk-kompetensi-25' ||
        pendingPackage.id === 'pppk-guru-2027' ||
        pendingPackage.id === 'pppk-guru-paket-2' ||
        pendingPackage.id === 'pppk-guru-paket-b-2027' ||
        pendingPackage.id === 'pppk-nakes-2027' ||
        pendingPackage.id === 'pppk-nakes-paket-2' ||
        pendingPackage.id === 'teknis-lainnya-2027' ||
        pendingPackage.id === 'pppk-ke-pns-2027' ||
        pendingPackage.id === 'non-guru-ke-asn-2027' ||
        pendingPackage.id === 'non-guru-asn-2027' ||
        pendingPackage.id === 'skd-cpns-paket-a' ||
        pendingPackage.id === 'skd-cpns-paket-b' ||
        pendingPackage.id === 'skb-cpns-guru-paket-a' ||
        pendingPackage.id === 'skb-cpns-guru-paket-b' ||
        pendingPackage.id === 'skb-nakes-perawat-2027' ||
        pendingPackage.id === 'skb-nakes-bidan-2027' ||
        pendingPackage.id === 'skb-nakes-radiografer-2027' ||
        pendingPackage.id === 'pppk-nakes-mansoswaw-2027' ||
        localRole !== null ||
        !configured)
    ) {
      startLocalPackageSession(pendingPackage);
      return;
    }
    const targetPkg = pendingPackage;
    await run(async () => {
      let a: Attempt;
      try {
        a = await api<Attempt>('start', {
          package_id: targetPkg.id,
          formation_category: selectedCpnsFormation,
          pppk_teknis_mode: selectedPppkTeknisMode,
          request_id: safeRandomUUID(),
          writer
        });
      } catch (err) {
        const isEntitledVerifiedMember =
          isPremiumUser &&
          (isAdminUser ||
            (Boolean(session && profile?.enabled) &&
              scopedMemberExamPackages.some(p => p.id === targetPkg.id)));
        if (
          err instanceof CatApiError &&
          err.code === 'PACKAGE_UNAVAILABLE' &&
          isEntitledVerifiedMember
        ) {
          startLocalPackageSession(targetPkg);
          return;
        }
        throw err;
      }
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
        packageId: targetPkg.id,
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

  async function save(options?: { openConfirmAfterSave?: boolean }) {
    if (!q || !attempt || !picked) return;
    const shouldOpenConfirm = Boolean(options?.openConfirmAfterSave);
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
          if (shouldOpenConfirm) {
            setConfirmFinish(true);
          } else {
            const activeBlock = getActiveExamBlock(a);
            const maxBlockIdx = activeBlock
              ? activeBlock.endIndex
              : a.questions.length - 1;
            setIndex(Math.min(index + 1, maxBlockIdx));
          }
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
      if (shouldOpenConfirm) {
        setConfirmFinish(true);
      } else {
        const activeBlock = getActiveExamBlock(attempt);
        const maxBlockIdx = activeBlock
          ? activeBlock.endIndex
          : attempt.questions.length - 1;
        setIndex(Math.min(index + 1, maxBlockIdx));
      }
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
          if (shouldOpenConfirm) {
            setConfirmFinish(true);
          } else {
            const activeBlock = getActiveExamBlock(a);
            const maxBlockIdx = activeBlock
              ? activeBlock.endIndex
              : a.questions.length - 1;
            setIndex(prev => Math.min(prev + 1, maxBlockIdx));
          }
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
    recordVisitIntent('login_open');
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
    recordVisitIntent('package_view');
    requirePremiumAccount(p);
  }

  function openQrisForPackage(pkgId?: string) {
    recordVisitIntent('buy_click');
    recordVisitIntent('qris_open');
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
    setMemberLocalOrders([]);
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
      : 'Kisi-kisi 2027',
    seo: 'Halaman Publik & Kisi-Kisi'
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

  const expandedVerifiedMemberIds =
    expandVerifiedPackageIdsWithLegacy(verifiedMemberPackageIds);

  const verifiedSalesPackages: SalesPackage2027[] = salesPackages.filter(sp =>
    expandedVerifiedMemberIds.includes(sp.id)
  );

  const activeMemberSalesPkg: SalesPackage2027 | null =
    verifiedSalesPackages[0] || null;

  const activeMemberEmail = (
    profile?.email ||
    session?.user.email ||
    activeUser?.email ||
    ''
  )
    .trim()
    .toLowerCase();

  const activeMemberName =
    profile?.full_name ||
    activeUser?.name ||
    (session?.user.user_metadata?.full_name as string) ||
    participant.fullName ||
    '';

  const activeMemberWhatsapp =
    profile?.whatsapp || activeUser?.whatsapp || '';

  useEffect(() => {
    if (!activeMemberEmail || !isSignedInParticipant) {
      setMemberLocalOrders([]);
      return;
    }
    try {
      if (
        configured &&
        session &&
        profile &&
        Array.isArray(profile.pending_orders)
      ) {
        setMemberLocalOrders(
          pruneMemberLocalOrdersFromServer(
            activeMemberEmail,
            profile.pending_orders
          )
        );
      } else {
        setMemberLocalOrders(getLocalOrdersByEmail(activeMemberEmail));
      }
    } catch {
      setMemberLocalOrders([]);
    }
  }, [activeMemberEmail, isSignedInParticipant, showQris, session, profile]);

  const combinedMemberOrders: ServerUserOrderSummary[] = (() => {
    const merged: ServerUserOrderSummary[] = [];
    const seenIds = new Set<string>();
    const seenPendingPkgIds = new Set<string>();
    const verifiedCanonicalSet = new Set(
      expandedVerifiedMemberIds.map(id => resolvePackageIdWithLegacy(id) || id)
    );

    const pushOrder = (ord: ServerUserOrderSummary) => {
      const canonicalPkg = resolvePackageIdWithLegacy(ord.package_id) || ord.package_id;
      if (ord.status === 'pending' && verifiedCanonicalSet.has(canonicalPkg)) {
        return;
      }
      if (ord.id && seenIds.has(ord.id)) return;
      if (ord.status === 'pending' && seenPendingPkgIds.has(canonicalPkg)) return;
      if (ord.id) seenIds.add(ord.id);
      if (ord.status === 'pending') seenPendingPkgIds.add(canonicalPkg);
      merged.push({ ...ord, package_id: canonicalPkg });
    };

    const serverOrdersAuthoritative = Boolean(
      configured && session && profile && Array.isArray(profile.pending_orders)
    );
    (profile?.pending_orders || []).forEach(pushOrder);
    if (!serverOrdersAuthoritative) {
      memberLocalOrders.forEach(localOrd => {
        pushOrder({
          id: localOrd.id,
          package_id: localOrd.packageId,
          package_title: localOrd.packageTitle,
          amount: localOrd.amount,
          status: localOrd.status,
          created_at: localOrd.createdAt
        });
      });
    }

    return merged;
  })();

  const handleSaveMemberContact = async (info: {
    fullName: string;
    whatsapp: string;
  }) => {
    const saved = updateMemberContactInfo({
      email: activeMemberEmail,
      fullName: info.fullName,
      whatsapp: info.whatsapp
    });
    setParticipant(saveParticipantProfile({ fullName: saved.fullName }));
    setProfile(prev =>
      prev
        ? { ...prev, full_name: saved.fullName, whatsapp: saved.whatsapp }
        : prev
    );
    setActiveUser(prev =>
      prev
        ? { ...prev, name: saved.fullName, whatsapp: saved.whatsapp }
        : prev
    );
    if (session?.access_token) {
      try {
        const updatedProfile = await api<ServerProfile>(
          'update_member_contact',
          { full_name: saved.fullName, whatsapp: saved.whatsapp },
          { accessToken: session.access_token }
        );
        setProfile(updatedProfile);
      } catch (err) {
        const msg = err instanceof Error ? err.message : '';
        if (!/UNKNOWN_ACTION/i.test(msg)) {
          throw err;
        }
      }
    }
  };

  const handleMemberSignOut = () => {
    if (isPendingApproval) {
      void (async () => {
        clearActiveSessionToken();
        if (supabase) {
          await supabase.auth.signOut().catch(() => {});
        }
        setProfile(null);
        setSession(null);
        setActiveUser(null);
        setLocalRole(null);
        setMemberLocalOrders([]);
        setPage('home');
      })();
      return;
    }
    signOutAll();
  };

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
  const activeDemoTitle = demoSelectedLabel || activeDemoTrackMeta.label;
  const currentDemoQ = activeDemoQuestions[demoIndex] || activeDemoQuestions[0];
  const demoAnsweredCount = activeDemoQuestions.filter(
    item => demoScores[item.code] !== undefined
  ).length;
  const demoAccumulatedScore = activeDemoQuestions.reduce(
    (sum, item) => sum + (demoScores[item.code] ?? 0),
    0
  );
  const demoMaxPossible = demoAnsweredCount * 5;

  function computeDemoDurationSeconds(qs: Question[]): number {
    if (!qs.length) return 540;
    const total = qs.reduce((sum, item) => {
      const cat = (item.subTrack || item.category || '').trim().toUpperCase();
      if (cat === 'TWK') return sum + 40;
      if (cat === 'TKP') return sum + 46;
      if (cat === 'TIU') return sum + 77;
      return sum + 54;
    }, 0);
    return Math.max(120, Math.round(total));
  }

  useEffect(() => {
    if (!demoStarted || demoFinished || demoSecondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setDemoSecondsLeft(prev => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [demoStarted, demoFinished, demoSecondsLeft > 0]);

  function selectDemoTrack(nextTrack: TrialTrackId, customLabel?: string) {
    const nextQuestions = shuffleTrialQuestions(
      TRIAL_QUESTIONS_BY_TRACK[nextTrack],
      Math.random,
      { preserveOptionLetters: true }
    );
    const nextDuration = computeDemoDurationSeconds(nextQuestions);
    setDemoTrack(nextTrack);
    setDemoSelectedLabel(customLabel || '');
    setDemoQuestions(nextQuestions);
    setDemoTotalSeconds(nextDuration);
    setDemoSecondsLeft(nextDuration);
    setDemoSessionKey(prev => prev + 1);
    setDemoStarted(true);
    recordVisitIntent('trial_start');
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

  const isExamFullscreen =
    page === 'exam' ||
    (page === 'latihan' && isPremiumUser && Boolean(activeMemberSalesPkg));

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
              <BrandLogoMark size={32} className="brand-mark-img" />
            </span>
            <span>
              CAT<span className="brand-sub">Cetak ASN Terbaik</span>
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
          {isOwnerUser
            ? 'DASHBOARD OWNER'
            : isStaffAdminUser
              ? 'PANEL ORDER & PUBLIK'
              : isSignedInParticipant
                ? 'DASHBOARD PENGGUNA'
                : 'NAVIGASI UTAMA'}
        </div>
        <nav>
          {isAdminUser ? (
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
                Modul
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
                className={page === 'admin' ? 'active' : ''}
                onClick={() => go('admin')}
              >
                <ShieldCheck size={19} />
                {isOwnerUser ? 'Dashboard Admin' : 'Panel Order'}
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
          ) : isSignedInParticipant ? (
            <>
              <button
                className={page === 'home' ? 'active' : ''}
                onClick={() => go('home')}
              >
                <LayoutDashboard size={19} />
                Beranda
              </button>
              <button
                className={
                  page === 'latihan' ||
                  ((isPendingApproval || !activeMemberSalesPkg) && page === 'demo')
                    ? 'active'
                    : ''
                }
                onClick={() =>
                  go(
                    isPendingApproval
                      ? 'home'
                      : !activeMemberSalesPkg
                        ? 'demo'
                        : 'latihan'
                  )
                }
              >
                <BookOpen size={19} />
                Latihan
              </button>
              <button
                className={page === 'simulasi' ? 'active' : ''}
                onClick={() =>
                  go(
                    isPendingApproval || !activeMemberSalesPkg
                      ? 'home'
                      : 'simulasi'
                  )
                }
              >
                <Target size={19} />
                Tryout
              </button>
              <button
                className={
                  page === 'account' || page === 'history' ? 'active' : ''
                }
                onClick={() => go(isPendingApproval ? 'home' : 'account')}
              >
                <User size={19} />
                Akun
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebar(false);
                  handleMemberSignOut();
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

        {!isPremiumUser && !isSignedInParticipant ? (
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
            <strong>{isOwnerUser ? 'Mode Owner Pengelola' : 'Mode Admin Order'}</strong>
            <p>
              {isOwnerUser
                ? 'Kelola order realtime, akun member, paket, testimoni & bank soal.'
                : 'Verifikasi order masuk serta akses bebas Beranda, Modul, dan Uji Coba.'}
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
        <header className={page === 'admin' && isAdminUser ? 'topbar topbar-admin' : 'topbar'}>
          <div className="topbar-left">
            <a
              href="/"
              className={`header-brand${!(page === 'admin' && isAdminUser) ? ' has-abw-header' : ''}`}
              onClick={e => {
                e.preventDefault();
                go('home');
              }}
            >
              {page === 'admin' && isAdminUser ? (
                <>
                  <span className="brand-icon small-brand-icon brand-icon-svg-wrap">
                    <BrandLogoMark size={28} className="brand-mark-img" />
                  </span>
                  <span className="header-brand-text">
                    <strong>CAT</strong>
                    <small>{isOwnerUser ? 'Panel Pengelola · Owner' : 'Panel Order · Admin'}</small>
                  </span>
                </>
              ) : (
                <>
                  <span className="desktop-header-abw-wrap">
                    <AnimatedBrandWordmark
                      variant="header"
                      tone="dark"
                      iconSize={30}
                    />
                  </span>
                  <span className="mobile-header-brand-wrap">
                    <span className="brand-icon small-brand-icon brand-icon-svg-wrap">
                      <BrandLogoMark size={28} className="brand-mark-img" />
                    </span>
                    <span className="header-brand-text">
                      <strong>CAT</strong>
                      <small>
                        {isSignedInParticipant
                          ? activeMemberName || 'Peserta ASN'
                          : isStaffAdminUser
                            ? 'Admin Order'
                            : isOwnerUser
                              ? 'Owner Pengelola'
                              : 'Cetak ASN Terbaik'}
                      </small>
                    </span>
                  </span>
                </>
              )}
            </a>
          </div>

          <div className="topbar-right">
            <nav className="desktop-top-nav" aria-label="Menu utama header">
              {isAdminUser ? (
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
                  <button
                    type="button"
                    className={page === 'admin' ? 'active' : ''}
                    onClick={() => go('admin')}
                  >
                    <ShieldCheck size={16} />
                    <span>{isOwnerUser ? 'Dashboard Admin' : 'Panel Order'}</span>
                  </button>
                </>
              ) : isSignedInParticipant ? (
                <>
                  <button
                    type="button"
                    className={page === 'home' ? 'active' : ''}
                    onClick={() => go('home')}
                  >
                    <LayoutDashboard size={16} />
                    <span>{page === 'seo' ? 'Dashboard Member' : 'Beranda'}</span>
                  </button>
                  <button
                    type="button"
                    className={
                      page === 'latihan' ||
                      ((isPendingApproval || !activeMemberSalesPkg) &&
                        page === 'demo')
                        ? 'active'
                        : ''
                    }
                    onClick={() =>
                      go(
                        isPendingApproval
                          ? 'home'
                          : !activeMemberSalesPkg
                            ? 'demo'
                            : 'latihan'
                      )
                    }
                  >
                    <BookOpen size={16} />
                    <span>Latihan</span>
                  </button>
                  <button
                    type="button"
                    className={page === 'simulasi' ? 'active' : ''}
                    onClick={() =>
                      go(
                        isPendingApproval || !activeMemberSalesPkg
                          ? 'home'
                          : 'simulasi'
                      )
                    }
                  >
                    <Target size={16} />
                    <span>Tryout</span>
                  </button>
                  <button
                    type="button"
                    className={
                      page === 'account' || page === 'history' ? 'active' : ''
                    }
                    onClick={() => go(isPendingApproval ? 'home' : 'account')}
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

            <PWAInstallButton compact iconOnly className="header-pwa-icon-btn" />

            <div className="top-actions">
              {!isPremiumUser && !isSignedInParticipant && (
                <button
                  type="button"
                  className="btn gold small desktop-only-btn"
                  onClick={() => setShowQris(true)}
                >
                  <QrCode size={14} /> Dapatkan Promo!
                </button>
              )}
              {isPremiumUser || isSignedInParticipant ? (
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
                    onClick={handleMemberSignOut}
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
        {/* Modern Floating Callout Popup renders near root overlay below */}

        <main
          id="konten-utama"
          ref={mainContentRef}
          className="content"
          inert={sidebar && !desktop ? true : undefined}
        >
          {page === 'home' && (
            <>
              {/* 1. DASHBOARD MEMBER BERSIH | BERANDA PUBLIK: HERO CAROUSEL & 6 PAKET */}
              {isSignedInParticipant ? (
                <MemberHomeDashboard
                  participantName={activeMemberName}
                  memberEmail={activeMemberEmail}
                  memberWhatsapp={activeMemberWhatsapp}
                  whatsappAdmin={
                    publicContent.whatsappAdmin || promo.whatsappNumber || ''
                  }
                  activeSalesPkg={activeMemberSalesPkg || undefined}
                  verifiedSalesPackages={verifiedSalesPackages}
                  pendingOrders={combinedMemberOrders}
                  scopedModules={scopedMemberExamPackages}
                  history={history}
                  bankCount={ALL_2027_QUESTIONS.length}
                  checkingStatus={busy}
                  accountDisabled={isPendingApproval}
                  onRefreshStatus={() => {
                    void run(() => refreshCurrentServerProfile(true));
                  }}
                  onSaveContactInfo={handleSaveMemberContact}
                  onSignOut={handleMemberSignOut}
                  onGoLatihan={() =>
                    go(
                      isPendingApproval
                        ? 'home'
                        : !activeMemberSalesPkg
                          ? 'demo'
                          : 'latihan'
                    )
                  }
                  onGoTryout={() =>
                    go(
                      isPendingApproval || !activeMemberSalesPkg
                        ? 'home'
                        : 'simulasi'
                    )
                  }
                  onTryDemo={() => go(isPendingApproval ? 'home' : 'demo')}
                  onStartModule={pkgId => {
                    const target = scopedMemberExamPackages.find(m => m.id === pkgId);
                    if (target) setPendingPackage(target);
                  }}
                  onOpenHistory={() => go(isPendingApproval ? 'home' : 'account')}
                  onOrderPackage={() => openQrisForPackage(salesPackages[0]?.id)}
                  allSalesPackages={salesPackages}
                  onOrderPackageById={pkgId => openQrisForPackage(pkgId)}
                />
              ) : (
                <>
                  <div
                    className="mobile-home-brand-banner"
                    data-testid="mobile-home-brand-banner"
                  >
                    <AnimatedBrandWordmark
                      variant="hero"
                      tone="dark"
                      iconSize={34}
                    />
                  </div>

                  <HeroTestimonialCarousel
                    slides={heroSlides}
                    onSelectPackage={handleFocusPackageFromHero}
                  />

                  <PackageShowcase
                    packages={salesPackages}
                    highlightedPkgId={highlightedPkgId}
                    onBuyPackage={pkgId => openQrisForPackage(pkgId)}
                    onTryFreeDemo={trackId => {
                      go('demo');
                      selectDemoTrack(trackId);
                    }}
                  />
                </>
              )}

              {/* 4. TESTIMONI (KHUSUS HALAMAN PUBLIK) */}
              {!isPremiumUser && !isSignedInParticipant &&
                renderSpeechBubbleTestimonial(
                  'dashboard-testimonial-section',
                  'active-testimonial-card'
                )}

              {/* 5. PERTANYAAN UMUM BERANDA (KHUSUS HALAMAN PUBLIK) */}
              {!isAdminUser && !isPremiumUser && !isSignedInParticipant && (
                <HomeFaqSection items={faqItems} />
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
              salesPackages={salesPackages}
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
                    <h1>Uji Coba Sesuai Bidang</h1>
                  </div>
                  <div
                    className="trial-picker-grid trial-picker-grid-6"
                    role="list"
                    aria-label="Daftar bidang uji coba"
                  >
                    {[
                      {
                        testId: 'CPNS_UMUM',
                        trackId: 'CPNS_UMUM' as TrialTrackId,
                        label: 'SKD CPNS 2026/2027',
                        subtitle: 'TWK, TIU figural, dan TKP format CAT BKN.',
                        subtestsLabel: 'TWK · TIU · TKP'
                      },
                      {
                        testId: 'PPPK_GURU',
                        trackId: 'PPPK_GURU' as TrialTrackId,
                        label: 'CPNS - PPPK Guru',
                        subtitle: 'SJT pedagogik, manajerial, sosiokultural & wawancara.',
                        subtestsLabel: 'SJT Guru · ManSos · Wawancara'
                      },
                      {
                        testId: 'PPPK_NAKES',
                        trackId: 'PPPK_NAKES' as TrialTrackId,
                        label: 'CPNS - PPPK Nakes',
                        subtitle: 'Teknis klinis, keselamatan pasien, manajerial & wawancara.',
                        subtestsLabel: 'Teknis Klinis · ManSos · Wawancara'
                      },
                      {
                        testId: 'PPPK_NONGURU_TEKNIS',
                        trackId: 'PPPK_NONGURU_TEKNIS' as TrialTrackId,
                        label: 'PPPK Non-Guru & Teknis',
                        subtitle: 'Layanan operasional, administrasi, manajerial & wawancara.',
                        subtestsLabel: 'Teknis · ManSos · Wawancara'
                      },
                      {
                        testId: 'UKOM_NAKES',
                        trackId: 'PPPK_NAKES' as TrialTrackId,
                        label: 'UKOM Nakes CBT',
                        subtitle: 'Vignette klinis dan keselamatan pasien berbasis kasus.',
                        subtestsLabel: 'Vignette · Klinis · Keselamatan'
                      },
                      {
                        testId: 'KEDINASAN',
                        trackId: 'CPNS_UMUM' as TrialTrackId,
                        label: 'Sekolah Kedinasan 2027',
                        subtitle: 'Simulasi TWK, TIU cepat, dan target TKP 156.',
                        subtestsLabel: 'TWK · TIU · TKP 156'
                      }
                    ].map(card => (
                      <button
                        key={card.testId}
                        type="button"
                        data-testid={`trial-track-btn-${card.testId}`}
                        className="trial-picker-card trial-picker-card-navy"
                        onClick={() => selectDemoTrack(card.trackId, card.label)}
                      >
                        <div className="trial-picker-card-body">
                          <strong>{card.label}</strong>
                          <p>{card.subtitle}</p>
                          <span className="trial-picker-subtests">
                            {card.subtestsLabel}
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
                      <span>Ganti Bidang</span>
                    </button>
                    <div className="trial-active-title">
                      <strong>{activeDemoTitle}</strong>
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

                {(() => {
                  const demoPct = Math.max(
                    0,
                    Math.min(
                      100,
                      (Math.max(0, demoSecondsLeft) /
                        Math.max(1, demoTotalSeconds)) *
                        100
                    )
                  );
                  const demoTier = getTimerTier(demoPct, demoSecondsLeft, demoTotalSeconds);
                  return (
                    <>
                      <div
                        className={`exam-timer-pill timer-${demoTier} tabular-num`}
                        role="timer"
                        aria-live="polite"
                        data-testid="demo-topbar-countdown"
                      >
                        <Clock3 size={14} strokeWidth={2} aria-hidden="true" />
                        <strong>
                          {formatCountdownCompact(demoSecondsLeft)} · Uji Coba · CAT{' '}
                          {currentDemoQ.examEdition || '2025'}
                        </strong>
                      </div>
                      <div
                        className="demo-topbar-shrink-bar"
                        aria-hidden="true"
                      >
                        <div
                          className={`clean-topbar-timer-fill is-${demoTier}`}
                          style={{ width: `${demoPct.toFixed(2)}%` }}
                        />
                      </div>
                    </>
                  );
                })()}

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
                    className="trial-top-daftar-btn"
                    aria-label="Daftar Soal"
                    data-testid="trial-top-daftar-btn"
                    onClick={() => setDemoDrawerOpen(true)}
                  >
                    <LayoutGrid size={15} strokeWidth={2.1} aria-hidden="true" />
                    <span>Daftar Soal</span>
                  </button>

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
                          Rekapitulasi Skor Uji Coba · {activeDemoTitle}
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

                <div className="trial-subtest-dropdown-row">
                  <label htmlFor="demo-subtest-dropdown" className="trial-subtest-label">
                    Rincian Jenis Soal
                  </label>
                  <select
                    id="demo-subtest-dropdown"
                    data-testid="demo-subtest-dropdown"
                    className="trial-subtest-select tabular-num"
                    value={demoIndex}
                    onChange={e => {
                      const nextIdx = Number(e.target.value);
                      if (Number.isFinite(nextIdx) && nextIdx >= 0 && nextIdx < activeDemoQuestions.length) {
                        setDemoIndex(nextIdx);
                        setDemoChoice('');
                        setDemoChecked(false);
                      }
                    }}
                  >
                    {(() => {
                      const groups = new Map<string, Array<{ item: Question; idx: number }>>();
                      activeDemoQuestions.forEach((item, idx) => {
                        const rawCat =
                          item.subTrack === 'PPPK_KE_ASN'
                            ? 'PPPK ke PNS'
                            : item.subTrack === 'NON_GURU_ASN'
                              ? 'Non-Guru'
                              : item.subTrack || item.category || 'Umum';
                        const list = groups.get(rawCat) || [];
                        list.push({ item, idx });
                        groups.set(rawCat, list);
                      });
                      return Array.from(groups.entries()).map(([cat, entries]) => (
                        <optgroup key={cat} label={cat}>
                          {entries.map(({ item, idx }) => {
                            const doneMark = demoScores[item.code] !== undefined ? ' ✓' : '';
                            return (
                              <option key={item.code} value={idx}>
                                Soal {idx + 1} · {cat} (CAT {item.examEdition || '2025'}){doneMark}
                              </option>
                            );
                          })}
                        </optgroup>
                      ));
                    })()}
                  </select>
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

                  <QuestionCountdownBar
                    questionKey={`demo-${demoTrack}-${demoSessionKey}-${demoIndex}-${currentDemoQ.code}`}
                    category={currentDemoQ.subTrack || currentDemoQ.category}
                    paused={demoChecked || demoFinished}
                    fallbackSeconds={50}
                  />

                  <QuestionBody
                    q={currentDemoQ}
                    picked={demoChoice}
                    disabled={demoChecked}
                    reviewMode={demoChecked}
                    textScale={examTextScale}
                    onPick={setDemoChoice}
                  />

                  {demoChecked && (
                    <>
                      <TrialTtsButton q={currentDemoQ} isTrial />
                      <Explanation q={currentDemoQ} picked={demoChoice} />
                    </>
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
                          Pilihan dipilih — Klik &ldquo;Simpan &amp; Lanjut&rdquo;
                          untuk menyimpan &amp; melihat pembahasan
                        </span>
                      ) : (
                        'Pilih salah satu opsi jawaban di atas'
                      )}
                    </div>
                    <span className="cat-shortcut-hint">
                      Uji Coba Interaktif
                    </span>
                  </div>

                  {/* F. BOTTOM ACTION BAR: HANYA "LEWATI" & "SIMPAN & LANJUT" */}
                  <div className="question-actions cat-action-bar exam-thumb-action-bar trial-two-btn-bar">
                    <button
                      type="button"
                      className="btn secondary trial-btn-skip"
                      onClick={() => {
                        if (demoIndex < activeDemoQuestions.length - 1) {
                          setDemoIndex(demoIndex + 1);
                          setDemoChoice('');
                          setDemoChecked(false);
                        } else {
                          setDemoConfirmFinish(true);
                        }
                      }}
                    >
                      <span>Lewati</span>
                    </button>

                    <button
                      type="button"
                      className="btn trial-btn-save-next"
                      disabled={!demoChecked && !demoChoice}
                      onClick={() => {
                        const isLastDemo =
                          demoIndex >= activeDemoQuestions.length - 1;
                        if (!demoChecked) {
                          checkCurrentDemoAnswer();
                          if (isLastDemo) {
                            setDemoConfirmFinish(true);
                          }
                          return;
                        }
                        if (!isLastDemo) {
                          setDemoIndex(demoIndex + 1);
                          setDemoChoice('');
                          setDemoChecked(false);
                        } else {
                          setDemoConfirmFinish(true);
                        }
                      }}
                    >
                      <span>
                        {demoIndex >= activeDemoQuestions.length - 1
                          ? 'Simpan & Kumpulkan'
                          : 'Simpan & Lanjut'}
                      </span>{' '}
                      <ChevronRight size={17} strokeWidth={2} aria-hidden="true" />
                    </button>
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
                    className="drawer-filter-tabs drawer-filter-tabs-2"
                    role="tablist"
                    aria-label="Filter daftar soal uji coba"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={demoNavFilter === 'all' || demoNavFilter === 'flagged'}
                      className={`filter-tab-btn tabular-num ${
                        demoNavFilter !== 'unanswered' ? 'active' : ''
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
                  </div>

                  <div className="legend cat-legend compact-one-line-legend">
                    <span>
                      <i className="cat-box-green" /> Dijawab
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
                        return true;
                      })
                      .map(({ item, idx }) => {
                        const isDone = demoScores[item.code] !== undefined;
                        const stateClass = isDone
                          ? 'answered cat-answered'
                          : 'cat-unanswered';
                        return (
                          <button
                            key={item.code}
                            type="button"
                            aria-label={`Nomor ${idx + 1}${
                              isDone ? ', sudah dijawab' : ', belum dijawab'
                            }`}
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
                      className="drawer-status-summary-grid drawer-status-summary-grid-2 tabular-num"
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
                    </div>

                    <div
                      className="drawer-filter-tabs drawer-filter-tabs-2"
                      role="tablist"
                      aria-label="Filter soal di drawer"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={demoNavFilter !== 'unanswered'}
                        className={`filter-tab-btn tabular-num ${
                          demoNavFilter !== 'unanswered' ? 'active' : ''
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
                    </div>

                    <div className="legend cat-legend compact-one-line-legend">
                      <span>
                        <i className="cat-box-green" /> Dijawab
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
                            return true;
                          })
                          .map(({ item, idx }) => {
                            const isDone = demoScores[item.code] !== undefined;
                            const stateClass = isDone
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
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* MODAL KONFIRMASI SELESAI UJI COBA */}
              {demoConfirmFinish && (
                <div className="modal-overlay" role="presentation">
                  <section
                    className="modal exam-finish-confirm-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="demo-finish-title"
                  >
                    <h2 id="demo-finish-title">
                      Selesaikan Uji Coba {activeDemoTitle}?
                    </h2>
                    <p>
                      Ringkasan pengerjaan {activeDemoQuestions.length} soal uji
                      coba Anda sebelum melihat rekapitulasi skor akhir:
                    </p>
                    <div className="finish-summary-grid finish-summary-grid-2 tabular-num">
                      <div className="finish-stat-chip is-answered">
                        <span>Sudah Dijawab</span>
                        <strong>{demoAnsweredCount}</strong>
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

          {(page === 'latihan' || page === 'simulasi') &&
            isPremiumUser &&
            !activeMemberSalesPkg &&
            !isAdminUser && (
              <MemberHomeDashboard
                participantName={activeMemberName}
                memberEmail={activeMemberEmail}
                memberWhatsapp={activeMemberWhatsapp}
                whatsappAdmin={
                  publicContent.whatsappAdmin || promo.whatsappNumber || ''
                }
                activeSalesPkg={undefined}
                verifiedSalesPackages={verifiedSalesPackages}
                pendingOrders={combinedMemberOrders}
                scopedModules={[]}
                history={history}
                bankCount={ALL_2027_QUESTIONS.length}
                checkingStatus={busy}
                accountDisabled={isPendingApproval}
                onRefreshStatus={() => {
                  void run(() => refreshCurrentServerProfile(true));
                }}
                onSaveContactInfo={handleSaveMemberContact}
                onSignOut={handleMemberSignOut}
                onGoLatihan={() => go(isPendingApproval ? 'home' : 'demo')}
                onGoTryout={() => go('home')}
                onTryDemo={() => go(isPendingApproval ? 'home' : 'demo')}
                onStartModule={() => {}}
                onOpenHistory={() => go(isPendingApproval ? 'home' : 'account')}
                onOrderPackage={() => openQrisForPackage(salesPackages[0]?.id)}
                allSalesPackages={salesPackages}
                onOrderPackageById={pkgId => openQrisForPackage(pkgId)}
              />
            )}

          {page === 'latihan' && isPremiumUser && activeMemberSalesPkg && (
            <MemberLatihanView
              orderedPackage={activeMemberSalesPkg}
              allSalesPackages={salesPackages}
              isAdmin={isAdminUser}
              participantName={participant.fullName}
              textScale={examTextScale}
              onExitLatihan={() => go('home')}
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

          {page === 'simulasi' &&
            isPremiumUser &&
            (Boolean(activeMemberSalesPkg) || isAdminUser) && (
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
              hasServerSession={Boolean(session)}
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
              salesPackages={salesPackages}
              verifiedPackageIds={verifiedSalesPackages.map(sp => sp.id)}
              pendingPackageIds={combinedMemberOrders
                .filter(o => o.status === 'pending')
                .map(o => o.package_id)}
              onOrderPackage={pkgId => openQrisForPackage(pkgId)}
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
                actorRole={isOwnerUser ? 'owner' : 'admin'}
                onNavigatePublic={target => go(target)}
                onSignOut={signOutAll}
                onError={setError}
                onPromoUpdated={updated => setPromo(updated)}
                onSalesPackagesUpdated={pkgs => setSalesPackages(pkgs)}
                onPublicContentUpdated={content => setPublicContent(content)}
                onHeroSlidesUpdated={nextSlides => setHeroSlides(nextSlides)}
                onTestimonialsUpdated={items => {
                  setTestimonials(items);
                  setActiveTestiIdx(0);
                }}
                onPurchaseNoticesUpdated={items => setPurchaseNotices(items)}
                onPurchaseNoticeModeUpdated={nextMode => setPurchaseNoticeMode(nextMode)}
                onRealPurchaseNoticesUpdated={items => setRealPurchaseNotices(items)}
                onPreviewQris={() => openQrisForPackage(salesPackages[0]?.id)}
              />
            </Suspense>
          )}

          {page === 'seo' && (
            <Suspense fallback={<p>Memuat halaman…</p>}>
              <PublicSeoRouteView
                pathname={seoLoc.pathname}
                search={seoLoc.search}
                salesPackages={salesPackages}
                onNavigate={navigateSeoPath}
                onBackHome={() => navigateSeoPath('/')}
                onBuyPackage={pkgId => openQrisForPackage(pkgId)}
                onOpenLogin={() => openLoginModal()}
                dashboardCta={
                  isAdminUser
                    ? {
                        label: isOwnerUser ? 'Dashboard Admin' : 'Panel Order',
                        onClick: () => go('admin')
                      }
                    : isSignedInParticipant
                      ? { label: 'Dashboard Member', onClick: () => go('home') }
                      : undefined
                }
                onStartDemo={pkgId => {
                  const sp = salesPackages.find(p => p.id === pkgId);
                  if (sp) {
                    const track = sp.demoTrackId || sp.bankTrackId || 'CPNS_UMUM';
                    setDemoTrack(track);
                  }
                  go('demo');
                }}
              />
            </Suspense>
          )}

          {!isExamFullscreen && (
            <footer
              className="single-line-footer navy-framed-footer"
              data-testid="single-line-footer"
            >
              <div className="footer-navy-frame-inner footer-seo-wrap">
                <AnimatedBrandWordmark
                  variant="footer"
                  tone="light"
                  iconSize={30}
                />
                <nav className="footer-seo-links" aria-label="Peta halaman publik">
                  <div className="footer-seo-row">
                    <span className="footer-seo-label">Paket</span>
                    {SEO_PILLAR_ROUTES.map(pillar => {
                      const compactLabel = pillar.shortName
                        .replace(/^SKD CPNS$/i, 'SKD')
                        .replace(/^PPPK\s+/i, '')
                        .replace(/^UKOM Nakes$/i, 'UKOM');
                      return (
                        <a
                          key={`pkg-${pillar.packageSlug}`}
                          href={`/paket/${pillar.packageSlug}`}
                          aria-label={`Paket ${pillar.shortName}`}
                          onClick={e => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                            e.preventDefault();
                            navigateSeoPath(`/paket/${pillar.packageSlug}`);
                          }}
                        >
                          <span className="footer-label-full">{pillar.shortName}</span>
                          <span className="footer-label-short" aria-hidden="true">
                            {compactLabel}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                  <div className="footer-seo-row">
                    <span className="footer-seo-label">
                      <span className="footer-label-full">Kisi-Kisi</span>
                      <span className="footer-label-short" aria-hidden="true">
                        Kisi
                      </span>
                    </span>
                    {SEO_PILLAR_ROUTES.map(pillar => {
                      const compactLabel = pillar.shortName
                        .replace(/^SKD CPNS$/i, 'SKD')
                        .replace(/^PPPK\s+/i, '')
                        .replace(/^UKOM Nakes$/i, 'UKOM');
                      return (
                        <a
                          key={`pillar-${pillar.slug}`}
                          href={`/kisi-kisi/${pillar.slug}`}
                          aria-label={`Kisi-Kisi ${pillar.shortName}`}
                          onClick={e => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                            e.preventDefault();
                            navigateSeoPath(`/kisi-kisi/${pillar.slug}`);
                          }}
                        >
                          <span className="footer-label-full">{pillar.shortName}</span>
                          <span className="footer-label-short" aria-hidden="true">
                            {compactLabel}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </nav>
                <LegalIdentityStrip variant="footer" />
              </div>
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
                  className={`dock-item ${page === 'demo' ? 'active' : ''}`}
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
                  aria-label={isOwnerUser ? 'Navigasi Dashboard Admin' : 'Navigasi Panel Order'}
                  className={`dock-item ${page === 'admin' ? 'active' : ''}`}
                  onClick={() => go('admin')}
                >
                  <ShieldCheck size={20} />
                  <span>{isOwnerUser ? 'Admin' : 'Order'}</span>
                </button>
              </>
            ) : isSignedInParticipant ? (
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
                  className={`dock-item ${
                    page === 'latihan' ||
                    ((isPendingApproval || !activeMemberSalesPkg) &&
                      page === 'demo')
                      ? 'active'
                      : ''
                  }`}
                  onClick={() =>
                    go(
                      isPendingApproval
                        ? 'home'
                        : !activeMemberSalesPkg
                          ? 'demo'
                          : 'latihan'
                    )
                  }
                >
                  <BookOpen size={20} />
                  <span>Latihan</span>
                </button>
                <button
                  type="button"
                  aria-label="Navigasi Tryout"
                  className={`dock-item ${page === 'simulasi' ? 'active' : ''}`}
                  onClick={() =>
                    go(
                      isPendingApproval || !activeMemberSalesPkg
                        ? 'home'
                        : 'simulasi'
                    )
                  }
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
                  onClick={() => go(isPendingApproval ? 'home' : 'account')}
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

            <div className="unified-login-head unified-login-head-brand">
              {!selectedLocalPkg ? (
                <>
                  <h2 id="login-title" className="sr-only">
                    Masuk
                  </h2>
                  <AnimatedBrandWordmark
                    variant="modal"
                    tone="dark"
                    iconSize={30}
                  />
                </>
              ) : (
                <>
                  <span className="brand-icon secure-login-badge-icon">
                    <ShieldCheck size={22} />
                  </span>
                  <div className="unified-login-head-copy">
                    <h2 id="login-title">
                      {`Buka Paket: ${selectedLocalPkg.title}`}
                    </h2>
                  </div>
                </>
              )}
            </div>

            {prodMode && !configured && (
              <div
                className="notice"
                role="status"
                data-testid="prod-maintenance-status"
              >
                <div>
                  <strong>Login Google sementara belum tersedia</strong>
                  <p>
                    Koneksi ke Google lagi maintenance sebentar. Kamu tetap bisa
                    coba 10 soal latihan tanpa login dulu.
                  </p>
                </div>
              </div>
            )}

            <div className="google-only-auth-body">
              <p className="google-only-auth-lead">
                Masuk atau daftar cukup dengan akun Google. Kalau baru pertama kali, tinggal isi
                Nama &amp; No. WA lalu konfirmasi ke Admin.
              </p>

              <button
                type="button"
                autoFocus
                className="google-oauth-btn"
                data-testid="google-oauth-login-btn"
                disabled={busy || (prodMode && (!configured || !supabase))}
                onClick={() => {
                  setError('');
                  setAuthMessage('');
                  if (prodMode && (!configured || !supabase)) {
                    setError(
                      'Login Google lagi maintenance sebentar. Sambil nunggu, kamu bisa coba 10 soal latihan dulu.'
                    );
                    return;
                  }
                  if (!configured || !supabase) {
                    setError(
                      'Login Google belum aktif di lingkungan ini. Hubungkan Google OAuth & Supabase dulu ya.'
                    );
                    return;
                  }
                  const inIframe = (() => {
                    try {
                      return window.self !== window.top;
                    } catch {
                      return true;
                    }
                  })();
                  if (inIframe) {
                    setError(
                      'Login Google diblokir di dalam pratinjau tersemat (iframe). Buka di tab baru supaya bisa masuk.'
                    );
                    return;
                  }
                  void run(async () => {
                    await signInWithGoogleOAuth();
                  });
                }}
              >
                <span className="google-oauth-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                </span>
                <span>
                  {busy
                    ? 'Menghubungkan ke Google…'
                    : 'Lanjutkan dengan Google'}
                </span>
              </button>

              <p className="google-only-auth-hint">
                Praktis, cukup satu klik lewat <strong>akun Google</strong> kamu.
              </p>
            </div>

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
                      `Halo Admin CAT Siap ASN,\nKuota pindah perangkat (3x/30 hari) pada akun Google saya (${session?.user.email || '-'}) sudah habis. Mohon bantuan Reset Perangkat agar saya bisa masuk kembali.`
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
              <small className="login-buy-kicker">Belum memilih paket belajar?</small>
              <button
                type="button"
                className="btn gold shimmer-btn login-vip-cta-btn"
                onClick={() => {
                  setLogin(false);
                  openQrisForPackage(undefined);
                }}
              >
                <QrCode size={16} aria-hidden="true" />
                <span>Dapatkan Promo Terbatas!</span>
              </button>
            </div>

            <div className="login-footer-bottom-bar">
              <p className="small-note login-protected-note">
                Aman — kami tidak pernah minta password SSCASN.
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
          initialBuyerName={
            profile?.full_name ||
            (session?.user.user_metadata?.full_name as string) ||
            ''
          }
          initialBuyerEmail={profile?.email || session?.user.email || ''}
          isGoogleAuthenticated={Boolean(session?.user.email)}
          onClose={() => setShowQris(false)}
          onGoogleLogin={async () => {
            await signInWithGoogleOAuth();
          }}
          onOpenLogin={() => {
            setShowQris(false);
            openLoginModal();
          }}
          onOrderCreated={order => {
            setMemberLocalOrders(prev => [
              order,
              ...prev.filter(item => item.id !== order.id)
            ]);
            if (session) {
              void refreshCurrentServerProfile(false).catch(() => {});
            }
          }}
          onConfirmNotice={(msg, meta) => {
            setConfirmNotice(msg);
            setConfirmNoticeMeta(meta ?? null);
          }}
        />
      )}

      {/* MODERN CALLOUT POPUP: MENUNGGU KONFIRMASI ADMIN */}
      {!isExamFullscreen && confirmNotice && (() => {
        const isWaitingAdmin = /tunggu konfirmasi admin/i.test(confirmNotice);
        const closeConfirmPopup = () => {
          setConfirmNotice('');
          setConfirmNoticeMeta(null);
        };
        return (
          <div
            className="modal-overlay callout-popup-overlay"
            role="presentation"
            onClick={closeConfirmPopup}
          >
            <section
              className={`callout-popup-card${isWaitingAdmin ? ' is-waiting-admin' : ''}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="callout-popup-title"
              data-testid="confirm-admin-notice"
              onClick={e => e.stopPropagation()}
            >
              <span className="callout-popup-accent-bar" aria-hidden="true" />
              <button
                type="button"
                className="icon callout-popup-close"
                aria-label="Tutup pemberitahuan"
                onClick={closeConfirmPopup}
              >
                <X size={18} strokeWidth={2} />
              </button>

              <div className="callout-popup-icon-wrap" aria-hidden="true">
                <span className="callout-popup-ring" />
                <div className="callout-popup-icon-core">
                  {isWaitingAdmin ? (
                    <Clock3 size={28} strokeWidth={2.2} />
                  ) : (
                    <CheckCircle2 size={28} strokeWidth={2.2} />
                  )}
                </div>
              </div>

              <span className="callout-popup-kicker">
                {isWaitingAdmin ? 'Menunggu Verifikasi' : 'Pemberitahuan Sistem'}
              </span>
              <h3 id="callout-popup-title" className="callout-popup-title">
                {confirmNotice}
              </h3>

              {isWaitingAdmin && (
                <p className="callout-popup-desc">
                  Bukti pembayaran Anda segera diperiksa oleh Admin. Setelah disetujui,
                  paket langsung aktif otomatis di akun Google yang Anda gunakan.
                </p>
              )}

              {confirmNoticeMeta && (
                <div className="callout-popup-summary">
                  <div className="callout-popup-summary-row">
                    <span>Paket</span>
                    <strong>{confirmNoticeMeta.packageTitle}</strong>
                  </div>
                  {confirmNoticeMeta.buyerName && (
                    <div className="callout-popup-summary-row">
                      <span>Nama</span>
                      <strong>{confirmNoticeMeta.buyerName}</strong>
                    </div>
                  )}
                  {confirmNoticeMeta.buyerEmail && (
                    <div className="callout-popup-summary-row">
                      <span>Email</span>
                      <strong>{confirmNoticeMeta.buyerEmail}</strong>
                    </div>
                  )}
                  {confirmNoticeMeta.amount > 0 && (
                    <div className="callout-popup-summary-row is-total">
                      <span>Nominal</span>
                      <strong className="tabular-num">
                        {formatRupiah(confirmNoticeMeta.amount)}
                      </strong>
                    </div>
                  )}
                </div>
              )}

              <div className="callout-popup-actions">
                <button
                  type="button"
                  className="btn callout-popup-primary-btn"
                  data-testid="confirm-admin-notice-ok"
                  onClick={closeConfirmPopup}
                >
                  Mengerti
                </button>
                {isWaitingAdmin && confirmNoticeMeta?.whatsappUrl && (
                  <a
                    href={confirmNoticeMeta.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn callout-popup-wa-btn"
                  >
                    <MessageCircle size={16} /> Kirim Ulang Bukti WA
                  </a>
                )}
              </div>
            </section>
          </div>
        );
      })()}

      {pendingPackage && (
        <ExamDetailPrepareView
          pkg={pendingPackage}
          participant={participant}
          selectedCpnsFormation={selectedCpnsFormation}
          onChangeCpnsFormation={setSelectedCpnsFormation}
          selectedPppkTeknisMode={selectedPppkTeknisMode}
          onChangePppkTeknisMode={setSelectedPppkTeknisMode}
          busy={busy}
          offlineLocked={Boolean(session && configured && !online)}
          error={error}
          onStart={start}
          onBack={() => setPendingPackage(null)}
        />
      )}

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
      <PurchaseNoticeToast
        mode={purchaseNoticeMode}
        items={
          purchaseNoticeMode === 'off'
            ? []
            : purchaseNoticeMode === 'real_orders_only'
              ? realPurchaseNotices
              : purchaseNotices
        }
        visible={
          purchaseNoticeMode !== 'off' &&
          (page === 'home' ||
            page === 'bank2027' ||
            page === 'demo' ||
            page === 'seo') &&
          !isExamFullscreen &&
          !(page === 'demo' && demoStarted && !demoFinished) &&
          !login &&
          !showQris
        }
      />
      <BackToTopButton hidden={isExamFullscreen} />
      <FloatingWhatsAppButton hidden={isExamFullscreen} />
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
