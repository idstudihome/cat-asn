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
      className="member-card live-chat-card"
      data-testid="member-live-chatbox"
      aria-label="Chat langsung dengan Admin"
    >
      <header className="live-chat-head">
        <div className="live-chat-head-left">
          <div className="live-chat-avatar" aria-hidden="true">
            <MessageCircle size={18} strokeWidth={2.1} />
          </div>
          <div>
            <h3>Chat Langsung Admin</h3>
            <p>Tanya soal paket, kendala login, atau konfirmasi pembayaran — langsung masuk ke panel Admin.</p>
          </div>
        </div>
        <span className="live-chat-status-pill">
          <span className="live-chat-dot" aria-hidden="true" />
          Online
        </span>
      </header>

      <div className="live-chat-thread" role="log" aria-live="polite">
        <div className="live-chat-row is-admin">
          <div className="live-chat-bubble is-admin">
            <span className="live-chat-sender">Admin</span>
            <p>
              Halo <strong>{firstName}</strong>, ada yang bisa dibantu? Tulis aja pesanmu di bawah, nanti dibalas langsung di sini.
            </p>
          </div>
        </div>

        {messages.map(msg => {
          const isMember = msg.senderRole === 'member';
          return (
            <div
              key={msg.id}
              className={`live-chat-row ${isMember ? 'is-member' : 'is-admin'}`}
              data-testid={isMember ? 'member-chat-outgoing' : 'member-chat-incoming'}
            >
              <div className={`live-chat-bubble ${isMember ? 'is-member' : 'is-admin'}`}>
                {!isMember && <span className="live-chat-sender">{msg.senderName || 'Admin'}</span>}
                <p>{msg.body}</p>
                <span className="live-chat-meta tabular-nums">
                  {formatTimeShort(msg.createdAt)}
                  {isMember && (
                    msg.readByAdmin ? (
                      <CheckCheck size={12} aria-label="Dibaca Admin" />
                    ) : (
                      <Check size={12} aria-label="Terkirim" />
                    )
                  )}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      <form className="live-chat-composer" onSubmit={e => void handleSend(e)}>
        <input
          type="text"
          maxLength={600}
          aria-label="Tulis pesan untuk Admin"
          placeholder="Tulis pesan santai di sini…"
          value={draft}
          data-testid="member-chat-input"
          onChange={e => {
            setDraft(e.target.value);
            if (errorMsg) setErrorMsg('');
          }}
        />
        <button
          type="submit"
          className="live-chat-send-btn"
          disabled={!draft.trim() || sending}
          data-testid="member-chat-send-btn"
          aria-label="Kirim pesan ke Admin"
        >
          <Send size={15} strokeWidth={2.2} />
          <span>Kirim</span>
        </button>
      </form>

      {errorMsg && (
        <p className="live-chat-error" role="alert">
          {errorMsg}
        </p>
      )}
    </article>
  );
};

export default MemberLiveChatbox;
