import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCheck,
  MessageCircle,
  RefreshCw,
  Send
} from 'lucide-react';
import { api, configured } from '../api';
import {
  createChatMessageId,
  fromServerChatMessage,
  fromServerChatThread,
  getAdminLocalChatThreads,
  getMemberLocalChatMessages,
  markLocalChatThreadRead,
  mergeChatMessagesIdempotent,
  saveLocalChatMessage,
  subscribeChatUpdates,
  upsertLocalChatMessages,
  type ChatMessage,
  type ChatThreadSummary,
  type ServerChatMessageRow,
  type ServerChatThreadRow
} from '../engine/chatStorage';

export interface AdminChatInboxProps {
  adminName?: string;
  hasServerSession?: boolean;
  onUnreadChange?: (count: number) => void;
}

const QUICK_REPLIES = [
  'Halo, pesanmu sudah kami terima. Sebentar ya kami cek.',
  'Pembayaran sudah oke, paketmu sudah aktif! Selamat belajar.',
  'Silakan refresh halaman lalu coba masuk kembali ya.'
];

function formatTimeShort(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return '';
  return new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(parsed);
}

const AdminChatInbox: React.FC<AdminChatInboxProps> = ({
  adminName = 'Admin',
  hasServerSession = false,
  onUnreadChange
}) => {
  const [threads, setThreads] = useState<ChatThreadSummary[]>(() =>
    getAdminLocalChatThreads()
  );
  const [activeEmail, setActiveEmail] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [replyText, setReplyText] = useState('');
  const [sending, setSending] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);
  const mountedRef = useRef(true);

  const loadThreads = useCallback(async () => {
    const localThreads = getAdminLocalChatThreads();
    if (mountedRef.current) {
      setThreads(localThreads);
      onUnreadChange?.(
        localThreads.reduce((sum, t) => sum + t.unreadCount, 0)
      );
    }
    if (!hasServerSession || !configured) return;
    setRefreshing(true);
    try {
      const serverThreads = await api<ServerChatThreadRow[]>(
        'admin_chat_threads',
        {}
      );
      if (!mountedRef.current || !Array.isArray(serverThreads)) return;
      const mapped = serverThreads.map(fromServerChatThread);
      const byEmail = new Map<string, ChatThreadSummary>();
      localThreads.forEach(t => byEmail.set(t.threadEmail, t));
      mapped.forEach(t => byEmail.set(t.threadEmail, t));
      const merged = Array.from(byEmail.values()).sort(
        (a, b) =>
          new Date(b.lastCreatedAt).getTime() -
          new Date(a.lastCreatedAt).getTime()
      );
      setThreads(merged);
      onUnreadChange?.(merged.reduce((sum, t) => sum + t.unreadCount, 0));
    } catch {
      // Tetap gunakan daftar lokal bila backend chat belum tersedia
    } finally {
      if (mountedRef.current) setRefreshing(false);
    }
  }, [hasServerSession, onUnreadChange]);

  const loadThreadMessages = useCallback(
    async (email: string) => {
      if (!email) {
        setMessages([]);
        return;
      }
      markLocalChatThreadRead(email, 'admin');
      const localRows = getMemberLocalChatMessages(email);
      if (mountedRef.current) {
        setMessages(localRows);
      }
      if (!hasServerSession || !configured) return;
      try {
        const serverRows = await api<ServerChatMessageRow[]>(
          'admin_chat_messages',
          { thread_email: email }
        );
        if (!mountedRef.current || !Array.isArray(serverRows)) return;
        const mapped = serverRows.map(fromServerChatMessage);
        upsertLocalChatMessages(mapped);
        const merged = mergeChatMessagesIdempotent(localRows, mapped);
        setMessages(merged.filter(m => m.threadEmail === email));
        setThreads(prev =>
          prev.map(t =>
            t.threadEmail === email ? { ...t, unreadCount: 0 } : t
          )
        );
      } catch {
        // Safe fallback to local thread
      }
    },
    [hasServerSession]
  );

  useEffect(() => {
    mountedRef.current = true;
    void loadThreads();
    const unsub = subscribeChatUpdates(threadEmail => {
      void loadThreads();
      if (activeEmail && (!threadEmail || threadEmail === activeEmail)) {
        void loadThreadMessages(activeEmail);
      }
    });
    return () => {
      mountedRef.current = false;
      unsub();
    };
  }, [activeEmail, loadThreads, loadThreadMessages]);

  useEffect(() => {
    if (activeEmail) {
      void loadThreadMessages(activeEmail);
    }
  }, [activeEmail, loadThreadMessages]);

  useEffect(() => {
    try {
      endRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
    } catch {
      // Safe fallback in test environments
    }
  }, [messages.length]);

  const activeThread =
    threads.find(t => t.threadEmail === activeEmail) || null;
  const totalUnread = threads.reduce((sum, t) => sum + t.unreadCount, 0);

  const handleReply = async (e?: React.FormEvent, preset?: string) => {
    e?.preventDefault();
    const body = (preset ?? replyText).trim();
    if (!body || !activeEmail || sending) return;
    setErrorMsg('');
    setSending(true);
    const msgId = createChatMessageId('admin');

    const optimistic = saveLocalChatMessage({
      id: msgId,
      threadEmail: activeEmail,
      senderRole: 'admin',
      senderName: adminName,
      body
    });
    setMessages(prev => mergeChatMessagesIdempotent(prev, [optimistic]));
    setReplyText('');
    void loadThreads();

    if (hasServerSession && configured) {
      try {
        const savedRow = await api<ServerChatMessageRow>('admin_chat_reply', {
          id: msgId,
          thread_email: activeEmail,
          body
        });
        if (mountedRef.current && savedRow?.id) {
          const synced = fromServerChatMessage(savedRow);
          upsertLocalChatMessages([synced]);
          setMessages(prev => mergeChatMessagesIdempotent(prev, [synced]));
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : '';
        if (!/UNKNOWN_ACTION/i.test(msg) && mountedRef.current) {
          setErrorMsg('Balasan tersimpan lokal, gagal sinkron ke server.');
        }
      }
    }

    if (mountedRef.current) setSending(false);
  };

  return (
    <section
      className="question-card admin-section-card admin-chat-inbox-card"
      data-testid="admin-chat-inbox"
      aria-label="Kotak masuk chat member"
    >
      <div className="admin-section-header-bar">
        <div>
          <h2>
            Pesan Member{' '}
            {totalUnread > 0 && (
              <span className="admin-chat-unread-badge tabular-num">
                {totalUnread} baru
              </span>
            )}
          </h2>
          <p>Balas chat member langsung dari sini. Pesan otomatis masuk ke akun mereka secara realtime.</p>
        </div>
        <button
          type="button"
          className="btn secondary small"
          onClick={() => {
            void loadThreads();
            if (activeEmail) void loadThreadMessages(activeEmail);
          }}
          disabled={refreshing}
        >
          <RefreshCw size={14} className={refreshing ? 'spin-icon' : undefined} />
          Muat Ulang
        </button>
      </div>

      <div className={`admin-chat-layout${activeThread ? ' has-active-thread' : ''}`}>
        {/* Daftar percakapan (kiri) */}
        <aside className="admin-chat-threads" aria-label="Daftar percakapan member">
          {threads.length === 0 ? (
            <div className="admin-chat-empty">
              <MessageCircle size={26} strokeWidth={1.6} aria-hidden="true" />
              <strong>Belum ada pesan masuk</strong>
              <p>Pesan yang dikirim member dari menu Akun bakal langsung muncul di sini.</p>
            </div>
          ) : (
            threads.map(thread => {
              const isSelected = thread.threadEmail === activeEmail;
              return (
                <button
                  key={thread.threadEmail}
                  type="button"
                  className={`admin-chat-thread-item${isSelected ? ' is-selected' : ''}${thread.unreadCount > 0 ? ' has-unread' : ''}`}
                  data-testid={`admin-chat-thread-${thread.threadEmail}`}
                  onClick={() => setActiveEmail(thread.threadEmail)}
                >
                  <div className="admin-chat-thread-avatar" aria-hidden="true">
                    {thread.memberName.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="admin-chat-thread-meta">
                    <div className="admin-chat-thread-top">
                      <strong>{thread.memberName}</strong>
                      <small className="tabular-num">
                        {formatTimeShort(thread.lastCreatedAt)}
                      </small>
                    </div>
                    <span className="admin-chat-thread-preview">
                      {thread.lastSenderRole === 'admin' ? 'Kamu: ' : ''}
                      {thread.lastMessage}
                    </span>
                  </div>
                  {thread.unreadCount > 0 && (
                    <span className="admin-chat-thread-unread tabular-num">
                      {thread.unreadCount}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </aside>

        {/* Area percakapan (kanan) */}
        <div className="admin-chat-room">
          {!activeThread ? (
            <div className="admin-chat-room-placeholder">
              <MessageCircle size={30} strokeWidth={1.6} aria-hidden="true" />
              <strong>Pilih obrolan di sebelah kiri</strong>
              <p>Klik nama member untuk melihat isi pesan dan langsung membalas.</p>
            </div>
          ) : (
            <>
              <header className="admin-chat-room-head">
                <button
                  type="button"
                  className="admin-chat-back-btn"
                  aria-label="Kembali ke daftar chat"
                  onClick={() => setActiveEmail('')}
                >
                  <ArrowLeft size={16} />
                </button>
                <div className="admin-chat-room-title">
                  <strong>{activeThread.memberName}</strong>
                  <small>
                    {activeThread.threadEmail}
                    {activeThread.packageTitle ? ` · ${activeThread.packageTitle}` : ''}
                  </small>
                </div>
              </header>

              <div className="admin-chat-messages wa-chat-body" role="log" aria-live="polite">
                {messages.map(msg => {
                  const isAdmin = msg.senderRole === 'admin';
                  return (
                    <div
                      key={msg.id}
                      className={`wa-msg-row ${isAdmin ? 'is-out' : 'is-in'}`}
                      data-testid={isAdmin ? 'admin-chat-outgoing' : 'admin-chat-incoming'}
                    >
                      <div className={`wa-msg-bubble ${isAdmin ? 'is-out' : 'is-in'}`}>
                        {!isAdmin && (
                          <span className="wa-msg-sender">{msg.senderName}</span>
                        )}
                        <p>{msg.body}</p>
                        <span className="wa-msg-meta tabular-nums">
                          <span>{formatTimeShort(msg.createdAt)}</span>
                          {isAdmin && (
                            <CheckCheck
                              size={14}
                              className="wa-tick is-read"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </div>
                    </div>
                  );
                })}
                <div ref={endRef} />
              </div>

              <div className="admin-chat-quick-replies">
                {QUICK_REPLIES.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="admin-chat-quick-chip"
                    onClick={() => void handleReply(undefined, preset)}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <form className="wa-chat-composer" onSubmit={e => void handleReply(e)}>
                <input
                  type="text"
                  maxLength={600}
                  aria-label="Tulis balasan untuk member"
                  placeholder="Ketik balasan…"
                  value={replyText}
                  data-testid="admin-chat-reply-input"
                  onChange={e => setReplyText(e.target.value)}
                />
                <button
                  type="submit"
                  className="wa-chat-send-btn"
                  disabled={!replyText.trim() || sending}
                  data-testid="admin-chat-send-btn"
                  aria-label="Kirim balasan ke member"
                >
                  <Send size={17} strokeWidth={2.2} />
                </button>
              </form>

              {errorMsg && (
                <p className="live-chat-error" role="alert">
                  {errorMsg}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminChatInbox;
