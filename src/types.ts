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

export type Option = {
  id: string;
  text: string;
  score?: number;
  reason?: string;
};

export type Question = {
  code: string;
  category: 'TWK' | 'TIU' | 'TKP';
  subTrack?: QuestionCategory;
  examTrack?: 'CPNS' | 'PPPK' | 'PPPK_KE_ASN' | 'NON_GURU_ASN';
  topic: string;
  regulationRef?: string;
  difficulty?: 'Standar' | 'HOTS';
  stem: string;
  options: Option[];
  explanation?: string;
  tip?: string;
  source_type?: string;
  review_status?: string;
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
  description?: string;
  passing_grade_note?: string;
  badge?: string;
  premium_highlight?: string;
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
  code: 'CPNS' | 'PPPK_KE_ASN' | 'NON_GURU_ASN' | 'PPPK';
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
  trackType:
    | 'pppk_guru_bidang'
    | 'pppk_nakes'
    | 'non_guru'
    | 'cpns_teknis';
  badge: string;
  title: string;
  subtitle: string;
  targetFields: string;
  originalPrice: number;
  discountPrice: number;
  qrisImageUrl: string;
  features: string[];
  examPackageIds: string[];
  passingGradeSummary?: string;
  bestStrategy?: string;
  formationResearch2027?: string;
  questionCountLabel?: string;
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
};

export type ManagedUser2027 = {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  role: 'participant' | 'admin';
  packageId: string;
  packageTitle: string;
  loginCode: string;
  enabled: boolean;
  approvedAt: string;
};

export type Testimonial2027 = {
  id: string;
  name: string;
  text: string;
};


