import { supabase } from '../api';

export type ChatSenderRole = 'member' | 'admin';

export type ChatMessage = {
  id: string;
  threadEmail: string;
  senderRole: ChatSenderRole;
  senderName: string;
  packageTitle: string;
  body: string;
  readByAdmin: boolean;
  readByMember: boolean;
  createdAt: string;
};

export type ChatThreadSummary = {
  threadEmail: string;
  memberName: string;
  packageTitle: string;
  lastMessage: string;
  lastSenderRole: ChatSenderRole;
  lastCreatedAt: string;
  unreadCount: number;
  totalMessages: number;
};

export type ServerChatMessageRow = {
  id: string;
  thread_email: string;
  sender_role: ChatSenderRole;
  sender_name: string;
  package_title?: string;
  body: string;
  read_by_admin?: boolean;
  read_by_member?: boolean;
  created_at: string;
};

export type ServerChatThreadRow = {
  thread_email: string;
  member_name: string;
  package_title?: string;
  last_message: string;
  last_sender_role: ChatSenderRole;
  last_created_at: string;
  unread_count: number;
  total_messages: number;
};

type ChatStoreV1 = {
  schemaVersion: 1;
  messages: ChatMessage[];
};

const STORAGE_KEY = 'cat_siap_asn_chat_v1';
const BROADCAST_CHANNEL_NAME = 'cat_siap_asn_chat_sync';
const REALTIME_CHANNEL_NAME = 'cat_live_chat_ping';
const MAX_LOCAL_MESSAGES = 400;

function normalizeEmail(raw: string): string {
  return (raw || '').trim().toLowerCase();
}

export function createChatMessageId(role: ChatSenderRole): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${role === 'admin' ? 'adm' : 'mem'}-${Date.now()}-${rand}`;
}

export function fromServerChatMessage(row: ServerChatMessageRow): ChatMessage {
  return {
    id: String(row.id || ''),
    threadEmail: normalizeEmail(row.thread_email),
    senderRole: row.sender_role === 'admin' ? 'admin' : 'member',
    senderName: String(row.sender_name || '').trim() || (row.sender_role === 'admin' ? 'Admin' : 'Member'),
    packageTitle: String(row.package_title || '').trim(),
    body: String(row.body || '').trim(),
    readByAdmin: Boolean(row.read_by_admin),
    readByMember: Boolean(row.read_by_member),
    createdAt: row.created_at || new Date().toISOString()
  };
}

export function fromServerChatThread(row: ServerChatThreadRow): ChatThreadSummary {
  return {
    threadEmail: normalizeEmail(row.thread_email),
    memberName: String(row.member_name || '').trim() || normalizeEmail(row.thread_email),
    packageTitle: String(row.package_title || '').trim(),
    lastMessage: String(row.last_message || ''),
    lastSenderRole: row.last_sender_role === 'admin' ? 'admin' : 'member',
    lastCreatedAt: row.last_created_at || new Date().toISOString(),
    unreadCount: Math.max(0, Number(row.unread_count) || 0),
    totalMessages: Math.max(0, Number(row.total_messages) || 0)
  };
}

function readStore(): ChatStoreV1 {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { schemaVersion: 1, messages: [] };
    const parsed = JSON.parse(raw) as Partial<ChatStoreV1>;
    if (!parsed || !Array.isArray(parsed.messages)) {
      return { schemaVersion: 1, messages: [] };
    }
    const clean = parsed.messages
      .filter(
        (m): m is ChatMessage =>
          Boolean(m) &&
          typeof m.id === 'string' &&
          typeof m.threadEmail === 'string' &&
          typeof m.body === 'string' &&
          m.body.trim().length > 0
      )
      .map(m => ({
        ...m,
        threadEmail: normalizeEmail(m.threadEmail),
        senderRole: m.senderRole === 'admin' ? ('admin' as const) : ('member' as const)
      }));
    return { schemaVersion: 1, messages: clean };
  } catch {
    return { schemaVersion: 1, messages: [] };
  }
}

function writeStore(store: ChatStoreV1): void {
  try {
    const sorted = [...store.messages]
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      .slice(-MAX_LOCAL_MESSAGES);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ schemaVersion: 1, messages: sorted })
    );
  } catch {
    // Graceful fallback when storage is full/restricted
  }
}

export function mergeChatMessagesIdempotent(
  existing: ChatMessage[],
  incoming: ChatMessage[]
): ChatMessage[] {
  const byId = new Map<string, ChatMessage>();
  for (const msg of existing) {
    if (msg.id) byId.set(msg.id, msg);
  }
  for (const msg of incoming) {
    if (!msg.id) continue;
    const prev = byId.get(msg.id);
    byId.set(
      msg.id,
      prev
        ? {
            ...prev,
            ...msg,
            readByAdmin: prev.readByAdmin || msg.readByAdmin,
            readByMember: prev.readByMember || msg.readByMember
          }
        : msg
    );
  }
  return Array.from(byId.values()).sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
}

export function upsertLocalChatMessages(incoming: ChatMessage[]): ChatMessage[] {
  const store = readStore();
  const merged = mergeChatMessagesIdempotent(store.messages, incoming);
  writeStore({ schemaVersion: 1, messages: merged });
  return merged;
}

export function getMemberLocalChatMessages(email: string): ChatMessage[] {
  const key = normalizeEmail(email);
  if (!key) return [];
  return readStore().messages.filter(m => m.threadEmail === key);
}

export function getAdminLocalChatThreads(): ChatThreadSummary[] {
  const messages = readStore().messages;
  const map = new Map<string, ChatMessage[]>();
  for (const msg of messages) {
    const arr = map.get(msg.threadEmail) || [];
    arr.push(msg);
    map.set(msg.threadEmail, arr);
  }
  const threads: ChatThreadSummary[] = [];
  map.forEach((list, threadEmail) => {
    const sorted = [...list].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
    const last = sorted[sorted.length - 1];
    if (!last) return;
    const lastMember = [...sorted].reverse().find(m => m.senderRole === 'member');
    const lastPkg = [...sorted].reverse().find(m => m.packageTitle.trim().length > 0);
    const unreadCount = sorted.filter(
      m => m.senderRole === 'member' && !m.readByAdmin
    ).length;
    threads.push({
      threadEmail,
      memberName: lastMember?.senderName || threadEmail,
      packageTitle: lastPkg?.packageTitle || '',
      lastMessage: last.body,
      lastSenderRole: last.senderRole,
      lastCreatedAt: last.createdAt,
      unreadCount,
      totalMessages: sorted.length
    });
  });
  return threads.sort(
    (a, b) =>
      new Date(b.lastCreatedAt).getTime() - new Date(a.lastCreatedAt).getTime()
  );
}

export function saveLocalChatMessage(input: {
  id?: string;
  threadEmail: string;
  senderRole: ChatSenderRole;
  senderName: string;
  packageTitle?: string;
  body: string;
}): ChatMessage {
  const threadEmail = normalizeEmail(input.threadEmail);
  const body = (input.body || '').trim().slice(0, 600);
  if (!threadEmail || !body) {
    throw new Error('Pesan tidak boleh kosong.');
  }
  const msg: ChatMessage = {
    id: input.id || createChatMessageId(input.senderRole),
    threadEmail,
    senderRole: input.senderRole,
    senderName: (input.senderName || '').trim() || (input.senderRole === 'admin' ? 'Admin' : 'Member'),
    packageTitle: (input.packageTitle || '').trim(),
    body,
    readByAdmin: input.senderRole === 'admin',
    readByMember: input.senderRole === 'member',
    createdAt: new Date().toISOString()
  };

  const store = readStore();
  let updatedMessages = store.messages;
  if (input.senderRole === 'admin') {
    updatedMessages = updatedMessages.map(m =>
      m.threadEmail === threadEmail && m.senderRole === 'member'
        ? { ...m, readByAdmin: true }
        : m
    );
  }
  const merged = mergeChatMessagesIdempotent(updatedMessages, [msg]);
  writeStore({ schemaVersion: 1, messages: merged });
  broadcastChatUpdate(threadEmail);
  return msg;
}

export function markLocalChatThreadRead(
  threadEmailInput: string,
  viewerRole: ChatSenderRole
): void {
  const key = normalizeEmail(threadEmailInput);
  if (!key) return;
  const store = readStore();
  let changed = false;
  const next = store.messages.map(m => {
    if (m.threadEmail !== key) return m;
    if (viewerRole === 'admin' && m.senderRole === 'member' && !m.readByAdmin) {
      changed = true;
      return { ...m, readByAdmin: true };
    }
    if (viewerRole === 'member' && m.senderRole === 'admin' && !m.readByMember) {
      changed = true;
      return { ...m, readByMember: true };
    }
    return m;
  });
  if (changed) {
    writeStore({ schemaVersion: 1, messages: next });
    broadcastChatUpdate(key);
  }
}

export function broadcastChatUpdate(threadEmail: string): void {
  const cleanEmail = normalizeEmail(threadEmail);
  // 1. Cross-tab BroadcastChannel
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
      ch.postMessage({ type: 'CHAT_UPDATED', threadEmail: cleanEmail, at: Date.now() });
      ch.close();
    }
  } catch {
    // Ignore restricted BroadcastChannel
  }
  // 2. Non-sensitive ping on Supabase Realtime Broadcast (never sends message body)
  try {
    if (supabase) {
      const existing = supabase.getChannels?.().find(
        c => c.topic === `realtime:${REALTIME_CHANNEL_NAME}`
      );
      if (existing) {
        void existing.send({
          type: 'broadcast',
          event: 'chat_ping',
          payload: { threadEmail: cleanEmail }
        });
      }
    }
  } catch {
    // Ignore offline/unavailable realtime socket
  }
}

export function subscribeChatUpdates(
  onUpdate: (threadEmail?: string) => void
): () => void {
  let bc: BroadcastChannel | null = null;
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      bc = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
      bc.onmessage = evt => {
        const email =
          typeof evt?.data?.threadEmail === 'string'
            ? normalizeEmail(evt.data.threadEmail)
            : undefined;
        onUpdate(email);
      };
    }
  } catch {
    bc = null;
  }

  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      onUpdate();
    }
  };
  const handleVisibility = () => {
    if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
      onUpdate();
    }
  };
  const handleOnline = () => onUpdate();

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorage);
    window.addEventListener('online', handleOnline);
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', handleVisibility);
  }

  let rtChannel: ReturnType<NonNullable<typeof supabase>['channel']> | null = null;
  try {
    if (supabase && typeof supabase.channel === 'function') {
      rtChannel = supabase
        .channel(REALTIME_CHANNEL_NAME, { config: { broadcast: { self: false } } })
        .on('broadcast', { event: 'chat_ping' }, payload => {
          const email =
            typeof payload?.payload?.threadEmail === 'string'
              ? normalizeEmail(payload.payload.threadEmail)
              : undefined;
          onUpdate(email);
        })
        .subscribe();
    }
  } catch {
    rtChannel = null;
  }

  return () => {
    try {
      bc?.close();
    } catch {
      // Ignore
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('online', handleOnline);
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', handleVisibility);
    }
    if (rtChannel && supabase && typeof supabase.removeChannel === 'function') {
      try {
        void supabase.removeChannel(rtChannel);
      } catch {
        // Ignore
      }
    }
  };
}
