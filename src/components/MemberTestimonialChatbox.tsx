import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, MessageSquarePlus, Send, Sparkles, Star } from 'lucide-react';
import { saveTestimonials, getTestimonials } from '../engine/localCatStorage';
import type { Testimonial2027 } from '../types';

export interface MemberTestimonialChatboxProps {
  displayName: string;
  packageTitle: string;
  defaultRole?: string;
  userEmail?: string;
  onTestimonialSubmitted?: (updatedList: Testimonial2027[]) => void;
}

const MAX_MESSAGE_LEN = 280;
const MIN_MESSAGE_LEN = 10;
const STORAGE_KEY_MEMBER_SENT_IDS = 'cat_member_sent_testi_ids_v1';

interface ChatBubbleRecord {
  id: string;
  name: string;
  text: string;
  rating: number;
  sentAt: string;
}

function readSentTestimonialIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MEMBER_SENT_IDS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

function saveSentTestimonialId(id: string): void {
  try {
    const existing = readSentTestimonialIds();
    const next = [id, ...existing.filter(x => x !== id)].slice(0, 20);
    localStorage.setItem(STORAGE_KEY_MEMBER_SENT_IDS, JSON.stringify(next));
  } catch {
    // Ignore restricted storage
  }
}

const MemberTestimonialChatbox: React.FC<MemberTestimonialChatboxProps> = ({
  displayName,
  packageTitle,
  defaultRole = '',
  onTestimonialSubmitted
}) => {
  const firstName = useMemo(
    () => (displayName || 'Peserta').trim().split(/\s+/)[0] || 'Peserta',
    [displayName]
  );

  const [roleText, setRoleText] = useState(
    defaultRole.trim() || packageTitle.trim() || 'Peserta CAT ASN'
  );
  const [messageText, setMessageText] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [formError, setFormError] = useState('');
  const [justSent, setJustSent] = useState(false);
  const [sentHistory, setSentHistory] = useState<ChatBubbleRecord[]>(() => {
    const ids = new Set(readSentTestimonialIds());
    if (ids.size === 0) return [];
    const all = getTestimonials();
    return all
      .filter(t => ids.has(t.id))
      .map(t => ({
        id: t.id,
        name: t.name,
        text: t.text,
        rating: 5,
        sentAt: 'Tersimpan'
      }));
  });

  const endRef = useRef<HTMLDivElement | null>(null);
  const noticeTimerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (defaultRole.trim()) {
      setRoleText(prev => (prev.trim() ? prev : defaultRole.trim()));
    }
  }, [defaultRole]);

  const trimmedLen = messageText.trim().length;
  const remaining = MAX_MESSAGE_LEN - messageText.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMessage = messageText.trim().replace(/\s+/g, ' ');
    const cleanRole = roleText.trim().replace(/\s+/g, ' ') || 'Peserta CAT ASN';
    const cleanName = (displayName || 'Peserta CAT ASN').trim();

    if (cleanMessage.length < MIN_MESSAGE_LEN) {
      setFormError(`Tulis ulasan minimal ${MIN_MESSAGE_LEN} karakter agar informatif.`);
      return;
    }
    if (cleanMessage.length > MAX_MESSAGE_LEN) {
      setFormError(`Maksimal ${MAX_MESSAGE_LEN} karakter.`);
      return;
    }

    setFormError('');
    const newId = `testi-member-${Date.now()}`;
    const composedAuthor = cleanName.includes('—')
      ? cleanName
      : `${cleanName} — ${cleanRole}`;

    const newItem: Testimonial2027 = {
      id: newId,
      name: composedAuthor.slice(0, 90),
      text: cleanMessage
    };

    const existing = getTestimonials();
    const updatedList = saveTestimonials([newItem, ...existing]);
    saveSentTestimonialId(newId);
    onTestimonialSubmitted?.(updatedList);

    const timeLabel = new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date());

    setSentHistory(prev => [
      ...prev,
      {
        id: newId,
        name: newItem.name,
        text: newItem.text,
        rating,
        sentAt: timeLabel
      }
    ]);
    setMessageText('');
    setJustSent(true);

    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      if (mountedRef.current) setJustSent(false);
    }, 3500);

    try {
      window.requestAnimationFrame(() => {
        endRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
      });
    } catch {
      // Safe fallback in non-browser tests
    }
  };

  return (
    <article
      className="member-card member-testi-chat-card"
      data-testid="member-testimonial-chatbox"
      aria-label="Kolom chatbox testimoni peserta"
    >
      <header className="mtc-head">
        <div className="mtc-head-info">
          <div className="mtc-head-avatar" aria-hidden="true">
            <MessageSquarePlus size={18} strokeWidth={2} />
          </div>
          <div>
            <h3>Testimoni &amp; Cerita Belajar</h3>
            <p>Kirim pengalaman Anda langsung dari sini. Ulasan akan tampil di halaman utama &amp; panel pengelola.</p>
          </div>
        </div>
        <span className="mtc-head-meta">Langsung Terhubung</span>
      </header>

      {/* Area Percakapan */}
      <div className="mtc-thread" role="log" aria-live="polite">
        <div className="mtc-bubble-row is-incoming">
          <div className="mtc-bubble-avatar" aria-hidden="true">
            <Sparkles size={14} strokeWidth={2} />
          </div>
          <div className="mtc-bubble is-incoming">
            <span className="mtc-bubble-sender">Tim CAT Siap ASN</span>
            <p>
              Halo <strong>{firstName}</strong>, bagaimana pengalaman latihan atau tryout{' '}
              <strong>{packageTitle}</strong> sejauh ini? Tulis ulasan singkat Anda di kotak pesan bawah ya.
            </p>
          </div>
        </div>

        {sentHistory.map(item => (
          <div key={item.id} className="mtc-bubble-row is-outgoing" data-testid="member-testi-sent-bubble">
            <div className="mtc-bubble is-outgoing">
              <div className="mtc-bubble-top">
                <span className="mtc-bubble-sender">{item.name}</span>
                <span className="mtc-bubble-stars" aria-label={`Rating ${item.rating} dari 5`}>
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} size={11} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  ))}
                </span>
              </div>
              <p>{item.text}</p>
              <div className="mtc-bubble-foot">
                <CheckCircle2 size={12} aria-hidden="true" />
                <span>Terkirim · {item.sentAt}</span>
              </div>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Composer Chatbox */}
      <form className="mtc-composer" onSubmit={handleSubmit}>
        <div className="mtc-composer-controls">
          <label className="mtc-role-field">
            <span>Profesi / Formasi</span>
            <input
              type="text"
              maxLength={48}
              placeholder="Contoh: PPPK Guru SD"
              aria-label="Profesi atau formasi pada testimoni"
              value={roleText}
              onChange={e => setRoleText(e.target.value)}
            />
          </label>

          <div className="mtc-rating-group" role="group" aria-label="Pilih penilaian bintang">
            <span className="mtc-rating-label">Penilaian</span>
            <div className="mtc-stars-row">
              {[1, 2, 3, 4, 5].map(val => {
                const active = val <= rating;
                return (
                  <button
                    key={val}
                    type="button"
                    className={`mtc-star-btn${active ? ' is-active' : ''}`}
                    aria-label={`Beri ${val} bintang`}
                    aria-pressed={rating === val}
                    onClick={() => setRating(val)}
                  >
                    <Star size={16} fill={active ? 'currentColor' : 'none'} strokeWidth={1.9} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mtc-input-shell">
          <textarea
            rows={2}
            maxLength={MAX_MESSAGE_LEN}
            aria-label="Tulis pesan testimoni Anda"
            placeholder="Ceritakan pengalaman belajar, soal yang membantu, atau hasil tryout Anda..."
            value={messageText}
            onChange={e => {
              setMessageText(e.target.value);
              if (formError) setFormError('');
            }}
          />
          <button
            type="submit"
            className="mtc-send-btn"
            data-testid="member-testi-send-btn"
            disabled={trimmedLen < MIN_MESSAGE_LEN}
            aria-label="Kirim testimoni"
          >
            <Send size={16} strokeWidth={2.2} />
            <span>Kirim</span>
          </button>
        </div>

        <div className="mtc-composer-foot">
          {formError ? (
            <span className="mtc-feedback is-error" role="alert">
              {formError}
            </span>
          ) : justSent ? (
            <span className="mtc-feedback is-success" role="status">
              <CheckCircle2 size={14} aria-hidden="true" />
              Testimoni terkirim dan langsung tersimpan ke daftar ulasan.
            </span>
          ) : (
            <span className="mtc-hint">
              Minimal {MIN_MESSAGE_LEN} karakter · Gunakan bahasa yang jujur &amp; sopan
            </span>
          )}
          <span
            className={`mtc-counter tabular-nums${remaining < 30 ? ' is-low' : ''}`}
          >
            {messageText.length}/{MAX_MESSAGE_LEN}
          </span>
        </div>
      </form>
    </article>
  );
};

export default MemberTestimonialChatbox;
