import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, CheckCheck, MessageCircle, Send } from 'lucide-react';
import { api, configured } from '../api';
import {
  createChatMessageId,
  fromServerChatMessage,
  getMemberLocalChatMessages,
  markLocalChatThreadRead,
  mergeChatMessagesIdempotent,
  saveLocalChatMessage,
  subscribeChatUpdates,
  upsertLocalChatMessages,
  type ChatMessage,
  type ServerChatMessageRow
} from '../engine/chatStorage';

export interface MemberLiveChatboxProps {
  memberEmail: string;
  memberName: string;
  packageTitle?: string;
  hasServerSession?: boolean;
}

function formatTimeShort(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return '';
  return new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  }).format(parsed);
}

const MemberLiveChatbox: React.FC<MemberLiveChatboxProps> = ({
  memberEmail,
  memberName,
  packageTitle = '',
  hasServerSession = false
}) => {
  const cleanEmail = (memberEmail || '').trim().toLowerCase();
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    getMemberLocalChatMessages(cleanEmail)
  );
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);
  const mountedRef = useRef(true);

  const loadMessages = useCallback(async () => {
    if (!cleanEmail) return;
    const localRows = getMemberLocalChatMessages(cleanEmail);
    markLocalChatThreadRead(cleanEmail, 'member');
    if (mountedRef.current) {
      setMessages(localRows);
    }
    if (!hasServerSession || !configured) return;
    try {
      const serverRows = await api<ServerChatMessageRow[]>('chat_list_mine', {});
      if (!mountedRef.current || !Array.isArray(serverRows)) return;
      const mapped = serverRows.map(fromServerChatMessage);
      const merged = mergeChatMessagesIdempotent(localRows, mapped);
      upsertLocalChatMessages(mapped);
      setMessages(merged.filter(m => m.threadEmail === cleanEmail));
    } catch {
      // Tetap pakai pesan lokal saat server/fungsi belum aktif
    }
  }, [cleanEmail, hasServerSession]);

  useEffect(() => {
    mountedRef.current = true;
    void loadMessages();
    const unsub = subscribeChatUpdates(threadEmail => {
      if (!threadEmail || threadEmail === cleanEmail) {
        void loadMessages();
      }
    });
    return () => {
      mountedRef.current = false;
      unsub();
    };
  }, [cleanEmail, loadMessages]);

  useEffect(() => {
    try {
      endRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
    } catch {
      // Safe fallback in test environments
    }
  }, [messages.length]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const body = draft.trim();
    if (!body || !cleanEmail || sending) return;
    if (body.length > 600) {
      setErrorMsg('Pesan terlalu panjang (maks. 600 karakter).');
      return;
    }
    setErrorMsg('');
    setSending(true);
    const msgId = createChatMessageId('member');

    // Optimistic local save + cross-tab broadcast
    const optimistic = saveLocalChatMessage({
      id: msgId,
      threadEmail: cleanEmail,
      senderRole: 'member',
      senderName: memberName || cleanEmail,
      packageTitle,
      body
    });
    setMessages(prev => mergeChatMessagesIdempotent(prev, [optimistic]));
    setDraft('');

    if (hasServerSession && configured) {
      try {
        const savedRow = await api<ServerChatMessageRow>('chat_send_member', {
          id: msgId,
          body,
          sender_name: memberName || cleanEmail,
          package_title: packageTitle
        });
        if (mountedRef.current && savedRow?.id) {
          const synced = fromServerChatMessage(savedRow);
          upsertLocalChatMessages([synced]);
          setMessages(prev => mergeChatMessagesIdempotent(prev, [synced]));
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : '';
        if (!/UNKNOWN_ACTION/i.test(msg) && mountedRef.current) {
          setErrorMsg('Pesan tersimpan di perangkat ini, coba kirim ulang saat koneksi stabil.');
        }
      }
    }

    if (mountedRef.current) {
      setSending(false);
    }
  };

  if (!cleanEmail) return null;

  const firstName = (memberName || 'kamu').trim().split(/\s+/)[0] || 'kamu';

  return (
    <article
      className="member-card live-chat-card wa-chat-shell"
      data-testid="member-live-chatbox"
      aria-label="Ngobrol bareng Admin"
    >
      <header className="wa-chat-header">
        <div className="wa-chat-header-left">
          <div className="wa-chat-avatar" aria-hidden="true">
            <MessageCircle size={19} strokeWidth={2.2} />
          </div>
          <div className="wa-chat-title-block">
            <h3>Ngobrol bareng Admin</h3>
            <span className="wa-chat-online-line">
              <span className="wa-chat-dot" aria-hidden="true" />
              Online · balas langsung di sini
            </span>
          </div>
        </div>
      </header>

      <div className="wa-chat-body" role="log" aria-live="polite">
        <div className="wa-chat-day-chip" aria-hidden="true">
          <span>Hari ini</span>
        </div>

        <div className="wa-msg-row is-in">
          <div className="wa-msg-bubble is-in">
            <span className="wa-msg-sender">Admin</span>
            <p>
              Halo <strong>{firstName}</strong>, ada yang mau ditanyain? Langsung tulis pesanmu di bawah ya.
            </p>
            <span className="wa-msg-meta tabular-nums">Admin</span>
          </div>
        </div>

        {messages.map(msg => {
          const isMember = msg.senderRole === 'member';
          return (
            <div
              key={msg.id}
              className={`wa-msg-row ${isMember ? 'is-out' : 'is-in'}`}
              data-testid={isMember ? 'member-chat-outgoing' : 'member-chat-incoming'}
            >
              <div className={`wa-msg-bubble ${isMember ? 'is-out' : 'is-in'}`}>
                {!isMember && (
                  <span className="wa-msg-sender">{msg.senderName || 'Admin'}</span>
                )}
                <p>{msg.body}</p>
                <span className="wa-msg-meta tabular-nums">
                  <span>{formatTimeShort(msg.createdAt)}</span>
                  {isMember && (
                    msg.readByAdmin ? (
                      <CheckCheck
                        size={14}
                        className="wa-tick is-read"
                        aria-label="Dibaca Admin"
                      />
                    ) : (
                      <Check
                        size={14}
                        className="wa-tick"
                        aria-label="Terkirim"
                      />
                    )
                  )}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      <form className="wa-chat-composer" onSubmit={e => void handleSend(e)}>
        <input
          type="text"
          maxLength={600}
          aria-label="Tulis pesan untuk Admin"
          placeholder="Ketik pesan…"
          value={draft}
          data-testid="member-chat-input"
          onChange={e => {
            setDraft(e.target.value);
            if (errorMsg) setErrorMsg('');
          }}
        />
        <button
          type="submit"
          className="wa-chat-send-btn"
          disabled={!draft.trim() || sending}
          data-testid="member-chat-send-btn"
          aria-label="Kirim pesan ke Admin"
        >
          <Send size={17} strokeWidth={2.2} />
        </button>
      </form>

      {errorMsg && (
        <p className="live-chat-error wa-chat-error" role="alert">
          {errorMsg}
        </p>
      )}
    </article>
  );
};

export default MemberLiveChatbox;
