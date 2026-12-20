import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';
import { describe, expect, it } from 'vitest';
import { DEFAULT_SALES_PACKAGES_2027 } from '../src/engine/localCatStorage';
import {
  buildPackageEntitlementPayloads,
  fetchAllAdminQuestions,
  isValidPackageSlug,
  mergeServerPackageConfigs,
  slugifySalesPackageId
} from '../src/engine/packageEntitlementsSync';

async function bootstrapFullDb() {
  const db = new PGlite();
  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role bypassrls;
    create schema auth;
    create table auth.users(id uuid primary key, email text);
    grant usage on schema auth to service_role;
    grant select on auth.users to service_role;
  `);
  await db.exec(readFileSync('install/01-database.sql', 'utf8'));
  await db.exec(readFileSync('install/02-seed.sql', 'utf8'));
  await db.exec(readFileSync('install/05-orders-realtime.sql', 'utf8'));
  await db.exec(readFileSync('install/sql/06-production-hardening.sql', 'utf8'));
  await db.exec(readFileSync('install/sql/07-single-device-session.sql', 'utf8'));
  await db.exec(
    readFileSync('install/sql/12-dynamic-package-entitlements.sql', 'utf8')
  );
  // Idempotency check: running SQL 12 twice must succeed cleanly
  await db.exec(
    readFileSync('install/sql/12-dynamic-package-entitlements.sql', 'utf8')
  );
  return db;
}

describe('Dynamic Package Entitlements (Zero-Trust, 100% Admin-Managed)', () => {
  it('verifies pure helper utilities and paginated admin_questions (>1000 rows)', async () => {
    expect(slugifySalesPackageId('Paket SKB Bidan 2027!!')).toBe(
      'paket-skb-bidan-2027'
    );
    expect(isValidPackageSlug('paket-skb-bidan-2027')).toBe(true);
    expect(isValidPackageSlug('DROP TABLE;')).toBe(false);
    expect(isValidPackageSlug('../evil')).toBe(false);

    const payloads = buildPackageEntitlementPayloads(DEFAULT_SALES_PACKAGES_2027);
    expect(payloads.length).toBe(DEFAULT_SALES_PACKAGES_2027.length);
    const guruPayload = payloads.find(p => p.id === 'paket-pppk-guru-bidang')!;
    expect(guruPayload.exam_package_ids).toContain('skb-cpns-guru-paket-a');
    expect(guruPayload.exam_package_ids).toContain('skb-cpns-guru-paket-b');

    const merged = mergeServerPackageConfigs(DEFAULT_SALES_PACKAGES_2027, [
      {
        id: 'paket-pppk-nakes',
        title: 'Paket PPPK-PNS Tenaga Kesehatan',
        bank_track_id: 'PPPK_NAKES',
        exam_package_ids: ['pppk-nakes-2027', 'modul-baru']
      },
      {
        id: 'paket-custom-vip',
        title: 'Paket Custom VIP 2027',
        badge: 'VIP',
        bank_track_id: 'PPPK_GURU',
        regulation_label: 'Custom Admin',
        sort_order: 50,
        exam_package_ids: ['skb-cpns-guru-paket-a']
      }
    ]);
    expect(merged.find(p => p.id === 'paket-pppk-nakes')?.examPackageIds).toContain(
      'modul-baru'
    );
    expect(merged.some(p => p.id === 'paket-custom-vip')).toBe(true);

    // Pagination helper retrieves all 1293 rows across 2 calls when server caps at 1000
    const mockDataset = Array.from({ length: 1293 }, (_, i) => ({ code: `Q${i}` }));
    const calls: Array<{ limit: number; offset: number }> = [];
    const fetched = await fetchAllAdminQuestions(async (_action, data) => {
      const limit = Number(data?.limit ?? 1000);
      const offset = Number(data?.offset ?? 0);
      calls.push({ limit, offset });
      return mockDataset.slice(offset, offset + Math.min(limit, 1000));
    });
    expect(fetched).toHaveLength(1293);
    expect(calls).toEqual([
      { limit: 1000, offset: 0 },
      { limit: 1000, offset: 1000 }
    ]);
  });

  it('enforces RLS, admin-only CRUD, dynamic entitlement lookup, revocation, deletion, and audit logging in real Postgres', async () => {
    const db = await bootstrapFullDb();
    try {
      const ownerId = randomUUID();
      const nakesUserId = randomUUID();
      const guruUserId = randomUUID();
      const customUserId = randomUUID();

      await db.query('insert into auth.users values ($1,$2),($3,$4),($5,$6),($7,$8)', [
        ownerId,
        'owner@studihome.id',
        nakesUserId,
        'nakes@peserta.id',
        guruUserId,
        'guru@peserta.id',
        customUserId,
        'vip@peserta.id'
      ]);
      await db.query(
        `insert into cat_private.users (id, role, enabled, package_id) values
         ($1, 'owner', true, null),
         ($2, 'participant', true, 'paket-pppk-nakes'),
         ($3, 'participant', true, 'paket-pppk-guru-bidang'),
         ($4, 'participant', true, 'paket-skb-bidan-vip')`,
        [ownerId, nakesUserId, guruUserId, customUserId]
      );

      // 1. Zero-trust privileges: anon & authenticated cannot touch tables or RPC directly
      const priv = await db.query<{
        tbl_ent: boolean;
        tbl_cfg: boolean;
        rpc_auth: boolean;
        rpc_anon: boolean;
      }>(`
        select
          has_table_privilege('authenticated', 'cat_private.package_entitlements', 'SELECT') as tbl_ent,
          has_table_privilege('authenticated', 'cat_private.sales_package_configs', 'SELECT') as tbl_cfg,
          has_function_privilege('authenticated', 'public.cat_entitlements_rpc(uuid,text,jsonb)', 'EXECUTE') as rpc_auth,
          has_function_privilege('anon', 'public.cat_entitlements_rpc(uuid,text,jsonb)', 'EXECUTE') as rpc_anon
      `);
      expect(priv.rows[0]).toEqual({
        tbl_ent: false,
        tbl_cfg: false,
        rpc_auth: false,
        rpc_anon: false
      });

      const isEntitled = async (uid: string, examId: string) =>
        (
          await db.query<{ ok: boolean }>(
            'select cat_private.is_package_entitled($1, $2) as ok',
            [uid, examId]
          )
        ).rows[0].ok;

      // 2. Seeded default strict isolation works with zero hardcode
      expect(await isEntitled(ownerId, 'anything-at-all')).toBe(true);
      expect(await isEntitled(nakesUserId, 'skb-nakes-perawat-2027')).toBe(true);
      expect(await isEntitled(nakesUserId, 'skb-nakes-bidan-2027')).toBe(true);
      expect(await isEntitled(nakesUserId, 'skb-nakes-radiografer-2027')).toBe(true);
      expect(await isEntitled(nakesUserId, 'pppk-nakes-mansoswaw-2027')).toBe(true);
      expect(await isEntitled(nakesUserId, 'skb-cpns-guru-paket-a')).toBe(false);
      expect(await isEntitled(nakesUserId, 'simulasi-110')).toBe(false);
      expect(await isEntitled(guruUserId, 'skb-cpns-guru-paket-a')).toBe(true);
      expect(await isEntitled(guruUserId, 'skb-nakes-bidan-2027')).toBe(false);
      expect(await isEntitled(guruUserId, 'pppk-nakes-mansoswaw-2027')).toBe(false);
      expect(await isEntitled(customUserId, 'skb-nakes-bidan-2027')).toBe(false);

      // 3. Participant blocked from calling admin RPC
      await expect(
        db.query('select public.cat_entitlements_rpc($1, $2, $3::jsonb)', [
          nakesUserId,
          'admin_list_package_entitlements',
          '{}'
        ])
      ).rejects.toThrow('FORBIDDEN');

      // 4. Reject invalid slug / injection attempts
      await expect(
        db.query('select public.cat_entitlements_rpc($1, $2, $3::jsonb)', [
          ownerId,
          'admin_save_package_entitlements',
          JSON.stringify({
            id: 'bad; drop table users;',
            title: 'Bad',
            exam_package_ids: ['skb-nakes-bidan-2027']
          })
        ])
      ).rejects.toThrow('INVALID_PACKAGE');

      // 5. Admin creates a brand-new package mapping via RPC (ZERO SQL edits needed!)
      const saveRes = await db.query<{ d: { ok: boolean; saved_count: number } }>(
        'select public.cat_entitlements_rpc($1, $2, $3::jsonb) as d',
        [
          ownerId,
          'admin_save_package_entitlements',
          JSON.stringify({
            id: 'paket-skb-bidan-vip',
            title: 'Paket SKB Bidan VIP',
            badge: 'VIP Bidan',
            bank_track_id: 'PPPK_NAKES',
            regulation_label: 'Khusus Bidan 2027',
            exam_package_ids: ['skb-nakes-bidan-2027', 'modul-baru-2028']
          })
        ]
      );
      expect(saveRes.rows[0].d).toEqual({ ok: true, saved_count: 1 });
      expect(await isEntitled(customUserId, 'skb-nakes-bidan-2027')).toBe(true);
      expect(await isEntitled(customUserId, 'modul-baru-2028')).toBe(true);
      expect(await isEntitled(customUserId, 'skb-cpns-guru-paket-a')).toBe(false);

      // 6. Admin list returns all 5 packages
      const listRes = await db.query<{ d: { packages: Array<{ id: string }> } }>(
        'select public.cat_entitlements_rpc($1, $2, $3::jsonb) as d',
        [ownerId, 'admin_list_package_entitlements', '{}']
      );
      expect(listRes.rows[0].d.packages.map(p => p.id)).toContain(
        'paket-skb-bidan-vip'
      );

      // 7. Admin revokes one module dynamically
      await db.query('select public.cat_entitlements_rpc($1, $2, $3::jsonb)', [
        ownerId,
        'admin_save_package_entitlements',
        JSON.stringify({
          id: 'paket-skb-bidan-vip',
          title: 'Paket SKB Bidan VIP',
          bank_track_id: 'PPPK_NAKES',
          exam_package_ids: ['skb-nakes-bidan-2027']
        })
      ]);
      expect(await isEntitled(customUserId, 'modul-baru-2028')).toBe(false);
      expect(await isEntitled(customUserId, 'skb-nakes-bidan-2027')).toBe(true);

      // 8. Admin deletes custom package dynamically
      await db.query('select public.cat_entitlements_rpc($1, $2, $3::jsonb)', [
        ownerId,
        'admin_delete_package_entitlements',
        JSON.stringify({ id: 'paket-skb-bidan-vip' })
      ]);
      expect(await isEntitled(customUserId, 'skb-nakes-bidan-2027')).toBe(false);

      // 9. Audit log captured all 3 mutations
      const auditCount = await db.query<{ n: number }>(
        `select count(*)::int as n from cat_private.audit
         where action in ('admin_save_package_entitlements', 'admin_delete_package_entitlements')`
      );
      expect(auditCount.rows[0].n).toBe(3);

      // 10. Edge function wires all 3 actions behind auth
      const edgeSrc = readFileSync('install/functions/index.ts', 'utf8');
      expect(edgeSrc).toContain('admin_list_package_entitlements');
      expect(edgeSrc).toContain('admin_save_package_entitlements');
      expect(edgeSrc).toContain('admin_delete_package_entitlements');
      expect(edgeSrc).toContain("client.rpc(\n        'cat_entitlements_rpc'");
    } finally {
      await db.close();
    }
  }, 45000);
});
