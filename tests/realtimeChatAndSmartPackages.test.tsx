// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import MemberLiveChatbox from '../src/components/MemberLiveChatbox';
import AdminChatInbox from '../src/components/AdminChatInbox';
import Admin from '../src/Admin';
import {
  getAdminLocalChatThreads,
  getMemberLocalChatMessages,
  markLocalChatThreadRead,
  mergeChatMessagesIdempotent,
  saveLocalChatMessage,
  type ChatMessage
} from '../src/engine/chatStorage';

describe('Realtime Chat Storage & Bidirectional Member ↔ Admin Chat', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('mergeChatMessagesIdempotent menghindari duplikasi dan menjaga urutan waktu', () => {
    const a: ChatMessage = {
      id: 'msg-1',
      threadEmail: 'rina@gmail.com',
      senderRole: 'member',
      senderName: 'Rina',
      packageTitle: 'SKD CPNS 2026/2027',
      body: 'Halo admin',
      readByAdmin: false,
      readByMember: true,
      createdAt: '2026-12-20T09:00:00.000Z'
    };
    const b: ChatMessage = {
      id: 'msg-2',
      threadEmail: 'rina@gmail.com',
      senderRole: 'admin',
      senderName: 'Admin',
      packageTitle: '',
      body: 'Halo Rina, siap bantu!',
      readByAdmin: true,
      readByMember: false,
      createdAt: '2026-12-20T09:01:00.000Z'
    };
    const aDup: ChatMessage = { ...a, readByAdmin: true };

    const merged = mergeChatMessagesIdempotent([b, a], [aDup]);
    expect(merged.length).toBe(2);
    expect(merged[0].id).toBe('msg-1');
    expect(merged[0].readByAdmin).toBe(true);
    expect(merged[1].id).toBe('msg-2');
  });

  it('menghitung unread count dan menandai thread terbaca dengan benar', () => {
    saveLocalChatMessage({
      id: 'm1',
      threadEmail: 'Andi@gmail.com',
      senderRole: 'member',
      senderName: 'Andi',
      packageTitle: 'Lengkap Guru',
      body: 'Sudah bayar paket guru ya'
    });

    let threads = getAdminLocalChatThreads();
    expect(threads.length).toBe(1);
    expect(threads[0].threadEmail).toBe('andi@gmail.com');
    expect(threads[0].unreadCount).toBe(1);

    markLocalChatThreadRead('andi@gmail.com', 'admin');
    threads = getAdminLocalChatThreads();
    expect(threads[0].unreadCount).toBe(0);
    expect(getMemberLocalChatMessages('andi@gmail.com')[0].readByAdmin).toBe(true);
  });

  it('pesan dari MemberLiveChatbox masuk ke AdminChatInbox dan balasan Admin kembali ke Member', async () => {
    const { unmount } = render(
      <MemberLiveChatbox
        memberEmail="siti@gmail.com"
        memberName="Siti Rahma"
        packageTitle="SKD CPNS 2026/2027"
        hasServerSession={false}
      />
    );

    const input = screen.getByTestId('member-chat-input');
    fireEvent.change(input, { target: { value: 'Min, paket saya sudah masuk belum ya?' } });
    fireEvent.click(screen.getByTestId('member-chat-send-btn'));

    expect(screen.getByText('Min, paket saya sudah masuk belum ya?')).toBeTruthy();
    unmount();

    const onUnreadChange = vi.fn();
    render(
      <AdminChatInbox
        adminName="Admin Utama"
        hasServerSession={false}
        onUnreadChange={onUnreadChange}
      />
    );

    const threadBtn = await screen.findByTestId('admin-chat-thread-siti@gmail.com');
    expect(threadBtn.textContent).toContain('Siti Rahma');
    fireEvent.click(threadBtn);

    const incomingBubble = await screen.findByTestId('admin-chat-incoming');
    expect(incomingBubble.textContent).toContain('Min, paket saya sudah masuk belum ya?');

    const replyInput = screen.getByTestId('admin-chat-reply-input');
    fireEvent.change(replyInput, { target: { value: 'Sudah aktif ya Siti, silakan refresh!' } });
    fireEvent.click(screen.getByTestId('admin-chat-send-btn'));

    const outgoingBubble = await screen.findByTestId('admin-chat-outgoing');
    expect(outgoingBubble.textContent).toContain('Sudah aktif ya Siti, silakan refresh!');

    cleanup();
    render(
      <MemberLiveChatbox
        memberEmail="siti@gmail.com"
        memberName="Siti Rahma"
        packageTitle="SKD CPNS 2026/2027"
        hasServerSession={false}
      />
    );
    await waitFor(() => {
      expect(screen.getByText('Sudah aktif ya Siti, silakan refresh!')).toBeTruthy();
    });
  });
});

describe('Admin Smart Package CRUD & Tab Chat Member', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('mendukung tab Chat Member di Operasional serta duplikasi & hapus paket dengan konfirmasi inline', async () => {
    render(<Admin hasServerSession={false} onError={vi.fn()} />);

    // Subnav Operasional memuat Chat Member
    const subnav = screen.getByTestId('admin-contextual-subnav');
    expect(subnav.textContent).toContain('Chat Member');
    fireEvent.click(screen.getByRole('button', { name: /Chat Member/i }));
    expect(await screen.findByTestId('admin-chat-inbox')).toBeTruthy();

    // Pindah ke Edit Paket & QRIS
    fireEvent.click(screen.getByRole('tab', { name: /Edit Paket & QRIS Per Paket/i }));
    expect(screen.getByTestId('admin-toggle-pkg-pkg-01')).toBeTruthy();

    // Duplikasi paket pertama (otomatis tersimpan & terbuka)
    const dupBtn = screen.getByTestId('admin-duplicate-pkg-pkg-01');
    fireEvent.click(dupBtn);

    const pkgTogglesAfterDup = await screen.findAllByTestId(/^admin-toggle-pkg-/);
    expect(pkgTogglesAfterDup.length).toBe(7);

    // Edit judul paket hasil duplikasi -> indikator "Belum disimpan" langsung muncul
    const openPanelInput = screen.getByDisplayValue(/\(Salinan\)/i);
    fireEvent.change(openPanelInput, { target: { value: 'Paket Salinan Diubah' } });
    expect((await screen.findAllByText(/Belum disimpan/i)).length).toBeGreaterThanOrEqual(1);

    // Hapus paket pertama dengan konfirmasi inline
    fireEvent.click(screen.getByTestId('admin-delete-pkg-pkg-01'));
    const confirmDelete = await screen.findByTestId('admin-confirm-delete-pkg-pkg-01');
    fireEvent.click(confirmDelete);

    await waitFor(() => {
      expect(screen.getAllByTestId(/^admin-toggle-pkg-/).length).toBe(6);
    });
  });
});

describe('SQL Migration 16: cat_private.chat_messages & public.cat_chat_rpc', () => {
  it('idempoten, RLS aktif, isolasi member vs admin, dan balasan idempoten di PGlite', async () => {
    const db = new PGlite();
    await db.exec(`
      do $$ begin
        if not exists (select 1 from pg_roles where rolname = 'anon') then create role anon nologin; end if;
        if not exists (select 1 from pg_roles where rolname = 'authenticated') then create role authenticated nologin; end if;
        if not exists (select 1 from pg_roles where rolname = 'service_role') then create role service_role nologin; end if;
      end $$;

      create schema if not exists auth;
      create table if not exists auth.users (id uuid primary key, email text);

      create schema if not exists cat_private;
      create table if not exists cat_private.users (
        id uuid primary key,
        email text,
        full_name text,
        role text,
        enabled boolean,
        package_title text default ''
      );

      insert into auth.users (id, email) values
        ('11111111-1111-1111-1111-111111111111', 'member1@gmail.com'),
        ('22222222-2222-2222-2222-222222222222', 'member2@gmail.com'),
        ('99999999-9999-9999-9999-999999999999', 'admin@gmail.com');

      insert into cat_private.users (id, email, full_name, role, enabled, package_title) values
        ('11111111-1111-1111-1111-111111111111', 'member1@gmail.com', 'Member Satu', 'participant', false, 'SKD CPNS'),
        ('22222222-2222-2222-2222-222222222222', 'member2@gmail.com', 'Member Dua', 'participant', true, 'Lengkap Guru'),
        ('99999999-9999-9999-9999-999999999999', 'admin@gmail.com', 'Owner Admin', 'owner', true, '');
    `);

    const sqlPath = path.resolve(process.cwd(), 'install/sql/16-realtime-chat.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    // Jalankan 2 kali untuk memastikan idempoten
    await db.exec(sql);
    await db.exec(sql);

    // Member 1 kirim pesan (idempoten)
    await db.query(
      `select public.cat_chat_rpc($1, 'chat_send_member', $2::jsonb) as res`,
      ['11111111-1111-1111-1111-111111111111', JSON.stringify({ id: 'msg-m1', body: 'Halo Admin, mohon cek order' })]
    );
    await db.query(
      `select public.cat_chat_rpc($1, 'chat_send_member', $2::jsonb) as res`,
      ['11111111-1111-1111-1111-111111111111', JSON.stringify({ id: 'msg-m1', body: 'Duplikat diabaikan' })]
    );

    // Member 2 tidak boleh melihat pesan Member 1
    const m2List = await db.query<{ res: Array<{ id: string }> }>(
      `select public.cat_chat_rpc($1, 'chat_list_mine', '{}'::jsonb) as res`,
      ['22222222-2222-2222-2222-222222222222']
    );
    expect(m2List.rows[0].res.length).toBe(0);

    // Member tidak boleh akses admin_chat_threads
    await expect(
      db.query(
        `select public.cat_chat_rpc($1, 'admin_chat_threads', '{}'::jsonb)`,
        ['11111111-1111-1111-1111-111111111111']
      )
    ).rejects.toThrow(/FORBIDDEN/);

    // Admin melihat thread & membalas
    const threads = await db.query<{ res: Array<{ thread_email: string; unread_count: number }> }>(
      `select public.cat_chat_rpc($1, 'admin_chat_threads', '{}'::jsonb) as res`,
      ['99999999-9999-9999-9999-999999999999']
    );
    expect(threads.rows[0].res.length).toBe(1);
    expect(threads.rows[0].res[0].thread_email).toBe('member1@gmail.com');
    expect(threads.rows[0].res[0].unread_count).toBe(1);

    await db.query(
      `select public.cat_chat_rpc($1, 'admin_chat_reply', $2::jsonb)`,
      ['99999999-9999-9999-9999-999999999999', JSON.stringify({ id: 'adm-1', thread_email: 'member1@gmail.com', body: 'Siap, sedang kami cek ya.' })]
    );

    // Member 1 melihat 2 pesan (miliknya + balasan Admin) tanpa duplikat
    const m1List = await db.query<{ res: Array<{ id: string; body: string }> }>(
      `select public.cat_chat_rpc($1, 'chat_list_mine', '{}'::jsonb) as res`,
      ['11111111-1111-1111-1111-111111111111']
    );
    expect(m1List.rows[0].res.length).toBe(2);
    expect(m1List.rows[0].res[0].body).toBe('Halo Admin, mohon cek order');
    expect(m1List.rows[0].res[1].body).toBe('Siap, sedang kami cek ya.');

    await db.close();
  }, 25000);
});
