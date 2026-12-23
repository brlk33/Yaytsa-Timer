// Program history in the cloud: nobody's copy may get lost. Run from the project folder: node tools/sync.test.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const read = f => fs.readFileSync(f, 'utf8').replace(/\r/g, '').replace("'use strict';", '');
const nap = ms => new Promise(r => setTimeout(r, ms));
const day = '2026-01-05', copy = x => JSON.parse(JSON.stringify(x));
const app = (exe, name, active) => ({ exe, name, icon: '', today: { run: 0, active: 0 }, total: { run: active, active }, recent: [{ day, run: active, active }], activityHistory: [{ day, run: active, active, activity: [[0, active]] }], activity: [] });

function cloud(rec) {
  const c = { rec, n: 1, puts: [], status: 0, race: null };
  const answer = (status, body, etag) => ({ ok: status < 300, status, json: async () => copy(body ?? null), headers: { get: k => (k === 'ETag' ? etag : null) } });
  c.fetch = async (url, o = {}) => {
    if (o.method !== 'PUT') return answer(200, c.rec, 'e' + c.n);
    if (c.race) { const f = c.race; c.race = null; f(); }
    const code = c.status || (o.headers['If-Match'] === 'e' + c.n ? 200 : 412);
    assert.ok(o.headers['If-Match'], 'a write without If-Match');
    c.puts.push(code);
    if (code === 200) { c.rec = JSON.parse(o.body); c.n++; }
    return answer(code, {});
  };
  return c;
}
// A Windows PC: the host keeps the fuller copy of each program, as apps_sync.go does
function pc(c, store) {
  const later = [], api = {
    log() {}, appsStats: async () => copy(store), appsRemoved: async () => ({}), appsInstalled: async () => [],
    appsImport: async list => { let n = 0; for (const a of list) { const i = store.findIndex(x => x.exe === a.exe); if (i < 0) { store.push(a); n++; } else if (a.total.active > store[i].total.active) store[i] = a; } return n; },
  };
  const box = vm.createContext({ api, ANDROID: false, fetch: c.fetch, settings: { lang: 'en' }, appStats: [], renderApps() {}, toast() {}, persist() {}, $: () => null, clearTimeout() {}, setTimeout: (f, ms) => (ms > 5000 ? later.push(f) : setTimeout(f, ms)), later });
  vm.runInContext(`const dayKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},startOfDay=()=>new Date().setHours(0,0,0,0),addDays=(t,n)=>{const d=new Date(t);d.setDate(d.getDate()+n);return +d},mergeActivity=r=>r,activitySecondsOf=r=>r.reduce((n,[a,b])=>n+b-a,0),dayActivity=d=>({ranges:d.activity||[]}),dayOpen=d=>({ranges:d.activity||[]});
${read('web/programs.js')}\n${read('web/sync.js')}\nidToken=async()=>'t';renderSync=()=>{};account={uid:'u'};syncLoaded=true;`, box);
  const run = x => vm.runInContext(x, box);
  return { run, later, async hear() { box.v = copy(c.rec); run('appsSentAt=0'); await run('applyRemoteApps(v)'); await nap(30); }, async push() { run("appsSentAt=0;appsSent=''"); await run('refreshPrograms().then(syncApps)'); } };
}
const total = c => Object.fromEntries(Object.values(c.rec.sources).flatMap(s => s.list).map(a => [a.exe, a.total.active]));

(async () => {
  const mixed = { u: 1, list: [app('photoshop.exe', 'Adobe Photoshop', 600), app('app:logicpro', 'Logic Pro', 900)] };
  for (const rec of [mixed, { u: 1, list: mixed.list, sources: { pc: { u: 1, list: mixed.list } } }]) { // as Mac 2.24 may have filed it
    const c = cloud(copy(rec)), w = pc(c, []);
    await w.hear(); await w.push();
    assert.deepEqual(total(c), { 'photoshop.exe': 600, 'app:logicpro': 900 });
    assert.deepEqual(Object.keys(c.rec.sources).sort(), ['legacy', 'pc']);
  }
  { // somebody writes between our read and our write: another PC and a Mac
    const c = cloud({ u: 1, list: [] }), w = pc(c, [app('photoshop.exe', 'Adobe Photoshop', 600)]);
    w.run('appsReady=true');
    c.race = () => { c.n++; c.rec = { u: 2, list: [], sources: { pc: { u: 2, list: [app('blender.exe', 'Blender', 300)] }, mac: { u: 2, list: [app('app:logicpro', 'Logic Pro', 900)] } } }; };
    await w.push();
    assert.deepEqual(c.puts, [412, 200]);
    assert.deepEqual(total(c), { 'photoshop.exe': 600, 'blender.exe': 300, 'app:logicpro': 900 });
  }
  { // Windows 2.24 rewrites the record without the others' copies
    const c = cloud({ u: 1, list: [], sources: { mac: { u: 1, list: [app('app:logicpro', 'Logic Pro', 900)] } } }), w = pc(c, [app('photoshop.exe', 'Adobe Photoshop', 600)]);
    await w.hear();
    c.n++; c.rec = { u: 9, list: [app('blender.exe', 'Blender', 300)] };
    await w.hear();
    assert.deepEqual(total(c), { 'photoshop.exe': 600, 'blender.exe': 300, 'app:logicpro': 900 });
  }
  for (const status of [400, 401, 500]) { // refused: the record stays, a retry is planned
    const c = cloud(copy(mixed)), w = pc(c, [app('blender.exe', 'Blender', 300)]);
    c.status = status;
    await w.hear();
    assert.deepEqual(c.rec, mixed);
    assert.deepEqual(c.puts, [status]);
    assert.ok(w.later.length);
    c.status = 0; w.run('appsSentAt=0'); await w.later.at(-1)();
    assert.deepEqual(total(c), { 'photoshop.exe': 600, 'blender.exe': 300, 'app:logicpro': 900 });
  }
  console.log('PASS: mixed records, writes at the same time, an old Windows online, refused writes');
})().catch(e => { console.error(e); process.exit(1); });
