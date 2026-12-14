import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Archive,
  Check,
  CheckCircle2,
  Copy,
  Database,
  FileSpreadsheet,
  KeyRound,
  LayoutTemplate,
  Layers,
  MessageCircle,
  PackageCheck,
  Plus,
  QrCode,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  ShieldAlert,
  ShoppingBag,
  Tag,
  Upload,
  UserCheck,
  Users,
  XCircle
} from 'lucide-react';
import { api, configured, isProdMode } from './api';
import Papa from 'papaparse';
import {
  ALL_2027_QUESTIONS,
  PACKAGES_2027,
  PPPK_2027_QUESTIONS
} from './data/bank2027';
import {
  ADMIN_DUAL_MODE_QUESTIONS,
  classifyQuestionEdition,
  classifyQuestionTrack,
  getTrackLabel,
  TRIAL_TRACKS
} from './data/dualModeBanks';
import {
  approveOrder,
  buildCustomerWhatsAppApprovalUrl,
  buildSafeCsvFromQuestions,
  calculateDiscountPercent,
  createOrder,
  DEFAULT_PROMO_CONFIG_2027,
  DEFAULT_PUBLIC_CONTENT_2027,
  DEFAULT_SALES_PACKAGES_2027,
  DEFAULT_TESTIMONIALS_2027,
  formatRupiah,
  getLocalHistory,
  getManagedUsers,
  getOrders,
  getPromoConfig,
  getPublicContent,
  getSalesPackages,
  getTestimonials,
  regenerateUserLoginCode,
  rejectOrder,
  saveManagedUsers,
  savePromoConfig,
  savePublicContent,
  saveSalesPackages,
  saveTestimonials
} from './engine/localCatStorage';
import type {
  ExamEdition,
  ManagedUser2027,
  OrderRecord2027,
  PromoConfig2027,
  PublicContent2027,
  Question,
  SalesPackage2027,
  Testimonial2027,
  TrialTrackId
} from './types';

type Row = {
  code: string;
  version: number;
  payload: Question;
  archived: boolean;
};

const fresh = (
  defaultTrack: TrialTrackId = 'CPNS_UMUM',
  defaultEdition: ExamEdition = '2027'
): Question => ({
  code: '',
  category: 'TWK',
  subTrack: 'TWK',
  examTrack: defaultTrack === 'CPNS_UMUM' ? 'CPNS' : 'PPPK',
  testTrack: defaultTrack,
  examEdition: defaultEdition,
  topic: '',
  stem: '',
  options: ['A', 'B', 'C', 'D', 'E'].map((id, i) => ({
    id,
    text: '',
    score: i === 0 ? 5 : 0,
    reason: ''
  })),
  explanation: '',
  tip: ''
});

export default function Admin({
  hasServerSession = false,
  onError,
  onPromoUpdated,
  onSalesPackagesUpdated,
  onPublicContentUpdated,
  onTestimonialsUpdated,
  onPreviewQris
}: {
  hasServerSession?: boolean;
  onError: (s: string) => void;
  onPromoUpdated?: (p: PromoConfig2027) => void;
  onSalesPackagesUpdated?: (pkgs: SalesPackage2027[]) => void;
  onPublicContentUpdated?: (content: PublicContent2027) => void;
  onTestimonialsUpdated?: (items: Testimonial2027[]) => void;
  onPreviewQris?: () => void;
}) {
  const useRemoteAdminApi = configured && hasServerSession;
  const [tab, setTab] = useState('orders');
  const tabContentRef = useRef<HTMLDivElement | null>(null);
  const [rows, setRows] = useState<Row[]>(() =>
    ADMIN_DUAL_MODE_QUESTIONS.map(q => ({
      code: q.code,
      version: 1,
      payload: q,
      archived: false
    }))
  );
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
  const [testimonials, setTestimonials] = useState<Testimonial2027[]>(() =>
    getTestimonials()
  );
  const [newTestiName, setNewTestiName] = useState('');
  const [newTestiText, setNewTestiText] = useState('');
  const [promoForm, setPromoForm] = useState<PromoConfig2027>(() =>
    getPromoConfig()
  );
  const [lastApprovedCode, setLastApprovedCode] = useState<{
    buyerName: string;
    buyerEmail: string;
    buyerWhatsapp: string;
    packageTitle: string;
    loginCode: string;
  } | null>(null);
  const [copiedCode, setCopiedCode] = useState('');
  const [manualBuyerName, setManualBuyerName] = useState('');
  const [manualBuyerEmail, setManualBuyerEmail] = useState('');
  const [manualBuyerWhatsapp, setManualBuyerWhatsapp] = useState('');
  const [manualPackageId, setManualPackageId] = useState(
    () => getSalesPackages()[0]?.id || 'paket-pppk-guru-bidang'
  );

  const [reports, setReports] = useState<
    {
      id: string;
      title: string;
      status: string;
      result: { total: number; maximum: number } | null;
    }[]
  >(() =>
    getLocalHistory().map(h => ({
      id: h.id || 'local-1',
      title: h.title || 'Tryout CAT BKN',
      status: h.status || 'submitted',
      result: h.result
        ? { total: h.result.total, maximum: h.result.maximum }
        : null
    }))
  );
  const [query, setQuery] = useState('');
  const [edit, setEdit] = useState<Question | null>(null);
  const [imported, setImported] = useState<Question[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [ordersSyncWarning, setOrdersSyncWarning] = useState('');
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

  async function load() {
    if (isProdMode() && (!configured || !hasServerSession)) {
      setRows([]);
      throw new Error(
        !configured
          ? 'Layanan database Admin belum terhubung ke Supabase produksi (Fail-Closed).'
          : 'Sesi login berakhir. Silakan masuk kembali.'
      );
    }
    if (!useRemoteAdminApi) {
      setRows(
        ADMIN_DUAL_MODE_QUESTIONS.map(q => ({
          code: q.code,
          version: 1,
          payload: q,
          archived: false
        }))
      );
      return;
    }
    setRows(await api<Row[]>('admin_questions'));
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

  useEffect(() => {
    ordersApiPausedRef.current = false;
    setOrdersSyncWarning('');
    task(load);
    void syncOrdersAndUsers(true, true);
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

  function validate(q: Question) {
    if (
      !/^[A-Za-z0-9_-]{1,40}$/.test(q.code) ||
      q.stem.length < 10 ||
      !q.explanation ||
      q.explanation.length < 10 ||
      q.options.length !== 5 ||
      new Set(q.options.map(o => o.text.trim())).size !== 5 ||
      q.options.some(o => !o.text.trim()) ||
      q.options.filter(o => o.score === 5).length !== 1
    ) {
      throw new Error(
        'Periksa kode, soal, lima opsi berbeda, satu bobot 5, dan pembahasan.'
      );
    }
    if (q.category === 'TKP') {
      if (
        q.options.some(
          o => !Number.isInteger(o.score) || o.score! < 1 || o.score! > 5
        )
      ) {
        throw new Error('Bobot TKP harus 1–5.');
      }
    } else if (q.options.some(o => o.score !== 0 && o.score !== 5)) {
      throw new Error('TWK/TIU memakai bobot 0 atau 5.');
    }
  }

  const [questionPage, setQuestionPage] = useState(1);
  const [bankTrackFilter, setBankTrackFilter] = useState<TrialTrackId | 'ALL'>(
    'CPNS_UMUM'
  );
  const [bankEditionFilter, setBankEditionFilter] = useState<
    ExamEdition | 'ALL'
  >('ALL');
  const [bankSubtestFilter, setBankSubtestFilter] = useState<string>('ALL');
  const [orderStatusFilter, setOrderStatusFilter] = useState<
    'all' | 'pending' | 'approved' | 'rejected'
  >('all');
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const QUESTION_PAGE_SIZE = 25;

  const bankTrackStats = useMemo(() => {
    const map: Record<
      TrialTrackId,
      { total: number; count2025: number; count2026: number; count2027: number }
    > = {
      CPNS_UMUM: { total: 0, count2025: 0, count2026: 0, count2027: 0 },
      PPPK_GURU: { total: 0, count2025: 0, count2026: 0, count2027: 0 },
      PPPK_NAKES: { total: 0, count2025: 0, count2026: 0, count2027: 0 },
      PPPK_NONGURU_TEKNIS: { total: 0, count2025: 0, count2026: 0, count2027: 0 }
    };
    rows.forEach(r => {
      const tr = classifyQuestionTrack(r.payload);
      const ed = classifyQuestionEdition(r.payload);
      map[tr].total += 1;
      if (ed === '2025') map[tr].count2025 += 1;
      else if (ed === '2026') map[tr].count2026 += 1;
      else map[tr].count2027 += 1;
    });
    return map;
  }, [rows]);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(r => {
      const tr = classifyQuestionTrack(r.payload);
      const ed = classifyQuestionEdition(r.payload);
      const sub = (r.payload.subTrack || r.payload.category).toUpperCase();
      if (bankTrackFilter !== 'ALL' && tr !== bankTrackFilter) return false;
      if (bankEditionFilter !== 'ALL' && ed !== bankEditionFilter) return false;
      if (bankSubtestFilter !== 'ALL' && sub !== bankSubtestFilter)
        return false;
      if (!q) return true;
      return (
        r.code.toLowerCase().includes(q) ||
        r.payload.category.toLowerCase().includes(q) ||
        sub.toLowerCase().includes(q) ||
        r.payload.topic.toLowerCase().includes(q) ||
        r.payload.stem.toLowerCase().includes(q) ||
        (r.payload.regulationRef || '').toLowerCase().includes(q)
      );
    });
  }, [rows, query, bankTrackFilter, bankEditionFilter, bankSubtestFilter]);

  const activeTrack2025Count = useMemo(
    () =>
      rows.filter(r => {
        const tr = classifyQuestionTrack(r.payload);
        if (bankTrackFilter !== 'ALL' && tr !== bankTrackFilter) return false;
        return classifyQuestionEdition(r.payload) === '2025';
      }).length,
    [rows, bankTrackFilter]
  );

  const activeTrack2026Count = useMemo(
    () =>
      rows.filter(r => {
        const tr = classifyQuestionTrack(r.payload);
        if (bankTrackFilter !== 'ALL' && tr !== bankTrackFilter) return false;
        return classifyQuestionEdition(r.payload) === '2026';
      }).length,
    [rows, bankTrackFilter]
  );

  const activeTrack2027Count = useMemo(
    () =>
      rows.filter(r => {
        const tr = classifyQuestionTrack(r.payload);
        if (bankTrackFilter !== 'ALL' && tr !== bankTrackFilter) return false;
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

  const pendingOrdersCount = orders.filter(o => o.status === 'pending').length;
  const approvedOrdersCount = orders.filter(
    o => o.status === 'approved'
  ).length;
  const rejectedOrdersCount = orders.filter(
    o => o.status === 'rejected'
  ).length;

  const filteredOrders = useMemo(() => {
    const q = orderSearchQuery.trim().toLowerCase();
    return orders.filter(ord => {
      if (orderStatusFilter !== 'all' && ord.status !== orderStatusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        ord.id.toLowerCase().includes(q) ||
        ord.buyerName.toLowerCase().includes(q) ||
        ord.buyerEmail.toLowerCase().includes(q) ||
        (ord.buyerWhatsapp || '').toLowerCase().includes(q) ||
        ord.packageTitle.toLowerCase().includes(q) ||
        (ord.loginCode || '').toLowerCase().includes(q)
      );
    });
  }, [orders, orderStatusFilter, orderSearchQuery]);

  const filteredManagedUsers = useMemo(() => {
    const q = userSearchQuery.trim().toLowerCase();
    if (!q) return managedUsers;
    return managedUsers.filter(
      u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.whatsapp || '').toLowerCase().includes(q) ||
        u.packageTitle.toLowerCase().includes(q) ||
        (u.loginCode || '').toLowerCase().includes(q)
    );
  }, [managedUsers, userSearchQuery]);

  function handleCopyLoginCode(code: string) {
    try {
      const p = navigator.clipboard?.writeText(code);
      if (p && typeof p.catch === 'function') {
        void p.catch(() => {});
      }
    } catch {
      // Fallback
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2500);
  }

  function handleApproveOrder(orderId: string) {
    if (useRemoteAdminApi) {
      void task(async () => {
        const res = await api<{ order: OrderRecord2027 }>(
          'admin_approve_order',
          { order_id: orderId }
        );
        await syncOrdersAndUsers(true);
        setLastApprovedCode({
          buyerName: res.order.buyerName,
          buyerEmail: res.order.buyerEmail,
          buyerWhatsapp: res.order.buyerWhatsapp || '081234567890',
          packageTitle: res.order.packageTitle,
          loginCode: res.order.loginCode
        });
        setNote(
          `Order ${res.order.buyerName} (${res.order.buyerEmail}) DISETUJUI di server. Kode Masuk 8 Angka: ${res.order.loginCode}`
        );
      });
      return;
    }
    const res = approveOrder(orderId);
    setOrders(res.orders);
    setManagedUsers(res.users);
    setLastApprovedCode({
      buyerName: res.order.buyerName,
      buyerEmail: res.order.buyerEmail,
      buyerWhatsapp: res.order.buyerWhatsapp || '081234567890',
      packageTitle: res.order.packageTitle,
      loginCode: res.order.loginCode
    });
    setNote(
      `Order ${res.order.buyerName} (${res.order.buyerEmail}) DISETUJUI. Kode Masuk 8 Angka otomatis dibuat: ${res.order.loginCode}`
    );
  }

  function handleRejectOrder(orderId: string) {
    if (useRemoteAdminApi) {
      void task(async () => {
        await api('admin_reject_order', { order_id: orderId });
        await syncOrdersAndUsers(true);
        setLastApprovedCode(null);
        setNote(`Order #${orderId} telah DITOLAK & akses peserta dinonaktifkan.`);
      });
      return;
    }
    const res = rejectOrder(orderId);
    setOrders(res.orders);
    setManagedUsers(res.users);
    setLastApprovedCode(null);
    setNote(`Order #${orderId} telah DITOLAK.`);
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
        setLastApprovedCode({
          buyerName: res.order.buyerName,
          buyerEmail: res.order.buyerEmail,
          buyerWhatsapp: res.order.buyerWhatsapp || '081234567890',
          packageTitle: res.order.packageTitle,
          loginCode: res.order.loginCode
        });
        setManualBuyerName('');
        setManualBuyerEmail('');
        setManualBuyerWhatsapp('');
        setNote(
          `Peserta ${res.order.buyerName} ditambahkan & diaktifkan di server dengan Kode Masuk 8 Angka: ${res.order.loginCode}`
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
    setLastApprovedCode({
      buyerName: res.order.buyerName,
      buyerEmail: res.order.buyerEmail,
      buyerWhatsapp: res.order.buyerWhatsapp || '081234567890',
      packageTitle: res.order.packageTitle,
      loginCode: res.order.loginCode
    });
    setManualBuyerName('');
    setManualBuyerEmail('');
    setManualBuyerWhatsapp('');
    setNote(
      `Peserta ${res.order.buyerName} ditambahkan & disetujui otomatis dengan Kode Masuk 8 Angka: ${res.order.loginCode}`
    );
  }

  function handleSavePackagesAndPromo(e: React.FormEvent) {
    e.preventDefault();
    const savedPkgs = saveSalesPackages(salesPackages);
    const savedPromo = savePromoConfig(promoForm);
    setSalesPackages(savedPkgs);
    setPromoForm(savedPromo);
    onSalesPackagesUpdated?.(savedPkgs);
    onPromoUpdated?.(savedPromo);
    setNote(
      'Seluruh Paket Penjualan (PPPK Guru & Bidang Lainnya / Non-Guru) beserta Gambar QRIS per paket berhasil disimpan.'
    );
  }

  function handlePackageQrisUpload(
    pkgId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 600000) {
      onError('Ukuran gambar QRIS maksimum 600 KB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const updated = salesPackages.map(sp =>
          sp.id === pkgId
            ? { ...sp, qrisImageUrl: reader.result as string }
            : sp
        );
        setSalesPackages(updated);
        const saved = saveSalesPackages(updated);
        onSalesPackagesUpdated?.(saved);
        setNote(`Gambar QRIS khusus untuk paket ${pkgId} berhasil diperbarui.`);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  function handleSavePublicContent(e: React.FormEvent) {
    e.preventDefault();
    const savedContent = savePublicContent(publicContent);
    const savedPromo = savePromoConfig(promoForm);
    setPublicContent(savedContent);
    setPromoForm(savedPromo);
    onPublicContentUpdated?.(savedContent);
    onPromoUpdated?.(savedPromo);
    setNote(
      'Judul halaman, Hero Banner, serta seluruh konten publik berhasil diperbarui.'
    );
  }

  const adminMenuItems: {
    id: string;
    label: string;
    shortTitle: string;
    subLabel: string;
    badge?: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'orders',
      label: `Order & Pengguna (${orders.length})`,
      shortTitle: 'Order & Akun',
      subLabel: `${pendingOrdersCount} menunggu · ${managedUsers.length} akun`,
      badge: String(orders.length),
      icon: <ShoppingBag size={17} />
    },
    {
      id: 'sales_packages',
      label: 'Edit Paket & QRIS Per Paket',
      shortTitle: 'Paket & QRIS',
      subLabel: `${salesPackages.length} paket formasi`,
      badge: String(salesPackages.length),
      icon: <Tag size={17} />
    },
    {
      id: 'public_cms',
      label: 'Edit Hero Banner & Publik',
      shortTitle: 'Hero & Publik',
      subLabel: 'Teks & kuota promo',
      icon: <LayoutTemplate size={17} />
    },
    {
      id: 'testimonials',
      label: `Testimoni (${testimonials.length})`,
      shortTitle: 'Testimoni',
      subLabel: 'Ulasan peserta',
      badge: String(testimonials.length),
      icon: <MessageCircle size={17} />
    },
    {
      id: 'questions',
      label: `Bank soal (${rows.length})`,
      shortTitle: 'Bank Soal',
      subLabel: `${rows.length} butir soal`,
      badge: String(rows.length),
      icon: <Database size={17} />
    },
    {
      id: 'packages',
      label: 'Paket Ujian',
      shortTitle: 'Modul Ujian',
      subLabel: 'Durasi & komposisi',
      icon: <Layers size={17} />
    },
    {
      id: 'reports',
      label: 'Hasil Ujian',
      shortTitle: 'Hasil Ujian',
      subLabel: `${reports.length} riwayat sesi`,
      badge: String(reports.length),
      icon: <UserCheck size={17} />
    }
  ];

  const selectAdminTab = (nextTab: string) => {
    setTab(nextTab);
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
    if (typeof window !== 'undefined' && window.innerWidth < 900) {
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
    <div className="admin-dashboard-shell admin-command-theme admin-mobile-fixed">
      <header className="admin-exec-header">
        <div className="admin-exec-copy">
          <span className="admin-exec-badge">Panel Pengelola</span>
          <h1>Dashboard Pengelola</h1>
          <p>
            Kelola order masuk, akun member, paket QRIS, konten publik, dan{' '}
            {rows.length} butir bank soal.
          </p>
        </div>
        <div className="admin-exec-actions">
          {onPreviewQris && (
            <button
              type="button"
              className="btn gold small admin-preview-qris-btn"
              onClick={onPreviewQris}
            >
              <QrCode size={15} /> Pratinjau Popup QRIS
            </button>
          )}
        </div>
      </header>

      {/* Ringkasan Eksekutif Admin (2x2 di Ponsel, 4 Kolom di Desktop, Klik Langsung Buka Menu) */}
      <section
        className="stats admin-summary-stats four-cols"
        aria-label="Ringkasan metrik admin"
      >
        <button
          type="button"
          className={`stat admin-stat-card ${tab === 'orders' ? 'is-focused' : ''}`}
          onClick={() => selectAdminTab('orders')}
        >
          <span className="stat-icon">
            <ShoppingBag size={18} />
          </span>
          <span className="admin-stat-copy">
            <span className="stat-label">Order Masuk</span>
            <strong className="tabular-num">{orders.length} Order</strong>
            <small>
              {pendingOrdersCount} menunggu · {approvedOrdersCount} aktif
            </small>
          </span>
        </button>
        <button
          type="button"
          className="stat admin-stat-card"
          onClick={() => selectAdminTab('orders')}
        >
          <span className="stat-icon">
            <Users size={18} />
          </span>
          <span className="admin-stat-copy">
            <span className="stat-label">Akun Member</span>
            <strong className="tabular-num">{managedUsers.length} Akun</strong>
            <small>Kode masuk 8 angka</small>
          </span>
        </button>
        <button
          type="button"
          className={`stat admin-stat-card ${
            tab === 'sales_packages' ? 'is-focused' : ''
          }`}
          onClick={() => selectAdminTab('sales_packages')}
        >
          <span className="stat-icon">
            <PackageCheck size={18} />
          </span>
          <span className="admin-stat-copy">
            <span className="stat-label">Paket Formasi</span>
            <strong className="tabular-num">{salesPackages.length} Paket</strong>
            <small>QRIS & harga promo</small>
          </span>
        </button>
        <button
          type="button"
          className={`stat admin-stat-card ${
            tab === 'questions' ? 'is-focused' : ''
          }`}
          onClick={() => selectAdminTab('questions')}
        >
          <span className="stat-icon">
            <Database size={18} />
          </span>
          <span className="admin-stat-copy">
            <span className="stat-label">Bank Soal</span>
            <strong className="tabular-num">{rows.length} Butir</strong>
            <small>SKD & Kompetensi PPPK</small>
          </span>
        </button>
      </section>

      {/* MENU FITUR ADMIN (BENTO GRID RESPONSIF — TANPA TEKS TERPOTONG / TANPA SCROLL SAMPING DI HP) */}
      <div
        className="admin-tabs admin-bento-nav"
        role="tablist"
        aria-label="Menu fitur pengelola"
      >
        {adminMenuItems.map(item => (
          <button
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            aria-label={item.label}
            className={`admin-bento-tab ${tab === item.id ? 'active' : ''}`}
            key={item.id}
            onClick={() => selectAdminTab(item.id)}
          >
            <span className="admin-bento-tab-top">
              <span className="admin-bento-icon">{item.icon}</span>
              {item.badge && (
                <span className="admin-bento-count tabular-num">
                  {item.badge}
                </span>
              )}
            </span>
            <span className="admin-bento-copy">
              <strong>{item.shortTitle}</strong>
              <small>{item.subLabel}</small>
            </span>
          </button>
        ))}
      </div>

      <div
        ref={tabContentRef}
        className="admin-tab-panel-anchor"
        aria-hidden="true"
      />

      {note && (
        <div className="notice success admin-compact-notice">
          <CheckCircle2 size={18} />
          <span>{note}</span>
        </div>
      )}

      {ordersSyncWarning && (
        <div
          className="notice warn admin-compact-notice"
          role="status"
          data-testid="admin-orders-sync-warning"
        >
          <ShieldAlert size={18} />
          <span>{ordersSyncWarning}</span>
          <button
            type="button"
            className="btn ghost small"
            onClick={() => void syncOrdersAndUsers(false, true)}
          >
            <RefreshCw size={14} /> Coba Sinkron Ulang
          </button>
        </div>
      )}

      {/* TAB 1: PENGELOLAAN ORDER BERSIH & RAPI + MANAJEMEN AKUN PENGGUNA (100% FIX PONSEL) */}
      {tab === 'orders' && (
        <div className="admin-orders-users-layout">
          {lastApprovedCode && (
            <div
              className="admin-generated-code-banner"
              role="status"
              data-testid="generated-login-code-banner"
            >
              <div className="generated-code-info">
                <span className="eyebrow">
                  <KeyRound size={14} /> KODE MASUK 8 ANGKA BERHASIL DIBUAT
                </span>
                <h3>
                  Akun {lastApprovedCode.buyerName} ({lastApprovedCode.buyerEmail}
                  ) Telah Aktif
                </h3>
                <p>
                  Paket: <b>{lastApprovedCode.packageTitle}</b> · WA:{' '}
                  <b>{lastApprovedCode.buyerWhatsapp}</b>
                </p>
              </div>
              <div className="generated-code-actions-wrap">
                <div className="generated-code-box">
                  <code data-testid="auto-generated-code">
                    {lastApprovedCode.loginCode}
                  </code>
                  <button
                    type="button"
                    className="btn gold small"
                    onClick={() =>
                      handleCopyLoginCode(lastApprovedCode.loginCode)
                    }
                  >
                    <Copy size={14} />{' '}
                    {copiedCode === lastApprovedCode.loginCode
                      ? 'Tersalin!'
                      : 'Salin Kode'}
                  </button>
                </div>
                <a
                  href={buildCustomerWhatsAppApprovalUrl({
                    customerName: lastApprovedCode.buyerName,
                    customerEmail: lastApprovedCode.buyerEmail,
                    customerWhatsapp: lastApprovedCode.buyerWhatsapp,
                    packageTitle: lastApprovedCode.packageTitle,
                    loginCode: lastApprovedCode.loginCode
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

          {/* SEKSI 1: PENGELOLAAN ORDER BERSIH & RAPI */}
          <section className="question-card admin-section-card">
            <div className="admin-section-header-bar">
              <div>
                <h2>Order Masuk ({orders.length})</h2>
                <p>
                  Setujui pembayaran untuk menerbitkan kode masuk 8 angka dan
                  tautan konfirmasi WhatsApp.
                </p>
              </div>
            </div>

            {/* Filter Status & Pencarian Order */}
            <div className="admin-order-toolbar">
              <div
                className="admin-order-filter-pills"
                role="group"
                aria-label="Filter status order"
              >
                <button
                  type="button"
                  className={`admin-filter-chip ${
                    orderStatusFilter === 'all' ? 'active' : ''
                  }`}
                  onClick={() => setOrderStatusFilter('all')}
                >
                  Semua ({orders.length})
                </button>
                <button
                  type="button"
                  className={`admin-filter-chip is-pending ${
                    orderStatusFilter === 'pending' ? 'active' : ''
                  }`}
                  onClick={() => setOrderStatusFilter('pending')}
                >
                  Menunggu ({pendingOrdersCount})
                </button>
                <button
                  type="button"
                  className={`admin-filter-chip is-approved ${
                    orderStatusFilter === 'approved' ? 'active' : ''
                  }`}
                  onClick={() => setOrderStatusFilter('approved')}
                >
                  Disetujui ({approvedOrdersCount})
                </button>
                {rejectedOrdersCount > 0 && (
                  <button
                    type="button"
                    className={`admin-filter-chip is-rejected ${
                      orderStatusFilter === 'rejected' ? 'active' : ''
                    }`}
                    onClick={() => setOrderStatusFilter('rejected')}
                  >
                    Ditolak ({rejectedOrdersCount})
                  </button>
                )}
              </div>

              <label className="admin-compact-search">
                <Search size={15} />
                <input
                  type="search"
                  placeholder="Cari nama, email, WA, atau ID order…"
                  aria-label="Cari order masuk"
                  value={orderSearchQuery}
                  onChange={e => setOrderSearchQuery(e.target.value)}
                />
              </label>
            </div>

            {/* Daftar Order Responsif (Kartu Rapi Anti-Overflow di Ponsel & Desktop) */}
            {filteredOrders.length === 0 ? (
              <div className="admin-empty-box">
                <p>Tidak ada data order yang cocok dengan filter saat ini.</p>
              </div>
            ) : (
              <div className="admin-order-cards-grid">
                {filteredOrders.map(ord => {
                  const statusLabel =
                    ord.status === 'approved'
                      ? 'Disetujui'
                      : ord.status === 'rejected'
                        ? 'Ditolak'
                        : 'Menunggu';
                  return (
                    <article
                      key={ord.id}
                      className={`admin-order-card is-${ord.status}`}
                    >
                      <div className="admin-order-card-head">
                        <div className="admin-order-id-group">
                          <span className="admin-order-id tabular-num">
                            {ord.id}
                          </span>
                          <span
                            className={`pill ${
                              ord.status === 'approved'
                                ? 'pg-pass'
                                : ord.status === 'rejected'
                                  ? 'pg-fail'
                                  : 'gold-pill'
                            }`}
                          >
                            {statusLabel}
                          </span>
                        </div>
                        <strong className="admin-order-amount tabular-num">
                          {formatRupiah(ord.amount)}
                        </strong>
                      </div>

                      <div className="admin-order-card-body">
                        <div className="admin-order-buyer">
                          <strong>{ord.buyerName}</strong>
                          <span className="admin-order-contact">
                            {ord.buyerEmail}
                          </span>
                          <span className="admin-order-contact">
                            WA: {ord.buyerWhatsapp || '—'}
                          </span>
                        </div>

                        <div className="admin-order-meta-row">
                          <div className="admin-order-meta-item">
                            <small>PAKET PILIHAN</small>
                            <span>{ord.packageTitle}</span>
                          </div>

                          <div className="admin-order-meta-item">
                            <small>KODE MASUK (8 ANGKA)</small>
                            {ord.loginCode ? (
                              <div className="code-badge-inline">
                                <code
                                  className="tabular-num"
                                  data-testid={`order-code-${ord.id}`}
                                >
                                  {ord.loginCode}
                                </code>
                                <button
                                  type="button"
                                  className="text-button"
                                  onClick={() =>
                                    handleCopyLoginCode(ord.loginCode)
                                  }
                                >
                                  {copiedCode === ord.loginCode
                                    ? 'Disalin'
                                    : 'Salin'}
                                </button>
                              </div>
                            ) : (
                              <span className="admin-code-placeholder">
                                Terbit otomatis saat disetujui
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="admin-order-card-actions">
                        <button
                          type="button"
                          className="btn small admin-approve-btn"
                          onClick={() => handleApproveOrder(ord.id)}
                        >
                          <Check size={14} /> Setujui
                        </button>
                        <button
                          type="button"
                          className="btn secondary small admin-reject-btn"
                          onClick={() => handleRejectOrder(ord.id)}
                        >
                          <XCircle size={14} /> Tolak
                        </button>
                        {ord.status === 'approved' && ord.loginCode && (
                          <a
                            href={buildCustomerWhatsAppApprovalUrl({
                              customerName: ord.buyerName,
                              customerEmail: ord.buyerEmail,
                              customerWhatsapp:
                                ord.buyerWhatsapp || '081234567890',
                              packageTitle: ord.packageTitle,
                              loginCode: ord.loginCode
                            })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn wa-confirm-btn small admin-wa-btn"
                            data-testid={`wa-order-customer-${ord.id}`}
                          >
                            <MessageCircle size={14} /> Kirim WA Customer
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* SEKSI 2: DAFTAR PENGGUNA & KODE MASUK 8 ANGKA SETIAP USER */}
          <section className="question-card admin-section-card">
            <div className="admin-section-header-bar">
              <div>
                <h2>Akun Member & Kode Masuk ({managedUsers.length})</h2>
                <p>
                  Tambahkan akun baru atau perbarui kode masuk 8 angka peserta.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleCreateManualOrder}
              className="admin-quick-user-form"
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
                <Plus size={15} /> Buat Akun & Kode 8 Angka
              </button>
            </form>

            <div className="admin-user-toolbar">
              <label className="admin-compact-search">
                <Search size={15} />
                <input
                  type="search"
                  placeholder="Cari pengguna berdasarkan nama, email, WA, atau kode…"
                  aria-label="Cari pengguna terdaftar"
                  value={userSearchQuery}
                  onChange={e => setUserSearchQuery(e.target.value)}
                />
              </label>
            </div>

            <div className="admin-user-cards-grid">
              {filteredManagedUsers.map(u => (
                <article
                  key={u.id}
                  className={`admin-user-card ${u.enabled ? 'is-active' : 'is-pending'}`}
                >
                  <div className="admin-user-card-head">
                    <div className="admin-user-identity">
                      <strong>{u.name}</strong>
                      <small>
                        {u.role === 'admin' ? 'Administrator' : 'Member VIP'}
                      </small>
                    </div>
                    <span
                      className={`pill ${
                        u.enabled ? 'pg-pass' : 'gold-pill'
                      }`}
                    >
                      {u.enabled ? 'Aktif' : 'Menunggu'}
                    </span>
                  </div>

                  <div className="admin-user-card-body">
                    <div className="admin-user-contact-box">
                      <span>{u.email}</span>
                      <small>WA: {u.whatsapp || '—'}</small>
                    </div>

                    <div className="admin-order-meta-row">
                      <div className="admin-order-meta-item">
                        <small>PAKET AKTIF</small>
                        <span>{u.packageTitle}</span>
                      </div>
                      <div className="admin-order-meta-item">
                        <small>KODE MASUK</small>
                        {u.loginCode ? (
                          <div className="code-badge-inline">
                            <code
                              className="tabular-num"
                              data-testid="user-login-code"
                            >
                              {u.loginCode}
                            </code>
                            <button
                              type="button"
                              className="text-button"
                              onClick={() => handleCopyLoginCode(u.loginCode)}
                            >
                              {copiedCode === u.loginCode
                                ? 'Tersalin'
                                : 'Salin'}
                            </button>
                          </div>
                        ) : (
                          <span className="admin-code-placeholder">
                            Menunggu Setujui Order
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="admin-user-card-actions">
                    {u.role !== 'admin' && (
                      <button
                        type="button"
                        className="btn secondary small"
                        onClick={() => {
                          if (useRemoteAdminApi) {
                            void task(async () => {
                              const res = await api<{ loginCode: string }>(
                                'admin_regenerate_code',
                                { user_id: u.id }
                              );
                              await syncOrdersAndUsers(true);
                              setNote(
                                `Kode Masuk 8 Angka baru untuk ${u.name}: ${res.loginCode}`
                              );
                            });
                            return;
                          }
                          const res = regenerateUserLoginCode(u.id);
                          setManagedUsers(res.users);
                          setOrders(res.orders);
                          setNote(
                            `Kode Masuk 8 Angka baru untuk ${res.user.name}: ${res.user.loginCode}`
                          );
                        }}
                      >
                        <RefreshCw size={13} /> Kode Baru
                      </button>
                    )}
                    {u.loginCode && (
                      <a
                        href={buildCustomerWhatsAppApprovalUrl({
                          customerName: u.name,
                          customerEmail: u.email,
                          customerWhatsapp: u.whatsapp || '081234567890',
                          packageTitle: u.packageTitle,
                          loginCode: u.loginCode
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn wa-confirm-btn small"
                      >
                        <MessageCircle size={13} /> WA Customer
                      </a>
                    )}
                    {u.role !== 'admin' && (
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
                                `Status akun ${u.name} berhasil diubah menjadi ${!u.enabled ? 'Aktif' : 'Nonaktif'}.`
                              );
                            });
                            return;
                          }
                          const next = managedUsers.map(item =>
                            item.id === u.id
                              ? { ...item, enabled: !item.enabled }
                              : item
                          );
                          setManagedUsers(saveManagedUsers(next));
                        }}
                      >
                        {u.enabled ? 'Nonaktifkan' : 'Aktifkan'}
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: EDIT PAKET PENJUALAN (PPPK GURU & BIDANG LAINNYA / NON-GURU) & QRIS PER PAKET */}
      {tab === 'sales_packages' && (
        <section className="question-card admin-section-card admin-pricing-card">
          <div className="admin-section-header-bar">
            <div>
              <h2>Paket Formasi & QRIS</h2>
              <p>
                Atur judul paket, harga promo, cakupan materi, dan gambar QRIS
                per paket.
              </p>
            </div>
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
                setNote('Paket penjualan & QRIS dikembalikan ke standar awal.');
              }}
            >
              <RotateCcw size={14} /> Reset Paket Default
            </button>
          </div>

          <form onSubmit={handleSavePackagesAndPromo} className="package-form">
            <div className="admin-packages-editor-grid">
              {salesPackages.map((sp, idx) => (
                <div className="admin-pkg-editor-box" key={sp.id}>
                  <div className="admin-pkg-editor-head">
                    <span className="pill dark">PAKET #{idx + 1}</span>
                    <strong>{sp.title}</strong>
                  </div>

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
                              ? { ...item, subtitle: e.target.value }
                              : item
                          )
                        )
                      }
                    />
                  </label>

                  <div className="form-grid">
                    <label>
                      Harga Normal / Coret (Rp)
                      <input
                        type="number"
                        required
                        min={1000}
                        step={1000}
                        aria-label={`Harga Normal Paket ${idx + 1}`}
                        value={sp.originalPrice}
                        onChange={e =>
                          setSalesPackages(prev =>
                            prev.map(item =>
                              item.id === sp.id
                                ? {
                                    ...item,
                                    originalPrice: Number(e.target.value)
                                  }
                                : item
                            )
                          )
                        }
                      />
                    </label>
                    <label>
                      Harga Diskon Promo (Rp)
                      <input
                        type="number"
                        required
                        min={1000}
                        step={1000}
                        aria-label={`Harga Promo Paket ${idx + 1}`}
                        value={sp.discountPrice}
                        onChange={e =>
                          setSalesPackages(prev =>
                            prev.map(item =>
                              item.id === sp.id
                                ? {
                                    ...item,
                                    discountPrice: Number(e.target.value)
                                  }
                                : item
                            )
                          )
                        }
                      />
                    </label>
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

                  <div className="admin-toolbar" style={{ marginTop: 6 }}>
                    <label className="btn secondary small">
                      <Upload size={14} /> Unggah Gambar QRIS {sp.title}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml"
                        hidden
                        onChange={e => handlePackageQrisUpload(sp.id, e)}
                      />
                    </label>
                    {sp.qrisImageUrl && (
                      <button
                        type="button"
                        className="btn secondary small"
                        onClick={() =>
                          setSalesPackages(prev =>
                            prev.map(item =>
                              item.id === sp.id
                                ? { ...item, qrisImageUrl: '' }
                                : item
                            )
                          )
                        }
                      >
                        Reset QRIS Vektor
                      </button>
                    )}
                  </div>
                </div>
              ))}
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
              <button type="submit" className="btn">
                <Save size={16} /> Simpan Semua Paket & QRIS Per Paket
              </button>
            </div>
          </form>
        </section>
      )}

      {/* TAB 3: EDIT HERO BANNER & SELURUH KONTEN PUBLIK */}
      {tab === 'public_cms' && (
        <section className="question-card admin-section-card admin-pricing-card">
          <div className="admin-section-header-bar">
            <div>
              <h2>Konten Hero & Pengaturan Publik</h2>
              <p>
                Perbarui judul utama, deskripsi singkat, target skor, dan sisa
                kuota promo di halaman depan.
              </p>
            </div>
            <button
              type="button"
              className="btn secondary small"
              onClick={() => {
                const reset = savePublicContent(DEFAULT_PUBLIC_CONTENT_2027);
                setPublicContent(reset);
                onPublicContentUpdated?.(reset);
                setNote('Konten publik dikembalikan ke default.');
              }}
            >
              <RotateCcw size={14} /> Reset Default
            </button>
          </div>

          <form onSubmit={handleSavePublicContent} className="package-form">

            <div className="form-grid">
              <label>
                Badge Promo Hero Banner
                <input
                  required
                  aria-label="Badge Promo Hero Banner"
                  value={publicContent.heroBadge}
                  onChange={e =>
                    setPublicContent({
                      ...publicContent,
                      heroBadge: e.target.value
                    })
                  }
                />
              </label>
              <label>
                Target Skor Kartu Hero (Contoh: 458 / 550)
                <input
                  required
                  aria-label="Target Skor Kartu Hero"
                  value={publicContent.heroTargetScore}
                  onChange={e =>
                    setPublicContent({
                      ...publicContent,
                      heroTargetScore: e.target.value
                    })
                  }
                />
              </label>
            </div>

            <label>
              Judul Utama Hero Banner (H2)
              <input
                required
                aria-label="Judul Utama Hero Banner"
                value={publicContent.heroTitle}
                onChange={e =>
                  setPublicContent({
                    ...publicContent,
                    heroTitle: e.target.value
                  })
                }
              />
            </label>

            <label>
              Isi / Deskripsi Persuasif Hero Banner
              <textarea
                rows={3}
                required
                aria-label="Isi Hero Banner"
                value={publicContent.heroDescription}
                onChange={e =>
                  setPublicContent({
                    ...publicContent,
                    heroDescription: e.target.value
                  })
                }
              />
            </label>

            <div className="form-grid">
              <label>
                Catatan Kaki Hero Banner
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

            <div className="admin-toolbar" style={{ marginTop: 10 }}>
              <button type="submit" className="btn">
                <Save size={16} /> Simpan Perubahan Hero Banner & Publik
              </button>
            </div>
          </form>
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
              <p>Tambah, ubah, atau hapus testimoni yang tampil di beranda.</p>
            </div>
            <button
              type="button"
              className="btn secondary small"
              onClick={() => {
                const resetList = saveTestimonials(DEFAULT_TESTIMONIALS_2027);
                setTestimonials(resetList);
                onTestimonialsUpdated?.(resetList);
                setNote('16 testimoni natural dikembalikan ke standar awal.');
              }}
            >
              <RotateCcw size={14} /> Reset 16 Testimoni Default
            </button>
          </div>

          <form
            className="admin-quick-testi-form"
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
              onTestimonialsUpdated?.(updated);
              setNewTestiName('');
              setNewTestiText('');
              setNote(`Testimoni dari ${nextItem.name} berhasil ditambahkan.`);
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
              <Plus size={15} /> Tambah Testimoni
            </button>
          </form>

          <form
            className="package-form"
            onSubmit={e => {
              e.preventDefault();
              const saved = saveTestimonials(testimonials);
              setTestimonials(saved);
              onTestimonialsUpdated?.(saved);
              setNote('Seluruh daftar testimoni peserta berhasil disimpan.');
            }}
          >
            <div className="admin-packages-editor-grid">
              {testimonials.map((item, idx) => (
                <div className="admin-pkg-editor-box" key={item.id}>
                  <div className="admin-pkg-editor-head">
                    <span className="pill dark">TESTIMONI #{idx + 1}</span>
                    <button
                      type="button"
                      className="btn secondary small"
                      aria-label={`Hapus Testimoni ${idx + 1}`}
                      disabled={testimonials.length <= 1}
                      onClick={() => {
                        const filtered = testimonials.filter(
                          t => t.id !== item.id
                        );
                        const saved = saveTestimonials(filtered);
                        setTestimonials(saved);
                        onTestimonialsUpdated?.(saved);
                        setNote(`Testimoni #${idx + 1} dihapus.`);
                      }}
                    >
                      <XCircle size={13} /> Hapus
                    </button>
                  </div>
                  <label>
                    Nama & Profesi Peserta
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
                      rows={2}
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
              ))}
            </div>

            <div className="admin-toolbar" style={{ marginTop: 12 }}>
              <button type="submit" className="btn">
                <Save size={16} /> Simpan Semua Testimoni
              </button>
            </div>
          </form>
        </section>
      )}

      {/* TAB 4: BANK SOAL TERSTRUKTUR PER JENIS TES & 2 MODE (CAT 2025 & CAT 2027) */}
      {tab === 'questions' && (
        <section
          className="question-card admin-section-card"
          data-testid="admin-question-bank-section"
        >
          <div className="admin-section-header-bar">
            <div>
              <h2>
                Bank Soal Terklasifikasi ({filteredRows.length} dari{' '}
                {rows.length} Butir)
              </h2>
              <p>
                Kelola bank soal per jenis tes dalam 3 mode siap pakai:{' '}
                <b>CAT 2025</b>, <b>CAT 2026</b>, dan <b>CAT 2027</b>.
              </p>
            </div>
          </div>

          {/* 1. PILIH JENIS TES (4 JALUR SPESIFIK + SEMUA) */}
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
              <span className="admin-track-title">Semua Jenis Tes</span>
              <strong className="tabular-num">{rows.length} Soal</strong>
              <small className="tabular-num">
                4 Jalur · CAT 2025, 2026 &amp; 2027
              </small>
            </button>
            {TRIAL_TRACKS.map(track => {
              const st = bankTrackStats[track.id];
              const isSelected = bankTrackFilter === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`admin-track-tab-${track.id}`}
                  className={`admin-bank-track-card ${
                    isSelected ? 'active' : ''
                  }`}
                  onClick={() => {
                    setBankTrackFilter(track.id);
                    setQuestionPage(1);
                  }}
                >
                  <span className="admin-track-title">{track.label}</span>
                  <strong className="tabular-num">{st.total} Soal</strong>
                  <small className="tabular-num">
                    2025: {st.count2025} · 2026: {st.count2026} · 2027: {st.count2027}
                  </small>
                </button>
              );
            })}
          </div>

          {/* 2. PILIH MODE SOAL (MODE CAT 2025, 2026 & 2027) */}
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
              Semua Mode ({activeTrack2025Count + activeTrack2026Count + activeTrack2027Count})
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

          <div className="admin-toolbar admin-questions-toolbar">
            <label className="search admin-compact-search">
              <Search size={16} />
              <input
                aria-label="Cari soal"
                placeholder="Cari kode, regulasi, materi, atau isi soal…"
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
                className="btn secondary small"
                onClick={() =>
                  setEdit(
                    fresh(
                      bankTrackFilter === 'ALL' ? 'CPNS_UMUM' : bankTrackFilter,
                      bankEditionFilter === 'ALL' ? '2027' : bankEditionFilter
                    )
                  )
                }
              >
                <Plus size={15} />
                Tambah soal
              </button>
              <button
                type="button"
                className="btn secondary small"
                onClick={() => {
                  PPPK_2027_QUESTIONS.forEach(validate);
                  setImported(PPPK_2027_QUESTIONS);
                }}
              >
                <Database size={15} />
                Siapkan 40 Soal PPPK
              </button>
              <label className="btn secondary small">
                <Upload size={15} />
                Impor JSON / CSV
              <input
                type="file"
                accept=".json,.csv,application/json,text/csv"
                hidden
                onChange={e => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  task(async () => {
                    if (f.size > 800000)
                      throw new Error('File maksimum 800 KB.');
                    const text = await f.text();
                    const parsed = f.name.endsWith('.csv')
                      ? Papa.parse<Record<string, string>>(text, {
                          header: true,
                          skipEmptyLines: true
                        })
                      : null;
                    if (parsed?.errors.length)
                      throw new Error(
                        'CSV tidak valid: ' + parsed.errors[0].message
                      );
                    const data: Question[] = parsed
                      ? parsed.data.map(r => ({
                          code: r.code,
                          category: r.category as Question['category'],
                          topic: r.topic,
                          stem: r.stem,
                          explanation: r.explanation,
                          tip: r.tip,
                          options: ['A', 'B', 'C', 'D', 'E'].map(id => ({
                            id,
                            text: r['option_' + id.toLowerCase()],
                            score: Number(r['score_' + id.toLowerCase()]),
                            reason: r['reason_' + id.toLowerCase()] || ''
                          }))
                        }))
                      : JSON.parse(text);
                    if (
                      !Array.isArray(data) ||
                      data.length < 1 ||
                      data.length > 200
                    )
                      throw new Error('Impor 1–200 soal per berkas.');
                    data.forEach(validate);
                    if (new Set(data.map(q => q.code)).size !== data.length)
                      throw new Error('Kode soal duplikat dalam berkas.');
                    setImported(data);
                  });
                  e.target.value = '';
                }}
              />
              </label>
            </div>
          </div>

          {imported && (
            <div className="notice">
              <div>
                <strong>{imported.length} soal valid secara struktur.</strong>
                <p>
                  {
                    imported.filter(q => rows.some(r => r.code === q.code))
                      .length
                  }{' '}
                  kode sudah ada dan akan diperbarui. Tinjau isi berkas sebelum
                  menyimpan.
                </p>
                <button
                  className="btn"
                  disabled={busy}
                  onClick={() =>
                    task(async () => {
                      if (isProdMode() && !useRemoteAdminApi) {
                        throw new Error(
                          !configured
                            ? 'Layanan database Admin belum terhubung ke Supabase produksi (Fail-Closed).'
                            : 'Sesi login berakhir. Silakan masuk kembali.'
                        );
                      }
                      if (useRemoteAdminApi) {
                        await api('admin_import', { questions: imported });
                        await load();
                      } else {
                        const byCode = new Map(rows.map(r => [r.code, r]));
                        imported.forEach(q => {
                          const existing = byCode.get(q.code);
                          byCode.set(q.code, {
                            code: q.code,
                            version: existing ? existing.version + 1 : 1,
                            payload: q,
                            archived: false
                          });
                        });
                        setRows(Array.from(byCode.values()));
                      }
                      setImported(null);
                      setNote('Impor berhasil disimpan.');
                    })
                  }
                >
                  Simpan impor
                </button>{' '}
                <button
                  className="btn secondary"
                  onClick={() => setImported(null)}
                >
                  Batal
                </button>
              </div>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              gap: 16,
              flexWrap: 'wrap',
              marginBottom: 8
            }}
          >
            <button
              className="text-button"
              onClick={() => {
                const exportList = filteredRows.map(r => r.payload);
                const blob = new Blob([JSON.stringify(exportList, null, 2)], {
                  type: 'application/json'
                });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `bank-soal-${bankTrackFilter.toLowerCase()}-${bankEditionFilter.toLowerCase()}.json`;
                a.click();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
              }}
            >
              Ekspor JSON filter aktif ({filteredRows.length} soal)
            </button>

            <button
              className="text-button"
              onClick={() => {
                const csv = buildSafeCsvFromQuestions(
                  filteredRows.map(r => r.payload)
                );
                const blob = new Blob([csv], {
                  type: 'text/csv;charset=utf-8;'
                });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `bank-soal-${bankTrackFilter.toLowerCase()}-${bankEditionFilter.toLowerCase()}-aman.csv`;
                a.click();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
              }}
            >
              <FileSpreadsheet
                size={13}
                style={{ verticalAlign: 'middle', marginRight: 4 }}
              />
              Ekspor CSV Aman ({filteredRows.length} soal)
            </button>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Jenis Tes &amp; Mode</th>
                  <th>Materi</th>
                  <th>Soal</th>
                  <th>Versi</th>
                  <th>Tindakan</th>
                </tr>
              </thead>
              <tbody>
                {pagedRows.map(r => {
                  const tr = classifyQuestionTrack(r.payload);
                  const ed = classifyQuestionEdition(r.payload);
                  return (
                    <tr key={r.code}>
                      <td data-label="Kode">
                        <strong>{r.code}</strong>
                        {r.archived && (
                          <small style={{ marginLeft: 6 }}>Diarsipkan</small>
                        )}
                      </td>
                      <td data-label="Jenis Tes & Mode">
                        <div className="admin-row-track-badges">
                          <span className="pill">{getTrackLabel(tr)}</span>
                          <span className={`pill edition-pill is-${ed}`}>
                            CAT {ed}
                          </span>
                        </div>
                      </td>
                      <td data-label="Materi">
                        <span className="pill">
                          {r.payload.subTrack || r.payload.category}
                        </span>
                      </td>
                      <td data-label="Soal">
                        <div>{r.payload.stem}</div>
                        {r.payload.regulationRef && (
                          <small className="text-muted">
                            {r.payload.regulationRef}
                          </small>
                        )}
                      </td>
                      <td data-label="Versi">v{r.version}</td>
                      <td
                        data-label="Tindakan"
                        className="admin-table-actions-cell"
                      >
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
                        aria-label={`${
                          r.archived ? 'Pulihkan' : 'Arsipkan'
                        } ${r.code}`}
                        disabled={busy}
                        onClick={() => {
                          if (
                            !confirm(
                              'Arsip dapat membuat paket terkait tidak dapat dimulai. Sesi berjalan tetap aman. Lanjutkan?'
                            )
                          )
                            return;
                          task(async () => {
                            if (isProdMode() && !useRemoteAdminApi) {
                              throw new Error(
                                !configured
                                  ? 'Layanan database Admin belum terhubung ke Supabase produksi (Fail-Closed).'
                                  : 'Sesi login berakhir. Silakan masuk kembali.'
                              );
                            }
                            if (useRemoteAdminApi) {
                              await api('admin_archive', {
                                code: r.code,
                                archived: !r.archived
                              });
                              await load();
                            } else {
                              setRows(prev =>
                                prev.map(item =>
                                  item.code === r.code
                                    ? { ...item, archived: !item.archived }
                                    : item
                                )
                              );
                            }
                          });
                        }}
                      >
                        <Archive size={16} />
                      </button>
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
              <span className="text-muted">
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
        <section className="question-card admin-section-card">
          <div className="admin-section-header-bar">
            <div>
              <h2>Hasil Ujian ({reports.length} Sesi)</h2>
              <p>Riwayat pengerjaan tryout dan skor peserta.</p>
            </div>
          </div>
          {reports.length === 0 ? (
            <div className="admin-empty-box">
              <p>Belum ada riwayat hasil ujian yang tercatat.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID sesi</th>
                    <th>Paket</th>
                    <th>Status</th>
                    <th>Nilai</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map(r => (
                    <tr key={r.id}>
                      <td data-label="ID Sesi">
                        <span className="admin-order-id">
                          {r.id.slice(0, 8)}
                        </span>
                      </td>
                      <td data-label="Paket">
                        <strong>{r.title}</strong>
                      </td>
                      <td data-label="Status">
                        <span className="pill">{r.status}</span>
                      </td>
                      <td data-label="Nilai">
                        <strong className="tabular-num">
                          {r.result
                            ? `${r.result.total}/${r.result.maximum}`
                            : '—'}
                        </strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {tab === 'packages' && (
        <section className="question-card admin-section-card">
          <div className="admin-section-header-bar">
            <div>
              <h2>Modul Latihan & Tryout</h2>
              <p>
                Atur judul, durasi, daftar soal, dan status terbit setiap paket.
              </p>
            </div>
          </div>
          <div className="package-grid">
            {(packageJson ? JSON.parse(packageJson) : []).map((p: any) => (
              <article className="package" key={p.id}>
                <span className="pill">
                  {p.mode === 'learn' ? 'Latihan' : 'Tryout'}
                </span>
                <h3>{p.title}</h3>
                <p>
                  {p.codes.length} soal · {Math.round(p.duration / 60)} menit ·{' '}
                  {p.published ? 'Terbit' : 'Draft'}
                </p>
                <button className="btn secondary" onClick={() => setPkg(p)}>
                  Edit paket
                </button>
              </article>
            ))}
          </div>
          <button
            className="btn"
            style={{ marginTop: 20 }}
            onClick={() =>
              setPkg({
                id: '',
                title: '',
                mode: 'learn',
                duration: 6000,
                codes: [],
                published: false,
                official_format: false
              })
            }
          >
            <Plus size={16} />
            Paket baru
          </button>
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
                  if (useRemoteAdminApi) {
                    await api('admin_package', pkg);
                    setPackageJson(JSON.stringify(await api('admin_packages')));
                  } else {
                    const current = packageJson ? JSON.parse(packageJson) : [];
                    const exists = current.some((x: any) => x.id === pkg.id);
                    const next = exists
                      ? current.map((x: any) => (x.id === pkg.id ? pkg : x))
                      : [...current, pkg];
                    setPackageJson(JSON.stringify(next, null, 2));
                  }
                  setPkg(null);
                  setNote('Paket berhasil disimpan.');
                });
              }}
              className="package-form"
            >
              <div className="form-grid">
                <label>
                  ID paket
                  <input
                    required
                    pattern="[a-z0-9_-]+"
                    value={pkg.id}
                    onChange={e => setPkg({ ...pkg, id: e.target.value })}
                  />
                </label>
                <label>
                  Judul
                  <input
                    required
                    value={pkg.title}
                    onChange={e => setPkg({ ...pkg, title: e.target.value })}
                  />
                </label>
              </div>
              <div className="form-grid">
                <label>
                  Mode
                  <select
                    value={pkg.mode}
                    onChange={e => setPkg({ ...pkg, mode: e.target.value })}
                  >
                    <option value="learn">Latihan: langsung dibahas</option>
                    <option value="exam">
                      Tryout: dibahas setelah selesai
                    </option>
                  </select>
                </label>
                <label>
                  Durasi (menit)
                  <input
                    type="number"
                    required
                    min={1}
                    max={240}
                    value={pkg.duration / 60}
                    onChange={e =>
                      setPkg({ ...pkg, duration: Number(e.target.value) * 60 })
                    }
                  />
                </label>
              </div>
              <label>
                Kode soal, pisahkan dengan koma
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
                  Status
                  <select
                    value={String(pkg.published)}
                    onChange={e =>
                      setPkg({ ...pkg, published: e.target.value === 'true' })
                    }
                  >
                    <option value="false">Draft</option>
                    <option value="true">Terbit</option>
                  </select>
                </label>
                <label>
                  Penilaian
                  <select
                    value={String(pkg.official_format)}
                    onChange={e =>
                      setPkg({
                        ...pkg,
                        official_format: e.target.value === 'true'
                      })
                    }
                  >
                    <option value="false">
                      Latihan khusus (tanpa ambang resmi)
                    </option>
                    <option value="true">
                      Format umum SKD 2024/2027 (110 soal / 100 menit)
                    </option>
                  </select>
                </label>
              </div>
              <div className="question-actions">
                <button
                  className="btn secondary"
                  type="button"
                  onClick={() => setPkg(null)}
                >
                  Batal
                </button>
                <button className="btn" disabled={busy}>
                  Simpan paket
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      {edit && (
        <div className="modal-overlay">
          <section
            className="modal large"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-title"
          >
            <h2 id="edit-title">Editor soal</h2>
            <form
              onSubmit={e => {
                e.preventDefault();
                task(async () => {
                  validate(edit);
                  if (isProdMode() && !useRemoteAdminApi) {
                    throw new Error(
                      !configured
                        ? 'Layanan database Admin belum terhubung ke Supabase produksi (Fail-Closed).'
                        : 'Sesi login berakhir. Silakan masuk kembali.'
                    );
                  }
                  if (useRemoteAdminApi) {
                    await api('admin_import', { questions: [edit] });
                    await load();
                  } else {
                    setRows(prev => {
                      const exists = prev.some(r => r.code === edit.code);
                      if (exists) {
                        return prev.map(r =>
                          r.code === edit.code
                            ? {
                                ...r,
                                version: r.version + 1,
                                payload: edit
                              }
                            : r
                        );
                      }
                      return [
                        {
                          code: edit.code,
                          version: 1,
                          payload: edit,
                          archived: false
                        },
                        ...prev
                      ];
                    });
                  }
                  setEdit(null);
                  setNote(
                    'Versi soal disimpan. Sesi lama tetap menggunakan versi sebelumnya.'
                  );
                });
              }}
            >
              <div className="form-grid">
                <label>
                  Kode
                  <input
                    required
                    value={edit.code}
                    onChange={e => setEdit({ ...edit, code: e.target.value })}
                  />
                </label>
                <label>
                  Kategori
                  <select
                    value={edit.category}
                    onChange={e => {
                      const category = e.target.value as Question['category'];
                      setEdit({
                        ...edit,
                        category,
                        options: edit.options.map((o, i) => ({
                          ...o,
                          score: category === 'TKP' ? 5 - i : i === 0 ? 5 : 0
                        }))
                      });
                    }}
                  >
                    <option>TWK</option>
                    <option>TIU</option>
                    <option>TKP</option>
                  </select>
                </label>
              </div>
              <div className="form-grid">
                <label>
                  Jenis Tes
                  <select
                    value={classifyQuestionTrack(edit)}
                    onChange={e => {
                      const testTrack = e.target.value as TrialTrackId;
                      setEdit({
                        ...edit,
                        testTrack,
                        examTrack: testTrack === 'CPNS_UMUM' ? 'CPNS' : 'PPPK'
                      });
                    }}
                  >
                    {TRIAL_TRACKS.map(track => (
                      <option key={track.id} value={track.id}>
                        {track.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Mode Soal CAT
                  <select
                    value={classifyQuestionEdition(edit)}
                    onChange={e =>
                      setEdit({
                        ...edit,
                        examEdition: e.target.value as ExamEdition
                      })
                    }
                  >
                    <option value="2025">Mode CAT 2025 (Arsip &amp; FR)</option>
                    <option value="2026">Mode CAT 2026 (Aktual &amp; FR)</option>
                    <option value="2027">
                      Mode CAT 2027 (Kisi-kisi Terbaru)
                    </option>
                  </select>
                </label>
              </div>
              <label>
                Topik
                <input
                  required
                  value={edit.topic}
                  onChange={e => setEdit({ ...edit, topic: e.target.value })}
                />
              </label>
              <label>
                Pertanyaan
                <textarea
                  required
                  rows={3}
                  value={edit.stem}
                  onChange={e => setEdit({ ...edit, stem: e.target.value })}
                />
              </label>
              {edit.options.map((o, i) => (
                <div className="option-editor" key={o.id}>
                  <label>
                    Opsi {o.id}
                    <input
                      required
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
                      {(edit.category === 'TKP' ? [1, 2, 3, 4, 5] : [0, 5]).map(
                        s => (
                          <option key={s}>{s}</option>
                        )
                      )}
                    </select>
                  </label>
                </div>
              ))}
              <label>
                Pembahasan mudah dipahami
                <textarea
                  required
                  rows={4}
                  value={edit.explanation}
                  onChange={e =>
                    setEdit({ ...edit, explanation: e.target.value })
                  }
                />
              </label>
              <label>
                Tips mengingat
                <textarea
                  rows={2}
                  value={edit.tip}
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
                <button className="btn" disabled={busy}>
                  <Save size={16} />
                  Simpan versi
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
