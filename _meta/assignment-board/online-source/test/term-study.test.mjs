import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {test} from 'node:test';
import {PGlite} from '@electric-sql/pglite';
import {createHandler} from '../server/app.mjs';
import {parseTermStudyWrite} from '../server/term-study.mjs';
import {courses, courseModules, topics, wordExplanation} from '../src/term-study-data.mjs';
import {scoreSpelling} from '../src/term-study-model.mjs';
import {checkpointEntries, restoreCheckpoints, termSync} from '../src/term-study-storage.mjs';

function attempt(options = {}) {
  return {id:randomUUID(),topic:'gdpr',word:0,phase:'spell',round:randomUUID(),mode:'full',time:Date.now(),
    ok:false,label:'拼写有误',answer:'data minimiation',...options};
}

test('approved spelling variants and the two reported typographical errors', () => {
  const gdpr = topics.gdpr, fairness = topics.fairness;
  assert.equal(scoreSpelling('  DATA MINIMIZATION  ', gdpr.words[0], gdpr).ok, true);
  assert.match(scoreSpelling('Data minimimzation', gdpr.words[0], gdpr).note, /多写了 「m」/);
  assert.match(scoreSpelling('equal oppotunity', fairness.words[0], fairness).note, /漏写了 「r」/);
  assert.equal(scoreSpelling('Demographic parity', fairness.words[0], fairness).label, '术语混淆');
});

test('IS5113 decks span the nine slide modules without remapping published answer indices', () => {
  const legacy = {
    foundations:['Turing Test','Consciousness','Mind','Ethical egoism','Cultural relativism','Divine command theory'],
    theory:['Deontology','Utilitarianism','Virtue ethics','Veil of ignorance','Categorical imperative','Act utilitarianism','Rule utilitarianism','Social contract theory'],
    fairness:['Equal opportunity','Demographic parity','Calibration','Procedural fairness','Interactional fairness'],
    explanations:['Explainable AI','Feature importance','Transparency dilemma','Transparency paradox'],
    accountability:['Accountability','Responsibility','Liability','Human-in-the-loop'],
    gdpr:['Data minimisation','Purpose limitation','Storage limitation','Integrity and confidentiality','Lawfulness, fairness and transparency','Accuracy','Accountability'],
    reliability:['Hallucination','Retrieval-augmented generation','Misinformation','Disinformation']
  };
  for (const [id, words] of Object.entries(legacy)) {
    assert.deepEqual(topics[id].words.map(([, en]) => en), words);
  }
  assert.deepEqual([...new Set(courses.IS5113.map(([, , , , module]) => module))],[1,2,3,4,5,6,7,8,9]);
  assert.equal(topics['eu-act'].words.some(([, en]) => en==='Conformity assessment'),true);
  assert.equal(topics.copyright.words.some(([, en]) => en==='Fair use'),true);
  assert.equal(topics['alignment-control'].words.some(([, en]) => en==='Corrigibility'),true);
});

test('every term across all five courses has a concise bilingual explanation', () => {
  assert.deepEqual(Object.keys(courses).sort(), ['AC6761', 'EF5560', 'IS5113', 'IS5542', 'IS6400']);
  for (const code of Object.keys(courses)) {
    assert.ok(courses[code].length >= 10, `${code} should have structured study groups`);
    assert.ok(Array.isArray(courseModules[code]) && courseModules[code].length >= 7, `${code} modules`);
  }
  for (const topic of Object.values(topics)) {
    assert.ok(topic.words.length >= 4, `${topic.id} needs >= 4 words for multiple choice`);
    for (const [index, word] of topic.words.entries()) {
      const definition = wordExplanation(topic,index);
      assert.ok(definition, `missing explanation for ${topic.id}: ${word[1]}`);
      assert.match(definition[0], /[\u3400-\u9fff]/u, `${topic.id}: ${word[1]}`);
      assert.match(definition[1], /[A-Za-z]/, `${topic.id}: ${word[1]}`);
      assert.ok(definition[0].length<=85 && definition[1].split(/\s+/).length<=32, `${topic.id}: ${word[1]}`);
      if (topic.course==='IS5113') assert.match(definition[2], /^M0[1-9] p\.\d+/, `${topic.id}: ${word[1]}`);
    }
  }
});

test('dismissed (ignored) word checkpoints validate, persist, and reject invalid indices', () => {
  const stamp = Date.now();
  const valid = {key:'ignored:is6400-m01-crisp', stamp, value:[0, 3, 5]};
  const cleared = {key:'ignored:gdpr', stamp, value:[]};
  assert.deepEqual(parseTermStudyWrite({checkpoints:[valid, cleared], attempts:[]}).checkpoints, [valid, cleared]);
  assert.throws(() => parseTermStudyWrite({checkpoints:[{key:'ignored:gdpr', stamp, value:[2, 2]}], attempts:[]}), {status:400});
  assert.throws(() => parseTermStudyWrite({checkpoints:[{key:'ignored:gdpr', stamp, value:[3, 1]}], attempts:[]}), {status:400});
  assert.throws(() => parseTermStudyWrite({checkpoints:[{key:'ignored:gdpr', stamp, value:[99]}], attempts:[]}), {status:400});
  assert.throws(() => parseTermStudyWrite({checkpoints:[{key:'ignored:unknown-topic', stamp, value:[0]}], attempts:[]}), {status:400});

  const state = {course:'IS6400', selected:{IS6400:'is6400-m01-crisp'}, settings:{}, rounds:{}, ignored:{'is6400-m01-crisp':[1, 4]}};
  const entries = Object.fromEntries(checkpointEntries(state));
  assert.deepEqual(entries['ignored:is6400-m01-crisp'], [1, 4]);
  const restored = {course:'IS5113', selected:{}, settings:{}, rounds:{}, ignored:{}};
  restoreCheckpoints(restored, entries);
  assert.equal(restored.course, 'IS6400');
  assert.deepEqual(restored.ignored['is6400-m01-crisp'], [1, 4]);
});

test('checkpoint and attempt validation reject unsupported courses and malformed progress', () => {
  const stamp = Date.now();
  const checkpoint = {key:'round:gdpr/full',stamp,value:{id:randomUUID(),step:3,index:0,feedback:null,answered:14,correct:11}};
  assert.deepEqual(parseTermStudyWrite({checkpoints:[checkpoint],attempts:[attempt()]}).checkpoints[0], checkpoint);
  assert.throws(() => parseTermStudyWrite({checkpoints:[{key:'round',stamp,value:{}}],attempts:[]}), {status:400});
  assert.throws(() => parseTermStudyWrite({checkpoints:[{key:'selected:AC6761',stamp,value:'gdpr'}],attempts:[]}), {status:400});
  assert.throws(() => parseTermStudyWrite({checkpoints:[],attempts:[attempt({word:99})]}), {status:400});
});

test('failed saving retries immutable attempts and the latest checkpoint', async () => {
  const reports = [];
  const writes = [];
  const sync = termSync({async save(batch) { writes.push(batch); if (writes.length === 1) throw Error('temporary'); }}, (status) => reports.push(status));
  const original = attempt();
  sync.enqueue([['course','IS5113']],original);
  await new Promise((resolve) => setImmediate(resolve));
  sync.enqueue([['course','AC6761']]);
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(reports,['saving','error','saving','saved']);
  assert.equal(writes[1].checkpoints[0].value,'AC6761');
  assert.equal(writes[1].attempts[0].id,original.id);
});

test('real Postgres migration isolates accounts, handles retries, and keeps older attempts pageable', async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  await db.exec(`create schema auth; create table auth.users(id uuid primary key);
    create role anon; create role authenticated; create role service_role bypassrls;`);
  const sql = await readFile(new URL('../supabase/migrations/002_term_practice.sql',import.meta.url),'utf8');
  await db.exec(sql);
  const first = randomUUID(), second = randomUUID();
  await db.query('insert into auth.users values ($1),($2)',[first,second]);
  const read = async (owner,before = null) => (await db.query('select public.term_practice_read($1,$2) as result',[owner,before])).rows[0].result;
  const save = (owner,checkpoints,attempts) => db.query('select public.term_practice_save($1,$2::jsonb,$3::jsonb)',
    [owner,JSON.stringify(checkpoints),JSON.stringify(attempts)]);
  await db.exec('set role service_role');
  const now = Date.now();
  const old = attempt({time:now-200});
  await save(first,[{key:'course',stamp:now,value:'IS5113'}],[old]);
  await save(first,[{key:'course',stamp:now-1,value:'AC6761'}],[old]);
  assert.equal((await read(first)).checkpoints.course,'IS5113');
  assert.equal((await read(first)).attempts.length,1);
  assert.deepEqual((await read(second)).attempts,[]);

  const corrected = attempt({time:now,ok:true,answer:'Data minimization',label:'答对了'});
  const fillers = Array.from({length:100},(_,i) => attempt({word:1,time:now-i-1}));
  await save(first,[],[corrected,...fillers]);
  const page = await read(first);
  assert.equal(page.attempts.length,100);
  assert.equal(page.latest.find(({word}) => word===0).id,corrected.id);
  assert.equal((await read(first,page.before)).attempts.length,2);
  assert.deepEqual((await read(second,page.before)).attempts,[]);

  await db.exec('reset role; set role authenticated');
  await assert.rejects(db.query('select * from public.term_practice_attempts'),/permission denied/);
  await assert.rejects(db.query('select public.term_practice_read($1,null)',[first]),/permission denied/);
});

test('HTTP practice routes use the validated session owner and reject anonymous access', async (t) => {
  const first = randomUUID(), second = randomUUID();
  const records = new Map();
  const store = {async user(jwt) {
    return {id:jwt === 'first' ? first : second,identities:[{provider:'github',identity_data:{provider_id:'123456'}}]};
  }, async termStudyWrite(owner,value) { records.set(owner,value); }, async termStudyRead(owner) {
    return {attempts:records.get(owner)?.attempts || []};
  }};
  const server = createServer(createHandler({url:'http://db',key:'anon',service:'service',origin:'http://test'},store));
  await new Promise((resolve) => server.listen(0,'127.0.0.1',resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const url = `http://127.0.0.1:${server.address().port}/api/term-study`;
  assert.equal((await fetch(url)).status,401);
  const sent = attempt();
  const response = await fetch(url,{method:'POST',headers:{Authorization:'Bearer first','Content-Type':'application/json'},
    body:JSON.stringify({userId:second,checkpoints:[],attempts:[sent]})});
  assert.equal(response.status,200);
  assert.equal(response.headers.get('cache-control'),'private, no-store');
  assert.deepEqual(await (await fetch(url,{headers:{Authorization:'Bearer first'}})).json(),{attempts:[sent]});
  assert.deepEqual(await (await fetch(url,{headers:{Authorization:'Bearer second'}})).json(),{attempts:[]});
});
