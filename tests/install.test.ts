import {afterAll,beforeAll,describe,it,expect} from 'vitest';
import {PGlite} from '@electric-sql/pglite';import{readFileSync}from'node:fs';import{randomUUID}from'node:crypto';
// Mengunci dua regresi yang pernah terjadi:
// 1. 03-owner.sql menyentuh kolom updated_at yang tidak ada pada cat_private.users.
// 2. 04-verify.sql membaca kolom category / question_codes yang tidak ada pada skema asli.
let db:PGlite;let owner:string;
const ownerSql=()=>readFileSync('install/03-owner.sql','utf8').replaceAll('OWNER_UUID',owner);
const EXPECTED_PACKAGES:Record<string,number>={'latihan-100':100,'non-guru-ke-asn-2027':21,'pppk-guru-2027':22,'pppk-ke-pns-2027':21,'pppk-kompetensi-25':25,'pppk-nakes-2027':22,'simulasi-110':110,'teknis-lainnya-2027':21,'tiu-35':35,'tkp-45':45,'twk-30':30};
beforeAll(async()=>{db=new PGlite();await db.exec('create role anon;create role authenticated;create role service_role bypassrls;create schema auth;create table auth.users(id uuid primary key,email text);');await db.exec(readFileSync('install/01-database.sql','utf8'));await db.exec(readFileSync('install/02-seed.sql','utf8'));owner=randomUUID();await db.query('insert into auth.users values($1,$2)',[owner,owner+'@example.invalid']);},30000);
afterAll(async()=>{await db.close();});
describe('Skrip instalasi cocok dengan skema asli',()=>{
 it('03-owner.sql menjadikan akun Auth sebagai owner tanpa kolom yang tidak ada',async()=>{await db.exec(ownerSql());const r=await db.query<any>('select role,enabled from cat_private.users where id=$1',[owner]);expect(r.rows[0]).toEqual({role:'owner',enabled:true});});
 it('03-owner.sql dapat dijalankan ulang tanpa menggandakan baris',async()=>{await db.exec(ownerSql());const r=await db.query<any>('select count(*)::int n from cat_private.users where id=$1',[owner]);expect(r.rows[0].n).toBe(1);});
 it('04-verify.sql berjalan dan melaporkan bank soal serta keamanan RLS yang benar',async()=>{const res=await db.exec(readFileSync('install/04-verify.sql','utf8'));expect(res[0].rows[0]).toEqual({total_questions:135});expect(res[1].rows).toEqual([{category:'MANAJERIAL',jumlah:6},{category:'SOSIOKULTURAL',jumlah:5},{category:'TEKNIS',jumlah:10},{category:'TIU',jumlah:35},{category:'TKP',jumlah:45},{category:'TWK',jumlah:30},{category:'WAWANCARA',jumlah:4}]);expect(Object.fromEntries((res[2].rows as any[]).map(r=>[r.id,r.question_count]))).toEqual(EXPECTED_PACKAGES);expect(res[3].rows[0]).toMatchObject({role:'owner',enabled:true});expect(res[4].rows[0]).toEqual({rls_tables_count:9,all_tables_rls_enabled:true,required_indexes_ready:true,cat_private_isolated:true,owner_account_valid:true,is_owner_fn_secure:true,has_shuffle_fn:true,has_lockout_fn:true});});
 it('menyediakan file workflow GitHub Actions serta SEO & GEO produksi tanpa secret hardcoded',()=>{
  const ci=readFileSync('.github/workflows/ci-verify.yml','utf8');
  const keepalive=readFileSync('.github/workflows/supabase-keepalive.yml','utf8');
  const backup=readFileSync('.github/workflows/supabase-backup.yml','utf8');
  expect(ci).toContain('npx tsc --noEmit');
  expect(keepalive).toContain("cron: '0 2 */3 * *'");
  expect(backup).toContain('--cipher-algo AES256');
  const html=readFileSync('index.html','utf8');
  expect(html).toContain('application/ld+json');
  expect(html).toContain('FAQPage');
  expect(readFileSync('public/robots.txt','utf8')).toContain('Sitemap:');
  expect(readFileSync('public/sitemap.xml','utf8')).toContain('<urlset');
  expect(readFileSync('public/llms.txt','utf8')).toContain('CAT Siap ASN 2027');
  const wrangler=readFileSync('wrangler.toml','utf8');
  expect(wrangler).toContain('pages_build_output_dir = "dist"');
  expect(wrangler).toContain('compatibility_date');
  const deployWf=readFileSync('.github/workflows/deploy-cloudflare.yml','utf8');
  expect(deployWf).toContain('CLOUDFLARE_API_TOKEN');
  expect(deployWf).toContain('CLOUDFLARE_ACCOUNT_ID');
  expect(deployWf).toContain('CLOUDFLARE_DEPLOY_HOOK_URL');
  expect(deployWf).toContain('pages deploy dist');
  expect(deployWf).toContain('npx tsc --noEmit');
  expect(deployWf).toContain('npm test -- --run');
  expect(deployWf).toContain('--no-verify-jwt');
 });
 it('05-orders-realtime.sql berjalan idempoten di Postgres dan mengamankan public.cat_orders_rpc',async()=>{
  const sql05=readFileSync('install/05-orders-realtime.sql','utf8');
  // Jalankan 2x untuk membuktikan 100% idempoten
  await db.exec(sql05);
  const res=await db.exec(sql05);
  const last=res[res.length-1];
  expect(last.rows[0]).toEqual({orders_table_ready:true,orders_rpc_ready:true});

  // 1. Order publik masuk sebagai pending
  const ordRes=await db.query<any>('select public.cat_orders_rpc(null,$1,$2::jsonb) as d',[
   'public_order',
   JSON.stringify({
    id:'ORD-TEST-001',
    buyerName:'Rina Peserta',
    buyerEmail:'rina.peserta@test.id',
    buyerWhatsapp:'081234567890',
    packageId:'paket-non-guru',
    packageTitle:'Paket Non-Guru',
    amount:139000
   })
  ]);
  expect(ordRes.rows[0].d.status).toBe('pending');
  expect(ordRes.rows[0].d.buyerWhatsapp).toBe('6281234567890');

  // 2. Peserta biasa ditolak FORBIDDEN saat mengakses admin_orders_sync
  const buyerId=randomUUID();
  await db.query('insert into auth.users values($1,$2)',[buyerId,'rina.peserta@test.id']);
  await db.query('insert into cat_private.users(id,role,enabled) values($1,$2,$3)',[buyerId,'participant',true]);
  await expect(
   db.query('select public.cat_orders_rpc($1,$2,$3::jsonb)',[buyerId,'admin_orders_sync','{}'])
  ).rejects.toThrow(/FORBIDDEN/);

  // 3. Owner menerima order realtime melalui admin_orders_sync
  const syncRes=await db.query<any>('select public.cat_orders_rpc($1,$2,$3::jsonb) as d',[owner,'admin_orders_sync','{}']);
  expect(syncRes.rows[0].d.orders.length).toBe(1);
  expect(syncRes.rows[0].d.orders[0].buyerEmail).toBe('rina.peserta@test.id');

  // 4. Owner menyetujui order -> profil peserta mendapat verified_package_ids khusus Paket Non-Guru & lookup WA aktif
  await db.query('select public.cat_orders_rpc($1,$2,$3::jsonb)',[
   owner,
   'admin_finalize_approve_order',
   JSON.stringify({order_id:'ORD-TEST-001',user_id:buyerId,login_code:'88776655'})
  ]);
  const profRes=await db.query<any>('select public.cat_orders_rpc($1,$2,$3::jsonb) as d',[buyerId,'get_verified_profile','{}']);
  expect(profRes.rows[0].d.verified_package_ids).toEqual(['paket-non-guru']);
  expect(profRes.rows[0].d.package_title).toBe('Paket Non-Guru');

  const waRes=await db.query<any>('select public.cat_orders_rpc(null,$1,$2::jsonb) as d',['resolve_wa_email',JSON.stringify({whatsapp:'0812-3456-7890'})]);
  expect(waRes.rows[0].d.email).toBe('rina.peserta@test.id');

  // 5. Penolakan order mencabut akses peserta jika tidak punya order disetujui lain
  await db.query('select public.cat_orders_rpc($1,$2,$3::jsonb)',[owner,'admin_reject_order',JSON.stringify({order_id:'ORD-TEST-001'})]);
  const afterRej=await db.query<any>('select enabled,login_code from cat_private.users where id=$1',[buyerId]);
  expect(afterRej.rows[0]).toEqual({enabled:false,login_code:''});
 });
 it('20-clean-legacy-regulations-and-quality.sql membersihkan 321/2024, 344/2024 & klise secara idempoten tanpa mengubah code',async()=>{
  await db.query(`insert into cat_private.questions(code,payload,archived) values
   ('LEG-CPNS-01',$1::jsonb,false),
   ('KED-LEG-01',$2::jsonb,false)
   on conflict(code) do update set payload=excluded.payload`,[
   JSON.stringify({
    code:'LEG-CPNS-01',
    category:'TWK',
    regulationRef:'KepmenPANRB No. 321/2024',
    topic:'TWK · KepmenPANRB 321 Tahun 2024',
    explanation:'Berdasarkan soal di atas, nilai integritas wajib dijaga sesuai KepmenPANRB No. 321/2024.',
    tip:'Acuan terbaru KepmenPANRB 321/2024.'
   }),
   JSON.stringify({
    code:'KED-LEG-01',
    category:'TKP',
    regulationRef:'KepmenPANRB No. 344/2024',
    topic:'TKP · Kedinasan',
    explanation:'Dari uraian tersebut, TKP Kedinasan merujuk KepmenPANRB No. 344/2024.',
    tip:'PG TKP mengacu 344 Tahun 2024.'
   })
  ]);
  const sql20=readFileSync('install/sql/20-clean-legacy-regulations-and-quality.sql','utf8');
  const first=await db.exec(sql20);
  const firstRow=first[first.length-1].rows[0] as any;
  expect(firstRow.updated_rows).toBe(2);
  expect(firstRow.remaining_legacy_regulation_rows).toBe(0);

  const second=await db.exec(sql20);
  const secondRow=second[second.length-1].rows[0] as any;
  expect(secondRow.updated_rows).toBe(0);
  expect(secondRow.remaining_legacy_regulation_rows).toBe(0);

  const check=await db.query<any>("select code, payload from cat_private.questions where code in ('LEG-CPNS-01','KED-LEG-01') order by code");
  expect(check.rows.map(r=>r.code)).toEqual(['KED-LEG-01','LEG-CPNS-01']);
  expect(check.rows[0].payload.regulationRef).toBe('KepmenPANRB No. 406/2026');
  expect(check.rows[0].payload.explanation).not.toMatch(/^Dari uraian tersebut/i);
  expect(check.rows[1].payload.regulationRef).toBe('KepmenPANRB No. 674/2026');
  expect(check.rows[1].payload.explanation).not.toMatch(/^Berdasarkan soal di atas/i);
 });
});

