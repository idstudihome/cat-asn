import type { RichOptionVisual, RichQuestionContent } from './engine/richQuestionContent';

export type QuestionCategory =
  | 'TWK'
  | 'TIU'
  | 'TKP'
  | 'TEKNIS'
  | 'MANAJERIAL'
  | 'SOSIOKULTURAL'
  | 'WAWANCARA'
  | 'PPPK_KE_ASN'
  | 'NON_GURU_ASN';

export type FiguralDotPosition =
  | 'tl'
  | 'tr'
  | 'br'
  | 'bl'
  | 'top'
  | 'right'
  | 'bottom'
  | 'left'
  | 'center';

export type FiguralTileSpec = {
  outer?: 'square' | 'circle' | 'triangle' | 'diamond' | 'pentagon' | 'hexagon' | 'none';
  outerFill?: 'none' | 'solid' | 'striped' | 'half-left' | 'half-top';
  outerRotate?: number;
  arrowAngle?: number;
  arrowStyle?: 'pointer' | 'chevron' | 'l-bar' | 'double';
  dotPos?: FiguralDotPosition;
  dotFill?: 'solid' | 'hollow';
  dot2Pos?: FiguralDotPosition;
  dot2Fill?: 'solid' | 'hollow';
  innerShape?: 'circle' | 'square' | 'triangle' | 'diamond' | 'cross' | 'bars';
  innerFill?: 'solid' | 'hollow';
  innerCount?: number;
  lines?: 'h' | 'v' | 'diag1' | 'diag2' | 'plus' | 'x';
  flipX?: boolean;
  isUnknown?: boolean;
};

export type FiguralVisualSpec =
  | {
      kind: 'sequence';
      caption?: string;
      tiles: FiguralTileSpec[];
    }
  | {
      kind: 'analogy';
      caption?: string;
      a: FiguralTileSpec;
      b: FiguralTileSpec;
      c: FiguralTileSpec;
    }
  | {
      kind: 'matrix3x3';
      caption?: string;
      cells: FiguralTileSpec[]; // 9 cells (index 8 is usually { isUnknown: true })
    }
  | {
      kind: 'single';
      tile: FiguralTileSpec;
    };

export type Option = {
  id: string;
  text: string;
  score?: number;
  reason?: string;
  visualTile?: FiguralTileSpec;
  visual?: RichOptionVisual;
};

export type TrialTrackId =
  | 'CPNS_UMUM'
  | 'PPPK_GURU'
  | 'PPPK_NAKES'
  | 'PPPK_NONGURU_TEKNIS';

export type ExamEdition = '2025' | '2026' | '2027';

export type PackageCode =
  | 'PKG-01'
  | 'PKG-02'
  | 'PKG-03'
  | 'PKG-04'
  | 'PKG-05'
  | 'PKG-06';

export type PackageCodeOrUnmapped = PackageCode | 'UNMAPPED';

export type QuestionSourceType =
  | 'VERIFIED_FR_IMPORT'
  | 'FR_PATTERN_RECONSTRUCTION'
  | 'OFFICIAL_BLUEPRINT_2026_2027';

export type QuestionExamYear = '2024' | '2025' | '2026' | '2026/2027';

export type Question = {
  code: string;
  category: 'TWK' | 'TIU' | 'TKP';
  subTrack?: QuestionCategory;
  examTrack?: 'CPNS' | 'PPPK' | 'PPPK_KE_ASN' | 'NON_GURU_ASN';
  testTrack?: TrialTrackId;
  examEdition?: ExamEdition;
  examYear?: QuestionExamYear;
  sourceType?: QuestionSourceType;
  verifiedSourceNote?: string;
  questionPool?: 'practice' | 'tryout' | 'both';
  packageCode?: PackageCodeOrUnmapped;
  packageCodes?: PackageCode[];
  canonicalCode?: string;
  stemHash?: string;
  topic: string;
  regulationRef?: string;
  difficulty?: 'Standar' | 'Sedang' | 'HOTS';
  stem: string;
  visual?: FiguralVisualSpec;
  imageUrl?: string;
  imageAlt?: string;
  richContent?: RichQuestionContent;
  options: Option[];
  explanation?: string;
  tip?: string;
  source_type?: string;
  review_status?: string;
};

export type CpnsFormationCategory =
  | 'UMUM'
  | 'CUMLAUDE_DIASPORA'
  | 'DISABILITAS_PAPUA'
  | 'DISABILITAS_NETRA';

export type PppkTeknisScoringMode = 'BINARY_5_0' | 'GURU_SJT_1_5';

export type ExamStageBlock = {
  id: 'kompetensi' | 'wawancara';
  label: string;
  startIndex: number;
  endIndex: number;
  durationSeconds: number;
  locked?: boolean;
  startedAt?: string;
  expiresAt?: string;
};

export type Result = {
  TWK: number;
  TIU: number;
  TKP: number;
  TEKNIS?: number;
  MANAJERIAL?: number;
  SOSIOKULTURAL?: number;
  WAWANCARA?: number;
  total: number;
  maximum: number;
  answered: number;
  count: number;
  counts: Record<string, number>;
  passed: boolean | null;
  finished_at: string;
  exam_track?: 'CPNS' | 'PPPK' | 'PPPK_KE_ASN' | 'NON_GURU_ASN';
  cpns_formation?: CpnsFormationCategory;
  formation_label?: string;
  pppk_teknis_mode?: PppkTeknisScoringMode;
  ranking_mode?: boolean;
  subtest_max?: Record<string, number>;
  pg_summary?: string;
};

export type IntegrityTelemetry = {
  tab_switch_count: number;
  blur_count: number;
  away_duration_ms: number;
  last_away_at?: string | null;
};

export type ExamSyncStatus =
  | 'local_saved'
  | 'syncing'
  | 'retry_queued'
  | 'synced';

export type BatchSubmitPayload = {
  attempt_id: string;
  writer: string;
  idempotency_key: string;
  answers: Record<string, string>;
  flags: Record<string, boolean>;
  telemetry: IntegrityTelemetry;
  client_submitted_at: string;
};

export type Attempt = {
  id: string;
  package_id?: string;
  title: string;
  mode: 'learn' | 'exam';
  status: 'active' | 'submitted' | 'expired';
  expires_at: string;
  started_at: string;
  server_now: string;
  revision: number;
  questions: Question[];
  answers: Record<string, { option: string; saved_at: string }>;
  result: Result | null;
  official_format: boolean;
  is_local?: boolean;
  exam_track?: 'CPNS' | 'PPPK' | 'PPPK_KE_ASN' | 'NON_GURU_ASN';
  cpns_formation?: CpnsFormationCategory;
  pppk_teknis_mode?: PppkTeknisScoringMode;
  exam_blocks?: ExamStageBlock[];
  active_block_index?: number;
  pin_session?: string;
  bank_version?: number;
  idempotency_key?: string;
  clock_offset_ms?: number;
  telemetry?: IntegrityTelemetry;
};

export type Package = {
  id: string;
  title: string;
  mode: 'learn' | 'exam';
  duration: number;
  count: number;
  official_format: boolean;
  exam_track?: 'CPNS' | 'PPPK' | 'PPPK_KE_ASN' | 'NON_GURU_ASN';
  supports_two_stage_blocks?: boolean;
  pppk_teknis_mode?: PppkTeknisScoringMode;
  description?: string;
  passing_grade_note?: string;
  badge?: string;
  premium_highlight?: string;
  sourceType?: QuestionSourceType;
  examYear?: QuestionExamYear;
  regulationRef?: string;
  provenanceLabel?: string;
};

export type Blueprint2027Item = {
  id: string;
  track: 'CPNS' | 'PPPK' | 'PPPK_KE_ASN' | 'NON_GURU_ASN';
  subtest: QuestionCategory;
  title: string;
  questionCount: number;
  passingGrade: number;
  maxScore: number;
  scoringRule: string;
  legalBasis: string;
  indicators: string[];
};

export type TrackAnalysis2027 = {
  id: string;
  code:
    | 'CPNS'
    | 'PPPK_KE_ASN'
    | 'NON_GURU_ASN'
    | 'PPPK'
    | 'UKOM_NAKES'
    | 'SEKOLAH_KEDINASAN';
  badge: string;
  title: string;
  targetAudience: string;
  legalBasis: string;
  examMechanism: string;
  coreSubjects: string[];
  strategicInsight2027: string;
};

export type ParticipantProfile2027 = {
  fullName: string;
  nik: string;
  participantNumber: string;
  formation: string;
  agency: string;
  location: string;
  pinSession: string;
};

export type PromoConfig2027 = {
  promoTitle: string;
  originalPrice: number;
  discountPrice: number;
  discountBadge: string;
  urgencyNote: string;
  merchantName: string;
  nmid: string;
  qrisImageUrl: string;
  whatsappNumber: string;
  quotaRemaining: number;
};

export type SalesPackage2027 = {
  id: string;
  packageCode?: PackageCode;
  trackType:
    | 'pppk_guru_bidang'
    | 'pppk_nakes'
    | 'non_guru'
    | 'cpns_teknis'
    | 'ukom_nakes'
    | 'kedinasan';
  badge: string;
  title: string;
  subtitle: string;
  cardSummary?: string;
  targetFields: string;
  originalPrice: number;
  discountPrice: number;
  promoPrice?: number;
  promoEnabled?: boolean;
  qrisImageUrl: string;
  features: string[];
  highlights?: string[];
  folderSubtracks?: string[];
  examPackageIds: string[];
  passingGradeSummary?: string;
  bestStrategy?: string;
  formationResearch2027?: string;
  questionCountLabel?: string;
  bankTrackId?: TrialTrackId;
  demoTrackId?: TrialTrackId;
  regulationLabel?: string;
};

export type PublicContent2027 = {
  pageEyebrow: string;
  pageHeadline: string;
  pageSubheadline: string;
  heroBadge: string;
  heroTitle: string;
  heroDescription: string;
  heroFootnote: string;
  heroTargetScore: string;
  whatsappAdmin: string;
};

export type OrderRecord2027 = {
  id: string;
  buyerName: string;
  buyerEmail: string;
  buyerWhatsapp: string;
  packageId: string;
  packageTitle: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  loginCode: string;
  createdAt: string;
  approvedAt?: string | null;
};

export type ManagedUser2027 = {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  role: 'participant' | 'admin';
  authProvider?: 'google' | 'email';
  packageId: string;
  packageTitle: string;
  ownedPackageIds?: string[];
  loginCode: string;
  enabled: boolean;
  approvedAt: string;
  activeDeviceLabel?: string;
  deviceSwitchCount?: number;
  deviceSwitchLimit?: number | null;
  deviceSwitchWindowStart?: string | null;
  lastDeviceSwitchAt?: string | null;
  deviceUnlimited?: boolean;
  registeredDeviceCount?: number;
};

export type Testimonial2027 = {
  id: string;
  name: string;
  text: string;
};

export type HeroSlideConfig = {
  id: string;
  signatureName: string;
  initials: string;
  quote: string;
  packageId: string;
  ctaLabel: string;
  uniformAlt: string;
  imageSrc: string;
};

export type PurchaseNoticeItem = {
  id: string;
  buyerName: string;
  packageName: string;
};

export type PurchaseNoticeMode = 'off' | 'real_orders_only' | 'custom_list';
