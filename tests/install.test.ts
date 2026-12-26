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
 it('21-sync-clean-seed-in-place.sql menyinkronkan 1.407 seed bersih in-place tanpa menyentuh soal unggahan .xls',async()=>{
  await db.query('delete from cat_private.questions');
  await db.query(`insert into cat_private.questions(code,payload,archived) values
   ('CAT031',$1::jsonb,false),
   ('CPNS27-B01',$2::jsonb,false),
   ('TO3-TIU-001',$3::jsonb,false),
   ('UKOM27-CBT-001',$4::jsonb,false),
   ('KED27-SKD-001',$5::jsonb,false)`,[
   JSON.stringify({
    code:'CAT031',
    category:'TIU',
    packageCode:'PKG-01',
    is_free_sample:true,
    topic:'Sinonim Kata',
    stem:'Sinonim kata EVOKASI adalah ...',
    options:[
     {id:'A',text:'Penggugah rasa',score:5},
     {id:'B',text:'Penghapus data',score:0},
     {id:'C',text:'Pengurangan beban',score:0},
     {id:'D',text:'Penetapan hukum',score:0},
     {id:'E',text:'Pengalihan aset',score:0}
    ],
    explanation:'Berdasarkan soal di atas, opsi A benar.',
    tip:'Hafal sinonim'
   }),
   JSON.stringify({
    code:'CPNS27-B01',
    category:'TIU',
    packageCode:'PKG-01',
    topic:'TIU · Perbandingan Kuantitatif',
    stem:'Diketahui nilai x adalah 3/4 dari 120 dan nilai y adalah 45% dari 200. Manakah hubungan yang TEPAT antara kuantitas x dan y?',
    options:[
     {id:'A',text:'x > y',score:0},
     {id:'B',text:'x < y',score:0},
     {id:'C',text:'x = y',score:5},
     {id:'D',text:'x = 2y',score:0},
     {id:'E',text:'Hubungan x dan y tidak dapat ditentukan',score:0}
    ],
    explanation:'Oleh karena itu, x = y.',
    tip:'Trik cepat TIU 2027'
   }),
   JSON.stringify({
    code:'TO3-TIU-001',
    category:'TIU',
    packageCode:'PKG-01',
    topic:'Unggahan XLS TO3',
    stem:'Soal unggahan admin TO3 tidak boleh tersentuh migrasi seed.',
    options:[{id:'A',text:'Tetap utuh',score:5}],
    explanation:'Penjelasan asli TO3.',
    tip:'Tip asli TO3.'
   }),
   JSON.stringify({
    code:'UKOM27-CBT-001',
    category:'TEKNIS',
    packageCode:'PKG-05',
    topic:'Unggahan XLS UKOM27',
    stem:'Soal unggahan admin UKOM27 tidak boleh tersentuh migrasi seed.',
    options:[{id:'A',text:'Tetap utuh',score:5}],
    explanation:'Penjelasan asli UKOM27.',
    tip:'Tip asli UKOM27.'
   }),
   JSON.stringify({
    code:'KED27-SKD-001',
    category:'TWK',
    packageCode:'PKG-06',
    topic:'Unggahan XLS KED27',
    stem:'Soal unggahan admin KED27 tidak boleh tersentuh migrasi seed.',
    options:[{id:'A',text:'Tetap utuh',score:5}],
    explanation:'Penjelasan asli KED27.',
    tip:'Tip asli KED27.'
   })
  ]);

  const sql21=readFileSync('install/sql/21-sync-clean-seed-in-place.sql','utf8');
  const first=await db.exec(sql21);
  const firstSummary=first[first.length-2].rows[0] as any;
  expect(firstSummary.seed_rows_loaded).toBe(1407);
  expect(firstSummary.updated_rows).toBe(2);
  expect(firstSummary.matched_seed_rows_in_live).toBe(2);
  expect(firstSummary.non_seed_untouched_rows).toBe(3);

  const second=await db.exec(sql21);
  const secondSummary=second[second.length-2].rows[0] as any;
  expect(secondSummary.updated_rows).toBe(0);
  expect(secondSummary.non_seed_untouched_rows).toBe(3);

  const rows=await db.query<any>("select code, version, payload from cat_private.questions order by code");
  const byCode=new Map(rows.rows.map((r:any)=>[r.code,r]));
  expect(byCode.get('CAT031').payload.topic).toMatch(/Penalaran Induktif/i);
  expect(byCode.get('CAT031').payload.packageCode).toBe('PKG-01');
  expect(byCode.get('CAT031').payload.is_free_sample).toBe(true);
  expect(byCode.get('CAT031').payload.stem).not.toMatch(/Sinonim/i);
  expect(byCode.get('CPNS27-B01').payload.explanation).not.toMatch(/Oleh karena itu/i);
  expect(byCode.get('TO3-TIU-001').version).toBe(1);
  expect(byCode.get('TO3-TIU-001').payload.stem).toContain('TO3');
  expect(byCode.get('UKOM27-CBT-001').version).toBe(1);
  expect(byCode.get('KED27-SKD-001').version).toBe(1);
 });
 it('22-egress-optimized-public-seo-rpc.sql memasang 3 RPC hemat egress zero-leak secara idempoten tanpa menghapus RPC lama',async()=>{
  await db.query('delete from cat_private.questions');
  // Insert 12 SKD, 12 UKOM, 12 KED -> 10 free samples per track = 30 free samples, 6 paid
  for(let i=1;i<=12;i+=1){
   const pad=String(i).padStart(3,'0');
   const isPaid=i>10;
   await db.query('insert into cat_private.questions(code,payload,archived) values($1,$2::jsonb,false)',[
    `CAT${pad}`,
    JSON.stringify({
     code:`CAT${pad}`,
     category:'TWK',
     packageCode:'PKG-01',
     topic:`Topik SKD ${pad}`,
     regulationRef:'KepmenPANRB No. 674/2026',
     stem:`Soal SKD ${pad} untuk uji RPC hemat egress.`,
     options:[
      {id:'A',text:'Pilihan A',score:5},
      {id:'B',text:'Pilihan B',score:0}
     ],
     answerKey:'A',
     explanation:`RAHASIA-EXP-SKD-${pad}`,
     tip:`RAHASIA-TIP-SKD-${pad}`,
     isFreeSample:!isPaid
    })
   ]);
   await db.query('insert into cat_private.questions(code,payload,archived) values($1,$2::jsonb,false)',[
    `UKOM27-CBT-${pad}`,
    JSON.stringify({
     code:`UKOM27-CBT-${pad}`,
     category:'KEPERAWATAN',
     packageCode:'PKG-03', // Sengaja PKG-03 untuk uji rule UKOM* -> ukom-nakes
     topic:`Topik UKOM ${pad}`,
     regulationRef:'Blueprint UKOM 180 Soal',
     stem:`Soal UKOM ${pad} untuk uji RPC hemat egress.`,
     options:[
      {id:'A',text:'Hentikan transfusi',score:5},
      {id:'B',text:'Lanjutkan transfusi',score:0}
     ],
     answerKey:'A',
     explanation:`RAHASIA-EXP-UKOM-${pad}`,
     tip:`RAHASIA-TIP-UKOM-${pad}`,
     isFreeSample:!isPaid
    })
   ]);
   await db.query('insert into cat_private.questions(code,payload,archived) values($1,$2::jsonb,false)',[
    `KED27-SKD-${pad}`,
    JSON.stringify({
     code:`KED27-SKD-${pad}`,
     category:'TKP',
     packageCode:'PKG-01', // Sengaja PKG-01 untuk uji rule KED* -> sekolah-kedinasan
     topic:`Topik KED ${pad}`,
     regulationRef:'KepmenPANRB No. 406/2026',
     stem:`Soal Kedinasan ${pad} untuk uji RPC hemat egress.`,
     options:[
      {id:'A',text:'Tindakan terbaik',score:5},
      {id:'B',text:'Tindakan kurang tepat',score:1}
     ],
     answerKey:'A',
     explanation:`RAHASIA-EXP-KED-${pad}`,
     tip:`RAHASIA-TIP-KED-${pad}`,
     isFreeSample:!isPaid
    })
   ]);
  }

  // Pasang RPC lama (Migrasi 19) & 3 RPC baru (Migrasi 22, jalankan 2x idempoten)
  await db.exec(readFileSync('install/sql/19-public-seo-and-auto-index.sql','utf8'));
  const sql22=readFileSync('install/sql/22-egress-optimized-public-seo-rpc.sql','utf8');
  await db.exec(sql22);
  await db.exec(sql22);

  // 0. Backward compat: cat_public_seo_questions tetap utuh
  const oldRes=await db.query<any>('select public.cat_public_seo_questions(10,0) as d');
  expect(Array.isArray(oldRes.rows[0].d)).toBe(true);
  expect(oldRes.rows[0].d.length).toBe(10);

  // 1. cat_public_seo_question_by_code: paid UKOM27-CBT-012 case-insensitive -> ZERO LEAK + ukom-nakes
  const paidRes=await db.query<any>('select public.cat_public_seo_question_by_code($1) as d',['ukom27-cbt-012']);
  const paid=paidRes.rows[0].d;
  expect(paid.found).toBe(true);
  expect(paid.question.code).toBe('UKOM27-CBT-012');
  expect(paid.question.bidang_slug).toBe('ukom-nakes');
  expect(paid.question.effective_track).toBe('UKOM_NAKES');
  expect(paid.question.is_free_sample).toBe(false);
  expect(paid.question.answer_key).toBeNull();
  expect(paid.question.explanation).toBeNull();
  expect(paid.question.tip).toBeNull();
  expect(paid.question.options[0]).toEqual({id:'A',text:'Hentikan transfusi'});
  expect(paid.prev?.code).toBe('UKOM27-CBT-011');
  expect(paid.prev?.stem).toBeUndefined();
  expect(paid.related.length).toBe(5);
  expect(paid.related[0].stem).toBeUndefined();

  // 2. cat_public_seo_question_by_code: free sample KED27-SKD-001 -> lengkap + sekolah-kedinasan
  const freeRes=await db.query<any>('select public.cat_public_seo_question_by_code($1) as d',['KED27-SKD-001']);
  const free=freeRes.rows[0].d;
  expect(free.found).toBe(true);
  expect(free.question.bidang_slug).toBe('sekolah-kedinasan');
  expect(free.question.is_free_sample).toBe(true);
  expect(free.question.answer_key).toBe('A');
  expect(free.question.explanation).toBe('RAHASIA-EXP-KED-001');
  expect(free.question.tip).toBe('RAHASIA-TIP-KED-001');
  expect(free.question.options[0].score).toBe(5);

  // 3. Unknown code -> found: false
  const missRes=await db.query<any>('select public.cat_public_seo_question_by_code($1) as d',['TIDAK-ADA-999']);
  expect(missRes.rows[0].d.found).toBe(false);
  expect(missRes.rows[0].d.question).toBeNull();

  // 4. cat_public_seo_summary: total 36, counts per track/bidang, 30 free_samples (10/track)
  const sumRes=await db.query<any>('select public.cat_public_seo_summary() as d');
  const sum=sumRes.rows[0].d;
  expect(sum.total_questions).toBe(36);
  expect(sum.counts_by_bidang['skd-cpns']).toBe(12);
  expect(sum.counts_by_bidang['ukom-nakes']).toBe(12);
  expect(sum.counts_by_bidang['sekolah-kedinasan']).toBe(12);
  expect(sum.free_samples.length).toBe(30);
  expect(sum.free_samples.every((x:any)=>x.is_free_sample===true)).toBe(true);
  expect(JSON.stringify(sum)).not.toContain('RAHASIA-EXP-UKOM-012');

  // 5. cat_public_seo_sitemap_slice: thin only (no stem/options/explanation/tip)
  const sliceRes=await db.query<any>('select public.cat_public_seo_sitemap_slice($1,$2,$3) as d',['ukom-nakes',5,0]);
  const slice=sliceRes.rows[0].d;
  expect(slice.length).toBe(5);
  expect(slice[0].bidang_slug).toBe('ukom-nakes');
  expect(slice[0].stem).toBeUndefined();
  expect(slice[0].options).toBeUndefined();
  expect(slice[0].explanation).toBeUndefined();
  expect(slice[0].tip).toBeUndefined();
  expect(JSON.stringify(slice)).not.toContain('RAHASIA-EXP-UKOM-');
 });
});

