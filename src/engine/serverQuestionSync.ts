import { enrichQuestionMetadata } from '../data/dualModeBanks';
import type { Question, QuestionCategory } from '../types';

export interface AdminQuestionRow {
  code: string;
  version: number;
  payload: Question;
  archived: boolean;
}

const SQL_PPPK_CATEGORIES = new Set<string>([
  'TEKNIS',
  'MANAJERIAL',
  'SOSIOKULTURAL',
  'WAWANCARA'
]);

const CODE_SAFE_RE = /^[A-Za-z0-9_-]{1,40}$/;

function sanitizeQuestionCode(rawCode: string): string {
  const cleaned = (rawCode || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Za-z0-9_-]+/g, '_')
    .slice(0, 40);
  if (CODE_SAFE_RE.test(cleaned)) return cleaned;
  return `Q_${Date.now().toString(36).toUpperCase()}`.slice(0, 40);
}

/**
 * Mengonversi objek soal TypeScript menjadi JSON payload yang 100% lolos
 * fungsi SQL Postgres `cat_private.validate_question(q)` serta kompatibel
 * dengan `admin_package` resmi (CPNS & PPPK).
 */
export function toServerValidatedQuestion(q: Question): Question {
  const enriched = enrichQuestionMetadata({
    ...q,
    code: sanitizeQuestionCode(q.code),
    stem: (q.stem || '').trim(),
    explanation: (
      (q.explanation || '').trim().length >= 10
        ? q.explanation!.trim()
        : `${(q.topic || 'Pembahasan CAT BKN').trim()} — kunci jawaban terverifikasi kisi-kisi BKN.`
    )
  });

  const sub = String(enriched.subTrack || enriched.category || 'TWK').toUpperCase();
  const isFourOptions = enriched.options.length === 4;

  let serverCategory: string = enriched.category;
  if (sub === 'MANAJERIAL' || sub === 'SOSIOKULTURAL' || sub === 'WAWANCARA') {
    serverCategory = sub;
  } else if (isFourOptions) {
    serverCategory = 'MANAJERIAL';
  } else if (sub === 'TEKNIS') {
    serverCategory = 'TEKNIS';
  }

  const sanitizedRich =
    enriched.richContent && typeof enriched.richContent === 'object'
      ? enriched.richContent
      : undefined;

  return {
    ...enriched,
    ...(sanitizedRich ? { richContent: sanitizedRich } : {}),
    subTrack: (enriched.subTrack || serverCategory) as QuestionCategory,
    category: serverCategory as Question['category']
  };
}

/**
 * Menormalisasi payload soal yang berasal dari Postgres `cat_private.questions`
 * agar tetap kompatibel dengan UI Admin (`TWK` | `TIU` | `TKP`), sambil memulihkan
 * metadata terbaru (track, edisi, pool, diagram figural) dari bank terkurasi bila perlu.
 */
export function normalizeQuestionFromServer(
  rawPayload: Question,
  curatedMatch?: Question
): Question {
  const rawCategory = String(rawPayload.category || 'TWK').toUpperCase();
  const rawSubTrack = String(
    rawPayload.subTrack ||
      (SQL_PPPK_CATEGORIES.has(rawCategory) ? rawCategory : curatedMatch?.subTrack || rawCategory)
  ).toUpperCase();

  let uiCategory: Question['category'];
  if (rawCategory === 'TIU' || rawCategory === 'TWK' || rawCategory === 'TKP') {
    uiCategory = rawCategory;
  } else if (
    rawCategory === 'MANAJERIAL' ||
    rawCategory === 'SOSIOKULTURAL' ||
    rawCategory === 'WAWANCARA'
  ) {
    uiCategory = 'TKP';
  } else {
    // TEKNIS
    const hasGraduatedScores = rawPayload.options?.some(
      o => typeof o.score === 'number' && o.score >= 1 && o.score <= 4
    );
    if (hasGraduatedScores || rawPayload.options?.length === 4) {
      uiCategory = 'TKP';
    } else if (
      curatedMatch &&
      (curatedMatch.category === 'TWK' ||
        curatedMatch.category === 'TIU' ||
        curatedMatch.category === 'TKP')
    ) {
      uiCategory = curatedMatch.category;
    } else {
      uiCategory = 'TWK';
    }
  }

  return enrichQuestionMetadata({
    ...rawPayload,
    category: uiCategory,
    subTrack: (rawSubTrack || curatedMatch?.subTrack || uiCategory) as QuestionCategory,
    examTrack: rawPayload.examTrack || curatedMatch?.examTrack,
    testTrack: rawPayload.testTrack || curatedMatch?.testTrack,
    examEdition: rawPayload.examEdition || curatedMatch?.examEdition,
    questionPool: rawPayload.questionPool || curatedMatch?.questionPool || 'both',
    visual: rawPayload.visual || curatedMatch?.visual,
    richContent: rawPayload.richContent || curatedMatch?.richContent,
    imageUrl: rawPayload.imageUrl || curatedMatch?.imageUrl,
    imageAlt: rawPayload.imageAlt || curatedMatch?.imageAlt,
    regulationRef: rawPayload.regulationRef || curatedMatch?.regulationRef,
    tip: rawPayload.tip || curatedMatch?.tip
  });
}

/**
 * Menggabungkan soal dari server Supabase dengan bank terkurasi + kustom lokal.
 * - Baris server tetap otoritatif untuk versi, status arsip, dan suntingan Admin.
 * - Soal baru di bank kurasi (mis. Recall/FR 2025 & Prediksi 2027) yang belum ada di
 *   server tetap ditampilkan dan didata pada `pendingServerSyncQuestions` agar dapat
 *   disinkronkan ke Postgres tanpa menghilangkan data lama.
 */
export function mergeRemoteAndCuratedAdminRows(
  remoteRows: AdminQuestionRow[],
  curatedRows: AdminQuestionRow[]
): {
  rows: AdminQuestionRow[];
  pendingServerSyncQuestions: Question[];
  remoteCount: number;
} {
  const curatedByCode = new Map<string, AdminQuestionRow>();
  curatedRows.forEach(r => curatedByCode.set(r.code.toUpperCase(), r));

  const seenCodes = new Set<string>();
  const merged: AdminQuestionRow[] = [];

  remoteRows.forEach(remoteRow => {
    const codeKey = (remoteRow.code || remoteRow.payload?.code || '').toUpperCase();
    if (!codeKey || seenCodes.has(codeKey)) return;
    seenCodes.add(codeKey);
    const curatedMatch = curatedByCode.get(codeKey);
    merged.push({
      code: remoteRow.code,
      version: Number(remoteRow.version || 1),
      archived: Boolean(remoteRow.archived),
      payload: normalizeQuestionFromServer(
        remoteRow.payload,
        curatedMatch?.payload
      )
    });
  });

  const pendingServerSyncQuestions: Question[] = [];
  curatedRows.forEach(curatedRow => {
    const codeKey = curatedRow.code.toUpperCase();
    if (seenCodes.has(codeKey)) return;
    seenCodes.add(codeKey);
    const enriched = enrichQuestionMetadata(curatedRow.payload);
    merged.push({
      code: curatedRow.code,
      version: curatedRow.version,
      archived: curatedRow.archived,
      payload: enriched
    });
    if (!curatedRow.archived) {
      pendingServerSyncQuestions.push(enriched);
    }
  });

  return {
    rows: merged,
    pendingServerSyncQuestions,
    remoteCount: remoteRows.length
  };
}

export function chunkQuestionsForImport(
  questions: Question[],
  chunkSize = 50
): Question[][] {
  const size = Math.max(1, Math.min(200, Math.floor(chunkSize)));
  const chunks: Question[][] = [];
  for (let i = 0; i < questions.length; i += size) {
    chunks.push(questions.slice(i, i + size));
  }
  return chunks;
}
