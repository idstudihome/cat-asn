import {beforeAll,afterAll,describe,it,expect} from 'vitest';
import {PGlite} from '@electric-sql/pglite';import{readFileSync}from'node:fs';import{randomUUID}from'node:crypto';
let db:PGlite;const user=randomUUID(),other=randomUUID(),owner=randomUUID(),writer=randomUUID();
const call=async(action:string,data:unknown={},actor=user)=>(await db.query<{data:any}>('select public.cat_api($1::uuid,$2,$3::jsonb) data',[actor,action,JSON.stringify(data)])).rows[0].data;
beforeAll(async()=>{db=new PGlite();await db.exec('create role anon;create role authenticated;create role service_role bypassrls;create schema auth;create table auth.users(id uuid primary key,email text);grant usage on schema auth to service_role;grant select on auth.users to service_role;');await db.exec(readFileSync('install/01-database.sql','utf8'));await db.exec(readFileSync('install/02-seed.sql','utf8'));for(const id of[user,other,owner])await db.query('insert into auth.users values($1,$2)',[id,id+'@example.invalid']);await call('profile');await call('profile',{},other);await call('profile',{},owner);await db.exec(`update cat_private.users set enabled=true;update cat_private.users set role='owner' where id='${owner}';`);},30000);
afterAll(async()=>{await db.close();});
describe('CAT backend invariants',()=>{
 let a:any;
 it('loads 110 CPNS + 25 PPPK unique valid questions and correct categories',async()=>{const r=await db.query<any>("select payload->>'category' category,count(*)::int n,bool_and(cat_private.validate_question(payload)) valid from cat_private.questions group by 1 order by 1");expect(r.rows).toEqual([{category:'MANAJERIAL',n:6,valid:true},{category:'SOSIOKULTURAL',n:5,valid:true},{category:'TEKNIS',n:10,valid:true},{category:'TIU',n:35,valid:true},{category:'TKP',n:45,valid:true},{category:'TWK',n:30,valid:true},{category:'WAWANCARA',n:4,valid:true}]);});
 it('denies direct RPC and private schema access to participants',async()=>{const r=await db.query<any>("select has_function_privilege('authenticated','public.cat_api(uuid,text,jsonb)','EXECUTE') rpc,has_schema_privilege('authenticated','cat_private','USAGE') schema");expect(r.rows[0]).toEqual({rpc:false,schema:false});});
 it('starts an exam without leaking scores or explanations',async()=>{a=await call('start',{package_id:'simulasi-110',request_id:randomUUID(),writer});expect(a.questions).toHaveLength(110);expect(a.questions[0].explanation).toBeUndefined();expect(a.questions[0].options[0].score).toBeUndefined();});
 it('rejects another participant attempting to read the session',async()=>{await expect(call('get',{attempt_id:a.id},other)).rejects.toThrow('NOT_FOUND');});
 it('rejects second active session',async()=>{await expect(call('start',{package_id:'twk-30',request_id:randomUUID(),writer})).rejects.toThrow('ACTIVE_EXISTS');});
 it('saves once, supports exact retry, rejects changed idempotent payload',async()=>{const p={attempt_id:a.id,code:'CAT001',option:'B',revision:0,writer,request_id:randomUUID()};a=await call('save',p);expect(a.revision).toBe(1);expect(a.questions[0].explanation).toBeUndefined();expect((await call('save',p)).revision).toBe(1);await expect(call('save',{...p,option:'C'})).rejects.toThrow('REQUEST_CONFLICT');});
 it('rejects stale revision and option from outside the question',async()=>{await expect(call('save',{attempt_id:a.id,code:'CAT002',option:'A',revision:0,writer,request_id:randomUUID()})).rejects.toThrow('REVISION_CONFLICT');await expect(call('save',{attempt_id:a.id,code:'CAT002',option:'Z',revision:1,writer,request_id:randomUUID()})).rejects.toThrow('INVALID_OPTION');});
 it('takeover invalidates previous writer',async()=>{const next=randomUUID();await call('takeover',{attempt_id:a.id,writer:next});await expect(call('save',{attempt_id:a.id,code:'CAT002',option:'D',revision:1,writer,request_id:randomUUID()})).rejects.toThrow('WRITER_CONFLICT');await call('takeover',{attempt_id:a.id,writer});});
 it('finalizes idempotently with server-calculated score',async()=>{a=await call('finalize',{attempt_id:a.id,writer});expect(a.result.total).toBe(5);expect(a.result.maximum).toBe(550);expect(a.result.passed).toBe(false);expect(a.questions[0].explanation).toBeTruthy();expect((await call('finalize',{attempt_id:a.id,writer})).result).toEqual(a.result);});
 it('learn mode reveals only answered item and locks its answer',async()=>{a=await call('start',{package_id:'twk-30',request_id:randomUUID(),writer});a=await call('save',{attempt_id:a.id,code:'CAT001',option:'A',revision:0,writer,request_id:randomUUID()});expect(a.questions[0].explanation).toBeTruthy();expect(a.questions[1].explanation).toBeUndefined();await expect(call('save',{attempt_id:a.id,code:'CAT001',option:'B',revision:1,writer,request_id:randomUUID()})).rejects.toThrow('ANSWER_LOCKED');});
 it('admin edits do not modify active snapshots',async()=>{const old=a.questions[1].stem;const original=(await db.query<any>("select payload from cat_private.questions where code='CAT002'")).rows[0].payload;await call('admin_import',{questions:[{...original,stem:'Versi soal baru untuk menguji snapshot.'}]},owner);expect((await call('get',{attempt_id:a.id})).questions[1].stem).toBe(old);});
 it('expired attempts reject late answer and expose final result',async()=>{await db.query("update cat_private.attempts set expires_at=clock_timestamp()-interval '1 second' where id=$1",[a.id]);a=await call('save',{attempt_id:a.id,code:'CAT002',option:'D',revision:1,writer,request_id:randomUUID()});expect(a.status).toBe('expired');expect(a.answers.CAT002).toBeUndefined();expect(a.result.total).toBe(0);});
 it('blocks disabled user and admin actions by participants',async()=>{await expect(call('admin_questions')).rejects.toThrow('FORBIDDEN');await call('admin_access',{user_id:other,enabled:false},owner);await expect(call('packages',{},other)).rejects.toThrow('ACCESS_PENDING');});
 it('validates full-format packages and atomic imports',async()=>{await expect(call('admin_package',{id:'bad',title:'Tidak valid',mode:'exam',duration:6000,codes:['CAT001'],published:true,official_format:true},owner)).rejects.toThrow('INVALID_OFFICIAL_FORMAT');const original=(await db.query<any>("select payload from cat_private.questions where code='CAT003'")).rows[0].payload;await expect(call('admin_import',{questions:[{...original,code:'NEWVALID'},{...original,code:'INVALID',options:[]}]},owner)).rejects.toThrow('INVALID_QUESTION');expect((await db.query<any>("select count(*)::int n from cat_private.questions where code='NEWVALID'")).rows[0].n).toBe(0);});
 it('produces 500 max for custom 100 without passing label',async()=>{a=await call('start',{package_id:'latihan-100',request_id:randomUUID(),writer});a=await call('finalize',{attempt_id:a.id,writer});expect(a.result.maximum).toBe(500);expect(a.result.passed).toBeNull();});
 it('produces 550 for all best options',async()=>{a=await call('start',{package_id:'simulasi-110',request_id:randomUUID(),writer});const snap=(await db.query<any>('select snapshot from cat_private.attempts where id=$1',[a.id])).rows[0].snapshot;for(const q of snap){a=await call('save',{attempt_id:a.id,code:q.code,option:q.options.find((o:any)=>o.score===5).id,revision:a.revision,writer,request_id:randomUUID()});}a=await call('finalize',{attempt_id:a.id,writer});expect(a.result.total).toBe(550);expect(a.result.passed).toBe(true);},30000);
 it('supports 2-Request Batch Sync (submit_batch) with idempotency_key, telemetry, and 60s server grace period',async()=>{
  const started=await call('start',{package_id:'simulasi-110',request_id:randomUUID(),writer,shuffle:true});
  expect(started.questions).toHaveLength(110);
  expect(started.questions[0].explanation).toBeUndefined();
  const snap=(await db.query<any>('select snapshot from cat_private.attempts where id=$1',[started.id])).rows[0].snapshot;
  const batchAnswers:Record<string,{option:string;saved_at:string}>={};
  for(const q of snap.slice(0,10)){
   batchAnswers[q.code]={option:q.options.find((o:any)=>o.score===5).id,saved_at:new Date().toISOString()};
  }
  const idemKey='batch-idem-'+started.id;
  const submitted=await call('submit_batch',{
   attempt_id:started.id,
   idempotency_key:idemKey,
   writer,
   answers:batchAnswers,
   flags:{[snap[0].code]:true},
   telemetry:{tab_switch_count:1,blur_count:2,away_duration_ms:1400,last_away_at:new Date().toISOString()}
  });
  expect(submitted.status).toBe('submitted');
  expect(submitted.result.total).toBe(50);
  expect(submitted.questions[0].explanation).toBeTruthy();
  const retry=await call('submit_batch',{
   attempt_id:started.id,
   idempotency_key:idemKey,
   writer,
   answers:batchAnswers
  });
  expect(retry.result).toEqual(submitted.result);

  // Verify server rejects batch submission after expires_at + 60 seconds grace period
  const lateAttempt=await call('start',{package_id:'simulasi-110',request_id:randomUUID(),writer});
  await db.query("update cat_private.attempts set expires_at=clock_timestamp()-interval '65 seconds' where id=$1",[lateAttempt.id]);
  await expect(call('submit_batch',{
   attempt_id:lateAttempt.id,
   idempotency_key:'late-'+lateAttempt.id,
   writer,
   answers:{}
  })).rejects.toThrow('EXAM_TIME_EXCEEDED');
 });
 it('enforces server-side login lockout after 5 failed attempts within 15 minutes and blocks unauthenticated reset',async()=>{
  const target='brute.force@peserta.id';
  for(let i=0;i<4;i++){
   const res=await call('login_guard',{identifier:target,record_failure:true},null as any);
   expect(res.locked).toBe(false);
  }
  // Unauthenticated caller attempting reset:true MUST NOT clear failed_count
  const ignoredReset=await call('login_guard',{identifier:target,record_failure:false,reset:true},null as any);
  expect(ignoredReset.failed_count).toBe(4);
  const fifth=await call('login_guard',{identifier:target,record_failure:true},null as any);
  expect(fifth).toEqual({locked:true,failed_count:5});
  await expect(call('login_guard',{identifier:target,record_failure:false},null as any)).rejects.toThrow('LOGIN_LOCKED');
  await expect(call('login_guard',{identifier:target,record_failure:true},null as any)).rejects.toThrow('LOGIN_LOCKED');
 });
 it('starts and scores all seeded production PPPK packages with official 1-4 scale max and ranking status (passed: null)',async()=>{
  const pppkIds=['pppk-guru-2027','pppk-nakes-2027','non-guru-ke-asn-2027','teknis-lainnya-2027','pppk-ke-pns-2027','pppk-kompetensi-25'];
  const pkgs=await call('packages');
  const pubIds=pkgs.map((p:any)=>p.id);
  for(const id of pppkIds){expect(pubIds).toContain(id);}
  const started=await call('start',{package_id:'pppk-kompetensi-25',request_id:randomUUID(),writer});
  expect(started.exam_track).toBe('PPPK');
  expect(started.questions).toHaveLength(25);
  expect(started.questions[0].explanation).toBeUndefined();
  expect(started.questions[0].options[0].score).toBeUndefined();
  const snap=(await db.query<any>('select snapshot from cat_private.attempts where id=$1',[started.id])).rows[0].snapshot;
  const bestAnswers:Record<string,{option:string;saved_at:string}>={};
  for(const q of snap){
   const maxScore=Math.max(...q.options.map((o:any)=>o.score));
   bestAnswers[q.code]={option:q.options.find((o:any)=>o.score===maxScore).id,saved_at:new Date().toISOString()};
  }
  const done=await call('submit_batch',{attempt_id:started.id,idempotency_key:'pppk-done-'+started.id,writer,answers:bestAnswers});
  // 10 TEKNIS * 5 = 50; 6 MANAJERIAL * 4 = 24; 5 SOSIOKULTURAL * 4 = 20; 4 WAWANCARA * 4 = 16 -> max = 110
  expect(done.result.TEKNIS).toBe(50);
  expect(done.result.MANAJERIAL).toBe(24);
  expect(done.result.SOSIOKULTURAL).toBe(20);
  expect(done.result.WAWANCARA).toBe(16);
  expect(done.result.maximum).toBe(110);
  expect(done.result.total).toBe(110);
  expect(done.result.exam_track).toBe('PPPK');
  expect(done.result.passed).toBeNull();
 });
});

describe('Local-First CAT Engine, Clock-Skew Timer, Deterministic Shuffle & Cache',async()=>{
 const engine=await import('../src/engine/catExamEngine');
 it('calculates server-authoritative clock offset, remaining seconds, and 60s grace period',()=>{
  const clientNow=1700000000000;
  const serverNowIso=new Date(clientNow+15000).toISOString(); // server 15s ahead
  const offset=engine.computeClockOffsetMs(serverNowIso,clientNow);
  expect(offset).toBe(15000);
  const expiresAtIso=new Date(clientNow+115000).toISOString(); // 100s remaining in server time
  expect(engine.computeServerRemainingSeconds(expiresAtIso,offset,clientNow)).toBe(100);
  expect(engine.isWithinServerGracePeriod(expiresAtIso,new Date(clientNow+165000).toISOString(),60)).toBe(true);
  expect(engine.isWithinServerGracePeriod(expiresAtIso,new Date(clientNow+185000).toISOString(),60)).toBe(false);
 });
 it('persists and recovers local exam draft across page refresh/offline and builds idempotent batch payload',async()=>{
  const sampleAttempt:any={
   id:'attempt-local-first-01',
   package_id:'simulasi-110',
   title:'Simulasi SKD 2027',
   mode:'exam',
   status:'active',
   started_at:new Date().toISOString(),
   expires_at:new Date(Date.now()+6000000).toISOString(),
   server_now:new Date().toISOString(),
   revision:0,
   questions:[
    {code:'CAT001',category:'TWK',topic:'Pancasila',stem:'Soal 1',options:[{id:'A',text:'Opsi A',score:5},{id:'B',text:'Opsi B',score:0}],explanation:'Rahasia'}
   ],
   answers:{}
  };
  const stripped=engine.stripQuestionSecretsForActiveExam(sampleAttempt.questions);
  expect(stripped[0].explanation).toBeUndefined();
  expect(stripped[0].options[0].score).toBeUndefined();

  const initialDraft=engine.createDraftFromAttempt(sampleAttempt);
  engine.persistExamDraftSync(initialDraft);
  engine.saveAnswerInDraftSync('attempt-local-first-01','CAT001','A',0);
  engine.toggleFlagInDraftSync('attempt-local-first-01','CAT001');
  const recovered=await engine.recoverExamDraft('attempt-local-first-01');
  expect(recovered).toBeTruthy();
  expect(recovered?.answers.CAT001.option).toBe('A');
  expect(recovered?.flags.CAT001).toBe(true);

  const payload=engine.buildBatchSubmitPayload({
   attemptId:'attempt-local-first-01',
   writer:'writer-test-01',
   idempotencyKey:recovered!.idempotencyKey,
   answers:recovered!.answers,
   flags:recovered!.flags,
   telemetry:recovered!.telemetry
  });
  expect(payload.attempt_id).toBe('attempt-local-first-01');
  expect(payload.idempotency_key).toContain('submit-attempt-local-first-01');
  expect(payload.answers.CAT001).toBe('A');

  let attemptsCount=0;
  const statuses:string[]=[];
  const submittedAttempt=await engine.submitExamBatchWithRetry(
   payload,
   async p=>{
    attemptsCount++;
    if(attemptsCount===1) throw new Error('Simulated transient offline drop');
    return {...sampleAttempt,status:'submitted',answers:p.answers};
   },
   {
    baseDelayMs:10,
    onStatusChange:s=>statuses.push(s)
   }
  );
  expect(attemptsCount).toBe(2);
  expect(submittedAttempt.status).toBe('submitted');
  expect(statuses).toContain('retry_queued');
  expect(statuses[statuses.length-1]).toBe('synced');
 });
 it('shuffles questions and options deterministically per attempt_id and caches question bank by version',async()=>{
  const questions:any[]=[
   {code:'Q1',category:'TWK',topic:'T1',stem:'S1',options:[{id:'A',text:'1A'},{id:'B',text:'1B'},{id:'C',text:'1C'}]},
   {code:'Q2',category:'TIU',topic:'T2',stem:'S2',options:[{id:'A',text:'2A'},{id:'B',text:'2B'},{id:'C',text:'2C'}]},
   {code:'Q3',category:'TKP',topic:'T3',stem:'S3',options:[{id:'A',text:'3A'},{id:'B',text:'3B'},{id:'C',text:'3C'}]}
  ];
  const run1=engine.deterministicShuffleQuestions(questions,'seed-attempt-123');
  const run2=engine.deterministicShuffleQuestions(questions,'seed-attempt-123');
  const runOther=engine.deterministicShuffleQuestions(questions,'seed-attempt-999');
  expect(run1).toEqual(run2);
  expect(JSON.stringify(run1)).not.toEqual(JSON.stringify(runOther));

  await engine.setCachedPackageQuestions('pkg-2027',2,questions as any);
  const cachedHit=await engine.getCachedPackageQuestions('pkg-2027',2);
  const cachedMiss=await engine.getCachedPackageQuestions('pkg-2027',3);
  expect(cachedHit).toHaveLength(3);
  expect(cachedMiss).toBeNull();
 });
});


