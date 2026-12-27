import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Archive,
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardPaste,
  Clock3,
  Copy,
  CopyPlus,
  Database,
  Download,
  Eye,
  LayoutTemplate,
  Layers,
  Menu,
  MessageCircle,
  Plus,
  QrCode,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Tag,
  Trash2,
  Upload,
  UserCheck,
  X,
  XCircle
} from 'lucide-react';
import { AdminMemberResultModal } from './components/AdminMemberResultModal';
import {
  AdminQuestionOrganizer,
  type PackageFilterValue
} from './components/AdminQuestionOrganizer';
import { AdminXlsImportModal } from './components/AdminXlsImportModal';
import AdminChatInbox from './components/AdminChatInbox';
import {
  Activity,
  FileQuestion,
  Users
} from 'lucide-react';
import { AdminSidebarNav, AdminMobileBottomNav } from './components/admin/AdminSidebarNav';
import { AdminStickySaveBar } from './components/admin/AdminStickySaveBar';
import { AdminSystemHealthPanel } from './components/admin/AdminSystemHealthPanel';
import { AdminQrisSettingsPanel } from './components/admin/AdminQrisSettingsPanel';
import { AdminMembersPanel } from './components/admin/AdminMembersPanel';
import {
  AdminFaqAndGuideEditor,
  DEFAULT_PASSING_GRADE_GUIDE
} from './components/admin/AdminFaqAndGuideEditor';
import { AdminToastBar } from './components/admin/AdminToastBar';
import AdminPurchaseNoticesPanel from './components/admin/AdminPurchaseNoticesPanel';
import { isLegacy35PurchaseNoticesSeed } from './engine/purchaseNotices';
import { AdminCurrencyInput } from './components/admin/AdminCurrencyInput';
import { AdminVerifiedFrImporter } from './components/admin/AdminVerifiedFrImporter';
import {
  AdminLiveQualityAuditPanel,
  matchesQualityDefectFilter,
  type QualityDefectFilter
} from './components/admin/AdminLiveQualityAuditPanel';
import { auditQuestionBankQuality } from './engine/questionQualityAudit';
import {
  getAdminTabCategoryKey,
  type AdminNavGroupId,
  type AdminNavItem
} from './components/admin/adminTypes';
import type { PublicCatalogPassingGradeItem } from './engine/publicCatalogSync';
import type { HomeFaqItem } from './data/homeFaq';
import {
  getAdminLocalChatThreads,
  subscribeChatUpdates
} from './engine/chatStorage';
import { classifyQuestionSmart } from './utils/questionClassifier';
import {
  type AdminReportRawRow,
  formatReportDateTime,
  groupReportsByMember,
  type MemberReportGroup
} from './utils/adminReports';
import {
  api,
  configured,
  fetchPublicCatalogFromServer,
  getAdminCatalogAuthHeaders,
  isProdMode,
  resetRemoteCatalogBackoff,
  savePublicCatalogToServer
} from './api';
import {
  downloadProblematicQuestionsXls,
  downloadQuestionsXlsTemplate,
  extractQuestionRecordsFromText,
  isBinaryLegacyXlsBuffer,
  isXlsxZipBuffer
} from './utils/xlsQuestions';
import {
  ALL_2027_QUESTIONS,
  PACKAGES_2027,
  PPPK_2027_QUESTIONS
} from './data/bank2027';
import {
  ADMIN_DUAL_MODE_QUESTIONS,
  classifyQuestionEdition,
  classifyQuestionTrack,
  enrichQuestionMetadata,
  getTrackLabel
} from './data/dualModeBanks';
import {
  classifyQuestionPrimaryDomain,
  computeQuestionDomainStats,
  DOMAIN_DEFAULT_MODULE_IDS,
  DOMAIN_DEFAULT_REGULATION,
  domainIdToTrackType,
  getDomainForPackageCode,
  getQuestionDomainLabel,
  getQuestionDomainMeta,
  QUESTION_DOMAINS,
  questionMatchesDomain,
  resolveDomainDefaultsForCreation,
  resolvePackageDomainId,
  toDbTrackId,
  type QuestionDomainId
} from './engine/bankDomains';
import {
  auditPackageBankHealth,
  buildSmartAlignedPackage,
  removeCrossDomainModules,
  smartAlignAllPackages,
  summarizeFleetHealth,
  toggleModuleGroupIds
} from './engine/smartPackageAudit';
import { getOrderedPracticeQuestions } from './data/memberPracticeBanks';
import {
  approveOrder,
  buildCustomerGoogleApprovalWaUrl,
  createOrder,
  DEFAULT_HERO_SLIDES_2027,
  DEFAULT_PROMO_CONFIG_2027,
  DEFAULT_PUBLIC_CONTENT_2027,
  DEFAULT_SALES_PACKAGES_2027,
  DEFAULT_TESTIMONIALS_2027,
  deleteCustomAdminQuestion,
  formatRupiah,
  formatRupiahDot,
  isPackagePromoActive,
  getCustomAdminQuestions,
  getDeletedAdminQuestionCodes,
  getFaqItems,
  getHeroSlides,
  getLastLocalSaveError,
  getLocalHistory,
  getManagedUsers,
  toggleManagedUserEnabled,
  getOrders,
  getPromoConfig,
  getPublicContent,
  getPurchaseNotices,
  getSalesPackages,
  getTestimonials,
  rejectOrder,
  resetUserDeviceQuota,
  saveFaqItems,
  saveHeroSlides,
  saveManagedUsers,
  savePromoConfig,
  savePublicContent,
  savePurchaseNotices,
  saveSalesPackages,
  saveTestimonials,
  upsertBulkCustomAdminQuestions,
  upsertCustomAdminQuestion
} from './engine/localCatStorage';
import { auditOptionLengthBias } from './engine/questionQuality';
import {
  chunkQuestionsForImport,
  mergeRemoteAndCuratedAdminRows,
  toServerValidatedQuestion
} from './engine/serverQuestionSync';
import { buildCleanSeedInPlaceUpdates } from './engine/cleanSeedSync';
import {
  KEDINASAN_FR_2024_2025_BANK,
  KEDINASAN_FR_2026_BANK,
  SKD_CPNS_FR_2024_BANK,
  SKD_CPNS_PREDIKSI_2026_2027_BANK
} from './data/cpnsKedinasanProvenanceBanks';
import {
  PPPK_GURU_FR_2024_2026_BANK,
  PPPK_NAKES_FR_2024_2026_BANK,
  PPPK_TEKNIS_FR_2024_2026_BANK,
  UKOM_NAKES_FR_2024_2026_BANK
} from './data/pppkUkomProvenanceBanks';
import {
  buildPackageEntitlementPayloads,
  fetchAllAdminQuestions,
  isValidPackageSlug,
  mergeServerPackageConfigs,
  type ServerPackageEntitlementRow,
  slugifySalesPackageId
} from './engine/packageEntitlementsSync';
import {
  canonicalPackageDigest,
  diagnoseCatalogSyncError,
  fetchRemotePublicCatalog,
  isGoogleDriveOrShareUrl,
  isSafeCatalogImageUrl,
  normalizeCatalogImageUrl,
  pushRemotePublicCatalog
} from './engine/publicCatalogSync';

function getAdminPromoEnabled(pkg: SalesPackage2027): boolean {
  if (typeof pkg.promoEnabled === 'boolean') return pkg.promoEnabled;
  return Number(pkg.originalPrice) > Number(pkg.discountPrice);
}

function adminPkgEditorDigest(pkg: SalesPackage2027): string {
  const promoFlag = typeof pkg.promoEnabled === 'boolean' ? String(pkg.promoEnabled) : '';
  return `${canonicalPackageDigest(pkg)}|promo:${promoFlag}`;
}
import type {
  ExamEdition,
  HeroSlideConfig,
  ManagedUser2027,
  OrderRecord2027,
  PackageCode,
  PromoConfig2027,
  PublicContent2027,
  Question,
  SalesPackage2027,
  Testimonial2027,
  PurchaseNoticeItem,
  TrialTrackId
} from './types';

type Row = {
  code: string;
  version: number;
  payload: Question;
  archived: boolean;
};

const TRACK_DEFAULT_REGULATION: Record<TrialTrackId, string> = {
  CPNS_UMUM: 'SKD CPNS Umum · 110 Soal (100m) · PG TWK 65 / TIU 80 / TKP 166',
  PPPK_GURU:
    'Seleksi Kompetensi PPPK Guru · 145 Soal (120m+10m) · SJT 1–5',
  PPPK_NAKES:
    'Seleksi Kompetensi PPPK Tenaga Kesehatan · 145 Soal (120m+10m) · Teknis +5/0',
  PPPK_NONGURU_TEKNIS:
    'Seleksi Kompetensi PPPK Non-Guru & Teknis · 145 Soal (120m+10m) · Teknis +5/0'
};

const TRACK_DEFAULT_MODULE_IDS: Record<TrialTrackId, string[]> = {
  CPNS_UMUM: [
    'simulasi-110',
    'skd-cpns-paket-a',
    'skd-cpns-paket-b',
    'twk-30',
    'tiu-35',
    'tkp-45',
    'latihan-100'
  ],
  PPPK_GURU: [
    'pppk-guru-2027',
    'pppk-guru-paket-2',
    'pppk-guru-paket-b-2027',
    'skb-cpns-guru-paket-a',
    'skb-cpns-guru-paket-b',
    'pppk-ke-pns-2027'
  ],
  PPPK_NAKES: [
    'pppk-nakes-2027',
    'pppk-nakes-paket-2',
    'skb-nakes-perawat-2027',
    'skb-nakes-bidan-2027',
    'skb-nakes-radiografer-2027',
    'pppk-nakes-mansoswaw-2027',
    'pppk-ke-pns-2027'
  ],
  PPPK_NONGURU_TEKNIS: ['non-guru-ke-asn-2027', 'teknis-lainnya-2027']
};

const EXAM_MODULE_GROUPS: Array<{
  key: string;
  label: string;
  trackHint?: TrialTrackId;
  domainHint?: QuestionDomainId;
  moduleIds: string[];
}> = [
  {
    key: 'cpns',
    label: 'SKD CPNS Umum (TWK · TIU · TKP)',
    trackHint: 'CPNS_UMUM',
    domainHint: 'CPNS_UMUM',
    moduleIds: [
      'simulasi-110',
      'skd-cpns-paket-a',
      'skd-cpns-paket-b',
      'cpns-fr-2024-set',
      'cpns-prediksi-2026-2027',
      'twk-30',
      'tiu-35',
      'tkp-45',
      'latihan-100'
    ]
  },
  {
    key: 'guru',
    label: 'Seleksi Kompetensi PPPK Guru',
    trackHint: 'PPPK_GURU',
    domainHint: 'PPPK_GURU',
    moduleIds: [
      'pppk-guru-2027',
      'pppk-guru-paket-2',
      'pppk-guru-paket-b-2027',
      'pppk-guru-2024-2026-set',
      'skb-cpns-guru-paket-a',
      'skb-cpns-guru-paket-b'
    ]
  },
  {
    key: 'nakes',
    label: 'Seleksi Kompetensi PPPK Tenaga Kesehatan',
    trackHint: 'PPPK_NAKES',
    domainHint: 'PPPK_NAKES',
    moduleIds: [
      'pppk-nakes-2027',
      'pppk-nakes-paket-2',
      'pppk-nakes-2024-2026-set',
      'skb-nakes-perawat-2027',
      'skb-nakes-bidan-2027',
      'skb-nakes-radiografer-2027',
      'pppk-nakes-mansoswaw-2027'
    ]
  },
  {
    key: 'nonguru',
    label: 'Seleksi Kompetensi PPPK Non-Guru & Teknis',
    trackHint: 'PPPK_NONGURU_TEKNIS',
    domainHint: 'PPPK_NONGURU_TEKNIS',
    moduleIds: [
      'non-guru-ke-asn-2027',
      'teknis-lainnya-2027',
      'pppk-teknis-2024-2026-set'
    ]
  },
  {
    key: 'ukom',
    label: 'UKOM Nakes CBT (Exit Exam Wajib STR)',
    domainHint: 'UKOM_NAKES',
    moduleIds: [
      'ukom-nakes-2024-2026-set',
      'skb-nakes-perawat-2027',
      'skb-nakes-bidan-2027',
      'skb-nakes-radiografer-2027',
      'pppk-nakes-2027'
    ]
  },
  {
    key: 'kedinasan',
    label: 'SKD Sekolah Kedinasan (KepmenPANRB 406/2026 · TKP ≥ 156)',
    domainHint: 'SEKOLAH_KEDINASAN',
    moduleIds: [
      'kedinasan-2024-2025-set',
      'kedinasan-2026-set',
      'simulasi-110',
      'skd-cpns-paket-a',
      'skd-cpns-paket-b',
      'twk-30',
      'tiu-35',
      'tkp-45',
      'latihan-100'
    ]
  },
  {
    key: 'lintas',
    label: 'Lintas Bidang / Transisi & Ringkas',
    moduleIds: ['pppk-ke-pns-2027', 'pppk-resmi-145', 'pppk-kompetensi-25']
  }
];

type QuestionPoolType = 'practice' | 'tryout' | 'both';

function getQuestionPool(q: Question): QuestionPoolType {
  if (q.questionPool === 'practice' || q.questionPool === 'tryout') {
    return q.questionPool;
  }
  return 'both';
}

function getPoolDisplayLabel(pool: QuestionPoolType): string {
  if (pool === 'practice') return 'Latihan';
  if (pool === 'tryout') return 'Tryout';
  return 'Latihan & Tryout';
}

function buildAutoQuestionCode(
  domain: QuestionDomainId,
  pool: QuestionPoolType,
  edition: ExamEdition
): string {
  const prefix = getQuestionDomainMeta(domain).codePrefix;
  const poolPrefix = pool === 'practice' ? 'LAT' : pool === 'tryout' ? 'TO' : 'FR';
  const suffix = String(Date.now()).slice(-4);
  return `${poolPrefix}${edition.slice(-2)}-${prefix}-${suffix}`;
}

function buildInitialAdminRows(): Row[] {
  const deletedSet = new Set(
    getDeletedAdminQuestionCodes().map(c => c.toUpperCase())
  );
  const byCode = new Map<string, Row>();
  // Soal kustom yang baru ditambahkan Admin tampil di urutan teratas
  getCustomAdminQuestions().forEach(q => {
    const codeKey = q.code.toUpperCase();
    byCode.set(codeKey, {
      code: q.code,
      version: 1,
      payload: enrichQuestionMetadata(q),
      archived: deletedSet.has(codeKey)
    });
  });
  ADMIN_DUAL_MODE_QUESTIONS.forEach(q => {
    const codeKey = q.code.toUpperCase();
    if (!byCode.has(codeKey)) {
      byCode.set(codeKey, {
        code: q.code,
        version: 1,
        payload: enrichQuestionMetadata(q),
        archived: deletedSet.has(codeKey)
      });
    }
  });
  return Array.from(byCode.values());
}

const TRACK_DEFAULT_PACKAGE_CODE: Record<TrialTrackId, PackageCode> = {
  CPNS_UMUM: 'PKG-01',
  PPPK_GURU: 'PKG-02',
  PPPK_NAKES: 'PKG-03',
  PPPK_NONGURU_TEKNIS: 'PKG-04'
};

const PACKAGE_CODE_TRACK_OPTIONS: Array<{
  code: PackageCode;
  label: string;
  track: TrialTrackId;
}> = [
  { code: 'PKG-01', label: 'PKG-01 · SKD CPNS 2026/2027', track: 'CPNS_UMUM' },
  { code: 'PKG-02', label: 'PKG-02 · Lengkap Guru', track: 'PPPK_GURU' },
  { code: 'PKG-03', label: 'PKG-03 · Lengkap Nakes', track: 'PPPK_NAKES' },
  { code: 'PKG-04', label: 'PKG-04 · PPPK Teknis & Operasional', track: 'PPPK_NONGURU_TEKNIS' },
  { code: 'PKG-05', label: 'PKG-05 · UKOM Nakes CBT', track: 'PPPK_NAKES' },
  { code: 'PKG-06', label: 'PKG-06 · Sekolah Kedinasan 2027', track: 'CPNS_UMUM' }
];

type AdminCategoryKey = 'orders' | 'questions' | 'sales' | 'hero' | 'testimonials';

function getAdminTabCategory(tabId: string): AdminCategoryKey {
  if (tabId === 'questions' || tabId === 'packages') return 'questions';
  if (tabId === 'sales_packages') return 'sales';
  if (tabId === 'public_cms') return 'hero';
  if (tabId === 'testimonials') return 'testimonials';
  return 'orders';
}

const fresh = (
  defaultDomain: QuestionDomainId = 'CPNS_UMUM',
  defaultEdition: ExamEdition = '2027',
  defaultPool: QuestionPoolType = 'practice',
  defaultPkgCode?: PackageCode
): Question => {
  const resolvedDomain =
    (defaultPkgCode ? getDomainForPackageCode(defaultPkgCode) : null) ||
    defaultDomain;
  const defaults = resolveDomainDefaultsForCreation(resolvedDomain);
  const pkgCode = defaultPkgCode || defaults.packageCode;
  return {
    code: buildAutoQuestionCode(resolvedDomain, defaultPool, defaultEdition),
    category: defaults.category,
    subTrack: defaults.subTrack,
    examTrack: defaults.examTrack,
    testTrack: defaults.dbTrackId,
    examEdition: defaultEdition,
    questionPool: defaultPool,
    packageCode: pkgCode,
    packageCodes: [pkgCode],
    topic: '',
    regulationRef: defaults.regulationRef,
    stem: '',
    options: ['A', 'B', 'C', 'D', 'E'].map((id, i) => ({
      id,
      text: '',
      score: defaults.category === 'TKP' ? 5 - i : i === 0 ? 5 : 0,
      reason: ''
    })),
    explanation: '',
    tip: ''
  };
};

const BULK_CSV_TEMPLATE = [
  'code,category,sub_track,topic,regulation_ref,stem,option_a,score_a,option_b,score_b,option_c,score_c,option_d,score_d,option_e,score_e,explanation,tip',
  '"LAT27-CPNS-001","TWK","TWK","Integritas & Gratifikasi ASN","UU No. 20/2001 Pasal 12C","Batas maksimal pelaporan penerimaan gratifikasi ke KPK agar terbebas dari ancaman pidana suap adalah ...","7 hari kalender setelah tanggal penerimaan barang","0","14 hari kerja sejak laporan disampaikan ke atasan","0","30 hari kerja terhitung sejak tanggal diterima","5","30 hari kalender terhitung sejak tanggal diterima","0","60 hari kerja melalui unit pengendalian instansi","0","Sesuai Pasal 12C UU No. 20/2001, penerima gratifikasi wajib melapor ke KPK paling lambat 30 hari kerja sejak diterima.","Bedakan 30 hari KERJA (benar) dengan jebakan 30 hari kalender."'
].join('\n');

export default function Admin({
  hasServerSession = false,
  onError,
  onPromoUpdated,
  onSalesPackagesUpdated,
  onPublicContentUpdated,
  onHeroSlidesUpdated,
  onTestimonialsUpdated,
  onPurchaseNoticesUpdated,
  onPreviewQris
}: {
  hasServerSession?: boolean;
  onError: (s: string) => void;
  onPromoUpdated?: (p: PromoConfig2027) => void;
  onSalesPackagesUpdated?: (pkgs: SalesPackage2027[]) => void;
  onPublicContentUpdated?: (content: PublicContent2027) => void;
  onHeroSlidesUpdated?: (slides: HeroSlideConfig[]) => void;
  onTestimonialsUpdated?: (items: Testimonial2027[]) => void;
  onPurchaseNoticesUpdated?: (items: PurchaseNoticeItem[]) => void;
  onPreviewQris?: () => void;
}) {
  const useRemoteAdminApi = configured && hasServerSession;
  const [tab, setTab] = useState('orders');
  const tabContentRef = useRef<HTMLDivElement | null>(null);
  const [rows, setRows] = useState<Row[]>(() => buildInitialAdminRows());
  const [orders, setOrders] = useState<OrderRecord2027[]>(() => getOrders());
  const [managedUsers, setManagedUsers] = useState<ManagedUser2027[]>(() =>
    getManagedUsers()
  );
  const [salesPackages, setSalesPackages] = useState<SalesPackage2027[]>(() =>
    getSalesPackages()
  );
  const [publicContent, setPublicContent] = useState<PublicContent2027>(() =>
    getPublicContent()
  );
  const [heroSlides, setHeroSlides] = useState<HeroSlideConfig[]>(() =>
    getHeroSlides()
  );
  const [expandedHeroSlideId, setExpandedHeroSlideId] = useState<string | null>(
    () => getHeroSlides()[0]?.id ?? null
  );
  const [savedHeroSlideId, setSavedHeroSlideId] = useState<string | null>(null);
  const [savedSalesPkgId, setSavedSalesPkgId] = useState<string | null>(null);
  const [chatUnreadCount, setChatUnreadCount] = useState<number>(() =>
    getAdminLocalChatThreads().reduce((sum, t) => sum + t.unreadCount, 0)
  );
  const [testimonials, setTestimonials] = useState<Testimonial2027[]>(() =>
    getTestimonials()
  );
  const [purchaseNotices, setPurchaseNotices] = useState<PurchaseNoticeItem[]>(() =>
    getPurchaseNotices()
  );
  const [newTestiName, setNewTestiName] = useState('');
  const [newTestiText, setNewTestiText] = useState('');
  const [showNewTestiForm, setShowNewTestiForm] = useState(false);
  const [expandedSalesPkgId, setExpandedSalesPkgId] = useState<string | null>(null);
  const [pkgModuleFilterByPkg, setPkgModuleFilterByPkg] = useState<Record<string, 'recommended' | 'all'>>({});
  const [pkgSmartNotice, setPkgSmartNotice] = useState<string | null>(null);
  const [expandedTestiId, setExpandedTestiId] = useState<string | null>(
    () => getTestimonials()[0]?.id ?? null
  );
  const [expandedNavGroups, setExpandedNavGroups] = useState<Record<string, boolean>>({
    'Operasional Harian': true,
    'Konten Publik & Katalog': true,
    'Akademik & Bank Soal': true,
    'Sistem & Sinkronisasi': true
  });
  const [promoForm, setPromoForm] = useState<PromoConfig2027>(() =>
    getPromoConfig()
  );
  const [faqItems, setFaqItems] = useState<HomeFaqItem[]>(() => getFaqItems());
  const [passingGradeInfo, setPassingGradeInfo] = useState<
    PublicCatalogPassingGradeItem[]
  >(() => DEFAULT_PASSING_GRADE_GUIDE);
  const [lastPublicSyncAt, setLastPublicSyncAt] = useState<string | null>(null);
  const [reportPackageFilter, setReportPackageFilter] = useState('ALL');
  const [reportStatusFilter, setReportStatusFilter] = useState<
    'ALL' | 'pass' | 'fail' | 'ranking' | 'active'
  >('ALL');
  const [cmsSubTab, setCmsSubTab] = useState<'hero' | 'faq'>('hero');
  const latestSalesPackagesRef = useRef<SalesPackage2027[]>(salesPackages);
  latestSalesPackagesRef.current = salesPackages;
  const latestPromoFormRef = useRef<PromoConfig2027>(promoForm);
  latestPromoFormRef.current = promoForm;
  const latestPublicContentRef = useRef<PublicContent2027>(publicContent);
  latestPublicContentRef.current = publicContent;
  const latestHeroSlidesRef = useRef<HeroSlideConfig[]>(heroSlides);
  latestHeroSlidesRef.current = heroSlides;
  const latestTestimonialsRef = useRef<Testimonial2027[]>(testimonials);
  latestTestimonialsRef.current = testimonials;
  const latestPurchaseNoticesRef = useRef<PurchaseNoticeItem[]>(purchaseNotices);
  latestPurchaseNoticesRef.current = purchaseNotices;
  const lastFailedCatalogSyncRef = useRef<{
    savedPkgs: SalesPackage2027[];
    savedPromo: PromoConfig2027;
    publicContent: PublicContent2027;
    heroSlides: HeroSlideConfig[];
    testimonials: Testimonial2027[];
    purchaseNotices?: PurchaseNoticeItem[];
    successMessage: string;
  } | null>(null);
  const [lastApprovedOrder, setLastApprovedOrder] = useState<{
    buyerName: string;
    buyerEmail: string;
    buyerWhatsapp: string;
    packageTitle: string;
  } | null>(null);
  const xlsUploadInputRef = useRef<HTMLInputElement | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);
  const [manualBuyerName, setManualBuyerName] = useState('');
  const [manualBuyerEmail, setManualBuyerEmail] = useState('');
  const [manualBuyerWhatsapp, setManualBuyerWhatsapp] = useState('');
  const [manualPackageId, setManualPackageId] = useState(
    () => getSalesPackages()[0]?.id || 'pkg-01'
  );

  const [reports, setReports] = useState<AdminReportRawRow[]>(() =>
    getLocalHistory().map(h => ({
      id: h.id || 'local-1',
      title: h.title || 'Tryout CAT BKN',
      status: h.status || 'submitted',
      started_at: h.started_at || null,
      finished_at: h.result?.finished_at || null,
      score_total: h.result ? h.result.total : null,
      telemetry: h.telemetry || null,
      result: h.result
        ? { ...h.result, total: h.result.total, maximum: h.result.maximum }
        : null
    }))
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reportSearchQuery, setReportSearchQuery] = useState('');
  const [pkgModuleFilter, setPkgModuleFilter] = useState<'all' | 'exam' | 'learn' | 'published' | 'draft'>('all');
  const [pkgModuleSearch, setPkgModuleSearch] = useState('');
  const [copiedPkgModuleId, setCopiedPkgModuleId] = useState<string | null>(null);
  const [selectedMemberReport, setSelectedMemberReport] =
    useState<MemberReportGroup | null>(null);
  const [query, setQuery] = useState('');
  const [edit, setEdit] = useState<Question | null>(null);
  const [imported, setImported] = useState<Question[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [ordersSyncWarning, setOrdersSyncWarning] = useState('');
  const [pendingSyncQuestions, setPendingSyncQuestions] = useState<Question[]>(
    []
  );
  const [syncingQuestions, setSyncingQuestions] = useState(false);
  const [syncingCleanSeed, setSyncingCleanSeed] = useState(false);
  const [syncCleanSeedProgress, setSyncCleanSeedProgress] = useState('');
  const autoSyncedQuestionsRef = useRef(false);
  const [entitlementsSyncStatus, setEntitlementsSyncStatus] = useState<
    'local' | 'synced' | 'migration_needed'
  >('local');
  const [entitlementsSyncMessage, setEntitlementsSyncMessage] = useState('');
  const [savingEntitlements, setSavingEntitlements] = useState(false);
  const [publicSyncState, setPublicSyncState] = useState<
    'idle' | 'syncing' | 'synced' | 'partial' | 'error'
  >('idle');
  const [publicSyncError, setPublicSyncError] = useState('');
  const [showNewSalesPkgForm, setShowNewSalesPkgForm] = useState(false);
  const [newSalesPkgDraft, setNewSalesPkgDraft] = useState<{
    title: string;
    subtitle: string;
    id: string;
    badge: string;
    track: QuestionDomainId;
    targetFields: string;
    originalPrice: number;
    discountPrice: number;
  }>({
    title: '',
    subtitle: '',
    id: '',
    badge: '',
    track: 'PPPK_NAKES',
    targetFields: '',
    originalPrice: 199000,
    discountPrice: 59000
  });
  const [pendingConfirm, setPendingConfirm] = useState<{
    type: 'reject_order' | 'archive_question' | 'delete_sales_package';
    id: string;
  } | null>(null);
  const ordersApiPausedRef = useRef(false);
  const [packageJson, setPackageJson] = useState(() =>
    JSON.stringify(
      PACKAGES_2027.map(p => ({
        id: p.id,
        title: p.title,
        mode: p.mode,
        duration: p.duration,
        codes: ALL_2027_QUESTIONS.slice(0, p.count).map(q => q.code),
        published: true,
        official_format: p.official_format
      })),
      null,
      2
    )
  );
  const [pkg, setPkg] = useState<{
    id: string;
    title: string;
    mode: string;
    duration: number;
    codes: string[];
    published: boolean;
    official_format: boolean;
  } | null>(null);

  async function task(fn: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    onError('');
    setNote('');
    try {
      await fn();
    } catch (e) {
      onError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function syncPendingQuestionsToServer(
    candidates: Question[],
    options?: { silent?: boolean }
  ) {
    if (!useRemoteAdminApi || candidates.length === 0 || syncingQuestions) {
      return;
    }
    setSyncingQuestions(true);
    try {
      const validated = candidates.map(toServerValidatedQuestion);
      const chunks = chunkQuestionsForImport(validated, 50);
      for (const batch of chunks) {
        await api('admin_import', { questions: batch });
      }
      const remoteRows = await fetchAllAdminQuestions<Row>((action, data) =>
        api<Row[]>(action, data)
      );
      const merged = mergeRemoteAndCuratedAdminRows(
        remoteRows,
        buildInitialAdminRows()
      );
      setRows(merged.rows);
      setPendingSyncQuestions(merged.pendingServerSyncQuestions);
      if (!options?.silent) {
        setNote(
          `${candidates.length} soal baru (Recall/FR 2025 & Prediksi 2027) berhasil disinkronkan ke server CAT.`
        );
      }
    } catch (err) {
      if (!options?.silent) {
        onError(
          err instanceof Error
            ? err.message
            : 'Gagal menyinkronkan soal baru ke server CAT.'
        );
      }
    } finally {
      setSyncingQuestions(false);
    }
  }

  const allCleanSeedQuestions = useMemo(() => {
    const combined: Question[] = [
      ...ADMIN_DUAL_MODE_QUESTIONS,
      ...SKD_CPNS_FR_2024_BANK,
      ...SKD_CPNS_PREDIKSI_2026_2027_BANK,
      ...KEDINASAN_FR_2024_2025_BANK,
      ...KEDINASAN_FR_2026_BANK,
      ...PPPK_GURU_FR_2024_2026_BANK,
      ...PPPK_NAKES_FR_2024_2026_BANK,
      ...PPPK_TEKNIS_FR_2024_2026_BANK,
      ...UKOM_NAKES_FR_2024_2026_BANK
    ];
    const seen = new Set<string>();
    const unique: Question[] = [];
    for (const q of combined) {
      const k = String(q.code || '').trim().toUpperCase();
      if (!k || seen.has(k)) continue;
      seen.add(k);
      unique.push(q);
    }
    return unique;
  }, []);

  const cleanSeedSyncPlan = useMemo(
    () => buildCleanSeedInPlaceUpdates(rows, allCleanSeedQuestions),
    [rows, allCleanSeedQuestions]
  );

  async function syncCleanSeedInPlaceToLive() {
    if (syncingCleanSeed || syncingQuestions) return;
    const plan = buildCleanSeedInPlaceUpdates(rows, allCleanSeedQuestions);
    if (plan.updates.length === 0) {
      setNote(
        `Seluruh ${plan.matchedLiveCount} soal seed di live sudah sinkron 100% (${plan.untouchedNonSeed} soal unggahan .xls tetap aman tidak tersentuh).`
      );
      return;
    }

    setSyncingCleanSeed(true);
    setSyncCleanSeedProgress('Menyiapkan batch...');
    try {
      if (useRemoteAdminApi) {
        const chunks = chunkQuestionsForImport(plan.updates, 100);
        for (let idx = 0; idx < chunks.length; idx += 1) {
          setSyncCleanSeedProgress(`Batch ${idx + 1}/${chunks.length}...`);
          await api('admin_import', { questions: chunks[idx] });
        }
        setSyncCleanSeedProgress('Memuat ulang audit live...');
        const remoteRows = await fetchAllAdminQuestions<Row>((action, data) =>
          api<Row[]>(action, data)
        );
        const merged = mergeRemoteAndCuratedAdminRows(
          remoteRows,
          buildInitialAdminRows()
        );
        setRows(merged.rows);
        setPendingSyncQuestions(merged.pendingServerSyncQuestions);
      } else {
        upsertBulkCustomAdminQuestions(plan.updates);
        const updatedMap = new Map(
          plan.updates.map(q => [q.code.toUpperCase(), q])
        );
        setRows(prev =>
          prev.map(r => {
            const next = updatedMap.get(r.code.toUpperCase());
            return next
              ? { ...r, version: r.version + 1, payload: next }
              : r;
          })
        );
      }
      setQuestionPage(1);
      setNote(
        `Sinkronisasi in-place selesai: ${plan.updates.length} soal seed diperbarui (${plan.skippedIdentical} sudah identik, ${plan.untouchedNonSeed} soal unggahan .xls tetap aman tidak tersentuh). Audit mutu live telah dimuat ulang.`
      );
    } catch (err) {
      onError(
        err instanceof Error
          ? err.message
          : 'Gagal menyinkronkan seed bersih secara in-place ke server.'
      );
    } finally {
      setSyncingCleanSeed(false);
      setSyncCleanSeedProgress('');
    }
  }

  async function load() {
    if (isProdMode() && (!configured || !hasServerSession)) {
      setRows([]);
      setPendingSyncQuestions([]);
      throw new Error(
        !configured
          ? 'Layanan database Admin belum terhubung ke Supabase produksi (Fail-Closed).'
          : 'Sesi login berakhir. Silakan masuk kembali.'
      );
    }
    const localRows = buildInitialAdminRows();
    if (!useRemoteAdminApi) {
      setRows(localRows);
      setPendingSyncQuestions([]);
      return;
    }
    try {
      const remoteRows = await fetchAllAdminQuestions<Row>((action, data) =>
        api<Row[]>(action, data)
      );
      const merged = mergeRemoteAndCuratedAdminRows(remoteRows, localRows);
      setRows(merged.rows);
      setPendingSyncQuestions(merged.pendingServerSyncQuestions);
      if (
        merged.pendingServerSyncQuestions.length > 0 &&
        !autoSyncedQuestionsRef.current
      ) {
        autoSyncedQuestionsRef.current = true;
        void syncPendingQuestionsToServer(merged.pendingServerSyncQuestions, {
          silent: true
        });
      }
    } catch (err) {
      setRows(localRows);
      setPendingSyncQuestions([]);
      throw err;
    }
  }

  const syncOrdersAndUsers = async (silent = false, forceRetry = false) => {
    if (useRemoteAdminApi) {
      if (ordersApiPausedRef.current && !forceRetry) {
        return;
      }
      if (forceRetry) {
        ordersApiPausedRef.current = false;
      }
      try {
        const remote = await api<{
          orders: OrderRecord2027[];
          users: ManagedUser2027[];
        }>('admin_orders_sync');
        ordersApiPausedRef.current = false;
        setOrdersSyncWarning('');
        setOrders(remote.orders || []);
        setManagedUsers(remote.users || []);
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Gagal menyinkronkan data order server.';
        if (/UNKNOWN_ACTION/i.test(msg)) {
          ordersApiPausedRef.current = true;
          setOrdersSyncWarning(
            'Sinkronisasi Order Realtime menunggu pembaruan di Supabase: (1) jalankan install/05-orders-realtime.sql di SQL Editor, lalu (2) deploy ulang Edge Function cat-api dengan isi terbaru install/functions/index.ts.'
          );
          return;
        }
        if (!silent) {
          onError(msg);
        }
      }
      return;
    }
    setOrders(getOrders());
    setManagedUsers(getManagedUsers());
  };

  async function loadServerPackageEntitlements() {
    if (!useRemoteAdminApi) {
      setEntitlementsSyncStatus('local');
      setEntitlementsSyncMessage('');
      return;
    }
    try {
      const remotePublic = await fetchRemotePublicCatalog({
        fallbackFetcher: configured ? fetchPublicCatalogFromServer : undefined
      });
      if (remotePublic && remotePublic.salesPackages.length > 0) {
        const savedPkgs = saveSalesPackages(remotePublic.salesPackages, { silentEvent: true });
        setSalesPackages(savedPkgs);
        onSalesPackagesUpdated?.(savedPkgs);
        if (remotePublic.promoConfig && Object.keys(remotePublic.promoConfig).length > 0) {
          const savedPromo = savePromoConfig(remotePublic.promoConfig, { silentEvent: true });
          setPromoForm(savedPromo);
          onPromoUpdated?.(savedPromo);
        }
        if (remotePublic.publicContent && Object.keys(remotePublic.publicContent).length > 0) {
          const savedContent = savePublicContent(remotePublic.publicContent);
          setPublicContent(savedContent);
          onPublicContentUpdated?.(savedContent);
        }
        if (remotePublic.heroSlides && remotePublic.heroSlides.length > 0) {
          const savedSlides = saveHeroSlides(remotePublic.heroSlides);
          setHeroSlides(savedSlides);
          onHeroSlidesUpdated?.(savedSlides);
        }
        if (remotePublic.testimonials && remotePublic.testimonials.length > 0) {
          const savedTestis = saveTestimonials(remotePublic.testimonials);
          setTestimonials(savedTestis);
          onTestimonialsUpdated?.(savedTestis);
        }
        if (remotePublic.faqItems && remotePublic.faqItems.length > 0) {
          const savedFaq = saveFaqItems(remotePublic.faqItems, { silentEvent: true });
          setFaqItems(savedFaq);
        }
        if (
          remotePublic.purchaseNotices &&
          remotePublic.purchaseNotices.length > 0 &&
          !isLegacy35PurchaseNoticesSeed(remotePublic.purchaseNotices)
        ) {
          const savedNotices = savePurchaseNotices(remotePublic.purchaseNotices, {
            silentEvent: true
          });
          setPurchaseNotices(savedNotices);
          onPurchaseNoticesUpdated?.(savedNotices);
        }
        if (remotePublic.passingGradeInfo && remotePublic.passingGradeInfo.length > 0) {
          setPassingGradeInfo(remotePublic.passingGradeInfo);
        }
        if (remotePublic.updatedAt) {
          setLastPublicSyncAt(remotePublic.updatedAt);
        }
      }
      const res = await api<{ packages?: ServerPackageEntitlementRow[] }>(
        'admin_list_package_entitlements'
      );
      if (Array.isArray(res?.packages) && res.packages.length > 0) {
        const currentLocal = remotePublic?.salesPackages?.length
          ? remotePublic.salesPackages
          : getSalesPackages();
        const localById = new Map(currentLocal.map(p => [p.id, p]));
        const hasFullRemoteCatalog = Boolean(remotePublic?.salesPackages?.length);
        const merged = mergeServerPackageConfigs(currentLocal, res.packages).map(item => {
          const prevLocal = localById.get(item.id);
          if (!prevLocal) return item;
          // Preserve display & QRIS edits from the full catalog snapshot so stale SQL metadata rows never clobber them
          return {
            ...item,
            title: prevLocal.title?.trim() ? prevLocal.title : item.title,
            badge: hasFullRemoteCatalog && prevLocal.badge?.trim() ? prevLocal.badge : item.badge,
            qrisImageUrl:
              typeof prevLocal.qrisImageUrl === 'string' && (hasFullRemoteCatalog || prevLocal.qrisImageUrl.trim())
                ? prevLocal.qrisImageUrl
                : item.qrisImageUrl,
            bankTrackId: hasFullRemoteCatalog ? prevLocal.bankTrackId : item.bankTrackId,
            trackType: hasFullRemoteCatalog ? prevLocal.trackType : item.trackType,
            regulationLabel:
              hasFullRemoteCatalog && prevLocal.regulationLabel?.trim()
                ? prevLocal.regulationLabel
                : item.regulationLabel,
            examPackageIds:
              hasFullRemoteCatalog && Array.isArray(prevLocal.examPackageIds) && prevLocal.examPackageIds.length > 0
                ? prevLocal.examPackageIds
                : item.examPackageIds
          };
        });
        const saved = saveSalesPackages(merged, { silentEvent: true });
        setSalesPackages(saved);
        onSalesPackagesUpdated?.(saved);
      }
      setEntitlementsSyncStatus('synced');
      setEntitlementsSyncMessage('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (/UNKNOWN_ACTION|NOT_FOUND|MIGRATION_REQUIRED|SERVER_ERROR/i.test(msg)) {
        setEntitlementsSyncStatus('migration_needed');
        setEntitlementsSyncMessage(
          'Jalankan migrasi satu kali install/sql/12-dynamic-package-entitlements.sql di Supabase SQL Editor lalu deploy ulang cat-api agar perubahan paket tersinkron penuh ke database server.'
        );
      }
    }
  }

  useEffect(() => {
    ordersApiPausedRef.current = false;
    setOrdersSyncWarning('');
    task(load);
    void syncOrdersAndUsers(true, true);
    void loadServerPackageEntitlements();
  }, [useRemoteAdminApi]);

  // Sinkronisasi orderan masuk secara realtime (polling ringan 8 detik saat tab aktif + BroadcastChannel/storage lintas tab)
  useEffect(() => {
    const refreshIfVisible = () => {
      if (
        typeof document !== 'undefined' &&
        document.visibilityState === 'hidden'
      ) {
        return;
      }
      void syncOrdersAndUsers(true);
    };

    const intervalId = window.setInterval(refreshIfVisible, 8000);
    const handleStorage = (e: StorageEvent) => {
      if (!e.key || e.key.includes('cat_siap_asn')) {
        void syncOrdersAndUsers(true);
      }
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void syncOrdersAndUsers(true);
      }
    };
    window.addEventListener('storage', handleStorage);
    document.addEventListener('visibilitychange', handleVisibility);

    let channel: BroadcastChannel | null = null;
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        channel = new BroadcastChannel('cat_siap_asn_orders_sync');
        channel.onmessage = () => {
          void syncOrdersAndUsers(true);
        };
      }
    } catch {
      channel = null;
    }

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('storage', handleStorage);
      document.removeEventListener('visibilitychange', handleVisibility);
      try {
        channel?.close();
      } catch {
        // Abaikan saat channel sudah ditutup
      }
    };
  }, [useRemoteAdminApi]);

  // Sinkronisasi badge pesan member masuk secara realtime lintas tab
  useEffect(() => {
    const refreshUnread = () => {
      setChatUnreadCount(
        getAdminLocalChatThreads().reduce((sum, t) => sum + t.unreadCount, 0)
      );
    };
    refreshUnread();
    return subscribeChatUpdates(() => refreshUnread());
  }, []);

  function validate(q: Question) {
    const cleanCode = (q.code || '').trim();
    const optCount = q.options?.length ?? 0;
    const isFourOptionPppk = optCount === 4;
    const isFiveOption = optCount === 5;

    if (
      !/^[A-Za-z0-9_-]{1,40}$/.test(cleanCode) ||
      (q.stem || '').trim().length < 10 ||
      !q.explanation ||
      q.explanation.trim().length < 10 ||
      (!isFiveOption && !isFourOptionPppk) ||
      new Set(q.options.map(o => o.text.trim())).size !== optCount ||
      q.options.some(o => !o.text.trim())
    ) {
      throw new Error(
        'Periksa kode, pertanyaan (min. 10 huruf), 4 atau 5 opsi berbeda, dan pembahasan.'
      );
    }

    if (isFourOptionPppk) {
      const hasOneFour = q.options.filter(o => o.score === 4).length === 1;
      const validRange = q.options.every(
        o => Number.isInteger(o.score) && (o.score ?? 0) >= 1 && (o.score ?? 0) <= 4
      );
      if (!hasOneFour || !validRange) {
        throw new Error('Soal PPPK 4 opsi wajib memakai bobot 1–4 dengan satu nilai 4.');
      }
      return;
    }

    if (q.options.filter(o => o.score === 5).length !== 1) {
      throw new Error('Soal 5 opsi wajib memiliki tepat satu jawaban berbobot 5.');
    }
    if (q.category === 'TKP') {
      if (
        q.options.some(
          o => !Number.isInteger(o.score) || o.score! < 1 || o.score! > 5
        )
      ) {
        throw new Error('Bobot TKP / SJT harus bilangan 1–5.');
      }
    } else if (q.options.some(o => o.score !== 0 && o.score !== 5)) {
      throw new Error('TWK / TIU / Teknis biner memakai bobot 0 atau 5.');
    }
  }

  const [questionPage, setQuestionPage] = useState(1);
  const [bankTrackFilter, setBankTrackFilter] = useState<
    QuestionDomainId | 'ALL'
  >('CPNS_UMUM');
  const [bankPoolFilter, setBankPoolFilter] = useState<
    'ALL' | 'practice' | 'tryout'
  >('ALL');
  const [bankEditionFilter, setBankEditionFilter] = useState<
    ExamEdition | 'ALL'
  >('ALL');
  const [bankSubtestFilter, setBankSubtestFilter] = useState<string>('ALL');
  const [bankPackageFilter, setBankPackageFilter] =
    useState<PackageFilterValue>('ALL');
  const [qualityDefectFilter, setQualityDefectFilter] =
    useState<QualityDefectFilter>('ALL');
  const [showSmartImportModal, setShowSmartImportModal] = useState(false);
  const [bulkPasteOpen, setBulkPasteOpen] = useState(false);
  const [bulkPasteText, setBulkPasteText] = useState('');
  const [bulkTargetTrack, setBulkTargetTrack] =
    useState<QuestionDomainId>('CPNS_UMUM');
  const [bulkTargetPool, setBulkTargetPool] = useState<QuestionPoolType>('practice');
  const [bulkTargetEdition, setBulkTargetEdition] = useState<ExamEdition>('2027');
  const [orderStatusFilter, setOrderStatusFilter] = useState<
    'all' | 'pending' | 'approved' | 'rejected'
  >('all');
  const [orderSearchQuery, setOrderSearchQuery] = useState('');

  const [showManualUserForm, setShowManualUserForm] = useState(false);
  const QUESTION_PAGE_SIZE = 25;

  const bankTrackStats = useMemo(() => {
    const activeQuestions = rows
      .filter(r => !r.archived)
      .map(r => r.payload);
    return computeQuestionDomainStats(activeQuestions);
  }, [rows]);

  const liveQualityAudit = useMemo(() => {
    const activeQuestions = rows
      .filter(r => !r.archived)
      .map(r => r.payload);
    return auditQuestionBankQuality(activeQuestions, { checkSkew: true });
  }, [rows]);

  const qualityReportByCode = useMemo(() => {
    const map = new Map<string, (typeof liveQualityAudit.reports)[number]>();
    liveQualityAudit.reports.forEach(rep => {
      map.set(rep.code.toUpperCase(), rep);
    });
    return map;
  }, [liveQualityAudit]);

  const problematicLiveQuestions = useMemo(() => {
    const badCodes = new Set(
      liveQualityAudit.problematicCodes.map(c => c.toUpperCase())
    );
    return rows
      .filter(r => !r.archived && badCodes.has(r.code.toUpperCase()))
      .map(r => r.payload);
  }, [rows, liveQualityAudit]);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(r => {
      const ed = classifyQuestionEdition(r.payload);
      const pool = getQuestionPool(r.payload);
      const sub = (r.payload.subTrack || r.payload.category).toUpperCase();
      if (!questionMatchesDomain(r.payload, bankTrackFilter)) return false;
      if (bankPoolFilter === 'practice' && pool === 'tryout') return false;
      if (bankPoolFilter === 'tryout' && pool === 'practice') return false;
      if (bankEditionFilter !== 'ALL' && ed !== bankEditionFilter) return false;
      if (bankSubtestFilter !== 'ALL' && sub !== bankSubtestFilter)
        return false;
      if (bankPackageFilter !== 'ALL') {
        const smartRes = classifyQuestionSmart(r.payload);
        const pkgCode = r.payload.packageCode || smartRes.packageCode;
        const pkgCodes =
          r.payload.packageCodes && r.payload.packageCodes.length > 0
            ? r.payload.packageCodes
            : smartRes.packageCodes;
        const matchesPkg =
          bankPackageFilter === 'UNMAPPED'
            ? pkgCode === 'UNMAPPED'
            : pkgCode === bankPackageFilter ||
              pkgCodes.includes(bankPackageFilter);
        if (!matchesPkg) return false;
      }
      if (qualityDefectFilter !== 'ALL') {
        const rep = qualityReportByCode.get(r.code.toUpperCase());
        if (!rep || !matchesQualityDefectFilter(qualityDefectFilter, rep.issues)) {
          return false;
        }
      }
      if (!q) return true;
      return (
        r.code.toLowerCase().includes(q) ||
        (r.payload.canonicalCode || '').toLowerCase().includes(q) ||
        r.payload.category.toLowerCase().includes(q) ||
        sub.toLowerCase().includes(q) ||
        r.payload.topic.toLowerCase().includes(q) ||
        r.payload.stem.toLowerCase().includes(q) ||
        (r.payload.regulationRef || '').toLowerCase().includes(q)
      );
    });
  }, [
    rows,
    query,
    bankTrackFilter,
    bankPoolFilter,
    bankEditionFilter,
    bankSubtestFilter,
    bankPackageFilter,
    qualityDefectFilter,
    qualityReportByCode
  ]);

  const activeTrackPoolCounts = useMemo(() => {
    let practice = 0;
    let tryout = 0;
    let all = 0;
    rows.forEach(r => {
      if (r.archived) return;
      if (!questionMatchesDomain(r.payload, bankTrackFilter)) return;
      const pool = getQuestionPool(r.payload);
      all += 1;
      if (pool !== 'tryout') practice += 1;
      if (pool !== 'practice') tryout += 1;
    });
    return { all, practice, tryout };
  }, [rows, bankTrackFilter]);

  const activeTrack2025Count = useMemo(
    () =>
      rows.filter(r => {
        if (!questionMatchesDomain(r.payload, bankTrackFilter)) return false;
        return classifyQuestionEdition(r.payload) === '2025';
      }).length,
    [rows, bankTrackFilter]
  );

  const activeTrack2026Count = useMemo(
    () =>
      rows.filter(r => {
        if (!questionMatchesDomain(r.payload, bankTrackFilter)) return false;
        return classifyQuestionEdition(r.payload) === '2026';
      }).length,
    [rows, bankTrackFilter]
  );

  const activeTrack2027Count = useMemo(
    () =>
      rows.filter(r => {
        if (!questionMatchesDomain(r.payload, bankTrackFilter)) return false;
        return classifyQuestionEdition(r.payload) === '2027';
      }).length,
    [rows, bankTrackFilter]
  );

  const totalQuestionPages = Math.max(
    1,
    Math.ceil(filteredRows.length / QUESTION_PAGE_SIZE)
  );
  const safeQuestionPage = Math.min(questionPage, totalQuestionPages);
  const pagedRows = useMemo(() => {
    const startIdx = (safeQuestionPage - 1) * QUESTION_PAGE_SIZE;
    return filteredRows.slice(startIdx, startIdx + QUESTION_PAGE_SIZE);
  }, [filteredRows, safeQuestionPage]);

  function parseBulkQuestionsInput(
    rawText: string,
    defaults: {
      track: QuestionDomainId;
      pool: QuestionPoolType;
      edition: ExamEdition;
    }
  ): Question[] {
    const extracted = extractQuestionRecordsFromText(rawText);
    const domainDefaults = resolveDomainDefaultsForCreation(defaults.track);
    let rawList: Question[];

    if (extracted.kind === 'json') {
      rawList = extracted.items;
    } else {
      rawList = extracted.rows.map((r, idx) => {
        const optionLetters = ['A', 'B', 'C', 'D', 'E'].filter(id =>
          Boolean((r['option_' + id.toLowerCase()] || '').trim())
        );
        const ids = optionLetters.length >= 4 ? optionLetters : ['A', 'B', 'C', 'D', 'E'];
        const rawCat = (r.category || domainDefaults.category).trim().toUpperCase();
        const category: Question['category'] =
          rawCat === 'TIU' || rawCat === 'TKP' ? rawCat : 'TWK';
        return {
          code: (
            r.code ||
            `${buildAutoQuestionCode(defaults.track, defaults.pool, defaults.edition)}-${idx + 1}`
          ).trim(),
          category,
          subTrack: ((r.sub_track || r.subtrack || category).trim().toUpperCase() ||
            category) as Question['subTrack'],
          examTrack: domainDefaults.examTrack,
          testTrack: (r.test_track || domainDefaults.dbTrackId) as TrialTrackId,
          examEdition: (r.exam_edition || defaults.edition) as ExamEdition,
          questionPool: (r.question_pool || defaults.pool) as QuestionPoolType,
          packageCode: domainDefaults.packageCode,
          packageCodes: domainDefaults.packageCodes,
          topic: (r.topic || 'FR & Prediksi CAT BKN').trim(),
          regulationRef: (
            r.regulation_ref ||
            r.regulationref ||
            domainDefaults.regulationRef
          ).trim(),
          stem: (r.stem || '').trim(),
          explanation: (r.explanation || '').trim(),
          tip: (r.tip || '').trim(),
          options: ids.map(id => ({
            id,
            text: (r['option_' + id.toLowerCase()] || '').trim(),
            score: Number(r['score_' + id.toLowerCase()] ?? 0),
            reason: (r['reason_' + id.toLowerCase()] || '').trim()
          }))
        };
      });
    }

    if (!Array.isArray(rawList) || rawList.length < 1 || rawList.length > 200) {
      throw new Error('Impor 1–200 soal per batch.');
    }

    const enriched = rawList.map(q => {
      const targetTrack = (q.testTrack || domainDefaults.dbTrackId) as TrialTrackId;
      const fallbackPkgCode =
        defaults.track === 'UKOM_NAKES' || defaults.track === 'SEKOLAH_KEDINASAN'
          ? domainDefaults.packageCode
          : TRACK_DEFAULT_PACKAGE_CODE[targetTrack];
      const resolvedCodes =
        Array.isArray(q.packageCodes) && q.packageCodes.length > 0
          ? q.packageCodes
          : q.packageCode && q.packageCode !== 'UNMAPPED'
            ? [q.packageCode]
            : [fallbackPkgCode];
      return enrichQuestionMetadata({
        ...q,
        code: (q.code || '').trim(),
        testTrack: toDbTrackId(
          defaults.track === 'UKOM_NAKES' || defaults.track === 'SEKOLAH_KEDINASAN'
            ? defaults.track
            : targetTrack
        ),
        examTrack: q.examTrack || domainDefaults.examTrack,
        examEdition: q.examEdition || defaults.edition,
        questionPool: q.questionPool || defaults.pool,
        packageCode: resolvedCodes[0],
        packageCodes: resolvedCodes
      });
    });
    enriched.forEach(validate);
    if (new Set(enriched.map(q => q.code.toUpperCase())).size !== enriched.length) {
      throw new Error('Kode soal duplikat di dalam batch.');
    }
    return enriched;
  }

  async function persistQuestionsBatch(batch: Question[]) {
    if (isProdMode() && !useRemoteAdminApi) {
      throw new Error(
        !configured
          ? 'Layanan database Admin belum terhubung ke Supabase produksi (Fail-Closed).'
          : 'Sesi login berakhir. Silakan masuk kembali.'
      );
    }
    upsertBulkCustomAdminQuestions(batch);
    if (useRemoteAdminApi) {
      const chunks = chunkQuestionsForImport(
        batch.map(toServerValidatedQuestion),
        50
      );
      for (const chunk of chunks) {
        await api('admin_import', { questions: chunk });
      }
      await load();
    } else {
      setRows(buildInitialAdminRows());
    }
  }

  const pendingOrdersCount = orders.filter(o => o.status === 'pending').length;
  const approvedOrdersCount = orders.filter(
    o => o.status === 'approved'
  ).length;
  const rejectedOrdersCount = orders.filter(
    o => o.status === 'rejected'
  ).length;

  // Unified 1-row-per-record dataset combining Order Masuk & Akun Member
  const allUnifiedOrderUserRows = useMemo(() => {
    const userByEmail = new Map<string, ManagedUser2027>();
    managedUsers.forEach(u => {
      const key = (u.email || '').trim().toLowerCase();
      if (key && !userByEmail.has(key)) userByEmail.set(key, u);
    });
    const approvedPkgIdsByEmail = new Map<string, Set<string>>();
    orders.forEach(o => {
      if (o.status !== 'approved') return;
      const key = (o.buyerEmail || '').trim().toLowerCase();
      if (!key) return;
      const set = approvedPkgIdsByEmail.get(key) || new Set<string>();
      if (o.packageId) set.add(o.packageId);
      approvedPkgIdsByEmail.set(key, set);
    });
    const matchedUserIds = new Set<string>();
    const combined: {
      rowKey: string;
      order: OrderRecord2027 | null;
      user: ManagedUser2027 | null;
      name: string;
      email: string;
      whatsapp: string;
      packageTitle: string;
      ownedPackageCount: number;
      amount: number | null;
      status: 'pending' | 'approved' | 'rejected' | 'active' | 'disabled' | 'admin';
    }[] = [];

    orders.forEach(ord => {
      const emailKey = (ord.buyerEmail || '').trim().toLowerCase();
      const matchedUser = emailKey ? userByEmail.get(emailKey) || null : null;
      if (matchedUser) matchedUserIds.add(matchedUser.id);
      const ownedSet = new Set<string>([
        ...(matchedUser?.ownedPackageIds || []),
        ...Array.from(approvedPkgIdsByEmail.get(emailKey) || [])
      ]);
      // Jika order sudah disetujui tetapi Admin menonaktifkan akun secara manual,
      // tampilkan status 'disabled' secara akurat agar Admin tidak terkecoh.
      const resolvedStatus:
        | 'pending'
        | 'approved'
        | 'rejected'
        | 'active'
        | 'disabled'
        | 'admin' =
        ord.status === 'pending'
          ? 'pending'
          : ord.status === 'rejected'
            ? 'rejected'
            : matchedUser?.role === 'admin'
              ? 'admin'
              : matchedUser && !matchedUser.enabled
                ? 'disabled'
                : 'approved';

      combined.push({
        rowKey: `ord-${ord.id}`,
        order: ord,
        user: matchedUser,
        name: ord.buyerName || matchedUser?.name || 'Peserta',
        email: ord.buyerEmail || matchedUser?.email || '—',
        whatsapp: ord.buyerWhatsapp || matchedUser?.whatsapp || '',
        packageTitle: ord.packageTitle || matchedUser?.packageTitle || '—',
        ownedPackageCount: ownedSet.size,
        amount: ord.amount,
        status: resolvedStatus
      });
    });

    managedUsers.forEach(u => {
      if (matchedUserIds.has(u.id)) return;
      const emailKey = (u.email || '').trim().toLowerCase();
      const ownedSet = new Set<string>([
        ...(u.ownedPackageIds || []),
        ...(u.packageId && u.enabled ? [u.packageId] : []),
        ...Array.from(approvedPkgIdsByEmail.get(emailKey) || [])
      ]);
      combined.push({
        rowKey: `usr-${u.id}`,
        order: null,
        user: u,
        name: u.name,
        email: u.email,
        whatsapp: u.whatsapp || '',
        packageTitle: u.packageTitle,
        ownedPackageCount: ownedSet.size,
        amount: null,
        status:
          u.role === 'admin' ? 'admin' : u.enabled ? 'active' : 'disabled'
      });
    });

    return combined;
  }, [orders, managedUsers]);

  const unifiedFilterCounts = useMemo(() => {
    let pending = 0;
    let active = 0;
    let rejected = 0;
    for (const row of allUnifiedOrderUserRows) {
      if (row.status === 'pending') pending += 1;
      else if (
        row.status === 'approved' ||
        row.status === 'active' ||
        row.status === 'admin'
      ) {
        active += 1;
      } else {
        rejected += 1;
      }
    }
    return {
      all: allUnifiedOrderUserRows.length,
      pending,
      active,
      rejected
    };
  }, [allUnifiedOrderUserRows]);

  const unifiedOrderUserRows = useMemo(() => {
    const q = orderSearchQuery.trim().toLowerCase();
    return allUnifiedOrderUserRows.filter(row => {
      if (orderStatusFilter === 'pending' && row.status !== 'pending') return false;
      if (
        orderStatusFilter === 'approved' &&
        row.status !== 'approved' &&
        row.status !== 'active' &&
        row.status !== 'admin'
      ) {
        return false;
      }
      if (
        orderStatusFilter === 'rejected' &&
        row.status !== 'rejected' &&
        row.status !== 'disabled'
      ) {
        return false;
      }
      if (!q) return true;
      return (
        (row.order?.id || '').toLowerCase().includes(q) ||
        row.name.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.whatsapp.toLowerCase().includes(q) ||
        row.packageTitle.toLowerCase().includes(q)
      );
    });
  }, [allUnifiedOrderUserRows, orderStatusFilter, orderSearchQuery]);

  async function readSpreadsheetFileSafely(file: File): Promise<string> {
    if (file.size > 1500000) {
      throw new Error('Ukuran file maksimum 1,5 MB.');
    }
    const buf = await file.arrayBuffer();
    const bytes = new Uint8Array(buf);
    if (isBinaryLegacyXlsBuffer(bytes)) {
      throw new Error(
        'File .xls biner lama (Excel 97-2003) tidak dapat dibaca langsung di browser. Unduh & isi Template .xls resmi kami atau simpan sebagai XML Spreadsheet 2003 / CSV.'
      );
    }
    if (isXlsxZipBuffer(bytes)) {
      throw new Error(
        'File .xlsx terkompresi belum didukung tanpa library berat. Gunakan Template .xls resmi kami atau simpan dari Excel sebagai XML Spreadsheet 2003 (.xls) / CSV.'
      );
    }
    return new TextDecoder('utf-8').decode(bytes);
  }

  function handleApproveOrder(orderId: string) {
    if (useRemoteAdminApi) {
      void task(async () => {
        const res = await api<{ order: OrderRecord2027 }>(
          'admin_approve_order',
          { order_id: orderId }
        );
        await syncOrdersAndUsers(true);
        setLastApprovedOrder({
          buyerName: res.order.buyerName,
          buyerEmail: res.order.buyerEmail,
          buyerWhatsapp: res.order.buyerWhatsapp || '081234567890',
          packageTitle: res.order.packageTitle
        });
        setNote(
          `Order ${res.order.buyerName} (${res.order.buyerEmail}) DISETUJUI. Paket langsung terbuka saat peserta masuk dengan akun Google.`
        );
      });
      return;
    }
    const res = approveOrder(orderId);
    setOrders(res.orders);
    setManagedUsers(res.users);
    setLastApprovedOrder({
      buyerName: res.order.buyerName,
      buyerEmail: res.order.buyerEmail,
      buyerWhatsapp: res.order.buyerWhatsapp || '081234567890',
      packageTitle: res.order.packageTitle
    });
    setNote(
      `Order ${res.order.buyerName} (${res.order.buyerEmail}) DISETUJUI. Akses paket telah aktif.`
    );
  }

  function handleRejectOrder(orderId: string) {
    if (useRemoteAdminApi) {
      void task(async () => {
        const res = await api<{ ok?: boolean; kept_active?: boolean }>(
          'admin_reject_order',
          { order_id: orderId }
        );
        await syncOrdersAndUsers(true);
        setLastApprovedOrder(null);
        setNote(
          res?.kept_active
            ? `Order #${orderId} DITOLAK. Paket lain yang sudah disetujui tetap aktif untuk peserta ini.`
            : `Order #${orderId} telah DITOLAK & akses peserta dinonaktifkan.`
        );
      });
      return;
    }
    const res = rejectOrder(orderId);
    setOrders(res.orders);
    setManagedUsers(res.users);
    setLastApprovedOrder(null);
    setNote(
      res.keptActive
        ? `Order #${orderId} DITOLAK. Paket lain yang sudah disetujui tetap aktif untuk peserta ini.`
        : `Order #${orderId} telah DITOLAK & akses peserta dinonaktifkan.`
    );
  }

  function handleCreateManualOrder(e: React.FormEvent) {
    e.preventDefault();
    const chosenPkg =
      salesPackages.find(p => p.id === manualPackageId) || salesPackages[0];
    if (!chosenPkg) return;
    if (useRemoteAdminApi) {
      void task(async () => {
        const res = await api<{ order: OrderRecord2027 }>(
          'admin_create_member',
          {
            buyerName: manualBuyerName,
            buyerEmail: manualBuyerEmail,
            buyerWhatsapp: manualBuyerWhatsapp || '081234567890',
            packageId: chosenPkg.id,
            packageTitle: chosenPkg.title,
            amount: chosenPkg.discountPrice
          }
        );
        await syncOrdersAndUsers(true);
        setLastApprovedOrder({
          buyerName: res.order.buyerName,
          buyerEmail: res.order.buyerEmail,
          buyerWhatsapp: res.order.buyerWhatsapp || '081234567890',
          packageTitle: res.order.packageTitle
        });
        setManualBuyerName('');
        setManualBuyerEmail('');
        setManualBuyerWhatsapp('');
        setNote(
          `Peserta ${res.order.buyerName} (${res.order.buyerEmail}) ditambahkan & diaktifkan di server. Paket langsung terbuka saat masuk dengan akun Google.`
        );
      });
      return;
    }
    const created = createOrder({
      buyerName: manualBuyerName,
      buyerEmail: manualBuyerEmail,
      buyerWhatsapp: manualBuyerWhatsapp || '081234567890',
      packageId: chosenPkg.id,
      packageTitle: chosenPkg.title,
      amount: chosenPkg.discountPrice
    });
    const res = approveOrder(created.id);
    setOrders(res.orders);
    setManagedUsers(res.users);
    setLastApprovedOrder({
      buyerName: res.order.buyerName,
      buyerEmail: res.order.buyerEmail,
      buyerWhatsapp: res.order.buyerWhatsapp || '081234567890',
      packageTitle: res.order.packageTitle
    });
    setManualBuyerName('');
    setManualBuyerEmail('');
    setManualBuyerWhatsapp('');
    setNote(
      `Peserta ${res.order.buyerName} (${res.order.buyerEmail}) ditambahkan & paket langsung aktif.`
    );
  }

  async function syncPackageEntitlementsToServer(
    nextPackages: SalesPackage2027[],
    successLabel: string,
    options?: { suppressNote?: boolean }
  ) {
    if (!useRemoteAdminApi) {
      if (!options?.suppressNote) setNote(successLabel);
      return;
    }
    setSavingEntitlements(true);
    try {
      const payloads = buildPackageEntitlementPayloads(nextPackages);
      await api('admin_save_package_entitlements', { packages: payloads });
      setEntitlementsSyncStatus('synced');
      setEntitlementsSyncMessage('');
      if (!options?.suppressNote) {
        setNote(`${successLabel} Pemetaan hak akses di server ikut diperbarui.`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (/UNKNOWN_ACTION|MIGRATION_REQUIRED|SERVER_ERROR/i.test(msg)) {
        setEntitlementsSyncStatus('migration_needed');
        setEntitlementsSyncMessage(
          'Perubahan tersimpan lokal. Jalankan migrasi satu kali install/sql/12-dynamic-package-entitlements.sql di Supabase lalu deploy ulang cat-api agar tersimpan ke server.'
        );
        if (!options?.suppressNote) {
          setNote(`${successLabel} (Menunggu migrasi satu kali SQL 12 di Supabase).`);
        }
      } else {
        onError(msg || 'Gagal menyinkronkan pemetaan paket ke server.');
      }
    } finally {
      setSavingEntitlements(false);
    }
  }

  async function syncCatalogToPublicServer(
    savedPkgs: SalesPackage2027[],
    savedPromo: PromoConfig2027,
    successMessage: string,
    extras?: {
      publicContent?: PublicContent2027;
      heroSlides?: HeroSlideConfig[];
      testimonials?: Testimonial2027[];
      purchaseNotices?: PurchaseNoticeItem[];
    }
  ): Promise<boolean> {
    setPublicSyncState('syncing');
    setPublicSyncError('');
    resetRemoteCatalogBackoff();

    const snapshotPublicContent = extras?.publicContent ?? latestPublicContentRef.current;
    const snapshotHeroSlides = extras?.heroSlides ?? latestHeroSlidesRef.current;
    const snapshotTestimonials = extras?.testimonials ?? latestTestimonialsRef.current;
    const snapshotPurchaseNotices =
      extras?.purchaseNotices ?? latestPurchaseNoticesRef.current;
    const snapshotFaqItems = getFaqItems();

    const authHeaders = useRemoteAdminApi
      ? await getAdminCatalogAuthHeaders()
      : undefined;

    const remoteDbPromise = useRemoteAdminApi
      ? savePublicCatalogToServer({
          salesPackages: savedPkgs,
          promoConfig: savedPromo,
          publicContent: snapshotPublicContent,
          heroSlides: snapshotHeroSlides,
          testimonials: snapshotTestimonials,
          faqItems: snapshotFaqItems,
          purchaseNotices: snapshotPurchaseNotices
        })
      : null;

    const endpointResult = await pushRemotePublicCatalog({
      salesPackages: savedPkgs,
      promoConfig: savedPromo,
      publicContent: snapshotPublicContent,
      heroSlides: snapshotHeroSlides,
      testimonials: snapshotTestimonials,
      faqItems: snapshotFaqItems,
      purchaseNotices: snapshotPurchaseNotices,
      authHeaders
    });

    const remoteDbResult = remoteDbPromise ? await remoteDbPromise : null;
    const authoritativeOk = useRemoteAdminApi
      ? Boolean(remoteDbResult?.ok)
      : Boolean(endpointResult.ok);

    if (!mountedRef.current) {
      return authoritativeOk;
    }

    if (authoritativeOk) {
      lastFailedCatalogSyncRef.current = null;
      setLastPublicSyncAt(new Date().toISOString());
      setPublicSyncState('synced');
      setPublicSyncError('');
      setNote(successMessage);
      return true;
    }

    lastFailedCatalogSyncRef.current = {
      savedPkgs,
      savedPromo,
      publicContent: snapshotPublicContent,
      heroSlides: snapshotHeroSlides,
      testimonials: snapshotTestimonials,
      purchaseNotices: snapshotPurchaseNotices,
      successMessage
    };

    if (useRemoteAdminApi) {
      const diagnosed = diagnoseCatalogSyncError({
        code: remoteDbResult?.code,
        status: remoteDbResult?.status,
        message: remoteDbResult?.error
      });
      if (endpointResult.ok) {
        setPublicSyncState('partial');
        setPublicSyncError(
          `Pratinjau lokal berhasil diperbarui, tetapi penyimpanan database server Supabase gagal: ${diagnosed}`
        );
        onError(
          `${diagnosed} Draf Anda tetap aman dan belum ditandai tersinkron di database server.`
        );
      } else {
        setPublicSyncState('error');
        setPublicSyncError(diagnosed);
        onError(
          `${diagnosed} Draf perubahan tetap tersimpan di browser ini sampai sinkronisasi ulang berhasil.`
        );
      }
      return false;
    }

    const endpointDiagnosed = diagnoseCatalogSyncError({
      code: endpointResult.code,
      status: endpointResult.status,
      message: endpointResult.error
    });
    setPublicSyncState('error');
    setPublicSyncError(endpointDiagnosed);
    onError(
      `${endpointDiagnosed} Draf perubahan tetap tersimpan di browser ini sampai sinkronisasi ulang berhasil.`
    );
    return false;
  }

  function handleRetryPublicCatalogSync() {
    const draft = lastFailedCatalogSyncRef.current;
    const pkgs = draft?.savedPkgs ?? latestSalesPackagesRef.current;
    const promo = draft?.savedPromo ?? latestPromoFormRef.current;
    const content = draft?.publicContent ?? latestPublicContentRef.current;
    const slides = draft?.heroSlides ?? latestHeroSlidesRef.current;
    const testis = draft?.testimonials ?? latestTestimonialsRef.current;
    const notices = draft?.purchaseNotices ?? latestPurchaseNoticesRef.current;
    const msg =
      draft?.successMessage ??
      'Katalog publik & konten berhasil disinkronkan ulang ke server realtime.';
    void (async () => {
      const ok = await syncCatalogToPublicServer(pkgs, promo, msg, {
        publicContent: content,
        heroSlides: slides,
        testimonials: testis,
        purchaseNotices: notices
      });
      if (useRemoteAdminApi && ok) {
        await syncPackageEntitlementsToServer(pkgs, msg, { suppressNote: false });
      }
    })();
  }

  function handleSavePackagesAndPromo(e: React.FormEvent) {
    e.preventDefault();
    for (const item of salesPackages) {
      const orig = Number(item.originalPrice);
      if (!Number.isFinite(orig) || orig < 1000) {
        onError(`Harga normal pada paket "${item.title}" minimal Rp.1.000.`);
        return;
      }
      const promoOn = getAdminPromoEnabled(item);
      if (promoOn) {
        const disc = Number(item.discountPrice);
        if (!Number.isFinite(disc) || disc < 1000) {
          onError(`Harga promo pada paket "${item.title}" minimal Rp.1.000.`);
          return;
        }
        if (disc >= orig) {
          onError(
            `Harga promo pada paket "${item.title}" harus lebih kecil dari harga normal (${formatRupiahDot(orig)}).`
          );
          return;
        }
      }
    }
    const normalizedList = salesPackages.map(item => {
      const orig = Math.max(1000, Math.round(Number(item.originalPrice)));
      const promoOn = getAdminPromoEnabled(item);
      const disc = promoOn ? Math.max(1000, Math.round(Number(item.discountPrice))) : orig;
      return {
        ...item,
        originalPrice: orig,
        discountPrice: disc,
        promoPrice: disc,
        promoEnabled: promoOn,
        qrisImageUrl: normalizeCatalogImageUrl(item.qrisImageUrl)
      };
    });
    const invalidQris = normalizedList.find(
      item => item.qrisImageUrl && !isSafeCatalogImageUrl(item.qrisImageUrl)
    );
    if (invalidQris) {
      onError(`URL gambar QRIS pada paket "${invalidQris.title}" tidak valid. Gunakan https:// atau unggah file gambar PNG/JPG/WebP.`);
      return;
    }
    const savedPkgs = saveSalesPackages(normalizedList);
    const localPkgErr = getLastLocalSaveError();
    const savedPromo = savePromoConfig(promoForm);
    const localPromoErr = getLastLocalSaveError();
    const displayPkgs = localPkgErr ? normalizedList : savedPkgs;
    const displayPromo = localPromoErr ? promoForm : savedPromo;
    setSalesPackages(displayPkgs);
    setPromoForm(displayPromo);
    onSalesPackagesUpdated?.(displayPkgs);
    onPromoUpdated?.(displayPromo);
    if (localPkgErr || localPromoErr) {
      onError(localPkgErr || localPromoErr || '');
    }
    void (async () => {
      const ok = await syncCatalogToPublicServer(
        displayPkgs,
        displayPromo,
        'Seluruh paket formasi, hak akses modul & QRIS berhasil disimpan & langsung tayang realtime di publik.'
      );
      if (useRemoteAdminApi) {
        await syncPackageEntitlementsToServer(
          displayPkgs,
          'Seluruh paket formasi, hak akses modul & QRIS berhasil disimpan & langsung tayang realtime di publik.',
          { suppressNote: !ok }
        );
      }
    })();
  }

  function resolveTrackPackageCode(
    track: QuestionDomainId
  ): SalesPackage2027['packageCode'] {
    return getQuestionDomainMeta(track).packageCode;
  }

  function buildUniquePackageSlug(baseSlug: string, list: SalesPackage2027[]): string {
    const cleanBase = slugifySalesPackageId(baseSlug) || `paket-${list.length + 1}`;
    const existingIds = new Set(list.map(p => p.id.toLowerCase()));
    if (!existingIds.has(cleanBase)) return cleanBase;
    let suffix = 2;
    while (existingIds.has(`${cleanBase}-${suffix}`)) suffix += 1;
    return `${cleanBase}-${suffix}`;
  }

  const storedSalesSnapshot = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of getSalesPackages()) {
      map.set(item.id, adminPkgEditorDigest(item));
    }
    return map;
  }, [salesPackages, savedSalesPkgId]);

  function handleSaveSingleSalesPackage(pkgId: string) {
    const rawTarget = salesPackages.find(p => p.id === pkgId);
    if (!rawTarget) return;
    if (!rawTarget.title.trim()) {
      onError('Judul paket tidak boleh kosong.');
      return;
    }
    const orig = Math.round(Number(rawTarget.originalPrice));
    if (!Number.isFinite(orig) || orig < 1000) {
      onError('Harga normal minimal Rp.1.000.');
      return;
    }
    const promoOn = getAdminPromoEnabled(rawTarget);
    const disc = promoOn ? Math.round(Number(rawTarget.discountPrice)) : orig;
    if (promoOn && (!Number.isFinite(disc) || disc < 1000)) {
      onError('Harga promo minimal Rp.1.000.');
      return;
    }
    if (promoOn && disc >= orig) {
      onError(`Harga promo harus lebih kecil dari harga normal (${formatRupiahDot(orig)}).`);
      return;
    }
    const normalizedQris = normalizeCatalogImageUrl(rawTarget.qrisImageUrl);
    if (normalizedQris && !isSafeCatalogImageUrl(normalizedQris)) {
      onError('URL gambar QRIS tidak valid. Gunakan tautan https:// atau unggah file PNG/JPG/WebP.');
      return;
    }
    const target: SalesPackage2027 = {
      ...rawTarget,
      title: rawTarget.title.trim(),
      originalPrice: orig,
      discountPrice: disc,
      promoPrice: disc,
      promoEnabled: promoOn,
      qrisImageUrl: normalizedQris
    };
    const existingStored = getSalesPackages();
    const mergedList = existingStored.some(item => item.id === pkgId)
      ? existingStored.map(item => (item.id === pkgId ? target : item))
      : [...existingStored, target];
    const savedPkgs = saveSalesPackages(mergedList);
    const localPkgErr = getLastLocalSaveError();
    const savedPromo = savePromoConfig(promoForm);
    const localPromoErr = getLastLocalSaveError();
    const effectivePkgs = localPkgErr ? mergedList : savedPkgs;
    const effectivePromo = localPromoErr ? promoForm : savedPromo;
    setSalesPackages(prev =>
      prev.map(item => {
        const updated = effectivePkgs.find(s => s.id === item.id);
        return item.id === pkgId && updated ? updated : item;
      })
    );
    setPromoForm(effectivePromo);
    onSalesPackagesUpdated?.(effectivePkgs);
    onPromoUpdated?.(effectivePromo);
    if (localPkgErr || localPromoErr) {
      onError(localPkgErr || localPromoErr || '');
    }
    void (async () => {
      const ok = await syncCatalogToPublicServer(
        effectivePkgs,
        effectivePromo,
        `Paket "${target.title}" (${target.packageCode || target.id}) berhasil disimpan & langsung tayang realtime di publik.`
      );
      if (ok && mountedRef.current) {
        setSavedSalesPkgId(pkgId);
        window.setTimeout(() => {
          if (mountedRef.current) {
            setSavedSalesPkgId(curr => (curr === pkgId ? null : curr));
          }
        }, 2400);
      }
      if (useRemoteAdminApi) {
        await syncPackageEntitlementsToServer(
          effectivePkgs,
          `Paket "${target.title}" sudah disimpan & sinkron ke publik.`,
          { suppressNote: !ok }
        );
      }
    })();
  }

  function handleCreateSalesPackage() {
    const cleanTitle = newSalesPkgDraft.title.trim();
    if (cleanTitle.length < 3) {
      onError('Isi judul paket minimal 3 huruf ya.');
      return;
    }
    const cleanOriginal = Math.max(1000, Number(newSalesPkgDraft.originalPrice) || 199000);
    const cleanDiscount = Math.max(1000, Number(newSalesPkgDraft.discountPrice) || 59000);
    if (cleanDiscount > cleanOriginal) {
      onError('Harga promo jangan lebih besar dari harga normal ya.');
      return;
    }
    const cleanId = buildUniquePackageSlug(
      newSalesPkgDraft.id || cleanTitle,
      salesPackages
    );
    if (!isValidPackageSlug(cleanId)) {
      onError('ID paket cukup pakai huruf kecil, angka, atau strip (-).');
      return;
    }
    const track = newSalesPkgDraft.track;
    const dbTrack = toDbTrackId(track);
    const trackType = domainIdToTrackType(track);
    const defaultMods =
      DOMAIN_DEFAULT_MODULE_IDS[track] || TRACK_DEFAULT_MODULE_IDS[dbTrack];
    const defaultReg =
      DOMAIN_DEFAULT_REGULATION[track] || TRACK_DEFAULT_REGULATION[dbTrack];
    const created: SalesPackage2027 = {
      id: cleanId,
      packageCode: resolveTrackPackageCode(track),
      trackType,
      badge: newSalesPkgDraft.badge.trim() || 'Paket Baru',
      title: cleanTitle,
      subtitle:
        newSalesPkgDraft.subtitle.trim() ||
        `Paket latihan & tryout ${cleanTitle} sesuai kisi-kisi terbaru.`,
      targetFields:
        newSalesPkgDraft.targetFields.trim() || 'Formasi sesuai bidang paket',
      originalPrice: cleanOriginal,
      discountPrice: cleanDiscount,
      qrisImageUrl: '',
      questionCountLabel: `${defaultMods.length} modul tryout & latihan`,
      passingGradeSummary: 'Mengikuti passing grade CAT BKN.',
      bestStrategy: 'Latihan rutin dan review pembahasan tiap soal.',
      formationResearch2027: 'Ditambahkan dari panel Admin.',
      features: [
        'Latihan & tryout sesuai bidang paket',
        'Update bank soal otomatis dari Admin',
        'Sekali bayar tanpa biaya bulanan'
      ],
      bankTrackId: dbTrack,
      demoTrackId: dbTrack,
      regulationLabel: defaultReg,
      examPackageIds: [...defaultMods]
    };
    const nextList = [...salesPackages, created];
    const saved = saveSalesPackages(nextList);
    setSalesPackages(saved);
    setExpandedSalesPkgId(created.id);
    onSalesPackagesUpdated?.(saved);
    setShowNewSalesPkgForm(false);
    setNewSalesPkgDraft({
      title: '',
      subtitle: '',
      id: '',
      badge: '',
      track: 'PPPK_NAKES',
      targetFields: '',
      originalPrice: 199000,
      discountPrice: 59000
    });
    void syncCatalogToPublicServer(
      saved,
      promoForm,
      `Paket "${created.title}" berhasil ditambahkan & langsung tayang realtime di publik.`
    );
    if (useRemoteAdminApi) {
      void syncPackageEntitlementsToServer(
        saved,
        `Paket "${created.title}" berhasil ditambahkan & langsung dibuka.`
      );
    }
  }

  function handleDuplicateSalesPackage(pkgId: string) {
    const source = salesPackages.find(p => p.id === pkgId);
    if (!source) return;
    const newId = buildUniquePackageSlug(`${source.id}-copy`, salesPackages);
    const cloned: SalesPackage2027 = {
      ...structuredClone(source),
      id: newId,
      packageCode: source.packageCode,
      title: `${source.title} (Salinan)`.slice(0, 90)
    };
    const nextList = [...salesPackages, cloned];
    const saved = saveSalesPackages(nextList);
    setSalesPackages(saved);
    setExpandedSalesPkgId(cloned.id);
    onSalesPackagesUpdated?.(saved);
    void syncCatalogToPublicServer(
      saved,
      promoForm,
      `Paket "${source.title}" berhasil diduplikat & disinkronkan ke publik.`
    );
    if (useRemoteAdminApi) {
      void syncPackageEntitlementsToServer(
        saved,
        `Paket "${source.title}" berhasil diduplikat. Silakan sesuaikan detailnya.`
      );
    }
  }

  function handleMoveSalesPackage(pkgId: string, direction: -1 | 1) {
    const idx = salesPackages.findIndex(p => p.id === pkgId);
    const targetIdx = idx + direction;
    if (idx < 0 || targetIdx < 0 || targetIdx >= salesPackages.length) return;
    const reordered = [...salesPackages];
    const [moved] = reordered.splice(idx, 1);
    reordered.splice(targetIdx, 0, moved);
    const saved = saveSalesPackages(reordered);
    setSalesPackages(saved);
    onSalesPackagesUpdated?.(saved);
    void syncCatalogToPublicServer(
      saved,
      promoForm,
      `Urutan paket "${moved.title}" diperbarui & disinkronkan ke publik.`
    );
  }

  async function handleConfirmDeleteSalesPackage(pkgId: string) {
    if (salesPackages.length <= 1) {
      setPendingConfirm(null);
      onError('Sisakan minimal 1 paket supaya halaman katalog tidak kosong.');
      return;
    }
    const target = salesPackages.find(p => p.id === pkgId);
    const nextList = salesPackages.filter(p => p.id !== pkgId);
    const saved = saveSalesPackages(nextList);
    setSalesPackages(saved);
    if (expandedSalesPkgId === pkgId) {
      setExpandedSalesPkgId(null);
    }
    onSalesPackagesUpdated?.(saved);
    setPendingConfirm(null);
    await syncCatalogToPublicServer(
      saved,
      promoForm,
      `Paket "${target?.title || pkgId}" sudah dihapus & disinkronkan ke publik.`
    );
    if (useRemoteAdminApi) {
      try {
        await api('admin_delete_package_entitlements', { id: pkgId });
        setNote(`Paket "${target?.title || pkgId}" sudah dihapus.`);
      } catch (err) {
        onError(
          err instanceof Error
            ? err.message
            : 'Paket dihapus lokal, tapi belum terhapus di server.'
        );
      }
    }
  }

  function handlePackageQrisUpload(
    pkgId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type === 'image/svg+xml' || /\.svg$/i.test(file.name)) {
      onError('Format SVG tidak diizinkan untuk keamanan QRIS. Gunakan gambar PNG, JPG, atau WebP.');
      e.target.value = '';
      return;
    }
    if (file.size > 4_000_000) {
      onError('Ukuran gambar QRIS terlalu besar (maksimal 4 MB sebelum kompresi).');
      e.target.value = '';
      return;
    }
    const persistQrisDataUrl = (dataUrl: string) => {
      const currentPkgs = latestSalesPackagesRef.current;
      const currentPromo = latestPromoFormRef.current;
      const updated = currentPkgs.map(sp =>
        sp.id === pkgId ? { ...sp, qrisImageUrl: dataUrl } : sp
      );
      const saved = saveSalesPackages(updated);
      const saveErr = getLastLocalSaveError();
      const savedPromo = savePromoConfig(currentPromo);
      const promoErr = getLastLocalSaveError();
      const effectivePkgs = saveErr ? updated : saved;
      const effectivePromo = promoErr ? currentPromo : savedPromo;
      setSalesPackages(effectivePkgs);
      setPromoForm(effectivePromo);
      onSalesPackagesUpdated?.(effectivePkgs);
      onPromoUpdated?.(effectivePromo);
      if (saveErr || promoErr) {
        onError(
          `${saveErr || promoErr} Sistem tetap mencoba menyinkronkan ke server publik.`
        );
      }
      const pkgName = effectivePkgs.find(sp => sp.id === pkgId)?.title || pkgId;
      void syncCatalogToPublicServer(
        effectivePkgs,
        effectivePromo,
        `Gambar QRIS "${pkgName}" berhasil disimpan & langsung aktif realtime di publik.`
      );
    };

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const rawDataUrl = reader.result;
      if (
        file.type === 'image/gif' ||
        rawDataUrl.length < 90_000
      ) {
        persistQrisDataUrl(rawDataUrl);
        return;
      }
      // Kompresi aman agar gambar QRIS tetap tajam namun ringan di SSE, localStorage & Supabase
      const img = new Image();
      img.onload = () => {
        try {
          const maxSide = 680;
          const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            persistQrisDataUrl(rawDataUrl);
            return;
          }
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const webp = canvas.toDataURL('image/webp', 0.8);
          const jpeg = canvas.toDataURL('image/jpeg', 0.82);
          const best =
            webp.startsWith('data:image/webp') && webp.length < jpeg.length
              ? webp
              : jpeg;
          persistQrisDataUrl(best.length < rawDataUrl.length ? best : rawDataUrl);
        } catch {
          persistQrisDataUrl(rawDataUrl);
        }
      };
      img.onerror = () => persistQrisDataUrl(rawDataUrl);
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  function handleSavePublicContent(e: React.FormEvent) {
    e.preventDefault();
    const savedContent = savePublicContent(publicContent);
    const savedPromo = savePromoConfig(promoForm);
    const savedSlides = saveHeroSlides(heroSlides);
    setPublicContent(savedContent);
    setPromoForm(savedPromo);
    setHeroSlides(savedSlides);
    onPublicContentUpdated?.(savedContent);
    onPromoUpdated?.(savedPromo);
    onHeroSlidesUpdated?.(savedSlides);
    void syncCatalogToPublicServer(
      latestSalesPackagesRef.current,
      savedPromo,
      'Seluruh slide Hero utama, nomor WhatsApp Admin, dan kuota promo berhasil diperbarui & disinkronkan ke publik.',
      { publicContent: savedContent, heroSlides: savedSlides }
    );
  }

  function handleSaveSingleHeroSlide(slideId: string) {
    const target = heroSlides.find(s => s.id === slideId);
    if (!target) return;
    if (!target.signatureName.trim() || !target.quote.trim()) {
      onError('Nama alumni dan kutipan cerita hero tidak boleh kosong.');
      return;
    }
    const existingStored = getHeroSlides();
    const mergedList = existingStored.some(s => s.id === slideId)
      ? existingStored.map(s => (s.id === slideId ? target : s))
      : [...existingStored, target];
    const savedSlides = saveHeroSlides(mergedList);
    setHeroSlides(prev =>
      prev.map(item => {
        const updated = savedSlides.find(s => s.id === item.id);
        return item.id === slideId && updated ? updated : item;
      })
    );
    onHeroSlidesUpdated?.(savedSlides);
    void (async () => {
      const ok = await syncCatalogToPublicServer(
        latestSalesPackagesRef.current,
        latestPromoFormRef.current,
        `Slide Hero "${target.signatureName}" berhasil disimpan & disinkronkan realtime ke halaman depan.`,
        { heroSlides: savedSlides }
      );
      if (ok && mountedRef.current) {
        setSavedHeroSlideId(slideId);
        window.setTimeout(() => {
          if (mountedRef.current) {
            setSavedHeroSlideId(curr => (curr === slideId ? null : curr));
          }
        }, 2400);
      }
    })();
  }

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const memberReportGroups = useMemo(
    () => groupReportsByMember(reports, managedUsers),
    [reports, managedUsers]
  );

  const filteredMemberReportGroups = useMemo(() => {
    const q = reportSearchQuery.trim().toLowerCase();
    return memberReportGroups.filter(group => {
      if (
        reportPackageFilter !== 'ALL' &&
        group.packageTitle.toLowerCase() !== reportPackageFilter.toLowerCase()
      ) {
        return false;
      }
      if (reportStatusFilter !== 'ALL' && group.latestStatusTone !== reportStatusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        group.name.toLowerCase().includes(q) ||
        group.email.toLowerCase().includes(q) ||
        group.whatsapp.toLowerCase().includes(q) ||
        group.packageTitle.toLowerCase().includes(q) ||
        group.latestTitle.toLowerCase().includes(q) ||
        group.attempts.some(a => a.title.toLowerCase().includes(q))
      );
    });
  }, [memberReportGroups, reportSearchQuery, reportPackageFilter, reportStatusFilter]);

  const reportPackageOptions = useMemo(() => {
    const set = new Set<string>();
    for (const group of memberReportGroups) {
      if (group.packageTitle?.trim()) set.add(group.packageTitle.trim());
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [memberReportGroups]);

  const dirtyCatalogInfo = useMemo(() => {
    const storedPkgs = getSalesPackages();
    const storedPromo = getPromoConfig();
    const storedContent = getPublicContent();
    let count = 0;
    const pkgById = new Map(storedPkgs.map(p => [p.id, adminPkgEditorDigest(p)]));
    for (const sp of salesPackages) {
      if (pkgById.get(sp.id) !== adminPkgEditorDigest(sp)) count += 1;
    }
    if (salesPackages.length !== storedPkgs.length && count === 0) count += 1;
    if (
      (promoForm.merchantName || '').trim() !== (storedPromo.merchantName || '').trim() ||
      (promoForm.nmid || '').trim() !== (storedPromo.nmid || '').trim() ||
      (promoForm.whatsappNumber || '').trim() !== (storedPromo.whatsappNumber || '').trim() ||
      normalizeCatalogImageUrl(promoForm.qrisImageUrl || '') !==
        normalizeCatalogImageUrl(storedPromo.qrisImageUrl || '') ||
      Number(promoForm.quotaRemaining) !== Number(storedPromo.quotaRemaining)
    ) {
      count += 1;
    }
    if (
      (publicContent.heroFootnote || '').trim() !== (storedContent.heroFootnote || '').trim() ||
      (publicContent.whatsappAdmin || '').trim() !== (storedContent.whatsappAdmin || '').trim()
    ) {
      count += 1;
    }
    return {
      count,
      label:
        tab === 'qris_settings'
          ? 'Pengaturan QRIS diubah'
          : tab === 'public_cms'
            ? 'Konten landing publik diubah'
            : 'Katalog & paket diubah'
    };
  }, [salesPackages, promoForm, publicContent, savedSalesPkgId, lastPublicSyncAt, tab]);

  const handleDiscardCatalogDrafts = () => {
    setSalesPackages(getSalesPackages());
    setPromoForm(getPromoConfig());
    setPublicContent(getPublicContent());
    setHeroSlides(getHeroSlides());
    setTestimonials(getTestimonials());
    setFaqItems(getFaqItems());
    setNote('Draf perubahan dibatalkan dan dikembalikan ke data tersimpan terakhir.');
  };

  const handleSaveGlobalQris = (customPromo?: PromoConfig2027) => {
    const nextPromo = customPromo ?? promoForm;
    const normalizedQris = normalizeCatalogImageUrl(nextPromo.qrisImageUrl || '');
    if (normalizedQris && !isSafeCatalogImageUrl(normalizedQris)) {
      onError('Tautan gambar QRIS utama belum valid. Gunakan https:// atau unggah PNG/JPG/WebP.');
      return;
    }
    const cleanPromo: PromoConfig2027 = {
      ...nextPromo,
      qrisImageUrl: normalizedQris
    };
    const savedPromo = savePromoConfig(cleanPromo);
    setPromoForm(savedPromo);
    onPromoUpdated?.(savedPromo);
    void syncCatalogToPublicServer(
      latestSalesPackagesRef.current,
      savedPromo,
      'Pengaturan pembayaran QRIS berhasil disimpan & disinkronkan ke publik.'
    );
  };

  const handleUploadGlobalQrisFile = (file: File) => {
    if (file.type === 'image/svg+xml' || /\.svg$/i.test(file.name)) {
      onError('Format SVG tidak diizinkan untuk keamanan QRIS. Gunakan gambar PNG, JPG, atau WebP.');
      return;
    }
    if (file.size > 4_000_000) {
      onError('Ukuran gambar QRIS terlalu besar (maksimal 4 MB sebelum kompresi).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const rawDataUrl = reader.result;
      const applyDataUrl = (url: string) => {
        const nextPromo = { ...latestPromoFormRef.current, qrisImageUrl: url };
        handleSaveGlobalQris(nextPromo);
      };
      if (file.type === 'image/gif' || rawDataUrl.length < 90_000) {
        applyDataUrl(rawDataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const maxSide = 680;
          const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            applyDataUrl(rawDataUrl);
            return;
          }
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const webp = canvas.toDataURL('image/webp', 0.8);
          const jpeg = canvas.toDataURL('image/jpeg', 0.82);
          const best =
            webp.startsWith('data:image/webp') && webp.length < jpeg.length
              ? webp
              : jpeg;
          applyDataUrl(best.length < rawDataUrl.length ? best : rawDataUrl);
        } catch {
          applyDataUrl(rawDataUrl);
        }
      };
      img.onerror = () => applyDataUrl(rawDataUrl);
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleToggleMemberEnabled = (u: ManagedUser2027) => {
    if (useRemoteAdminApi) {
      void task(async () => {
        await api('admin_access', {
          user_id: u.id,
          enabled: !u.enabled
        });
        await syncOrdersAndUsers(true);
        setNote(
          `Status akun ${u.name} diubah menjadi ${!u.enabled ? 'Aktif' : 'Nonaktif'}.`
        );
      });
      return;
    }
    setManagedUsers(toggleManagedUserEnabled(u.id, !u.enabled));
    setNote(
      `Status akun ${u.name} diubah menjadi ${!u.enabled ? 'Aktif' : 'Nonaktif'}.`
    );
  };

  const handleResetMemberDevice = (u: ManagedUser2027) => {
    if (useRemoteAdminApi) {
      void task(async () => {
        await api('admin_reset_device', {
          user_id: u.id
        });
        await syncOrdersAndUsers(true);
        setNote(
          `Perangkat aktif & kuota pindah perangkat ${u.name} berhasil direset (0/3).`
        );
      });
      return;
    }
    const res = resetUserDeviceQuota(u.id);
    setManagedUsers(res.users);
    setNote(
      `Perangkat aktif & kuota pindah perangkat ${res.user.name} berhasil direset (0/3).`
    );
  };

  const adminMenuItems: AdminNavItem[] = [
    {
      id: 'orders',
      group: 'Operasional Harian',
      label: `Order & Pengguna (${orders.length})`,
      shortTitle: 'Persetujuan Order',
      subLabel: `${pendingOrdersCount} menunggu · ${approvedOrdersCount} aktif`,
      badge: pendingOrdersCount > 0 ? String(pendingOrdersCount) : String(orders.length),
      highlightPending: pendingOrdersCount > 0,
      icon: <ShoppingBag size={16} />
    },
    {
      id: 'members',
      group: 'Operasional Harian',
      label: `Manajemen Member (${managedUsers.length})`,
      shortTitle: 'Manajemen Member',
      subLabel: `${managedUsers.filter(u => u.enabled).length} aktif`,
      badge: String(managedUsers.length),
      icon: <Users size={16} />
    },
    {
      id: 'chat',
      group: 'Operasional Harian',
      label: chatUnreadCount > 0 ? `Chat Member (${chatUnreadCount})` : 'Chat Member',
      shortTitle: 'Chat Member',
      subLabel: chatUnreadCount > 0 ? `${chatUnreadCount} belum dibaca` : 'Live chat realtime',
      badge: chatUnreadCount > 0 ? String(chatUnreadCount) : undefined,
      highlightPending: chatUnreadCount > 0,
      icon: <MessageCircle size={16} />
    },
    {
      id: 'reports',
      group: 'Operasional Harian',
      label: 'Hasil Ujian',
      shortTitle: 'Hasil Ujian',
      subLabel: `${memberReportGroups.length} member · ${reports.length} sesi`,
      badge: String(memberReportGroups.length),
      icon: <UserCheck size={16} />
    },
    {
      id: 'sales_packages',
      group: 'Konten Publik & Katalog',
      label: 'Edit Paket & QRIS Per Paket',
      shortTitle: 'Paket & Harga',
      subLabel: `${salesPackages.length} paket formasi`,
      badge: String(salesPackages.length),
      icon: <Tag size={16} />
    },
    {
      id: 'qris_settings',
      group: 'Konten Publik & Katalog',
      label: 'Pembayaran QRIS',
      shortTitle: 'Pembayaran QRIS',
      subLabel: promoForm.merchantName || 'Atur merchant & NMID',
      icon: <QrCode size={16} />
    },
    {
      id: 'public_cms',
      group: 'Konten Publik & Katalog',
      label: 'Edit Hero Banner & Publik',
      shortTitle: 'Konten Landing',
      subLabel: 'Hero, FAQ & kisi-kisi',
      icon: <LayoutTemplate size={16} />
    },
    {
      id: 'testimonials',
      group: 'Konten Publik & Katalog',
      label: `Testimoni (${testimonials.length})`,
      shortTitle: 'Testimoni',
      subLabel: 'Ulasan & notice pembeli',
      badge: String(testimonials.length),
      icon: <FileQuestion size={16} />
    },
    {
      id: 'packages',
      group: 'Akademik & Bank Soal',
      label: 'Paket Ujian',
      shortTitle: 'Modul Tryout',
      subLabel: 'Terbit & draft modul',
      icon: <Layers size={16} />
    },
    {
      id: 'questions',
      group: 'Akademik & Bank Soal',
      label: `Bank soal (${rows.length})`,
      shortTitle: 'Bank Soal & XLS',
      subLabel: `${rows.length} butir soal`,
      badge: String(rows.length),
      icon: <Database size={16} />
    },
    {
      id: 'system_health',
      group: 'Sistem & Sinkronisasi',
      label: 'Kesehatan Sinkronisasi',
      shortTitle: 'Status & Sinkron',
      subLabel:
        publicSyncState === 'error' || publicSyncState === 'partial'
          ? 'Perlu tindakan'
          : useRemoteAdminApi
            ? 'Supabase aktif'
            : 'Mode lokal',
      highlightPending: publicSyncState === 'error' || publicSyncState === 'partial',
      badge:
        publicSyncState === 'error' || publicSyncState === 'partial'
          ? '!'
          : undefined,
      icon: <Activity size={16} />
    }
  ];

  const activeMenuItem =
    adminMenuItems.find(item => item.id === tab) || adminMenuItems[0];
  const activeUsersCount = managedUsers.filter(u => u.enabled).length;

  const activeTrackBlueprintSummary = (() => {
    if (bankTrackFilter === 'ALL') {
      return '6 Bidang Aktif: SKD CPNS 110 soal (PG 65/80/166) · PPPK Guru/Nakes/Teknis 145 soal · UKOM Nakes CBT 180 vignette · Sekolah Kedinasan 110 soal (PG TKP 156 · KepmenPANRB 406/2026)';
    }
    return getQuestionDomainMeta(bankTrackFilter).blueprintSummary;
  })();

  const selectAdminTab = (nextTab: string) => {
    setTab(nextTab);
    setPendingConfirm(null);
    setMobileMenuOpen(false);
    const targetItem = adminMenuItems.find(item => item.id === nextTab);
    if (targetItem) {
      setExpandedNavGroups(prev =>
        prev[targetItem.group] ? prev : { ...prev, [targetItem.group]: true }
      );
    }
    if (nextTab === 'orders') {
      void syncOrdersAndUsers(false);
    }
    if (nextTab === 'reports' && useRemoteAdminApi) {
      task(async () => setReports(await api('admin_results')));
    }
    if (nextTab === 'packages' && useRemoteAdminApi) {
      task(async () =>
        setPackageJson(JSON.stringify(await api('admin_packages'), null, 2))
      );
    }
    if (typeof window !== 'undefined' && window.innerWidth < 960) {
      try {
        window.requestAnimationFrame(() => {
          tabContentRef.current?.scrollIntoView?.({
            behavior: 'smooth',
            block: 'start'
          });
        });
      } catch {
        // Ignore in non-browser environments
      }
    }
  };

  return (
    <div className="admin-dashboard-shell admin-workspace-shell admin-mobile-fixed adm2-shell">
      <AdminSidebarNav
        activeTab={tab}
        items={adminMenuItems}
        expandedGroups={expandedNavGroups}
        mobileMenuOpen={mobileMenuOpen}
        pendingOrdersCount={pendingOrdersCount}
        useRemoteAdminApi={useRemoteAdminApi}
        busy={busy}
        onSelectTab={selectAdminTab}
        onToggleGroup={(group: AdminNavGroupId) =>
          setExpandedNavGroups(prev => ({
            ...prev,
            [group]: !(prev[group] !== false)
          }))
        }
        onSetMobileMenuOpen={setMobileMenuOpen}
        onQuickPendingOrders={() => {
          selectAdminTab('orders');
          setOrderStatusFilter('pending');
        }}
        onSyncOrders={() => void syncOrdersAndUsers(false, true)}
      />

      <div className="admin-workspace-main">
        {/* Sub-Menu Kontekstual & Aksi Cepat */}
        <nav
          className="admin-subnav-bar admin-subnav-bar-compact"
          aria-label={`Sub-menu ${activeMenuItem.group}`}
          data-testid="admin-contextual-subnav"
        >
          <div className="admin-subnav-left">
            <span className="admin-subnav-group-name">{activeMenuItem.group}</span>
            <span className="admin-subnav-sep" aria-hidden="true">/</span>
            <div className="admin-subnav-tabs">
              {adminMenuItems
                .filter(item => item.group === activeMenuItem.group)
                .map(item => (
                  <button
                    key={`sub-${item.id}`}
                    type="button"
                    className={`admin-subnav-btn${tab === item.id ? ' is-active' : ''}`}
                    data-admin-cat={getAdminTabCategoryKey(item.id)}
                    aria-current={tab === item.id ? 'page' : undefined}
                    onClick={() => selectAdminTab(item.id)}
                  >
                    <span>{item.shortTitle}</span>
                    {item.badge && (
                      <span className="admin-subnav-count tabular-num">{item.badge}</span>
                    )}
                  </button>
                ))}
            </div>
          </div>
          <div className="admin-subnav-actions">
            {tab === 'questions' ? (
              <>
                <button
                  type="button"
                  className="btn small"
                  data-testid="admin-add-single-question-btn"
                  onClick={() =>
                    setEdit(
                      fresh(
                        bankTrackFilter === 'ALL' ? 'CPNS_UMUM' : bankTrackFilter,
                        bankEditionFilter === 'ALL' ? '2027' : bankEditionFilter,
                        bankPoolFilter === 'tryout' ? 'tryout' : 'practice'
                      )
                    )
                  }
                >
                  <Plus size={15} /> Tambah Soal
                </button>
                <button
                  type="button"
                  className="btn secondary small"
                  data-testid="admin-bulk-paste-btn"
                  onClick={() => {
                    setBulkTargetTrack(
                      bankTrackFilter === 'ALL' ? 'CPNS_UMUM' : bankTrackFilter
                    );
                    setBulkTargetPool(
                      bankPoolFilter === 'tryout' ? 'tryout' : 'practice'
                    );
                    setBulkTargetEdition(
                      bankEditionFilter === 'ALL' ? '2027' : bankEditionFilter
                    );
                    setBulkPasteOpen(true);
                  }}
                >
                  <ClipboardPaste size={15} /> Tambah Massal
                </button>
              </>
            ) : (
              onPreviewQris && (
                <button
                  type="button"
                  className="btn secondary small admin-preview-qris-btn"
                  onClick={onPreviewQris}
                >
                  <QrCode size={15} /> Pratinjau Popup QRIS
                </button>
              )
            )}
          </div>
        </nav>

        {/* Strip Metrik Ringkas 1-Elevasi (Tanpa Kartu Bertumpuk) */}
        <section
          className="admin-kpi-strip"
          aria-label="Ringkasan metrik admin"
        >
          <button
            type="button"
            className={`admin-kpi-cell ${
              tab === 'orders' && orderStatusFilter === 'pending' ? 'is-focused' : ''
            }`}
            onClick={() => {
              selectAdminTab('orders');
              setOrderStatusFilter(pendingOrdersCount > 0 ? 'pending' : 'all');
            }}
          >
            <span className="admin-kpi-label">Menunggu Verifikasi</span>
            <strong
              className={`admin-kpi-value tabular-num ${
                pendingOrdersCount > 0 ? 'is-warn' : ''
              }`}
            >
              {pendingOrdersCount} Order
            </strong>
            <small className="tabular-num">
              dari {orders.length} total order ({approvedOrdersCount} aktif)
            </small>
          </button>

          <button
            type="button"
            className={`admin-kpi-cell ${tab === 'orders' ? 'is-focused' : ''}`}
            onClick={() => {
              selectAdminTab('orders');
              setOrderStatusFilter('all');
            }}
          >
            <span className="admin-kpi-label">Akun Member</span>
            <strong className="admin-kpi-value tabular-num">
              {activeUsersCount} / {managedUsers.length} Akun
            </strong>
            <small>Akses akun Google &amp; paket aktif</small>
          </button>

          <button
            type="button"
            className={`admin-kpi-cell ${tab === 'questions' ? 'is-focused' : ''}`}
            onClick={() => selectAdminTab('questions')}
          >
            <span className="admin-kpi-label">Bank Soal</span>
            <strong className="admin-kpi-value tabular-num">
              {rows.length} Butir
            </strong>
            <small>Recall, FR &amp; Prediksi 2027</small>
          </button>

          <button
            type="button"
            className={`admin-kpi-cell ${
              tab === 'sales_packages' ? 'is-focused' : ''
            }`}
            onClick={() => selectAdminTab('sales_packages')}
          >
            <span className="admin-kpi-label">Paket Formasi</span>
            <strong className="admin-kpi-value tabular-num">
              {salesPackages.length} Paket
            </strong>
            <small>QRIS &amp; harga promo aktif</small>
          </button>
        </section>

        <div
          ref={tabContentRef}
          className="admin-tab-panel-anchor"
          aria-hidden="true"
        />

      <AdminToastBar
        note={note}
        publicSyncState={publicSyncState}
        publicSyncError={publicSyncError}
        ordersSyncWarning={ordersSyncWarning}
        onDismissNote={() => setNote('')}
        onRetryPublicSync={handleRetryPublicCatalogSync}
        onRetryOrdersSync={() => void syncOrdersAndUsers(false, true)}
      />

      {/* TAB 1: PENGELOLAAN ORDER BERSIH & RAPI + MANAJEMEN AKUN PENGGUNA (100% FIX PONSEL) */}
      {tab === 'orders' && (
        <div className="admin-orders-users-layout">
          {lastApprovedOrder && (
            <div
              className="admin-generated-code-banner"
              role="status"
              data-testid="generated-login-code-banner"
            >
              <div className="generated-code-info">
                <span className="eyebrow">
                  <CheckCircle2 size={14} /> AKSES GOOGLE DISETUJUI
                </span>
                <h3>
                  Akun {lastApprovedOrder.buyerName} ({lastApprovedOrder.buyerEmail}
                  ) Telah Aktif
                </h3>
                <p>
                  Paket: <b>{lastApprovedOrder.packageTitle}</b> · WA:{' '}
                  <b>{lastApprovedOrder.buyerWhatsapp}</b>
                </p>
              </div>
              <div className="generated-code-actions-wrap">
                <div className="generated-code-box">
                  <span data-testid="approved-access-badge">Login via Google</span>
                </div>
                <a
                  href={buildCustomerGoogleApprovalWaUrl({
                    customerName: lastApprovedOrder.buyerName,
                    customerEmail: lastApprovedOrder.buyerEmail,
                    customerWhatsapp: lastApprovedOrder.buyerWhatsapp,
                    packageTitle: lastApprovedOrder.packageTitle
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn wa-confirm-btn small"
                  data-testid="send-wa-customer-btn"
                >
                  <MessageCircle size={15} /> Kirim WA ke Customer
                </a>
              </div>
            </div>
          )}

          {/* TAB TERPADU: ORDER & AKUN MEMBER DALAM 1 BARIS RINGKAS */}
          <section
            className="question-card admin-section-card admin-unified-card"
            data-testid="admin-unified-orders-users-section"
          >
            <div className="admin-section-header-bar admin-unified-head">
              <div>
                <h2>
                  Order &amp; Akun Member ({unifiedOrderUserRows.length})
                </h2>
                <p>
                  Setujui pesanan masuk untuk membuka akses paket member secara langsung lewat akun Google mereka.
                </p>
              </div>
              <button
                type="button"
                className="btn small"
                data-testid="admin-toggle-manual-user-btn"
                onClick={() => setShowManualUserForm(v => !v)}
              >
                <Plus size={14} />
                {showManualUserForm ? 'Tutup Form' : 'Tambah Akun'}
              </button>
            </div>

            {showManualUserForm && (
              <form
                onSubmit={e => {
                  handleCreateManualOrder(e);
                  setShowManualUserForm(false);
                }}
                className="admin-quick-user-form admin-collapsible-user-form"
              >
                <input
                  required
                  placeholder="Nama Lengkap Peserta"
                  aria-label="Nama Lengkap Peserta Baru"
                  value={manualBuyerName}
                  onChange={e => setManualBuyerName(e.target.value)}
                />
                <input
                  required
                  type="email"
                  placeholder="Email Login Peserta"
                  aria-label="Email Peserta Baru"
                  value={manualBuyerEmail}
                  onChange={e => setManualBuyerEmail(e.target.value)}
                />
                <input
                  type="tel"
                  placeholder="Nomor WA (0812...)"
                  aria-label="Nomor WA Peserta Baru"
                  value={manualBuyerWhatsapp}
                  onChange={e => setManualBuyerWhatsapp(e.target.value)}
                />
                <select
                  aria-label="Pilih Paket Peserta Baru"
                  value={manualPackageId}
                  onChange={e => setManualPackageId(e.target.value)}
                >
                  {salesPackages.map(sp => (
                    <option key={sp.id} value={sp.id}>
                      {sp.title} ({formatRupiah(sp.discountPrice)})
                    </option>
                  ))}
                </select>
                <button type="submit" className="btn small">
                  <Plus size={15} /> Buat Akun &amp; Aktifkan
                </button>
              </form>
            )}

            <div className="admin-order-toolbar">
              <div
                className="admin-order-filter-pills"
                role="group"
                aria-label="Filter status order dan akun"
              >
                <button
                  type="button"
                  className={`admin-filter-chip ${orderStatusFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setOrderStatusFilter('all')}
                >
                  Semua ({unifiedFilterCounts.all})
                </button>
                <button
                  type="button"
                  className={`admin-filter-chip is-pending ${orderStatusFilter === 'pending' ? 'active' : ''}`}
                  onClick={() => setOrderStatusFilter('pending')}
                >
                  Menunggu ({unifiedFilterCounts.pending})
                </button>
                <button
                  type="button"
                  className={`admin-filter-chip is-approved ${orderStatusFilter === 'approved' ? 'active' : ''}`}
                  onClick={() => setOrderStatusFilter('approved')}
                >
                  Aktif ({unifiedFilterCounts.active})
                </button>
                {unifiedFilterCounts.rejected > 0 && (
                  <button
                    type="button"
                    className={`admin-filter-chip is-rejected ${orderStatusFilter === 'rejected' ? 'active' : ''}`}
                    onClick={() => setOrderStatusFilter('rejected')}
                  >
                    Ditolak ({unifiedFilterCounts.rejected})
                  </button>
                )}
              </div>

              <label className="admin-compact-search">
                <Search size={15} />
                <input
                  type="search"
                  placeholder="Cari nama, email, WA, paket, atau ID…"
                  aria-label="Cari order dan akun member"
                  value={orderSearchQuery}
                  onChange={e => setOrderSearchQuery(e.target.value)}
                />
              </label>
            </div>

            {unifiedOrderUserRows.length === 0 ? (
              <div className="admin-empty-box">
                <p>Tidak ada data order atau akun yang cocok dengan filter saat ini.</p>
              </div>
            ) : (
              <div className="admin-unified-table-wrap">
                <table
                  className="admin-unified-table"
                  data-testid="admin-unified-row-table"
                >
                  <thead>
                    <tr>
                      <th>Peserta</th>
                      <th>Paket</th>
                      <th>Status</th>
                      <th>Kuota</th>
                      <th className="col-actions">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {unifiedOrderUserRows.map(row => {
                      const ord = row.order;
                      const u = row.user;
                      const badgeText =
                        row.status === 'pending'
                          ? 'Menunggu'
                          : row.status === 'approved'
                            ? 'Disetujui'
                            : row.status === 'rejected'
                              ? 'Ditolak'
                              : row.status === 'admin'
                                ? 'Admin'
                                : row.status === 'active'
                                  ? 'Aktif'
                                  : 'Nonaktif';
                      const badgeTone =
                        row.status === 'pending'
                          ? 'gold-pill'
                          : row.status === 'rejected' || row.status === 'disabled'
                            ? 'pg-fail'
                            : 'pg-pass';

                      return (
                        <tr
                          key={row.rowKey}
                          className={`admin-u-row is-${row.status}`}
                        >
                          <td data-label="Peserta">
                            <div className="admin-u-identity">
                              <strong>{row.name}</strong>
                              <small>{row.email}</small>
                              <small className="tabular-num">
                                WA: {row.whatsapp || '—'}
                                {ord ? ` · ${ord.id}` : ''}
                              </small>
                            </div>
                          </td>
                          <td data-label="Paket">
                            <div className="admin-u-package">
                              <span>
                                {row.packageTitle}
                                {row.ownedPackageCount > 1 && (
                                  <small className="admin-u-pkg-count">
                                    {' '}
                                    (+{row.ownedPackageCount - 1} paket lain)
                                  </small>
                                )}
                              </span>
                              {row.amount !== null && (
                                <strong className="tabular-num">
                                  {formatRupiah(row.amount)}
                                </strong>
                              )}
                            </div>
                          </td>
                          <td data-label="Status">
                            <span className={`pill ${badgeTone}`}>
                              {badgeText}
                            </span>
                          </td>
                          <td data-label="Perangkat">
                            {u ? (
                              u.role === 'admin' || u.deviceUnlimited ? (
                                <span className="admin-u-device-unlimited">
                                  Bebas
                                </span>
                              ) : (
                                <span className="admin-u-device tabular-num">
                                  {u.deviceSwitchCount ?? 0}/{u.deviceSwitchLimit ?? 3}x
                                </span>
                              )
                            ) : (
                              <span className="admin-code-placeholder">—</span>
                            )}
                          </td>
                          <td data-label="Aksi" className="col-actions">
                            <div className="admin-u-actions">
                              {ord &&
                                (ord.status === 'pending' ||
                                  ord.status === 'rejected') && (
                                <button
                                  type="button"
                                  className="btn small admin-approve-btn"
                                  onClick={() => {
                                    setPendingConfirm(null);
                                    handleApproveOrder(ord.id);
                                  }}
                                >
                                  <Check size={13} /> Setujui
                                </button>
                              )}

                              {ord &&
                                ord.status === 'pending' &&
                                (pendingConfirm?.type === 'reject_order' &&
                                pendingConfirm.id === ord.id ? (
                                  <div className="admin-inline-confirm">
                                    <button
                                      type="button"
                                      className="btn small admin-danger-confirm-btn"
                                      onClick={() => {
                                        setPendingConfirm(null);
                                        handleRejectOrder(ord.id);
                                      }}
                                    >
                                      Yakin
                                    </button>
                                    <button
                                      type="button"
                                      className="btn ghost small"
                                      onClick={() => setPendingConfirm(null)}
                                    >
                                      Batal
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    className="btn secondary small admin-reject-btn"
                                    onClick={() =>
                                      setPendingConfirm({
                                        type: 'reject_order',
                                        id: ord.id
                                      })
                                    }
                                  >
                                    <XCircle size={13} /> Tolak
                                  </button>
                                ))}

                              {(row.status === 'approved' ||
                                row.status === 'active' ||
                                row.status === 'admin') && (
                                  <a
                                    href={buildCustomerGoogleApprovalWaUrl({
                                      customerName: row.name,
                                      customerEmail: row.email,
                                      customerWhatsapp: row.whatsapp || '081234567890',
                                      packageTitle: row.packageTitle
                                    })}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn wa-confirm-btn small admin-wa-btn"
                                    title="Kirim WA Customer"
                                    data-testid={
                                      ord ? `wa-order-customer-${ord.id}` : undefined
                                    }
                                  >
                                    <MessageCircle size={13} /> WA
                                  </a>
                                )}

                              {u && u.role !== 'admin' && (
                                <>
                                  <button
                                    type="button"
                                    className="btn secondary small"
                                    title="Reset perangkat aktif & kuota pindah (0/3)"
                                    data-testid={`admin-reset-device-${u.id}`}
                                    onClick={() => {
                                      if (useRemoteAdminApi) {
                                        void task(async () => {
                                          await api('admin_reset_device', {
                                            user_id: u.id
                                          });
                                          await syncOrdersAndUsers(true);
                                          setNote(
                                            `Perangkat aktif & kuota pindah perangkat ${u.name} berhasil direset (0/3).`
                                          );
                                        });
                                        return;
                                      }
                                      const res = resetUserDeviceQuota(u.id);
                                      setManagedUsers(res.users);
                                      setNote(
                                        `Perangkat aktif & kuota pindah perangkat ${res.user.name} berhasil direset (0/3).`
                                      );
                                    }}
                                  >
                                    <Smartphone size={12} /> Reset
                                  </button>

                                  <button
                                    type="button"
                                    className="btn secondary small"
                                    onClick={() => {
                                      if (useRemoteAdminApi) {
                                        void task(async () => {
                                          await api('admin_access', {
                                            user_id: u.id,
                                            enabled: !u.enabled
                                          });
                                          await syncOrdersAndUsers(true);
                                          setNote(
                                            `Status akun ${u.name} diubah menjadi ${!u.enabled ? 'Aktif' : 'Nonaktif'}.`
                                          );
                                        });
                                        return;
                                      }
                                      setManagedUsers(
                                        toggleManagedUserEnabled(u.id, !u.enabled)
                                      );
                                      setNote(
                                        `Status akun ${u.name} diubah menjadi ${!u.enabled ? 'Aktif' : 'Nonaktif'}.`
                                      );
                                    }}
                                  >
                                    {u.enabled ? 'Nonaktif' : 'Aktifkan'}
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}

      {tab === 'members' && (
        <AdminMembersPanel
          users={managedUsers}
          salesPackages={salesPackages}
          busy={busy}
          onToggleEnabled={handleToggleMemberEnabled}
          onResetDevice={handleResetMemberDevice}
        />
      )}

      {/* TAB CHATBOX REALTIME ADMIN <-> MEMBER */}
      {tab === 'chat' && (
        <AdminChatInbox
          adminName="Admin"
          hasServerSession={useRemoteAdminApi}
          onUnreadChange={count => setChatUnreadCount(count)}
        />
      )}

      {tab === 'qris_settings' && (
        <AdminQrisSettingsPanel
          promoForm={promoForm}
          salesPackages={salesPackages}
          dirty={dirtyCatalogInfo.count > 0}
          saving={publicSyncState === 'syncing'}
          onChangePromo={patch => setPromoForm(prev => ({ ...prev, ...patch }))}
          onUploadGlobalQris={handleUploadGlobalQrisFile}
          onResetGlobalQris={() =>
            handleSaveGlobalQris({ ...promoForm, qrisImageUrl: '' })
          }
          onSaveQris={() => handleSaveGlobalQris()}
          onPreviewQris={onPreviewQris}
          onSelectPackageForQris={pkgId => {
            setExpandedSalesPkgId(pkgId);
            selectAdminTab('sales_packages');
          }}
        />
      )}

      {tab === 'system_health' && (
        <AdminSystemHealthPanel
          useRemoteAdminApi={useRemoteAdminApi}
          supabaseConfigured={configured}
          publicSyncState={publicSyncState}
          publicSyncError={publicSyncError}
          lastPublicSyncAt={lastPublicSyncAt}
          entitlementsSyncStatus={entitlementsSyncStatus}
          entitlementsSyncMessage={entitlementsSyncMessage}
          ordersSyncWarning={ordersSyncWarning}
          packageCount={salesPackages.length}
          questionCount={rows.length}
          memberCount={managedUsers.length}
          pendingOrdersCount={pendingOrdersCount}
          busy={busy}
          onRetryPublicSync={handleRetryPublicCatalogSync}
          onRefreshOrders={() => void syncOrdersAndUsers(false, true)}
          onReloadEntitlements={() => void loadServerPackageEntitlements()}
        />
      )}

      {/* TAB 2: KELOLA PAKET & QRIS */}
      {tab === 'sales_packages' && (
        <section className="question-card admin-section-card admin-pricing-card">
          <div className="admin-section-header-bar">
            <div>
              <h2>
                Paket &amp; QRIS{' '}
                <span className="admin-cat-pill" data-admin-cat="sales">
                  {salesPackages.length} Paket
                </span>
              </h2>
              <p>
                Klik <strong>Kelola</strong> buat edit satu per satu, atur urutan tampil, duplikat, atau hapus paket dengan cepat.
              </p>
            </div>
            <div className="admin-toolbar" style={{ margin: 0 }}>
              <button
                type="button"
                className="btn small admin-cat-btn"
                data-admin-cat="sales"
                onClick={() => setShowNewSalesPkgForm(prev => !prev)}
                data-testid="toggle-new-sales-package"
              >
                {showNewSalesPkgForm ? (
                  <>
                    <X size={14} /> Tutup Form
                  </>
                ) : (
                  <>
                    <Plus size={14} /> Tambah Paket Baru
                  </>
                )}
              </button>
              <button
                type="button"
                className="btn secondary small"
                onClick={() => {
                  const resetPkgs = saveSalesPackages(
                    DEFAULT_SALES_PACKAGES_2027
                  );
                  const resetPromo = savePromoConfig(DEFAULT_PROMO_CONFIG_2027);
                  setSalesPackages(resetPkgs);
                  setPromoForm(resetPromo);
                  onSalesPackagesUpdated?.(resetPkgs);
                  onPromoUpdated?.(resetPromo);
                  void syncCatalogToPublicServer(
                    resetPkgs,
                    resetPromo,
                    'Paket penjualan & QRIS dikembalikan ke standar awal & disinkronkan realtime ke publik.'
                  );
                  if (useRemoteAdminApi) {
                    void syncPackageEntitlementsToServer(
                      resetPkgs,
                      'Paket penjualan & QRIS dikembalikan ke standar awal.'
                    );
                  }
                }}
              >
                <RotateCcw size={14} /> Reset Default
              </button>
            </div>
          </div>

          {publicSyncState === 'syncing' && (
            <div className="notice" role="status" style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock3 size={16} />
              <span>Menyinkronkan perubahan ke katalog publik realtime…</span>
            </div>
          )}

          {publicSyncState === 'synced' && (
            <div className="notice success" role="status" style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldCheck size={16} />
              <span>Katalog publik realtime tersinkron. Tab publik terbuka otomatis ikut diperbarui.</span>
            </div>
          )}

          {useRemoteAdminApi && entitlementsSyncStatus === 'synced' && (
            <div
              className="notice success"
              role="status"
              style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}
            >
              <ShieldCheck size={16} />
              <span>
                Hak akses paket terhubung dinamis ke database server. Setiap
                penambahan paket atau perubahan centang modul langsung aktif
                tanpa perlu push SQL.
              </span>
            </div>
          )}

          {entitlementsSyncMessage && (
            <div
              className="notice"
              role="status"
              style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}
            >
              <ShieldAlert size={16} />
              <span>{entitlementsSyncMessage}</span>
            </div>
          )}

          {showNewSalesPkgForm && (
            <div
              className="admin-pkg-editor-box"
              style={{ marginBottom: 18, borderColor: 'var(--navy, #0f2942)' }}
              data-testid="new-sales-package-form"
            >
              <div className="admin-pkg-editor-head">
                <span className="pill dark">PAKET BARU</span>
                <strong>Tambah Paket Baru</strong>
              </div>
              <div className="form-grid">
                <label>
                  Judul Paket
                  <input
                    placeholder="Contoh: Paket SKB Khusus Bidan 2027"
                    value={newSalesPkgDraft.title}
                    onChange={e => {
                      const title = e.target.value;
                      setNewSalesPkgDraft(prev => ({
                        ...prev,
                        title,
                        id: slugifySalesPackageId(title)
                      }));
                    }}
                  />
                </label>
                <label>
                  ID Paket (otomatis, huruf kecil)
                  <input
                    placeholder="paket-skb-bidan-2027"
                    value={newSalesPkgDraft.id}
                    onChange={e =>
                      setNewSalesPkgDraft(prev => ({
                        ...prev,
                        id: slugifySalesPackageId(e.target.value)
                      }))
                    }
                  />
                </label>
              </div>
              <div className="form-grid">
                <label>
                  Jalur Bank Soal
                  <select
                    value={newSalesPkgDraft.track}
                    onChange={e =>
                      setNewSalesPkgDraft(prev => ({
                        ...prev,
                        track: e.target.value as QuestionDomainId
                      }))
                    }
                  >
                    {QUESTION_DOMAINS.map(d => (
                      <option key={d.id} value={d.id}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Badge Singkat
                  <input
                    placeholder="Contoh: SKB Bidan"
                    value={newSalesPkgDraft.badge}
                    onChange={e =>
                      setNewSalesPkgDraft(prev => ({
                        ...prev,
                        badge: e.target.value
                      }))
                    }
                  />
                </label>
              </div>
              <div className="form-grid">
                <label>
                  Harga Normal (Rp)
                  <input
                    type="number"
                    min={1000}
                    step={1000}
                    value={newSalesPkgDraft.originalPrice}
                    onChange={e =>
                      setNewSalesPkgDraft(prev => ({
                        ...prev,
                        originalPrice: Number(e.target.value)
                      }))
                    }
                  />
                </label>
                <label>
                  Harga Promo (Rp)
                  <input
                    type="number"
                    min={1000}
                    step={1000}
                    value={newSalesPkgDraft.discountPrice}
                    onChange={e =>
                      setNewSalesPkgDraft(prev => ({
                        ...prev,
                        discountPrice: Number(e.target.value)
                      }))
                    }
                  />
                </label>
              </div>
              <label>
                Deskripsi Singkat
                <input
                  placeholder="Contoh: Latihan & tryout fokus Bidan sesuai kisi-kisi terbaru"
                  value={newSalesPkgDraft.subtitle}
                  onChange={e =>
                    setNewSalesPkgDraft(prev => ({
                      ...prev,
                      subtitle: e.target.value
                    }))
                  }
                />
              </label>
              <label>
                Cocok Untuk Formasi
                <input
                  placeholder="Contoh: Bidan Ahli Pertama · Bidan Terampil"
                  value={newSalesPkgDraft.targetFields}
                  onChange={e =>
                    setNewSalesPkgDraft(prev => ({
                      ...prev,
                      targetFields: e.target.value
                    }))
                  }
                />
              </label>
              <div className="admin-toolbar" style={{ marginTop: 10 }}>
                <button
                  type="button"
                  className="btn small"
                  onClick={handleCreateSalesPackage}
                  disabled={savingEntitlements}
                  data-testid="submit-new-sales-package"
                >
                  <Save size={14} /> Buat &amp; Aktifkan Paket
                </button>
                <button
                  type="button"
                  className="btn secondary small"
                  onClick={() => setShowNewSalesPkgForm(false)}
                >
                  Batal
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSavePackagesAndPromo} className="package-form">
            {(() => {
              const fleet = summarizeFleetHealth(
                salesPackages,
                PACKAGES_2027,
                (pkg, domain, dbTrack) =>
                  getOrderedPracticeQuestions(pkg.id, {
                    shuffle: false,
                    bankTrackId: dbTrack,
                    domainId: domain
                  }).length
              );
              const needsAction = fleet.needsSync + fleet.conflict;
              return (
                <div
                  className={`admin-pkg-smart-banner${needsAction > 0 ? ' has-alert' : ' is-healthy'}`}
                  data-testid="admin-pkg-smart-banner"
                >
                  <div className="admin-pkg-smart-banner-copy">
                    <div className="admin-pkg-smart-banner-title">
                      <Sparkles size={15} aria-hidden="true" />
                      <strong>Otomasi Sinkronisasi Bank Soal {fleet.total} Paket</strong>
                    </div>
                    <p>
                      {needsAction === 0
                        ? `Semua ${fleet.synced} paket sudah sinkron dengan modul, regulasi, dan 6 bidang bank soal.`
                        : `${fleet.synced} sinkron · ${fleet.needsSync} perlu diselaraskan · ${fleet.conflict} konflik lintas bidang.`}
                    </p>
                  </div>
                  <div className="admin-pkg-smart-banner-actions">
                    <button
                      type="button"
                      className="btn small admin-pkg-smart-align-all"
                      data-testid="admin-smart-align-all-pkgs"
                      onClick={() => {
                        const result = smartAlignAllPackages(salesPackages);
                        if (result.changedCount === 0) {
                          setPkgSmartNotice(
                            'Semua paket sudah selaras dengan rekomendasi 6 bidang.'
                          );
                          return;
                        }
                        setSalesPackages(result.nextPackages);
                        setPkgSmartNotice(
                          `${result.changedCount} paket diselaraskan otomatis. Klik "Simpan Perubahan" untuk menerapkan ke publik & member.`
                        );
                      }}
                    >
                      <RefreshCw size={13} aria-hidden="true" /> Selaraskan Otomatis {fleet.total} Paket
                    </button>
                  </div>
                  {pkgSmartNotice && (
                    <div className="admin-pkg-smart-notice" role="status">
                      {pkgSmartNotice}
                    </div>
                  )}
                </div>
              );
            })()}
            <div className="admin-accordion-list">
              {salesPackages.map((sp, idx) => {
                const isOpen = expandedSalesPkgId === sp.id;
                const isDirty =
                  storedSalesSnapshot.get(sp.id) !== adminPkgEditorDigest(sp);
                const promoOn = getAdminPromoEnabled(sp);
                const promoValid = isPackagePromoActive(sp);
                return (
                <div
                  className={`admin-pkg-editor-box admin-accordion-card${isOpen ? ' is-open' : ''}${isDirty ? ' is-dirty' : ''}`}
                  key={sp.id}
                  data-testid={`admin-sales-pkg-card-${sp.id}`}
                >
                  <div className="admin-accordion-head">
                    <button
                      type="button"
                      className="admin-accordion-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`admin-pkg-panel-${sp.id}`}
                      data-testid={`admin-toggle-pkg-${sp.id}`}
                      onClick={() =>
                        setExpandedSalesPkgId(prev => (prev === sp.id ? null : sp.id))
                      }
                    >
                      <span className="admin-accordion-index tabular-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="admin-accordion-summary">
                        <strong>
                          {sp.title}
                          {isDirty && (
                            <span className="admin-dirty-pill">Belum disimpan</span>
                          )}
                        </strong>
                        <span className="admin-accordion-meta">
                          {sp.packageCode || sp.id} · {sp.badge}
                        </span>
                      </div>
                      <span className="admin-accordion-price tabular-num">
                        {formatRupiahDot(promoOn ? sp.discountPrice : sp.originalPrice)}
                      </span>
                      <span className="admin-accordion-action-label">
                        {isOpen ? 'Tutup' : 'Kelola'}
                        <ChevronDown
                          size={15}
                          className={`admin-accordion-chevron${isOpen ? ' is-open' : ''}`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                    <div className="admin-pkg-quick-tools">
                      <button
                        type="button"
                        className="admin-accordion-icon-tool"
                        aria-label={`Naikkan urutan ${sp.title}`}
                        title="Naikkan urutan"
                        disabled={idx === 0}
                        onClick={() => handleMoveSalesPackage(sp.id, -1)}
                      >
                        <ArrowUp size={13} />
                      </button>
                      <button
                        type="button"
                        className="admin-accordion-icon-tool"
                        aria-label={`Turunkan urutan ${sp.title}`}
                        title="Turunkan urutan"
                        disabled={idx === salesPackages.length - 1}
                        onClick={() => handleMoveSalesPackage(sp.id, 1)}
                      >
                        <ArrowDown size={13} />
                      </button>
                      <button
                        type="button"
                        className="admin-accordion-icon-tool"
                        aria-label={`Duplikat paket ${sp.title}`}
                        title="Duplikat paket"
                        data-testid={`admin-duplicate-pkg-${sp.id}`}
                        onClick={() => handleDuplicateSalesPackage(sp.id)}
                      >
                        <CopyPlus size={13} />
                      </button>
                      {salesPackages.length > 1 && (
                        pendingConfirm?.type === 'delete_sales_package' &&
                        pendingConfirm.id === sp.id ? (
                          <div className="admin-accordion-inline-delete">
                            <button
                              type="button"
                              className="btn danger small"
                              data-testid={`admin-confirm-delete-pkg-${sp.id}`}
                              onClick={() =>
                                void handleConfirmDeleteSalesPackage(sp.id)
                              }
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              className="btn secondary small"
                              onClick={() => setPendingConfirm(null)}
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="admin-accordion-icon-delete"
                            aria-label={`Hapus paket ${sp.title}`}
                            title="Hapus paket"
                            data-testid={`admin-delete-pkg-${sp.id}`}
                            onClick={() =>
                              setPendingConfirm({
                                type: 'delete_sales_package',
                                id: sp.id
                              })
                            }
                          >
                            <Trash2 size={14} />
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {isOpen && (
                  <div
                    id={`admin-pkg-panel-${sp.id}`}
                    className="admin-accordion-body"
                  >

                  <label>
                    Judul Paket
                    <input
                      required
                      aria-label={`Judul Paket ${idx + 1}`}
                      value={sp.title}
                      onChange={e =>
                        setSalesPackages(prev =>
                          prev.map(item =>
                            item.id === sp.id
                              ? { ...item, title: e.target.value }
                              : item
                          )
                        )
                      }
                    />
                  </label>

                  <label>
                    Badge Paket
                    <input
                      required
                      aria-label={`Badge Paket ${idx + 1}`}
                      value={sp.badge}
                      onChange={e =>
                        setSalesPackages(prev =>
                          prev.map(item =>
                            item.id === sp.id
                              ? { ...item, badge: e.target.value }
                              : item
                          )
                        )
                      }
                    />
                  </label>

                  <label>
                    Sasaran Bidang Formasi
                    <input
                      required
                      aria-label={`Sasaran Bidang Paket ${idx + 1}`}
                      value={sp.targetFields}
                      onChange={e =>
                        setSalesPackages(prev =>
                          prev.map(item =>
                            item.id === sp.id
                              ? { ...item, targetFields: e.target.value }
                              : item
                          )
                        )
                      }
                    />
                  </label>

                  <label>
                    Deskripsi Paket
                    <textarea
                      rows={2}
                      required
                      aria-label={`Deskripsi Paket ${idx + 1}`}
                      value={sp.subtitle}
                      onChange={e =>
                        setSalesPackages(prev =>
                          prev.map(item =>
                            item.id === sp.id
                              ? {
                                  ...item,
                                  subtitle: e.target.value,
                                  cardSummary: e.target.value
                                }
                              : item
                          )
                        )
                      }
                    />
                  </label>

                  <div className="admin-promo-panel">
                    <div className="admin-promo-toggle-row">
                      <label className="admin-promo-checkbox-label">
                        <input
                          type="checkbox"
                          checked={promoOn}
                          data-testid={`admin-promo-toggle-${sp.id}`}
                          aria-label={`Gunakan Harga Promo untuk ${sp.title}`}
                          onChange={e => {
                            const checked = e.target.checked;
                            setSalesPackages(prev =>
                              prev.map(item => {
                                if (item.id !== sp.id) return item;
                                if (!checked) {
                                  return {
                                    ...item,
                                    promoEnabled: false,
                                    discountPrice: item.originalPrice,
                                    promoPrice: item.originalPrice
                                  };
                                }
                                const currentOrig = Math.max(1000, Number(item.originalPrice) || 1000);
                                const suggestedPromo =
                                  item.discountPrice > 0 && item.discountPrice < currentOrig
                                    ? item.discountPrice
                                    : Math.max(1000, Math.round((currentOrig * 0.6) / 1000) * 1000);
                                return {
                                  ...item,
                                  promoEnabled: true,
                                  discountPrice: suggestedPromo,
                                  promoPrice: suggestedPromo
                                };
                              })
                            );
                          }}
                        />
                        <span>Gunakan Harga Promo</span>
                      </label>
                      {promoOn && promoValid ? (
                        <span
                          className="admin-promo-live-badge tabular-nums"
                          data-testid={`admin-promo-preview-${sp.id}`}
                        >
                          Hemat {Math.round(((sp.originalPrice - sp.discountPrice) / sp.originalPrice) * 100)}% · Potongan{' '}
                          {formatRupiahDot(sp.originalPrice - sp.discountPrice)}
                        </span>
                      ) : (
                        <span className={`admin-promo-status-chip${promoOn ? ' is-warn' : ''}`}>
                          {promoOn ? 'Perlu penyesuaian harga' : 'Harga normal'}
                        </span>
                      )}
                    </div>

                    <div className="form-grid admin-price-grid">
                      <label>
                        <span>Harga Normal</span>
                        <AdminCurrencyInput
                          required
                          value={sp.originalPrice}
                          ariaLabel={`Harga Normal Paket ${idx + 1}`}
                          testId={`admin-original-price-${sp.id}`}
                          placeholder="129.000"
                          error={sp.originalPrice > 0 && sp.originalPrice < 1000 ? 'Harga normal minimal Rp.1.000.' : undefined}
                          onChange={nextVal =>
                            setSalesPackages(prev =>
                              prev.map(item =>
                                item.id === sp.id
                                  ? {
                                      ...item,
                                      originalPrice: nextVal,
                                      ...(!getAdminPromoEnabled(item)
                                        ? { discountPrice: nextVal, promoPrice: nextVal }
                                        : {})
                                    }
                                  : item
                              )
                            )
                          }
                        />
                      </label>

                      <label>
                        <span>Harga Promo</span>
                        <AdminCurrencyInput
                          required={promoOn}
                          disabled={!promoOn}
                          value={promoOn ? sp.discountPrice : sp.originalPrice}
                          ariaLabel={`Harga Promo Paket ${idx + 1}`}
                          testId={`admin-discount-price-${sp.id}`}
                          placeholder="49.000"
                          hint={
                            !promoOn
                              ? 'Promo nonaktif — publik menampilkan Harga Normal'
                              : undefined
                          }
                          error={
                            promoOn && sp.discountPrice > 0 && sp.discountPrice < 1000
                              ? 'Harga promo minimal Rp.1.000.'
                              : promoOn && sp.originalPrice > 0 && sp.discountPrice >= sp.originalPrice
                                ? `Harga promo harus di bawah ${formatRupiahDot(sp.originalPrice)}.`
                                : undefined
                          }
                          onChange={nextVal =>
                            setSalesPackages(prev =>
                              prev.map(item =>
                                item.id === sp.id
                                  ? {
                                      ...item,
                                      discountPrice: nextVal,
                                      promoPrice: nextVal
                                    }
                                  : item
                              )
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <label>
                    Daftar Fitur Paket (1 baris = 1 keunggulan)
                    <textarea
                      rows={3}
                      aria-label={`Fitur Paket ${idx + 1}`}
                      value={sp.features.join('\n')}
                      onChange={e =>
                        setSalesPackages(prev =>
                          prev.map(item =>
                            item.id === sp.id
                              ? {
                                  ...item,
                                  features: e.target.value
                                    .split('\n')
                                    .map(x => x.trim())
                                    .filter(Boolean)
                                }
                              : item
                          )
                        )
                      }
                    />
                  </label>

                  {(() => {
                    const activeDomain = resolvePackageDomainId(sp);
                    const activeTrack = toDbTrackId(activeDomain);
                    const latihanCount = getOrderedPracticeQuestions(sp.id, {
                      shuffle: false,
                      bankTrackId: activeTrack,
                      domainId: activeDomain
                    }).length;
                    const health = auditPackageBankHealth(
                      sp,
                      PACKAGES_2027,
                      latihanCount
                    );
                    const selectedIds = new Set(sp.examPackageIds || []);
                    const viewMode = pkgModuleFilterByPkg[sp.id] || 'recommended';
                    const sortedGroups = [...EXAM_MODULE_GROUPS].sort((a, b) => {
                      const am =
                        a.domainHint === activeDomain ||
                        (!a.domainHint && a.trackHint === activeTrack)
                          ? 0
                          : 1;
                      const bm =
                        b.domainHint === activeDomain ||
                        (!b.domainHint && b.trackHint === activeTrack)
                          ? 0
                          : 1;
                      return am - bm;
                    });
                    const visibleGroups =
                      viewMode === 'recommended'
                        ? sortedGroups.filter(group => {
                            const isOwn =
                              group.domainHint === activeDomain ||
                              (!group.domainHint && group.trackHint === activeTrack);
                            const hasSelected = group.moduleIds.some(mid =>
                              selectedIds.has(mid)
                            );
                            return isOwn || hasSelected;
                          })
                        : sortedGroups;

                    return (
                      <div className="admin-pkg-bank-config">
                        <div className="admin-pkg-bank-head">
                          <strong>Kategori Bank Soal &amp; Hak Akses Bidang</strong>
                          <div className="admin-pkg-health-chips">
                            <span
                              className={`admin-pkg-health-pill is-${health.status}`}
                              data-testid={`pkg-health-pill-${sp.id}`}
                            >
                              {health.status === 'synced' && <CheckCircle2 size={12} aria-hidden="true" />}
                              {health.status === 'conflict' && <ShieldAlert size={12} aria-hidden="true" />}
                              {health.status === 'needs_sync' && <Clock3 size={12} aria-hidden="true" />}
                              {health.summaryLabel}
                            </span>
                            <span className="admin-pkg-bank-meta">
                              {health.latihanCount} latihan · {health.totalTryoutQuestions} soal tryout · {health.activeCount}/{health.recommendedCount} rekomendasi
                            </span>
                          </div>
                        </div>

                        <div className="admin-pkg-bank-row">
                          <label>
                            Kategori Bank Soal (Bidang)
                            <select
                              aria-label={`Kategori Bank Soal Paket ${idx + 1}`}
                              data-testid={`pkg-bank-track-${sp.id}`}
                              value={activeDomain}
                              onChange={e => {
                                const nextDomain = e.target.value as QuestionDomainId;
                                const nextDbTrack = toDbTrackId(nextDomain);
                                const nextTrackType = domainIdToTrackType(nextDomain);
                                setSalesPackages(prev =>
                                  prev.map(item =>
                                    item.id === sp.id
                                      ? {
                                          ...item,
                                          bankTrackId: nextDbTrack,
                                          demoTrackId: nextDbTrack,
                                          trackType: nextTrackType,
                                          regulationLabel:
                                            DOMAIN_DEFAULT_REGULATION[nextDomain]
                                        }
                                      : item
                                  )
                                );
                              }}
                            >
                              {QUESTION_DOMAINS.map(d => (
                                <option key={d.id} value={d.id}>
                                  {d.label}
                                </option>
                              ))}
                            </select>
                          </label>
                          <div className="admin-pkg-smart-actions">
                            <button
                              type="button"
                              className="btn secondary small admin-pkg-sync-btn"
                              data-testid={`pkg-apply-rec-${sp.id}`}
                              onClick={() => {
                                setSalesPackages(prev =>
                                  prev.map(item =>
                                    item.id === sp.id
                                      ? buildSmartAlignedPackage(item)
                                      : item
                                  )
                                );
                                setPkgSmartNotice(
                                  `Paket "${sp.title}" diselaraskan ke ${health.recommendedCount} modul standar ${health.domainLabel}.`
                                );
                              }}
                            >
                              <Sparkles size={13} aria-hidden="true" /> Terapkan Rekomendasi Bidang
                            </button>
                            {health.crossConflictIds.length > 0 && (
                              <button
                                type="button"
                                className="btn danger small admin-pkg-sync-btn"
                                data-testid={`pkg-clear-conflict-${sp.id}`}
                                onClick={() =>
                                  setSalesPackages(prev =>
                                    prev.map(item =>
                                      item.id === sp.id
                                        ? {
                                            ...item,
                                            examPackageIds: removeCrossDomainModules(
                                              activeDomain,
                                              item.examPackageIds || []
                                            )
                                          }
                                        : item
                                    )
                                  )
                                }
                              >
                                <XCircle size={13} aria-hidden="true" /> Hapus Lintas Bidang ({health.crossConflictIds.length})
                              </button>
                            )}
                          </div>
                        </div>

                        <label>
                          Label Regulasi &amp; Format CAT 2027
                          <input
                            aria-label={`Regulasi Paket ${idx + 1}`}
                            value={
                              sp.regulationLabel ||
                              DOMAIN_DEFAULT_REGULATION[activeDomain]
                            }
                            onChange={e =>
                              setSalesPackages(prev =>
                                prev.map(item =>
                                  item.id === sp.id
                                    ? { ...item, regulationLabel: e.target.value }
                                    : item
                                )
                              )
                            }
                          />
                        </label>

                        {health.crossConflictIds.length > 0 && (
                          <div
                            className="admin-pkg-cross-warning"
                            role="status"
                          >
                            Ada {health.crossConflictIds.length} modul lintas bidang (CPNS/Kedinasan vs PPPK/UKOM) yang masih
                            tercentang. Klik &ldquo;Hapus Lintas Bidang&rdquo; atau &ldquo;Terapkan Rekomendasi Bidang&rdquo;
                            agar akses member tetap ketat sesuai bidang.
                          </div>
                        )}

                        <div
                          className="admin-pkg-modules-wrap"
                          data-testid={`pkg-modules-group-${sp.id}`}
                        >
                          <div className="admin-pkg-modules-bar">
                            <span className="admin-pkg-modules-label">
                              Modul Tryout &amp; Latihan ({health.activeCount} aktif)
                            </span>
                            <div
                              className="admin-pkg-view-toggle"
                              role="group"
                              aria-label="Filter grup modul"
                            >
                              <button
                                type="button"
                                className={`admin-pkg-view-btn${viewMode === 'recommended' ? ' is-active' : ''}`}
                                data-testid={`pkg-filter-rec-${sp.id}`}
                                onClick={() =>
                                  setPkgModuleFilterByPkg(prev => ({
                                    ...prev,
                                    [sp.id]: 'recommended'
                                  }))
                                }
                              >
                                Hanya Sesuai Bidang
                              </button>
                              <button
                                type="button"
                                className={`admin-pkg-view-btn${viewMode === 'all' ? ' is-active' : ''}`}
                                data-testid={`pkg-filter-all-${sp.id}`}
                                onClick={() =>
                                  setPkgModuleFilterByPkg(prev => ({
                                    ...prev,
                                    [sp.id]: 'all'
                                  }))
                                }
                              >
                                Semua Grup ({sortedGroups.length})
                              </button>
                            </div>
                          </div>

                          <div className="admin-pkg-modules-groups">
                            {visibleGroups.map(group => {
                              const groupMods = group.moduleIds
                                .map(mid => PACKAGES_2027.find(m => m.id === mid))
                                .filter(
                                  (m): m is (typeof PACKAGES_2027)[number] =>
                                    Boolean(m)
                                );
                              if (groupMods.length === 0) return null;
                              const isOwnTrack =
                                group.domainHint === activeDomain ||
                                (!group.domainHint && group.trackHint === activeTrack);
                              const validIds = groupMods.map(m => m.id);
                              const checkedInGroup = validIds.filter(mid =>
                                selectedIds.has(mid)
                              ).length;
                              const allCheckedInGroup = checkedInGroup === validIds.length;
                              return (
                                <div
                                  key={group.key}
                                  className={`admin-pkg-mod-group${isOwnTrack ? ' is-match' : ''}`}
                                >
                                  <div className="admin-pkg-mod-group-title">
                                    <span className="admin-pkg-mod-group-heading">
                                      <span>{group.label}</span>
                                      {isOwnTrack && (
                                        <span className="admin-pkg-mod-match-tag">
                                          Sesuai Bidang
                                        </span>
                                      )}
                                      <span className="admin-pkg-mod-count-tag tabular-num">
                                        {checkedInGroup}/{validIds.length}
                                      </span>
                                    </span>
                                    <button
                                      type="button"
                                      className="admin-pkg-group-toggle-btn"
                                      data-testid={`pkg-group-toggle-${sp.id}-${group.key}`}
                                      onClick={() =>
                                        setSalesPackages(prev =>
                                          prev.map(item =>
                                            item.id === sp.id
                                              ? {
                                                  ...item,
                                                  examPackageIds: toggleModuleGroupIds(
                                                    item.examPackageIds || [],
                                                    validIds,
                                                    allCheckedInGroup ? 'remove' : 'add'
                                                  )
                                                }
                                              : item
                                          )
                                        )
                                      }
                                    >
                                      {allCheckedInGroup ? 'Kosongkan' : 'Pilih Grup'}
                                    </button>
                                  </div>
                                  <div className="admin-pkg-mod-list">
                                    {groupMods.map(mod => {
                                      const checked = selectedIds.has(mod.id);
                                      const isConflictMod = health.crossConflictIds.includes(mod.id);
                                      return (
                                        <label
                                          key={mod.id}
                                          className={`admin-pkg-mod-check${checked ? ' is-checked' : ''}${isConflictMod ? ' is-conflict' : ''}`}
                                        >
                                          <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() =>
                                              setSalesPackages(prev =>
                                                prev.map(item => {
                                                  if (item.id !== sp.id) {
                                                    return item;
                                                  }
                                                  const next = new Set(
                                                    item.examPackageIds || []
                                                  );
                                                  if (next.has(mod.id)) {
                                                    next.delete(mod.id);
                                                  } else {
                                                    next.add(mod.id);
                                                  }
                                                  return {
                                                    ...item,
                                                    examPackageIds:
                                                      Array.from(next)
                                                  };
                                                })
                                              )
                                            }
                                          />
                                          <span className="admin-pkg-mod-text">
                                            <strong>
                                              {mod.title}
                                              {isConflictMod && (
                                                <em className="admin-pkg-conflict-badge">Lintas bidang</em>
                                              )}
                                            </strong>
                                            <small>
                                              {mod.count || 0} soal ·{' '}
                                              {Math.round(mod.duration / 60)}m ·{' '}
                                              {mod.mode === 'learn'
                                                ? 'Latihan'
                                                : 'Tryout'}
                                            </small>
                                          </span>
                                        </label>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  <label>
                    URL / Data Gambar QRIS Khusus Paket Ini
                    <input
                      placeholder="https://... atau unggah gambar QRIS di bawah"
                      aria-label={`URL QRIS Paket ${idx + 1}`}
                      value={sp.qrisImageUrl}
                      onChange={e =>
                        setSalesPackages(prev =>
                          prev.map(item =>
                            item.id === sp.id
                              ? { ...item, qrisImageUrl: e.target.value }
                              : item
                          )
                        )
                      }
                    />
                  </label>

                  <div className="admin-qris-preview-box" style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8, padding: '10px 12px', borderRadius: 12, border: '1px solid #e2e8f0', background: '#f8fafc' }}>
                    {(() => {
                      const normalizedPreview = normalizeCatalogImageUrl(sp.qrisImageUrl);
                      const validPreview = Boolean(normalizedPreview && isSafeCatalogImageUrl(normalizedPreview));
                      const wasShareLink = isGoogleDriveOrShareUrl(sp.qrisImageUrl);
                      return (
                        <>
                          {validPreview ? (
                            <img
                              key={normalizedPreview}
                              src={normalizedPreview}
                              alt={`Pratinjau QRIS ${sp.title}`}
                              referrerPolicy="no-referrer"
                              data-testid={`admin-qris-preview-${sp.id}`}
                              style={{ width: 64, height: 64, objectFit: 'contain', borderRadius: 8, background: '#fff', border: '1px solid #cbd5e1', padding: 3, flexShrink: 0 }}
                            />
                          ) : (
                            <div
                              data-testid={`admin-qris-preview-empty-${sp.id}`}
                              style={{ width: 64, height: 64, borderRadius: 8, background: '#e2e8f0', color: '#475569', display: 'grid', placeItems: 'center', flexShrink: 0 }}
                            >
                              <QrCode size={26} />
                            </div>
                          )}
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <strong style={{ display: 'block', fontSize: 13, color: '#0f172a' }}>
                              {validPreview
                                ? wasShareLink
                                  ? 'Tautan Cloud Dikonversi Otomatis'
                                  : 'Gambar QRIS Khusus Aktif'
                                : 'Menggunakan QRIS Vektor Standar'}
                            </strong>
                            <small style={{ display: 'block', fontSize: 12, color: '#64748b', marginTop: 2 }}>
                              {validPreview
                                ? wasShareLink
                                  ? 'Pastikan izin berbagi tautan diatur ke "Siapa saja yang memiliki tautan", lalu klik Simpan Paket Ini.'
                                  : 'Setelah klik Simpan Paket Ini, gambar otomatis tayang realtime di halaman publik.'
                                : 'Unggah gambar PNG/JPG/WebP/GIF/AVIF atau tempel tautan gambar HTTPS.'}
                            </small>
                          </div>
                        </>
                      );
                    })()}
                  </div>

                  <div className="admin-toolbar" style={{ marginTop: 8 }}>
                    <label className="btn secondary small">
                      <Upload size={14} /> Unggah Gambar QRIS {sp.title}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                        hidden
                        onChange={e => handlePackageQrisUpload(sp.id, e)}
                      />
                    </label>
                    {sp.qrisImageUrl && (
                      <button
                        type="button"
                        className="btn secondary small"
                        onClick={() => {
                          const updated = salesPackages.map(item =>
                            item.id === sp.id
                              ? { ...item, qrisImageUrl: '' }
                              : item
                          );
                          const saved = saveSalesPackages(updated);
                          const saveErr = getLastLocalSaveError();
                          const savedPromo = savePromoConfig(promoForm);
                          const promoErr = getLastLocalSaveError();
                          const effectivePkgs = saveErr ? updated : saved;
                          const effectivePromo = promoErr ? promoForm : savedPromo;
                          setSalesPackages(effectivePkgs);
                          setPromoForm(effectivePromo);
                          onSalesPackagesUpdated?.(effectivePkgs);
                          onPromoUpdated?.(effectivePromo);
                          if (saveErr || promoErr) {
                            onError(
                              `${saveErr || promoErr} Sistem tetap mencoba menyinkronkan ke server publik.`
                            );
                          }
                          void syncCatalogToPublicServer(
                            effectivePkgs,
                            effectivePromo,
                            `QRIS "${sp.title}" dikembalikan ke QRIS vektor standar & disinkronkan realtime ke publik.`
                          );
                        }}
                      >
                        Reset QRIS Vektor
                      </button>
                    )}
                  </div>

                  <div className="admin-single-save-bar">
                    <span className="admin-single-save-hint">
                      Perubahan pada <strong>{sp.title}</strong> bisa disimpan langsung
                      tanpa mengubah paket lain.
                    </span>
                    <button
                      type="button"
                      className={`btn small admin-cat-btn${savedSalesPkgId === sp.id ? ' is-saved' : ''}`}
                      data-admin-cat="sales"
                      data-testid={`admin-save-pkg-${sp.id}`}
                      disabled={savingEntitlements}
                      onClick={() => handleSaveSingleSalesPackage(sp.id)}
                    >
                      {savedSalesPkgId === sp.id ? (
                        <>
                          <Check size={15} /> Tersimpan
                        </>
                      ) : (
                        <>
                          <Save size={15} /> Simpan Paket Ini
                        </>
                      )}
                    </button>
                  </div>
                  </div>
                  )}
                </div>
                );
              })}
            </div>

            <div className="form-grid" style={{ marginTop: 12 }}>
              <label>
                Nama Merchant QRIS
                <input
                  required
                  aria-label="Nama Merchant QRIS"
                  value={promoForm.merchantName}
                  onChange={e =>
                    setPromoForm({ ...promoForm, merchantName: e.target.value })
                  }
                />
              </label>
              <label>
                NMID (National Merchant ID) QRIS
                <input
                  required
                  aria-label="NMID QRIS"
                  value={promoForm.nmid}
                  onChange={e =>
                    setPromoForm({ ...promoForm, nmid: e.target.value })
                  }
                />
              </label>
            </div>

            <div className="admin-toolbar" style={{ marginTop: 12 }}>
              <button
                type="submit"
                className="btn"
                disabled={savingEntitlements}
              >
                <Save size={16} />{' '}
                {savingEntitlements
                  ? 'Menyimpan & Menyinkronkan…'
                  : 'Simpan Semua Paket & Hak Akses'}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* TAB 3: EDIT HERO CAROUSEL UTAMA (5 SLIDE LIVE) & PENGATURAN PUBLIK */}
      {tab === 'public_cms' && (
        <section
          className="question-card admin-section-card admin-pricing-card"
          data-testid="admin-hero-slides-section"
        >
          <div className="admin-section-header-bar">
            <div>
              <h2>
                Hero Carousel Utama &amp; Publik{' '}
                <span className="admin-cat-pill" data-admin-cat="hero">
                  {heroSlides.length} Slide Aktif
                </span>
              </h2>
              <p>
                Tersinkron langsung dengan Hero Carousel halaman depan (cerita
                alumni, foto, kutipan, tombol CTA, dan paket tujuan). Klik satu
                slide untuk mengedit dan menyimpan satu per satu.
              </p>
            </div>
            <button
              type="button"
              className="btn secondary small"
              onClick={() => {
                const resetSlides = saveHeroSlides(DEFAULT_HERO_SLIDES_2027);
                const resetContent = savePublicContent(DEFAULT_PUBLIC_CONTENT_2027);
                setHeroSlides(resetSlides);
                setPublicContent(resetContent);
                setExpandedHeroSlideId(resetSlides[0]?.id ?? null);
                onHeroSlidesUpdated?.(resetSlides);
                onPublicContentUpdated?.(resetContent);
                void syncCatalogToPublicServer(
                  latestSalesPackagesRef.current,
                  latestPromoFormRef.current,
                  '5 slide Hero utama dan pengaturan publik dikembalikan ke standar awal & disinkronkan ke server.',
                  { publicContent: resetContent, heroSlides: resetSlides }
                );
              }}
            >
              <RotateCcw size={14} /> Reset 5 Slide Default
            </button>
          </div>

          <div className="adm2-segmented" role="tablist" aria-label="Bagian konten landing publik">
            <button
              type="button"
              role="tab"
              aria-selected={cmsSubTab === 'hero'}
              className={`adm2-seg-btn${cmsSubTab === 'hero' ? ' is-active' : ''}`}
              onClick={() => setCmsSubTab('hero')}
            >
              Hero &amp; Headline ({heroSlides.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={cmsSubTab === 'faq'}
              className={`adm2-seg-btn${cmsSubTab === 'faq' ? ' is-active' : ''}`}
              onClick={() => setCmsSubTab('faq')}
            >
              FAQ &amp; Ambang Batas ({faqItems.length})
            </button>
          </div>

          {cmsSubTab === 'faq' && (
            <AdminFaqAndGuideEditor
              faqItems={faqItems}
              passingGradeInfo={passingGradeInfo}
              onSaveFaq={nextFaq => {
                const savedFaq = saveFaqItems(nextFaq);
                setFaqItems(savedFaq);
                void syncCatalogToPublicServer(
                  latestSalesPackagesRef.current,
                  latestPromoFormRef.current,
                  `Daftar FAQ (${savedFaq.length} item) berhasil disimpan & disinkronkan ke publik.`
                );
              }}
              onSavePassingGrade={nextPg => {
                setPassingGradeInfo(nextPg);
                void (async () => {
                  const ok = await savePublicCatalogToServer({
                    salesPackages: latestSalesPackagesRef.current,
                    promoConfig: latestPromoFormRef.current,
                    publicContent: latestPublicContentRef.current,
                    heroSlides: latestHeroSlidesRef.current,
                    testimonials: latestTestimonialsRef.current,
                    faqItems: getFaqItems(),
                    passingGradeInfo: nextPg
                  });
                  if (ok.ok) {
                    setLastPublicSyncAt(new Date().toISOString());
                    setPublicSyncState('synced');
                    setPublicSyncError('');
                    setNote('Catatan ambang batas & kisi-kisi berhasil disimpan ke server publik.');
                  } else if (!useRemoteAdminApi) {
                    setNote('Catatan ambang batas diperbarui di draf lokal browser.');
                  } else {
                    setPublicSyncState('error');
                    setPublicSyncError(ok.error || 'Gagal menyimpan catatan ambang batas ke server.');
                    onError(ok.error || 'Gagal menyimpan catatan ambang batas ke server.');
                  }
                })();
              }}
            />
          )}

          {cmsSubTab === 'hero' && (
          <form onSubmit={handleSavePublicContent} className="package-form">
            <div className="admin-accordion-list">
              {heroSlides.map((slide, idx) => {
                const isOpen = expandedHeroSlideId === slide.id;
                const linkedPkg = salesPackages.find(p => p.id === slide.packageId);
                return (
                  <div
                    key={slide.id}
                    className={`admin-pkg-editor-box admin-accordion-card${isOpen ? ' is-open' : ''}`}
                    data-testid={`admin-hero-slide-card-${idx + 1}`}
                  >
                    <div className="admin-accordion-head">
                      <button
                        type="button"
                        className="admin-accordion-trigger"
                        aria-expanded={isOpen}
                        aria-controls={`admin-hero-panel-${slide.id}`}
                        data-testid={`admin-toggle-hero-slide-${idx + 1}`}
                        onClick={() =>
                          setExpandedHeroSlideId(prev =>
                            prev === slide.id ? null : slide.id
                          )
                        }
                      >
                        <span className="admin-accordion-index tabular-num">
                          0{idx + 1}
                        </span>
                        <div className="admin-accordion-summary">
                          <strong>{slide.signatureName || `Slide ${idx + 1}`}</strong>
                          <span className="admin-accordion-meta admin-accordion-preview">
                            {linkedPkg ? linkedPkg.title : slide.packageId} · {slide.quote}
                          </span>
                        </div>
                        <span className="admin-accordion-action-label">
                          {isOpen ? 'Tutup' : 'Edit'}
                          <ChevronDown
                            size={15}
                            className={`admin-accordion-chevron${isOpen ? ' is-open' : ''}`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </div>

                    {isOpen && (
                      <div
                        id={`admin-hero-panel-${slide.id}`}
                        className="admin-accordion-body"
                      >
                        <div className="admin-hero-preview-row">
                          <img
                            src={slide.imageSrc}
                            alt={slide.uniformAlt || slide.signatureName}
                            className="admin-hero-thumb"
                            onError={e => {
                              (e.currentTarget as HTMLImageElement).style.opacity = '0.25';
                            }}
                          />
                          <div className="admin-hero-preview-meta">
                            <strong>Slide {idx + 1} dari {heroSlides.length}</strong>
                            <small>
                              Tampil di Hero halaman depan lengkap dengan tanda tangan
                              tulis tangan dan tombol menuju paket yang dipilih.
                            </small>
                          </div>
                        </div>

                        <div className="form-grid">
                          <label>
                            Nama Tanda Tangan Alumni
                            <input
                              required
                              aria-label={`Nama Slide Hero ${idx + 1}`}
                              data-testid={`admin-hero-name-${idx + 1}`}
                              value={slide.signatureName}
                              onChange={e =>
                                setHeroSlides(prev =>
                                  prev.map(item =>
                                    item.id === slide.id
                                      ? { ...item, signatureName: e.target.value }
                                      : item
                                  )
                                )
                              }
                            />
                          </label>
                          <label>
                            Inisial Cadangan (2–3 Huruf)
                            <input
                              maxLength={3}
                              aria-label={`Inisial Slide Hero ${idx + 1}`}
                              value={slide.initials}
                              onChange={e =>
                                setHeroSlides(prev =>
                                  prev.map(item =>
                                    item.id === slide.id
                                      ? { ...item, initials: e.target.value.toUpperCase() }
                                      : item
                                  )
                                )
                              }
                            />
                          </label>
                        </div>

                        <label>
                          Kutipan Utama Hero (Teks Besar)
                          <textarea
                            rows={3}
                            required
                            aria-label={`Kutipan Slide Hero ${idx + 1}`}
                            data-testid={`admin-hero-quote-${idx + 1}`}
                            value={slide.quote}
                            onChange={e =>
                              setHeroSlides(prev =>
                                prev.map(item =>
                                  item.id === slide.id
                                    ? { ...item, quote: e.target.value }
                                    : item
                                )
                              )
                            }
                          />
                        </label>

                        <div className="form-grid">
                          <label>
                            Paket Tujuan Tombol CTA
                            <select
                              aria-label={`Paket Tujuan Slide Hero ${idx + 1}`}
                              value={slide.packageId}
                              onChange={e => {
                                const nextPkgId = e.target.value;
                                const pkgObj = salesPackages.find(p => p.id === nextPkgId);
                                setHeroSlides(prev =>
                                  prev.map(item =>
                                    item.id === slide.id
                                      ? {
                                          ...item,
                                          packageId: nextPkgId,
                                          ctaLabel: pkgObj
                                            ? `Lihat ${pkgObj.title.replace(/\s*2026\/2027|\s*CBT/gi, '').trim()}`
                                            : item.ctaLabel
                                        }
                                      : item
                                  )
                                );
                              }}
                            >
                              {salesPackages.map(pkgOpt => (
                                <option key={pkgOpt.id} value={pkgOpt.id}>
                                  {pkgOpt.packageCode ? `${pkgOpt.packageCode} · ` : ''}
                                  {pkgOpt.title}
                                </option>
                              ))}
                            </select>
                          </label>
                          <label>
                            Teks Tombol CTA Hero
                            <input
                              required
                              aria-label={`Label CTA Slide Hero ${idx + 1}`}
                              value={slide.ctaLabel}
                              onChange={e =>
                                setHeroSlides(prev =>
                                  prev.map(item =>
                                    item.id === slide.id
                                      ? { ...item, ctaLabel: e.target.value }
                                      : item
                                  )
                                )
                              }
                            />
                          </label>
                        </div>

                        <div className="form-grid">
                          <label>
                            Path / URL Foto Potret (https atau /images/...)
                            <input
                              required
                              aria-label={`URL Foto Slide Hero ${idx + 1}`}
                              value={slide.imageSrc}
                              onChange={e =>
                                setHeroSlides(prev =>
                                  prev.map(item =>
                                    item.id === slide.id
                                      ? { ...item, imageSrc: e.target.value }
                                      : item
                                  )
                                )
                              }
                            />
                          </label>
                          <label>
                            Deskripsi Alt Foto (Aksesibilitas &amp; SEO)
                            <input
                              required
                              aria-label={`Alt Foto Slide Hero ${idx + 1}`}
                              value={slide.uniformAlt}
                              onChange={e =>
                                setHeroSlides(prev =>
                                  prev.map(item =>
                                    item.id === slide.id
                                      ? { ...item, uniformAlt: e.target.value }
                                      : item
                                  )
                                )
                              }
                            />
                          </label>
                        </div>

                        <div className="admin-single-save-bar">
                          <span className="admin-single-save-hint">
                            Simpan langsung slide ini agar tampil di Hero depan.
                          </span>
                          <button
                            type="button"
                            className={`btn small admin-cat-btn${savedHeroSlideId === slide.id ? ' is-saved' : ''}`}
                            data-admin-cat="hero"
                            data-testid={`admin-save-hero-slide-${idx + 1}`}
                            onClick={() => handleSaveSingleHeroSlide(slide.id)}
                          >
                            {savedHeroSlideId === slide.id ? (
                              <>
                                <Check size={15} /> Tersimpan
                              </>
                            ) : (
                              <>
                                <Save size={15} /> Simpan Slide Ini
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="admin-public-meta-card">
              <h3>Pengaturan Publik &amp; WhatsApp Admin</h3>
              <div className="form-grid">
                <label>
                  Nomor WhatsApp Admin (628...)
                  <input
                    required
                    aria-label="Nomor WhatsApp Admin"
                    value={publicContent.whatsappAdmin}
                    onChange={e => {
                      const nextWa = e.target.value;
                      setPublicContent({
                        ...publicContent,
                        whatsappAdmin: nextWa
                      });
                      setPromoForm({
                        ...promoForm,
                        whatsappNumber: nextWa
                      });
                    }}
                  />
                </label>
                <label>
                  Sisa Kuota Promo Hari Ini (Slot)
                  <input
                    type="number"
                    required
                    min={1}
                    max={999}
                    aria-label="Sisa Kuota Promo"
                    value={promoForm.quotaRemaining}
                    onChange={e =>
                      setPromoForm({
                        ...promoForm,
                        quotaRemaining: Number(e.target.value)
                      })
                    }
                  />
                </label>
              </div>
              <label>
                Catatan Kaki Publik / Info Promo
                <input
                  required
                  aria-label="Catatan Kaki Hero Banner"
                  value={publicContent.heroFootnote}
                  onChange={e =>
                    setPublicContent({
                      ...publicContent,
                      heroFootnote: e.target.value
                    })
                  }
                />
              </label>
            </div>

            <div className="admin-toolbar" style={{ marginTop: 10 }}>
              <button
                type="submit"
                className="btn admin-cat-btn"
                data-admin-cat="hero"
              >
                <Save size={16} /> Simpan Semua Slide Hero &amp; Publik
              </button>
            </div>
          </form>
          )}
        </section>
      )}

      {/* TAB 3B: KELOLA TESTIMONI PESERTA (16 TESTIMONI NATURAL UGC) */}
      {tab === 'testimonials' && (
        <section
          className="question-card admin-section-card admin-pricing-card"
          data-testid="admin-testimonials-section"
        >
          <div className="admin-section-header-bar">
            <div>
              <h2>Ulasan Peserta ({testimonials.length})</h2>
              <p>Ulasan baru dari menu Akun member muncul otomatis di paling atas.</p>
            </div>
            <div className="admin-toolbar" style={{ margin: 0 }}>
              <button
                type="button"
                className="btn small admin-cat-btn"
                data-admin-cat="testimonials"
                data-testid="admin-toggle-new-testi-btn"
                onClick={() => setShowNewTestiForm(prev => !prev)}
              >
                {showNewTestiForm ? (
                  <>
                    <X size={14} /> Tutup Form
                  </>
                ) : (
                  <>
                    <Plus size={14} /> Tambah Testimoni
                  </>
                )}
              </button>
              <button
                type="button"
                className="btn secondary small"
                onClick={() => {
                  const resetList = saveTestimonials(DEFAULT_TESTIMONIALS_2027);
                  setTestimonials(resetList);
                  setExpandedTestiId(resetList[0]?.id ?? null);
                  onTestimonialsUpdated?.(resetList);
                  void syncCatalogToPublicServer(
                    latestSalesPackagesRef.current,
                    latestPromoFormRef.current,
                    '16 testimoni natural dikembalikan ke standar awal & disinkronkan ke server.',
                    { testimonials: resetList }
                  );
                }}
              >
                <RotateCcw size={14} /> Reset Default
              </button>
            </div>
          </div>

          {showNewTestiForm && (
            <form
              className="admin-quick-testi-form admin-collapsible-testi-form"
              onSubmit={e => {
                e.preventDefault();
                if (!newTestiName.trim() || !newTestiText.trim()) return;
                const nextItem: Testimonial2027 = {
                  id: `testi-${Date.now()}`,
                  name: newTestiName.trim(),
                  text: newTestiText.trim()
                };
                const updated = saveTestimonials([nextItem, ...testimonials]);
                setTestimonials(updated);
                setExpandedTestiId(nextItem.id);
                onTestimonialsUpdated?.(updated);
                setNewTestiName('');
                setNewTestiText('');
                setShowNewTestiForm(false);
                void syncCatalogToPublicServer(
                  latestSalesPackagesRef.current,
                  latestPromoFormRef.current,
                  `Testimoni dari ${nextItem.name} berhasil ditambahkan & disinkronkan ke server.`,
                  { testimonials: updated }
                );
              }}
            >
              <input
                required
                aria-label="Nama & Profesi Testimoni Baru"
                placeholder="Nama & Profesi (misal: Rina Marlina, S.Pd. — PPPK Guru SD)"
                value={newTestiName}
                onChange={e => setNewTestiName(e.target.value)}
              />
              <input
                required
                aria-label="Isi Testimoni Baru"
                placeholder="Isi testimoni singkat, padat, & natural..."
                value={newTestiText}
                onChange={e => setNewTestiText(e.target.value)}
              />
              <button type="submit" className="btn small">
                <Plus size={15} /> Simpan Ulasan
              </button>
            </form>
          )}

          <form
            className="package-form"
            onSubmit={e => {
              e.preventDefault();
              const saved = saveTestimonials(testimonials);
              setTestimonials(saved);
              onTestimonialsUpdated?.(saved);
              void syncCatalogToPublicServer(
                latestSalesPackagesRef.current,
                latestPromoFormRef.current,
                'Seluruh daftar testimoni peserta berhasil disimpan & disinkronkan ke server.',
                { testimonials: saved }
              );
            }}
          >
            <div className="admin-accordion-list">
              {testimonials.map((item, idx) => {
                const isOpen = expandedTestiId === item.id;
                return (
                <div
                  className={`admin-pkg-editor-box admin-accordion-card${isOpen ? ' is-open' : ''}`}
                  key={item.id}
                >
                  <div className="admin-accordion-head">
                    <button
                      type="button"
                      className="admin-accordion-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`admin-testi-panel-${item.id}`}
                      data-testid={`admin-toggle-testi-${idx}`}
                      onClick={() =>
                        setExpandedTestiId(prev => (prev === item.id ? null : item.id))
                      }
                    >
                      <span className="admin-accordion-index tabular-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="admin-accordion-summary">
                        <strong>{item.name}</strong>
                        <span className="admin-accordion-meta admin-accordion-preview">
                          {item.text}
                        </span>
                      </div>
                      <span className="admin-accordion-action-label">
                        {isOpen ? 'Tutup' : 'Edit'}
                        <ChevronDown
                          size={15}
                          className={`admin-accordion-chevron${isOpen ? ' is-open' : ''}`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                    <button
                      type="button"
                      className="admin-accordion-icon-delete"
                      aria-label={`Hapus Testimoni ${idx + 1}`}
                      disabled={testimonials.length <= 1}
                      onClick={() => {
                        const filtered = testimonials.filter(
                          t => t.id !== item.id
                        );
                        const saved = saveTestimonials(filtered);
                        setTestimonials(saved);
                        if (expandedTestiId === item.id) {
                          setExpandedTestiId(saved[0]?.id ?? null);
                        }
                        onTestimonialsUpdated?.(saved);
                        void syncCatalogToPublicServer(
                          latestSalesPackagesRef.current,
                          latestPromoFormRef.current,
                          `Testimoni #${idx + 1} dihapus & disinkronkan ke server.`,
                          { testimonials: saved }
                        );
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {isOpen && (
                    <div
                      id={`admin-testi-panel-${item.id}`}
                      className="admin-accordion-body"
                    >
                      <label>
                        Nama &amp; Profesi Peserta
                        <input
                          required
                          aria-label={`Nama Testimoni ${idx + 1}`}
                          value={item.name}
                          onChange={e =>
                            setTestimonials(prev =>
                              prev.map(t =>
                                t.id === item.id ? { ...t, name: e.target.value } : t
                              )
                            )
                          }
                        />
                      </label>
                      <label>
                        Isi Testimoni Singkat
                        <textarea
                          rows={3}
                          required
                          aria-label={`Isi Testimoni ${idx + 1}`}
                          value={item.text}
                          onChange={e =>
                            setTestimonials(prev =>
                              prev.map(t =>
                                t.id === item.id ? { ...t, text: e.target.value } : t
                              )
                            )
                          }
                        />
                      </label>
                    </div>
                  )}
                </div>
                );
              })}
            </div>

            <div className="admin-toolbar" style={{ marginTop: 14 }}>
              <button type="submit" className="btn">
                <Save size={16} /> Simpan Semua Testimoni
              </button>
            </div>
          </form>
        </section>
      )}

      {tab === 'testimonials' && (
        <AdminPurchaseNoticesPanel
          items={purchaseNotices}
          onSave={async nextItems => {
            const saved = savePurchaseNotices(nextItems);
            setPurchaseNotices(saved);
            onPurchaseNoticesUpdated?.(saved);
            await syncCatalogToPublicServer(
              latestSalesPackagesRef.current,
              latestPromoFormRef.current,
              `Daftar Notice Pembeli (${saved.length} item) berhasil disimpan & disinkronkan.`,
              { purchaseNotices: saved }
            );
          }}
        />
      )}

      {/* TAB 4: BANK SOAL MODERN — LATIHAN & TRYOUT PER BIDANG (AUTO-SYNC) */}
      {tab === 'questions' && (
        <section
          className="question-card admin-section-card admin-bank-modern"
          data-testid="admin-question-bank-section"
        >
          <div className="admin-section-header-bar admin-bank-header-row">
            <div>
              <h2>
                Bank Soal Latihan &amp; Tryout ({filteredRows.length} dari{' '}
                {rows.length} Butir)
              </h2>
              <p>
                Setiap soal latihan yang ditambahkan (satuan atau massal) langsung bertambah
                otomatis pada sesi Latihan bidang terkait.
              </p>
            </div>
          </div>

          {useRemoteAdminApi && pendingSyncQuestions.length > 0 && (
            <div
              className="notice warn admin-compact-notice"
              role="status"
              data-testid="admin-pending-sync-banner"
            >
              <Database size={18} />
              <span>
                Terdapat <strong>{pendingSyncQuestions.length} soal baru</strong>{' '}
                (Recall/FR 2025 &amp; Prediksi 2027) yang sudah tampil di daftar ini dan siap disinkronkan ke database server CAT.
              </span>
              <button
                type="button"
                className="btn small"
                disabled={busy || syncingQuestions}
                data-testid="admin-sync-questions-btn"
                onClick={() => void syncPendingQuestionsToServer(pendingSyncQuestions)}
              >
                <RefreshCw size={14} />{' '}
                {syncingQuestions
                  ? 'Menyinkronkan...'
                  : `Sinkronkan ${pendingSyncQuestions.length} Soal ke Server`}
              </button>
            </div>
          )}

          {/* 0. FILTER 6 PAKET + RAPIKAN BANK SOAL (DRY-RUN & APPLY) + SMART IMPORT XLS/XLSX */}
          <AdminQuestionOrganizer
            questions={rows.map(r => r.payload)}
            activePackageFilter={bankPackageFilter}
            onChangePackageFilter={val => {
              setBankPackageFilter(val);
              if (val !== 'ALL') {
                setBankTrackFilter('ALL');
              }
              setQuestionPage(1);
            }}
            onOpenSmartImport={() => setShowSmartImportModal(true)}
            onApplyOrganization={async organized => {
              const byCode = new Map(organized.map(q => [q.code, q]));
              setRows(prev =>
                prev.map(row => {
                  const updated = byCode.get(row.code);
                  return updated ? { ...row, payload: updated } : row;
                })
              );
              upsertBulkCustomAdminQuestions(organized);
              setNote(
                `Berhasil merapikan ${organized.length} soal ke 6 paket (PKG-01..PKG-06) tanpa mengubah kode soal asli.`
              );
            }}
          />

          <AdminLiveQualityAuditPanel
            summary={liveQualityAudit.summary}
            activeFilter={qualityDefectFilter}
            onSelectFilter={next => {
              setQualityDefectFilter(next);
              setQuestionPage(1);
            }}
            onExportProblematic={() => {
              if (problematicLiveQuestions.length === 0) return;
              const fileName = downloadProblematicQuestionsXls(
                problematicLiveQuestions
              );
              setNote(
                `${problematicLiveQuestions.length} soal bermasalah live diekspor ke ${fileName} (format 18 kolom siap revisi & upsert by code).`
              );
            }}
            onSyncCleanSeed={() => {
              void syncCleanSeedInPlaceToLive();
            }}
            syncingCleanSeed={syncingCleanSeed}
            syncCleanSeedProgress={syncCleanSeedProgress}
            cleanSeedCandidateCount={cleanSeedSyncPlan.updates.length}
          />

          <AdminVerifiedFrImporter
            existingQuestions={rows.map(r => r.payload)}
            onImportCleanQuestions={(cleanQuestions, meta) => {
              upsertBulkCustomAdminQuestions(cleanQuestions);
              setRows(prev => {
                const nextMap = new Map(prev.map(r => [r.code, r]));
                for (const q of cleanQuestions) {
                  const existing = nextMap.get(q.code);
                  nextMap.set(q.code, {
                    code: q.code,
                    version: existing ? existing.version + 1 : 1,
                    archived: existing ? existing.archived : false,
                    payload: q
                  });
                }
                return Array.from(nextMap.values());
              });
              setNote(
                `Berhasil mengimpor ${cleanQuestions.length} soal terverifikasi (${meta.packageCode} · ${meta.examYear}) ke bank soal lokal. Klik Sinkronkan jika ingin mengirim ke server.`
              );
            }}
          />

          {/* 1. PILIH BIDANG / JENIS TES (6 JALUR SPESIFIK + SEMUA) */}
          <div
            className="admin-bank-track-grid"
            role="tablist"
            aria-label="Filter jenis tes bank soal admin"
            data-testid="admin-bank-track-tabs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={bankTrackFilter === 'ALL'}
              className={`admin-bank-track-card ${
                bankTrackFilter === 'ALL' ? 'active' : ''
              }`}
              onClick={() => {
                setBankTrackFilter('ALL');
                setQuestionPage(1);
              }}
            >
              <span className="admin-track-title">Semua Bidang</span>
              <strong className="tabular-num">{rows.length} Soal</strong>
              <small className="tabular-num">
                6 Bidang · CAT 2025–2027
              </small>
            </button>
            {QUESTION_DOMAINS.map(domain => {
              const st = bankTrackStats[domain.id];
              const isSelected = bankTrackFilter === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`admin-track-tab-${domain.id}`}
                  className={`admin-bank-track-card ${
                    isSelected ? 'active' : ''
                  }`}
                  title={domain.sharedHint || domain.subtitle}
                  onClick={() => {
                    setBankTrackFilter(domain.id);
                    setQuestionPage(1);
                  }}
                >
                  <span className="admin-track-title">{domain.label}</span>
                  <strong className="tabular-num">{st.total} Soal</strong>
                  <small className="tabular-num">
                    {domain.isSharedDomain
                      ? `${st.direct} Khusus · ${st.shared} Terkait`
                      : `Latihan ${st.practice} · Tryout ${st.tryout}`}
                  </small>
                </button>
              );
            })}
          </div>

          <div
            className="admin-bkn-parity-bar"
            data-testid="admin-bkn-parity-bar"
          >
            <ShieldCheck size={15} aria-hidden="true" />
            <span>{activeTrackBlueprintSummary}</span>
          </div>

          {/* 2. FILTER PERUNTUKAN (LATIHAN / TRYOUT) + EDISI CAT + SUBTES */}
          <div className="admin-bank-filters-stack">
            <div
              className="admin-bank-pool-bar"
              role="tablist"
              aria-label="Filter peruntukan Latihan atau Tryout"
              data-testid="admin-bank-pool-switcher"
            >
              <button
                type="button"
                role="tab"
                aria-selected={bankPoolFilter === 'ALL'}
                className={`admin-pool-btn tabular-num ${
                  bankPoolFilter === 'ALL' ? 'active' : ''
                }`}
                onClick={() => {
                  setBankPoolFilter('ALL');
                  setQuestionPage(1);
                }}
              >
                Semua ({activeTrackPoolCounts.all})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={bankPoolFilter === 'practice'}
                data-testid="admin-pool-practice"
                className={`admin-pool-btn tabular-num ${
                  bankPoolFilter === 'practice' ? 'active' : ''
                }`}
                onClick={() => {
                  setBankPoolFilter('practice');
                  setQuestionPage(1);
                }}
              >
                Latihan ({activeTrackPoolCounts.practice})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={bankPoolFilter === 'tryout'}
                data-testid="admin-pool-tryout"
                className={`admin-pool-btn tabular-num ${
                  bankPoolFilter === 'tryout' ? 'active' : ''
                }`}
                onClick={() => {
                  setBankPoolFilter('tryout');
                  setQuestionPage(1);
                }}
              >
                Tryout ({activeTrackPoolCounts.tryout})
              </button>
            </div>

            <div
              className="admin-bank-mode-bar"
              role="tablist"
              aria-label="Mode edisi soal CAT 2025, 2026 dan 2027"
              data-testid="admin-bank-mode-switcher"
            >
              <button
                type="button"
                role="tab"
                aria-selected={bankEditionFilter === 'ALL'}
                data-testid="admin-mode-ALL"
                className={`admin-mode-btn tabular-num ${
                  bankEditionFilter === 'ALL' ? 'active' : ''
                }`}
                onClick={() => {
                  setBankEditionFilter('ALL');
                  setQuestionPage(1);
                }}
              >
                Semua Edisi ({activeTrack2025Count + activeTrack2026Count + activeTrack2027Count})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={bankEditionFilter === '2025'}
                data-testid="admin-mode-2025"
                className={`admin-mode-btn is-2025 tabular-num ${
                  bankEditionFilter === '2025' ? 'active' : ''
                }`}
                onClick={() => {
                  setBankEditionFilter('2025');
                  setQuestionPage(1);
                }}
              >
                CAT 2025 ({activeTrack2025Count})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={bankEditionFilter === '2026'}
                data-testid="admin-mode-2026"
                className={`admin-mode-btn is-2026 tabular-num ${
                  bankEditionFilter === '2026' ? 'active' : ''
                }`}
                onClick={() => {
                  setBankEditionFilter('2026');
                  setQuestionPage(1);
                }}
              >
                CAT 2026 ({activeTrack2026Count})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={bankEditionFilter === '2027'}
                data-testid="admin-mode-2027"
                className={`admin-mode-btn is-2027 tabular-num ${
                  bankEditionFilter === '2027' ? 'active' : ''
                }`}
                onClick={() => {
                  setBankEditionFilter('2027');
                  setQuestionPage(1);
                }}
              >
                CAT 2027 ({activeTrack2027Count})
              </button>

              <select
                aria-label="Filter subtes bank soal"
                className="admin-subtest-select"
                value={bankSubtestFilter}
                onChange={e => {
                  setBankSubtestFilter(e.target.value);
                  setQuestionPage(1);
                }}
              >
                <option value="ALL">Semua Subtes</option>
                <option value="TWK">TWK</option>
                <option value="TIU">TIU</option>
                <option value="TKP">TKP</option>
                <option value="TEKNIS">Kompetensi Teknis / SJT</option>
                <option value="MANAJERIAL">Manajerial</option>
                <option value="SOSIOKULTURAL">Sosiokultural</option>
                <option value="WAWANCARA">Wawancara</option>
              </select>
            </div>
          </div>

          {/* 3. AKSI CEPAT PER BIDANG (MANUAL + UNGGAH MASSAL .XLS + TEMPLATE .XLS) — TANPA UNDUH SOAL */}
          <div className="admin-toolbar admin-questions-toolbar admin-bidang-action-bar">
            <label className="search admin-compact-search">
              <Search size={16} />
              <input
                aria-label="Cari soal"
                placeholder={`Cari soal di ${bankTrackFilter === 'ALL' ? 'semua bidang' : getQuestionDomainLabel(bankTrackFilter)}…`}
                value={query}
                onChange={e => {
                  setQuery(e.target.value);
                  setQuestionPage(1);
                }}
              />
            </label>
            <div className="admin-questions-actions">
              <button
                type="button"
                className="btn small admin-cat-btn"
                data-admin-cat="questions"
                onClick={() =>
                  setEdit(
                    fresh(
                      bankTrackFilter === 'ALL' ? 'CPNS_UMUM' : bankTrackFilter,
                      bankEditionFilter === 'ALL' ? '2027' : bankEditionFilter,
                      bankPoolFilter === 'tryout' ? 'tryout' : 'practice',
                      bankPackageFilter !== 'ALL' && bankPackageFilter !== 'UNMAPPED'
                        ? bankPackageFilter
                        : undefined
                    )
                  )
                }
              >
                <Plus size={14} />
                Manual (
                {bankTrackFilter === 'ALL'
                  ? 'CPNS'
                  : getQuestionDomainMeta(bankTrackFilter).manualBtnLabel}
                )
              </button>

              <button
                type="button"
                className="btn secondary small"
                data-testid="admin-upload-xls-label"
                aria-label={`Unggah file Excel .xls untuk bidang ${bankTrackFilter === 'ALL' ? 'CPNS Umum' : getQuestionDomainLabel(bankTrackFilter)}`}
                onClick={() => xlsUploadInputRef.current?.click()}
              >
                <Upload size={14} aria-hidden="true" />
                Unggah .xls
              </button>
              <input
                ref={xlsUploadInputRef}
                type="file"
                accept=".xls,.csv,.tsv,.txt,.json,application/vnd.ms-excel,text/csv,text/tab-separated-values,application/json"
                data-testid="admin-upload-xls-input"
                aria-hidden="true"
                tabIndex={-1}
                hidden
                onChange={e => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  task(async () => {
                    const text = await readSpreadsheetFileSafely(f);
                    const data = parseBulkQuestionsInput(text, {
                      track:
                        bankTrackFilter === 'ALL' ? 'CPNS_UMUM' : bankTrackFilter,
                      pool:
                        bankPoolFilter === 'tryout' ? 'tryout' : 'practice',
                      edition:
                        bankEditionFilter === 'ALL' ? '2027' : bankEditionFilter
                    });
                    setImported(data);
                  });
                  e.target.value = '';
                }}
              />

              <button
                type="button"
                className="btn secondary small"
                data-testid="admin-download-xls-template-btn"
                onClick={() => {
                  const targetTrack =
                    bankTrackFilter === 'ALL' ? 'CPNS_UMUM' : bankTrackFilter;
                  const targetPool =
                    bankPoolFilter === 'tryout' ? 'tryout' : 'practice';
                  const targetEdition =
                    bankEditionFilter === 'ALL' ? '2027' : bankEditionFilter;
                  const fileName = downloadQuestionsXlsTemplate(
                    targetTrack,
                    targetPool,
                    targetEdition
                  );
                  setNote(`Template Excel ${fileName} berhasil diunduh untuk bidang ${getQuestionDomainLabel(targetTrack)}.`);
                }}
              >
                <Download size={14} />
                Template .xls
              </button>

              <button
                type="button"
                className="btn secondary small"
                onClick={() => {
                  PPPK_2027_QUESTIONS.forEach(validate);
                  setImported(PPPK_2027_QUESTIONS);
                }}
              >
                <Database size={14} />
                +40 PPPK
              </button>
            </div>
          </div>

          {imported && (
            <div className="notice">
              <div>
                <strong>{imported.length} soal valid siap disimpan.</strong>
                <p>
                  {
                    imported.filter(q => rows.some(r => r.code === q.code))
                      .length
                  }{' '}
                  kode sudah ada dan akan diperbarui. Soal latihan otomatis tampil di
                  ruang belajar bidang terkait.
                </p>
                <button
                  className="btn small"
                  disabled={busy}
                  onClick={() =>
                    task(async () => {
                      await persistQuestionsBatch(imported);
                      setImported(null);
                      setNote(
                        `${imported.length} soal berhasil disimpan dan disinkronkan ke Latihan/Tryout.`
                      );
                    })
                  }
                >
                  Simpan impor ({imported.length})
                </button>{' '}
                <button
                  className="btn secondary small"
                  onClick={() => setImported(null)}
                >
                  Batal
                </button>
              </div>
            </div>
          )}

          <div className="table-wrap admin-bank-table-wrap">
            <table className="admin-bank-clean-table">
              <thead>
                <tr>
                  <th>Kode &amp; Klasifikasi</th>
                  <th>Pertanyaan &amp; Materi</th>
                  <th>Peruntukan</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {pagedRows.map(r => {
                  const primaryDomain = classifyQuestionPrimaryDomain(r.payload);
                  const ed = classifyQuestionEdition(r.payload);
                  const pool = getQuestionPool(r.payload);
                  return (
                    <tr key={r.code} className={r.archived ? 'is-archived-row' : ''}>
                      <td data-label="Kode & Klasifikasi" className="admin-bank-code-cell">
                        <strong className="tabular-num">{r.code}</strong>
                        <div className="admin-bank-meta-line">
                          <span>{getQuestionDomainLabel(primaryDomain)}</span>
                          <span aria-hidden="true">·</span>
                          <span>{r.payload.subTrack || r.payload.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>CAT {ed}</span>
                        </div>
                        {r.archived && (
                          <small className="admin-archived-note">Diarsipkan</small>
                        )}
                      </td>
                      <td data-label="Pertanyaan & Materi" className="admin-bank-stem-cell">
                        <div className="admin-bank-stem-text">{r.payload.stem}</div>
                        <div className="admin-bank-sub-line">
                          <span>{r.payload.topic}</span>
                          {r.payload.regulationRef && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{r.payload.regulationRef}</span>
                            </>
                          )}
                          {(r.payload.imageUrl || r.payload.visual) && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>Diagram Figural</span>
                            </>
                          )}
                        </div>
                        {(() => {
                          const rep = qualityReportByCode.get(
                            r.code.toUpperCase()
                          );
                          if (!rep || rep.issues.length === 0) return null;
                          return (
                            <div
                              className="admin-bank-defect-list"
                              data-testid={`question-defect-list-${r.code}`}
                            >
                              {rep.issues.slice(0, 3).map((iss, idx) => (
                                <span
                                  key={`${iss.code}-${idx}`}
                                  className={`admin-bank-defect-tag is-${iss.severity}`}
                                  title={iss.message}
                                >
                                  {iss.message}
                                </span>
                              ))}
                              {rep.issues.length > 3 && (
                                <span className="admin-bank-defect-tag is-more">
                                  +{rep.issues.length - 3} temuan lagi
                                </span>
                              )}
                            </div>
                          );
                        })()}
                      </td>
                      <td data-label="Peruntukan" className="admin-bank-pool-cell">
                        <span className={`admin-pool-tag is-${pool}`}>
                          {getPoolDisplayLabel(pool)}
                        </span>
                        <small className="admin-version-quiet tabular-num">
                          v{r.version} · {r.payload.options.length} opsi
                        </small>
                      </td>
                      <td
                        data-label="Aksi"
                        className="admin-table-actions-cell"
                      >
                        <div className="admin-row-actions-inline">
                          <button
                            type="button"
                            className="btn secondary small"
                            onClick={() => setEdit(structuredClone(r.payload))}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="icon"
                            title={`Duplikat ${r.code}`}
                            aria-label={`Duplikat ${r.code}`}
                            disabled={busy}
                            onClick={() => {
                              const cloned = structuredClone(r.payload);
                              cloned.code = `${r.code}-COPY`;
                              setEdit(cloned);
                            }}
                          >
                            <CopyPlus size={15} />
                          </button>
                          {pendingConfirm?.type === 'archive_question' &&
                          pendingConfirm.id === r.code ? (
                            <div className="admin-inline-confirm">
                              <button
                                type="button"
                                className="btn small admin-danger-confirm-btn"
                                disabled={busy}
                                onClick={() => {
                                  setPendingConfirm(null);
                                  task(async () => {
                                    if (isProdMode() && !useRemoteAdminApi) {
                                      throw new Error(
                                        !configured
                                          ? 'Layanan database Admin belum terhubung ke Supabase produksi (Fail-Closed).'
                                          : 'Sesi login berakhir. Silakan masuk kembali.'
                                      );
                                    }
                                    if (r.archived) {
                                      upsertCustomAdminQuestion(r.payload);
                                    } else {
                                      deleteCustomAdminQuestion(r.code);
                                    }
                                    if (useRemoteAdminApi) {
                                      await api('admin_archive', {
                                        code: r.code,
                                        archived: !r.archived
                                      });
                                      await load();
                                    } else {
                                      setRows(buildInitialAdminRows());
                                    }
                                    setNote(
                                      r.archived
                                        ? `Soal ${r.code} dipulihkan ke bank aktif.`
                                        : `Soal ${r.code} diarsipkan dari bank aktif.`
                                    );
                                  });
                                }}
                              >
                                {r.archived ? 'Pulihkan' : 'Arsipkan'}
                              </button>
                              <button
                                type="button"
                                className="icon"
                                aria-label="Batal arsip"
                                onClick={() => setPendingConfirm(null)}
                              >
                                <X size={14} />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              className="icon"
                              title={r.archived ? `Pulihkan ${r.code}` : `Arsipkan ${r.code}`}
                              aria-label={`${
                                r.archived ? 'Pulihkan' : 'Arsipkan'
                              } ${r.code}`}
                              disabled={busy}
                              onClick={() =>
                                setPendingConfirm({
                                  type: 'archive_question',
                                  id: r.code
                                })
                              }
                            >
                              <Archive size={15} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {totalQuestionPages > 1 && (
            <div
              className="question-actions admin-pagination-bar"
              data-testid="admin-question-pagination"
            >
              <span className="text-muted tabular-num">
                Halaman {safeQuestionPage} dari {totalQuestionPages} (
                {filteredRows.length} soal)
              </span>
              <div className="admin-pagination-btns">
                <button
                  type="button"
                  className="btn secondary small"
                  disabled={safeQuestionPage <= 1}
                  onClick={() =>
                    setQuestionPage(Math.max(1, safeQuestionPage - 1))
                  }
                >
                  Sebelumnya
                </button>
                <button
                  type="button"
                  className="btn secondary small"
                  disabled={safeQuestionPage >= totalQuestionPages}
                  onClick={() =>
                    setQuestionPage(
                      Math.min(totalQuestionPages, safeQuestionPage + 1)
                    )
                  }
                >
                  Berikutnya
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {tab === 'reports' && (
        <section
          className="question-card admin-section-card adm-clean-section"
          data-testid="admin-member-reports-section"
        >
          <div className="adm-clean-head">
            <div className="adm-clean-head-copy">
              <h2>Hasil Ujian Per Member</h2>
              <span className="adm-clean-meta tabular-num">
                {filteredMemberReportGroups.length} member · {reports.length} sesi
              </span>
            </div>
            <div className="adm2-filter-row">
              <label className="admin-compact-search">
                <Search size={15} />
                <input
                  type="search"
                  placeholder="Cari nama, email, atau modul…"
                  aria-label="Cari hasil ujian member"
                  value={reportSearchQuery}
                  onChange={e => setReportSearchQuery(e.target.value)}
                />
              </label>
              <select
                aria-label="Filter paket hasil ujian"
                value={reportPackageFilter}
                onChange={e => setReportPackageFilter(e.target.value)}
              >
                <option value="ALL">Semua Paket</option>
                {reportPackageOptions.map(title => (
                  <option key={title} value={title}>
                    {title}
                  </option>
                ))}
              </select>
              <select
                aria-label="Filter status ambang batas"
                value={reportStatusFilter}
                onChange={e =>
                  setReportStatusFilter(
                    e.target.value as 'ALL' | 'pass' | 'fail' | 'ranking' | 'active'
                  )
                }
              >
                <option value="ALL">Semua Status</option>
                <option value="pass">Lulus PG</option>
                <option value="fail">Belum Lulus</option>
                <option value="ranking">Pemeringkatan</option>
                <option value="active">Sedang Berjalan</option>
              </select>
            </div>
          </div>
          {filteredMemberReportGroups.length === 0 ? (
            <div className="adm-clean-empty">
              <p>
                {reports.length === 0
                  ? 'Belum ada riwayat hasil ujian peserta.'
                  : 'Tidak ada member yang cocok dengan pencarian.'}
              </p>
            </div>
          ) : (
            <div className="table-wrap adm-res-table-wrap">
              <table
                className="adm-res-table"
                data-testid="admin-member-results-table"
              >
                <thead>
                  <tr>
                    <th>Member</th>
                    <th>Sesi Terakhir</th>
                    <th className="is-num">Sesi</th>
                    <th className="is-num">Skor Terbaik</th>
                    <th>Status</th>
                    <th className="col-actions">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMemberReportGroups.map(group => {
                    const initials = (group.name || group.email || 'M')
                      .trim()
                      .split(/\s+/)
                      .slice(0, 2)
                      .map(part => part[0]?.toUpperCase() || '')
                      .join('');
                    const toneKey =
                      group.latestStatusTone === 'pass'
                        ? 'pass'
                        : group.latestStatusTone === 'fail'
                          ? 'fail'
                          : group.latestStatusTone === 'ranking'
                            ? 'ranking'
                            : group.latestStatusTone === 'active'
                              ? 'active'
                              : 'neutral';
                    return (
                      <tr key={group.memberKey}>
                        <td data-label="Member">
                          <div className="adm-res-member">
                            <span className="adm-res-avatar" aria-hidden="true">
                              {initials || 'M'}
                            </span>
                            <div className="adm-res-member-copy">
                              <strong>{group.name}</strong>
                              <small>
                                {group.email}
                                {group.whatsapp ? ` · ${group.whatsapp}` : ''}
                              </small>
                            </div>
                          </div>
                        </td>
                        <td data-label="Sesi Terakhir">
                          <div className="adm-res-latest">
                            <span className="adm-res-latest-title">
                              {group.latestTitle}
                            </span>
                            <small className="tabular-num">
                              {formatReportDateTime(group.latestAt)}
                            </small>
                          </div>
                        </td>
                        <td data-label="Sesi" className="is-num">
                          <strong className="tabular-num">
                            {group.attemptCount}
                          </strong>
                          <small className="adm-res-sub tabular-num">
                            {group.pgEligibleCount > 0
                              ? `${group.passedCount}/${group.pgEligibleCount} lulus`
                              : `${group.submittedCount} selesai`}
                          </small>
                        </td>
                        <td data-label="Skor Terbaik" className="is-num">
                          <strong className="tabular-num adm-res-score">
                            {group.bestScore !== null
                              ? group.bestMax !== null
                                ? `${group.bestScore}/${group.bestMax}`
                                : String(group.bestScore)
                              : '—'}
                          </strong>
                          {group.bestPct !== null && (
                            <small className="adm-res-sub tabular-num">
                              {group.bestPct}%
                            </small>
                          )}
                        </td>
                        <td data-label="Status">
                          <span className={`adm-res-status is-${toneKey}`}>
                            {group.latestStatusLabel}
                          </span>
                        </td>
                        <td data-label="Aksi" className="col-actions">
                          <button
                            type="button"
                            className="adm-res-detail-btn"
                            data-testid={`admin-view-member-result-${group.memberKey}`}
                            onClick={() => setSelectedMemberReport(group)}
                          >
                            <Eye size={14} /> Lihat
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {tab === 'packages' && (() => {
        const allModules: any[] = (() => {
          try {
            const parsed = packageJson ? JSON.parse(packageJson) : [];
            return Array.isArray(parsed) ? parsed : [];
          } catch {
            return [];
          }
        })();
        const qMod = pkgModuleSearch.trim().toLowerCase();
        const visibleModules = allModules.filter(m => {
          if (pkgModuleFilter === 'exam' && m.mode !== 'exam') return false;
          if (pkgModuleFilter === 'learn' && m.mode !== 'learn') return false;
          if (pkgModuleFilter === 'published' && !m.published) return false;
          if (pkgModuleFilter === 'draft' && m.published) return false;
          if (!qMod) return true;
          return (
            String(m.title || '').toLowerCase().includes(qMod) ||
            String(m.id || '').toLowerCase().includes(qMod)
          );
        });
        const publishedCount = allModules.filter(m => m.published).length;
        const examCount = allModules.filter(m => m.mode === 'exam').length;
        const learnCount = allModules.filter(m => m.mode === 'learn').length;

        const toggleModulePublished = (mod: any) => {
          const nextMod = { ...mod, published: !mod.published };
          task(async () => {
            if (isProdMode() && !useRemoteAdminApi) {
              throw new Error(
                !configured
                  ? 'Layanan database Admin belum terhubung ke Supabase produksi (Fail-Closed).'
                  : 'Sesi login berakhir. Silakan masuk kembali.'
              );
            }
            if (useRemoteAdminApi) {
              await api('admin_package', nextMod);
              setPackageJson(JSON.stringify(await api('admin_packages')));
            } else {
              const next = allModules.map(x => (x.id === mod.id ? nextMod : x));
              setPackageJson(JSON.stringify(next, null, 2));
            }
            setNote(
              `Status modul "${mod.title}" diubah ke ${nextMod.published ? 'Terbit' : 'Draft'}.`
            );
          });
        };

        return (
          <section
            className="question-card admin-section-card adm-clean-section"
            data-testid="admin-modules-section"
          >
            <div className="adm-clean-head">
              <div className="adm-clean-head-copy">
                <h2>Modul Latihan &amp; Tryout</h2>
                <span className="adm-clean-meta tabular-num">
                  {allModules.length} modul · {publishedCount} terbit
                </span>
              </div>
              <div className="adm-mod-head-actions">
                <label className="admin-compact-search">
                  <Search size={15} />
                  <input
                    type="search"
                    placeholder="Cari nama atau ID modul…"
                    aria-label="Cari modul latihan atau tryout"
                    value={pkgModuleSearch}
                    onChange={e => setPkgModuleSearch(e.target.value)}
                  />
                </label>
                <button
                  type="button"
                  className="btn small"
                  onClick={() =>
                    setPkg({
                      id: '',
                      title: '',
                      mode: 'exam',
                      duration: 6000,
                      codes: [],
                      published: false,
                      official_format: false
                    })
                  }
                >
                  <Plus size={15} /> Modul Baru
                </button>
              </div>
            </div>

            <div className="adm-mod-filter-bar" role="tablist" aria-label="Filter modul">
              {[
                { key: 'all', label: `Semua (${allModules.length})` },
                { key: 'exam', label: `Tryout (${examCount})` },
                { key: 'learn', label: `Latihan (${learnCount})` },
                { key: 'published', label: `Terbit (${publishedCount})` },
                { key: 'draft', label: `Draft (${allModules.length - publishedCount})` }
              ].map(f => (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={pkgModuleFilter === f.key}
                  className={`adm-mod-filter-btn${pkgModuleFilter === f.key ? ' is-active' : ''}`}
                  onClick={() =>
                    setPkgModuleFilter(
                      f.key as 'all' | 'exam' | 'learn' | 'published' | 'draft'
                    )
                  }
                >
                  {f.label}
                </button>
              ))}
            </div>

            {visibleModules.length === 0 ? (
              <div className="adm-clean-empty">
                <p>Tidak ada modul yang cocok dengan filter saat ini.</p>
              </div>
            ) : (
              <div className="adm-mod-grid">
                {visibleModules.map((p: any) => {
                  const codesCount = Array.isArray(p.codes) ? p.codes.filter(Boolean).length : 0;
                  const minutes = Math.round((Number(p.duration) || 0) / 60);
                  const isCopied = copiedPkgModuleId === p.id;
                  return (
                    <article
                      className={`adm-mod-card${p.published ? '' : ' is-draft'}`}
                      key={p.id}
                    >
                      <div className="adm-mod-card-top">
                        <span
                          className={`adm-mod-mode ${
                            p.mode === 'learn' ? 'is-learn' : 'is-exam'
                          }`}
                        >
                          {p.mode === 'learn' ? 'Latihan' : 'Tryout'}
                        </span>
                        <button
                          type="button"
                          className={`adm-mod-status-toggle ${
                            p.published ? 'is-published' : 'is-draft'
                          }`}
                          disabled={busy}
                          onClick={() => toggleModulePublished(p)}
                          title="Klik untuk ubah status Terbit / Draft"
                        >
                          <span className="adm-mod-status-dot" aria-hidden="true" />
                          {p.published ? 'Terbit' : 'Draft'}
                        </button>
                      </div>

                      <div className="adm-mod-card-body">
                        <h3>{p.title}</h3>
                        <span className="adm-mod-slug">{p.id}</span>
                        <div className="adm-mod-meta tabular-num">
                          <span>{codesCount} soal</span>
                          <span aria-hidden="true">·</span>
                          <span>{minutes} menit</span>
                          {p.official_format && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="adm-mod-bkn">CAT BKN</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="adm-mod-card-foot">
                        <button
                          type="button"
                          className="btn secondary small adm-mod-edit-btn"
                          onClick={() => setPkg(p)}
                        >
                          Edit Modul
                        </button>
                        <button
                          type="button"
                          className="adm-mod-copy-btn"
                          title="Salin ID modul"
                          aria-label={`Salin ID modul ${p.title}`}
                          onClick={() => {
                            try {
                              void navigator.clipboard?.writeText(String(p.id || ''));
                            } catch {
                              // Ignore clipboard restriction
                            }
                            setCopiedPkgModuleId(p.id);
                            window.setTimeout(() => {
                              if (mountedRef.current) {
                                setCopiedPkgModuleId(curr =>
                                  curr === p.id ? null : curr
                                );
                              }
                            }, 1600);
                          }}
                        >
                          {isCopied ? <Check size={14} /> : <Copy size={14} />}
                          <span>{isCopied ? 'Disalin' : 'ID'}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {pkg && (
              <form
                onSubmit={e => {
                  e.preventDefault();
                  task(async () => {
                    if (isProdMode() && !useRemoteAdminApi) {
                      throw new Error(
                        !configured
                          ? 'Layanan database Admin belum terhubung ke Supabase produksi (Fail-Closed).'
                          : 'Sesi login berakhir. Silakan masuk kembali.'
                      );
                    }
                    const cleanedCodes = pkg.codes
                      .map(x => x.trim())
                      .filter(Boolean);
                    const normalizedPkg = { ...pkg, codes: cleanedCodes };
                    if (useRemoteAdminApi) {
                      await api('admin_package', normalizedPkg);
                      setPackageJson(JSON.stringify(await api('admin_packages')));
                    } else {
                      const current = packageJson ? JSON.parse(packageJson) : [];
                      const exists = current.some((x: any) => x.id === normalizedPkg.id);
                      const next = exists
                        ? current.map((x: any) =>
                            x.id === normalizedPkg.id ? normalizedPkg : x
                          )
                        : [...current, normalizedPkg];
                      setPackageJson(JSON.stringify(next, null, 2));
                    }
                    setPkg(null);
                    setNote(`Modul "${normalizedPkg.title}" berhasil disimpan.`);
                  });
                }}
                className="adm-mod-editor"
              >
                <div className="adm-mod-editor-head">
                  <div>
                    <h3>{pkg.title ? `Edit Modul: ${pkg.title}` : 'Tambah Modul Baru'}</h3>
                    <small>Atur metadata, durasi, daftar kode soal, dan status terbit.</small>
                  </div>
                  <button
                    type="button"
                    className="btn ghost small"
                    onClick={() => setPkg(null)}
                    aria-label="Tutup editor modul"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="form-grid">
                  <label>
                    ID Modul (slug)
                    <input
                      required
                      pattern="[a-z0-9_-]+"
                      placeholder="contoh: skd-cpns-paket-c"
                      value={pkg.id}
                      onChange={e => setPkg({ ...pkg, id: e.target.value })}
                    />
                  </label>
                  <label>
                    Judul Modul
                    <input
                      required
                      placeholder="contoh: Tryout SKD CPNS Paket C"
                      value={pkg.title}
                      onChange={e => setPkg({ ...pkg, title: e.target.value })}
                    />
                  </label>
                </div>
                <div className="form-grid">
                  <label>
                    Mode Pengerjaan
                    <select
                      value={pkg.mode}
                      onChange={e => setPkg({ ...pkg, mode: e.target.value })}
                    >
                      <option value="learn">Latihan (langsung dibahas)</option>
                      <option value="exam">Tryout (dibahas setelah selesai)</option>
                    </select>
                  </label>
                  <label>
                    Durasi (menit)
                    <input
                      type="number"
                      required
                      min={1}
                      max={240}
                      value={Math.round(pkg.duration / 60)}
                      onChange={e =>
                        setPkg({ ...pkg, duration: Number(e.target.value) * 60 })
                      }
                    />
                  </label>
                </div>
                <label>
                  Kode Soal (pisahkan dengan koma —{' '}
                  <strong className="tabular-num">
                    {pkg.codes.map(x => x.trim()).filter(Boolean).length} kode
                  </strong>
                  )
                  <textarea
                    required
                    rows={4}
                    value={pkg.codes.join(', ')}
                    onChange={e =>
                      setPkg({
                        ...pkg,
                        codes: e.target.value.split(',').map(x => x.trim())
                      })
                    }
                  />
                </label>
                <div className="form-grid">
                  <label>
                    Status Publikasi
                    <select
                      value={String(pkg.published)}
                      onChange={e =>
                        setPkg({ ...pkg, published: e.target.value === 'true' })
                      }
                    >
                      <option value="false">Draft (disembunyikan)</option>
                      <option value="true">Terbit (aktif untuk member)</option>
                    </select>
                  </label>
                  <label>
                    Format Penilaian
                    <select
                      value={String(pkg.official_format)}
                      onChange={e =>
                        setPkg({
                          ...pkg,
                          official_format: e.target.value === 'true'
                        })
                      }
                    >
                      <option value="false">Latihan khusus (tanpa ambang resmi)</option>
                      <option value="true">
                        Format resmi CAT BKN (SKD 110 soal/100m atau PPPK 145 soal)
                      </option>
                    </select>
                  </label>
                </div>
                <div className="adm-mod-editor-foot">
                  <button
                    className="btn secondary"
                    type="button"
                    onClick={() => setPkg(null)}
                  >
                    Batal
                  </button>
                  <button className="btn" disabled={busy}>
                    <Save size={15} /> Simpan Modul
                  </button>
                </div>
              </form>
            )}
          </section>
        );
      })()}

      {bulkPasteOpen && (
        <div className="modal-overlay">
          <section
            className="modal large"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bulk-paste-title"
            data-testid="admin-bulk-paste-modal"
          >
            <h2 id="bulk-paste-title">Unggah Massal Soal per Bidang (.xls)</h2>
            <p className="text-muted">
              Unduh template <strong>.xls</strong> sesuai bidang, isi di Excel, lalu unggah file <strong>.xls</strong> atau tempel baris dari Excel di bawah ini.
            </p>
            <form
              onSubmit={e => {
                e.preventDefault();
                task(async () => {
                  const batch = parseBulkQuestionsInput(bulkPasteText, {
                    track: bulkTargetTrack,
                    pool: bulkTargetPool,
                    edition: bulkTargetEdition
                  });
                  await persistQuestionsBatch(batch);
                  setBulkPasteText('');
                  setBulkPasteOpen(false);
                  setNote(
                    `${batch.length} soal massal berhasil ditambahkan ke ${getQuestionDomainLabel(
                      bulkTargetTrack
                    )} (${getPoolDisplayLabel(bulkTargetPool)}).`
                  );
                });
              }}
            >
              <div className="form-grid">
                <label>
                  Bidang Tujuan
                  <select
                    value={bulkTargetTrack}
                    onChange={e =>
                      setBulkTargetTrack(e.target.value as QuestionDomainId)
                    }
                  >
                    {QUESTION_DOMAINS.map(domain => (
                      <option key={domain.id} value={domain.id}>
                        {domain.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Peruntukan Sesi
                  <select
                    value={bulkTargetPool}
                    onChange={e =>
                      setBulkTargetPool(e.target.value as QuestionPoolType)
                    }
                  >
                    <option value="practice">Latihan (Auto-tambah ke Latihan)</option>
                    <option value="tryout">Tryout CAT BKN</option>
                    <option value="both">Latihan &amp; Tryout</option>
                  </select>
                </label>
              </div>
              <div className="form-grid">
                <label>
                  Edisi CAT
                  <select
                    value={bulkTargetEdition}
                    onChange={e =>
                      setBulkTargetEdition(e.target.value as ExamEdition)
                    }
                  >
                    <option value="2025">CAT 2025 (FR)</option>
                    <option value="2026">CAT 2026 (FR)</option>
                    <option value="2027">CAT 2027 (Prediksi &amp; Kisi-kisi)</option>
                  </select>
                </label>
                <div className="admin-bulk-template-actions">
                  <button
                    type="button"
                    className="btn secondary small"
                    onClick={() =>
                      downloadQuestionsXlsTemplate(
                        bulkTargetTrack,
                        bulkTargetPool,
                        bulkTargetEdition
                      )
                    }
                  >
                    <Download size={14} />
                    Unduh Template .xls
                  </button>
                  <label className="btn secondary small">
                    <Upload size={14} />
                    Pilih File .xls
                    <input
                      type="file"
                      accept=".xls,.csv,.tsv,.txt,.json,application/vnd.ms-excel,text/csv"
                      hidden
                      onChange={e => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        task(async () => {
                          const content = await readSpreadsheetFileSafely(f);
                          setBulkPasteText(content);
                          setNote(`File ${f.name} siap disimpan. Periksa bidang lalu klik Simpan Semua Soal.`);
                        });
                        e.target.value = '';
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    className="btn secondary small"
                    onClick={() => setBulkPasteText(BULK_CSV_TEMPLATE)}
                  >
                    <Sparkles size={14} />
                    Isi Contoh
                  </button>
                </div>
              </div>
              <label>
                Isi Data Soal (.xls XML, baris salinan Excel, atau JSON)
                <textarea
                  required
                  rows={8}
                  data-testid="admin-bulk-paste-textarea"
                  placeholder={BULK_CSV_TEMPLATE}
                  value={bulkPasteText}
                  onChange={e => setBulkPasteText(e.target.value)}
                />
              </label>
              <div className="question-actions">
                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => setBulkPasteOpen(false)}
                >
                  Batal
                </button>
                <button
                  className="btn"
                  disabled={busy}
                  data-testid="admin-bulk-paste-submit"
                >
                  <Save size={16} />
                  Simpan Semua Soal
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {edit && (
        <div className="modal-overlay">
          <section
            className="modal large"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-title"
            data-testid="admin-single-question-modal"
          >
            <h2 id="edit-title">Editor Soal CAT BKN</h2>
            <form
              onSubmit={e => {
                e.preventDefault();
                task(async () => {
                  const chosenTrack = classifyQuestionTrack(edit);
                  const chosenPkgCode =
                    edit.packageCode && edit.packageCode !== 'UNMAPPED'
                      ? edit.packageCode
                      : TRACK_DEFAULT_PACKAGE_CODE[chosenTrack];
                  const normalized: Question = enrichQuestionMetadata({
                    ...edit,
                    code: edit.code.trim().toUpperCase(),
                    testTrack: chosenTrack,
                    examTrack:
                      chosenTrack === 'CPNS_UMUM'
                        ? 'CPNS'
                        : chosenTrack === 'PPPK_NONGURU_TEKNIS'
                          ? 'NON_GURU_ASN'
                          : 'PPPK',
                    packageCode: chosenPkgCode,
                    packageCodes: Array.from(
                      new Set([chosenPkgCode, ...(edit.packageCodes || [])])
                    ),
                    questionPool: getQuestionPool(edit)
                  });
                  validate(normalized);
                  if (isProdMode() && !useRemoteAdminApi) {
                    throw new Error(
                      !configured
                        ? 'Layanan database Admin belum terhubung ke Supabase produksi (Fail-Closed).'
                        : 'Sesi login berakhir. Silakan masuk kembali.'
                    );
                  }
                  upsertCustomAdminQuestion(normalized);
                  if (useRemoteAdminApi) {
                    await api('admin_import', {
                      questions: [toServerValidatedQuestion(normalized)]
                    });
                    await load();
                  } else {
                    setRows(buildInitialAdminRows());
                  }
                  setEdit(null);
                  setNote(
                    `Soal ${normalized.code} disimpan ke ${getQuestionDomainLabel(
                      classifyQuestionPrimaryDomain(normalized)
                    )} · ${chosenPkgCode} (${getPoolDisplayLabel(getQuestionPool(normalized))}).`
                  );
                });
              }}
            >
              <div className="form-grid">
                <label>
                  Kode Soal
                  <input
                    required
                    data-testid="admin-edit-code"
                    value={edit.code}
                    onChange={e => setEdit({ ...edit, code: e.target.value })}
                  />
                </label>
                <label>
                  Peruntukan Sesi
                  <select
                    data-testid="admin-edit-pool"
                    value={getQuestionPool(edit)}
                    onChange={e =>
                      setEdit({
                        ...edit,
                        questionPool: e.target.value as QuestionPoolType
                      })
                    }
                  >
                    <option value="practice">Latihan (Auto-tambah di Latihan)</option>
                    <option value="tryout">Tryout CAT BKN</option>
                    <option value="both">Latihan &amp; Tryout</option>
                  </select>
                </label>
              </div>
              <div className="form-grid">
                <label>
                  Bidang / Jenis Tes
                  <select
                    data-testid="admin-edit-track"
                    value={classifyQuestionPrimaryDomain(edit)}
                    onChange={e => {
                      const nextDomain = e.target.value as QuestionDomainId;
                      const d = resolveDomainDefaultsForCreation(nextDomain);
                      const isSkdDomain =
                        nextDomain === 'CPNS_UMUM' ||
                        nextDomain === 'SEKOLAH_KEDINASAN';
                      setEdit({
                        ...edit,
                        testTrack: d.dbTrackId,
                        examTrack: d.examTrack,
                        packageCode: d.packageCode,
                        packageCodes: d.packageCodes,
                        subTrack:
                          isSkdDomain &&
                          edit.subTrack &&
                          ['TEKNIS', 'MANAJERIAL', 'SOSIOKULTURAL', 'WAWANCARA'].includes(
                            edit.subTrack
                          )
                            ? edit.category
                            : !isSkdDomain &&
                                (!edit.subTrack ||
                                  ['TWK', 'TIU', 'TKP'].includes(edit.subTrack))
                              ? 'TEKNIS'
                              : edit.subTrack
                      });
                    }}
                  >
                    {QUESTION_DOMAINS.map(domain => (
                      <option key={domain.id} value={domain.id}>
                        {domain.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Paket Produk Tujuan (Etalase 6 Paket)
                  <select
                    data-testid="admin-edit-package-code"
                    value={
                      edit.packageCode && edit.packageCode !== 'UNMAPPED'
                        ? edit.packageCode
                        : getQuestionDomainMeta(classifyQuestionPrimaryDomain(edit)).packageCode
                    }
                    onChange={e => {
                      const nextPkgCode = e.target.value as PackageCode;
                      const pkgMeta = PACKAGE_CODE_TRACK_OPTIONS.find(
                        opt => opt.code === nextPkgCode
                      );
                      const nextTrack = pkgMeta?.track || classifyQuestionTrack(edit);
                      setEdit({
                        ...edit,
                        packageCode: nextPkgCode,
                        packageCodes: [nextPkgCode],
                        testTrack: nextTrack,
                        examTrack:
                          nextTrack === 'CPNS_UMUM'
                            ? 'CPNS'
                            : nextTrack === 'PPPK_NONGURU_TEKNIS'
                              ? 'NON_GURU_ASN'
                              : 'PPPK'
                      });
                    }}
                  >
                    {PACKAGE_CODE_TRACK_OPTIONS.map(opt => (
                      <option key={opt.code} value={opt.code}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="form-grid">
                <label>
                  Edisi CAT
                  <select
                    value={classifyQuestionEdition(edit)}
                    onChange={e =>
                      setEdit({
                        ...edit,
                        examEdition: e.target.value as ExamEdition
                      })
                    }
                  >
                    <option value="2025">CAT 2025 (Arsip &amp; FR)</option>
                    <option value="2026">CAT 2026 (Aktual &amp; FR)</option>
                    <option value="2027">CAT 2027 (Kisi-kisi Terbaru)</option>
                  </select>
                </label>
                <div className="admin-edit-target-badge" data-admin-cat="questions">
                  <span>Tersimpan tepat di:</span>
                  <strong>
                    {getQuestionDomainLabel(classifyQuestionPrimaryDomain(edit))} ·{' '}
                    {edit.packageCode && edit.packageCode !== 'UNMAPPED'
                      ? edit.packageCode
                      : getQuestionDomainMeta(classifyQuestionPrimaryDomain(edit)).packageCode}
                  </strong>
                </div>
              </div>
              <div className="form-grid">
                <label>
                  Skala Penilaian &amp; Kategori
                  <select
                    value={
                      edit.options.length === 4
                        ? 'PPPK_4'
                        : edit.category === 'TKP'
                          ? 'TKP_5'
                          : edit.category
                    }
                    onChange={e => {
                      const mode = e.target.value;
                      if (mode === 'PPPK_4') {
                        const base = ['A', 'B', 'C', 'D'].map((id, i) => ({
                          id,
                          text: edit.options[i]?.text || '',
                          score: 4 - i,
                          reason: edit.options[i]?.reason || ''
                        }));
                        setEdit({
                          ...edit,
                          category: 'TKP',
                          subTrack:
                            edit.subTrack === 'WAWANCARA' ||
                            edit.subTrack === 'SOSIOKULTURAL'
                              ? edit.subTrack
                              : 'MANAJERIAL',
                          options: base
                        });
                        return;
                      }
                      const category: Question['category'] =
                        mode === 'TKP_5' ? 'TKP' : (mode as 'TWK' | 'TIU');
                      const base = ['A', 'B', 'C', 'D', 'E'].map((id, i) => ({
                        id,
                        text: edit.options[i]?.text || '',
                        score: category === 'TKP' ? 5 - i : i === 0 ? 5 : 0,
                        reason: edit.options[i]?.reason || ''
                      }));
                      setEdit({
                        ...edit,
                        category,
                        subTrack:
                          classifyQuestionTrack(edit) === 'CPNS_UMUM'
                            ? category
                            : edit.subTrack || 'TEKNIS',
                        options: base
                      });
                    }}
                  >
                    <option value="TWK">TWK / Teknis Biner (5 atau 0)</option>
                    <option value="TIU">TIU Biner (5 atau 0)</option>
                    <option value="TKP_5">TKP / SJT Guru (Skala 1–5)</option>
                    <option value="PPPK_4">PPPK ManSos / Wawancara (4 Opsi 1–4)</option>
                  </select>
                </label>
                <label>
                  Subtes
                  <select
                    value={edit.subTrack || edit.category}
                    onChange={e =>
                      setEdit({
                        ...edit,
                        subTrack: e.target.value as Question['subTrack']
                      })
                    }
                  >
                    <option value="TWK">TWK</option>
                    <option value="TIU">TIU</option>
                    <option value="TKP">TKP</option>
                    <option value="TEKNIS">Kompetensi Teknis / SJT</option>
                    <option value="MANAJERIAL">Manajerial</option>
                    <option value="SOSIOKULTURAL">Sosiokultural</option>
                    <option value="WAWANCARA">Wawancara</option>
                  </select>
                </label>
              </div>
              <label>
                Topik Materi
                <input
                  required
                  data-testid="admin-edit-topic"
                  value={edit.topic}
                  onChange={e => setEdit({ ...edit, topic: e.target.value })}
                />
              </label>
              <label>
                Pertanyaan
                <textarea
                  required
                  rows={3}
                  data-testid="admin-edit-stem"
                  value={edit.stem}
                  onChange={e => setEdit({ ...edit, stem: e.target.value })}
                />
              </label>
              {edit.imageUrl && (
                <figure className="figural-image-frame">
                  <img
                    src={edit.imageUrl}
                    alt={edit.imageAlt || `Diagram figural ${edit.code}`}
                    className="figural-image-asset"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              )}
              {edit.options.every(o => o.text.trim().length > 0) &&
                !auditOptionLengthBias(edit).balanced && (
                  <p className="admin-bias-warning" role="status">
                    Saran anti-generik: panjang teks jawaban terbaik saat ini jauh lebih
                    panjang dari pengecoh. Seimbangkan panjang opsi agar mirip ujian CAT
                    BKN asli.
                  </p>
                )}
              {edit.options.map((o, i) => (
                <div className="option-editor" key={o.id}>
                  <label>
                    Opsi {o.id}
                    <input
                      required
                      data-testid={`admin-edit-opt-${o.id}`}
                      value={o.text}
                      onChange={e =>
                        setEdit({
                          ...edit,
                          options: edit.options.map((v, j) =>
                            j === i ? { ...v, text: e.target.value } : v
                          )
                        })
                      }
                    />
                  </label>
                  <label>
                    Bobot
                    <select
                      value={o.score}
                      onChange={e =>
                        setEdit({
                          ...edit,
                          options: edit.options.map((v, j) =>
                            j === i
                              ? { ...v, score: Number(e.target.value) }
                              : v
                          )
                        })
                      }
                    >
                      {(edit.options.length === 4
                        ? [1, 2, 3, 4]
                        : edit.category === 'TKP'
                          ? [1, 2, 3, 4, 5]
                          : [0, 5]
                      ).map(s => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                </div>
              ))}
              <label>
                Pembahasan Ringkas &amp; Akurat
                <textarea
                  required
                  rows={3}
                  data-testid="admin-edit-explanation"
                  value={edit.explanation}
                  onChange={e =>
                    setEdit({ ...edit, explanation: e.target.value })
                  }
                />
              </label>
              <label>
                Cara Cepat / Tips (Opsional)
                <textarea
                  rows={2}
                  value={edit.tip || ''}
                  onChange={e => setEdit({ ...edit, tip: e.target.value })}
                />
              </label>
              <div className="question-actions">
                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => setEdit(null)}
                >
                  Batal
                </button>
                <button
                  className="btn admin-cat-btn"
                  data-admin-cat="questions"
                  disabled={busy}
                  data-testid="admin-edit-save-btn"
                >
                  <Save size={16} />
                  Simpan Soal
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
      <AdminMemberResultModal
        member={selectedMemberReport}
        onClose={() => setSelectedMemberReport(null)}
      />
      {showSmartImportModal && (
        <AdminXlsImportModal
          existingQuestions={rows.map(r => r.payload)}
          onClose={() => setShowSmartImportModal(false)}
          onConfirmImport={async questionsToCommit => {
            await persistQuestionsBatch(questionsToCommit);
            setNote(
              `${questionsToCommit.length} soal dari Excel berhasil diimpor / diperbarui in-place berdasarkan kode (0 duplikat, URL SEO tetap aman).`
            );
          }}
        />
      )}
      <AdminStickySaveBar
        dirtyCount={dirtyCatalogInfo.count}
        label={dirtyCatalogInfo.label}
        saving={publicSyncState === 'syncing' || savingEntitlements}
        onSave={() => {
          if (tab === 'qris_settings') {
            handleSaveGlobalQris();
            return;
          }
          if (tab === 'public_cms') {
            const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
            handleSavePublicContent(fakeEvent);
            return;
          }
          const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
          handleSavePackagesAndPromo(fakeEvent);
        }}
        onDiscard={handleDiscardCatalogDrafts}
      />
      </div>

      <AdminMobileBottomNav
        activeTab={tab}
        mobileMenuOpen={mobileMenuOpen}
        pendingOrdersCount={pendingOrdersCount}
        onSelectTab={selectAdminTab}
        onToggleMenu={() => setMobileMenuOpen(prev => !prev)}
      />
    </div>
  );
}
