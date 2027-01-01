'use strict';
/* ================= Sync between devices =================
   One account with the yaytsa-cloud site. Data lives in the project's Realtime Database at
   timer/<uid>: s/<id> sessions, p/<key> project metadata, set = shared settings. Every item
   carries u (time of the last change); the newer one wins. Deleted items stay as {del, u} so a
   device that was offline does not bring them back. Everything goes over plain REST and the
   database's event stream, so the same code runs in WebView2 and in the Android WebView.
   Uses globals of app.js (sessions, projects, settings, api, ...); runs only after its boot. */

const SYNC = {
  key: 'AIzaSyB5N_ynBpx9cD8cyy4da_HFMHVc-qZ_YyU',
  db: 'https://yaytsa-cloud-default-rtdb.europe-west1.firebasedatabase.app',
  site: 'https://fggtf24-cyber.github.io/yaytsa-cloud/',
};
// Settings that follow the account; the rest (theme, zoom, window options) stay per device.
const SYNC_SETTINGS = ['work', 'brk', 'longOn', 'longBrk', 'longEvery', 'autoStart', 'goal', 'goalWeek', 'sound', 'popup', 'lang', 'plans'];
// A deleted item is remembered as '-<time of deletion>'; older copies of it are not brought back.
const isDel = g => typeof g === 'string' && g[0] === '-';
const delAt = g => Number(g.slice(1)) || 0;

const ST = {
  ru: {
    gSync: 'Синхронизация',
    bannerText: 'Нет синхронизации', bannerGo: 'Включить',
    syncName: 'Аккаунт Яйца Cloud',
    syncDesc: 'Один аккаунт с сайтом. История, проекты и настройки таймера одинаковые на ПК и телефоне',
    google: 'Войти через Google', withEmail: 'Почта и пароль',
    email: 'Почта', password: 'Пароль', login: 'Войти', register: 'Создать аккаунт', cancel: 'Отмена',
    logout: 'Выйти', forgot: 'Забыли пароль?',
    googleWait: 'Войдите в браузере и нажмите «Открыть Яйцетаймер»',
    stApps: 'История программ пока не сохранена в аккаунте. Она цела на этом устройстве, попробуем снова',
    stOk: at => `Синхронизировано${at ? ' в ' + at : ''}`, stConn: 'Подключение…', stOffline: 'Нет связи, изменения отправятся позже',
    appsGot: n => `Программы из аккаунта: ${n}`,
    stDenied: 'Сервер не принял доступ. Попробуйте выйти и войти снова', stNoDb: 'Синхронизация на сервере ещё не включена',
    loggedOut: 'Вход истёк, войдите снова', merged: n => `Получено с других устройств: ${n}`,
    eCreds: 'Неверная почта или пароль', eExists: 'Эта почта уже зарегистрирована. Нажмите «Войти»',
    eWeak: 'Пароль должен быть не короче 6 символов', eEmail: 'Проверьте адрес почты',
    eMany: 'Слишком много попыток, подождите немного', eNet: 'Нет связи с сервером', eOther: 'Не получилось войти',
  },
  en: {
    gSync: 'Sync',
    bannerText: 'Sync is off', bannerGo: 'Turn on',
    syncName: 'Яйца Cloud account',
    syncDesc: 'The same account as the site. History, projects and timer settings match on PC and phone',
    google: 'Sign in with Google', withEmail: 'Email and password',
    email: 'Email', password: 'Password', login: 'Sign in', register: 'Create account', cancel: 'Cancel',
    logout: 'Sign out', forgot: 'Forgot password?',
    googleWait: 'Sign in in the browser, then press “Open Яйцетаймер”',
    stApps: 'Program history is not in your account yet. It is safe on this device and will be sent again',
    stOk: at => `Synced${at ? ' at ' + at : ''}`, stConn: 'Connecting…', stOffline: 'Offline, changes will be sent later',
    appsGot: n => `Programs from your account: ${n}`,
    stDenied: 'The server refused access. Try signing out and in again', stNoDb: 'Sync is not enabled on the server yet',
    loggedOut: 'Sign-in expired, please sign in again', merged: n => `Received from other devices: ${n}`,
    eCreds: 'Wrong email or password', eExists: 'This email is already registered. Press “Sign in”',
    eWeak: 'The password needs at least 6 characters', eEmail: 'Check the email address',
    eMany: 'Too many attempts, wait a little', eNet: 'Cannot reach the server', eOther: 'Could not sign in',
  },
};
const st = k => (ST[settings.lang] || ST.ru)[k];

let account = null;                       // {uid, email, rt}
let syncSent = { s: {}, p: {}, set: '' }; // signatures of what the server holds, as far as we know
let syncStatus = 'off';                   // off | conn | ok | offline | denied | nodb
let syncAt = 0;
let syncForm = false;                     // email form open
let syncBusy = false;
let syncErr = '';
let syncLoaded = false;                   // first full snapshot from the server merged
let googleState = '';
let idTok = '', idExp = 0;
let es = null, esTimer = null, retryT = null, retryMs = 2000, esAlive = 0;
let pushT = null, pushing = false, pushAgain = false;

/* ---------- helpers ---------- */
function canon(v) {
  if (Array.isArray(v)) return `[${v.map(canon).join(',')}]`;
  if (v && typeof v === 'object') return `{${Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',')}}`;
  return JSON.stringify(v === undefined ? null : v);
}
function sig(o) {
  const s = canon(o);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(36);
}
// Database keys cannot hold . $ # [ ] /
const dbKey = k => encodeURIComponent(k).replace(/\./g, '%2E');
const unKey = k => { try { return decodeURIComponent(k); } catch { return k; } };
const sessCore = s => ({ start: s.start, end: s.end, dur: s.dur, label: s.label || '', full: !!s.full, ...(s.manual ? { manual: true } : {}), ...(s.series ? { series: s.series } : {}) });
const projCore = p => ({ name: p.name || '', deadline: p.deadline || '', hidden: !!p.hidden, created: p.created || 0 });
const setCore = () => Object.fromEntries(SYNC_SETTINGS.map(k => [k, settings[k]]));
let cloudPlans = {}, settingsPollT = null, settingsRetryAt = 0;
function markPlansChanged() {
  settings.uk ||= {};
  settings.uk.plans = Math.max(Date.now(), (Number(settings.uk.plans) || 0) + 1);
}
function mergePlanChoices(local, remote) {
  const merged = {};
  for (const choices of [remote, local]) {
    for (const [id, choice] of Object.entries(choices || {})) {
      if (!/^plan-[\w-]+-\d{4}-\d\d-\d\d$/.test(id) || typeof choice?.skip !== 'boolean' || !Number.isFinite(choice.u)) continue;
      const prev = merged[id];
      if (!prev || choice.u > prev.u || (choice.u === prev.u && choice.skip)) merged[id] = choice;
    }
  }
  return merged;
}
function planChoices(plans) {
  const legacy = {};
  for (const plan of Object.values(plans || {})) {
    if (!plan?.id || !Array.isArray(plan.skip)) continue;
    for (const day of plan.skip) legacy[`plan-${plan.id}-${day}`] = { skip: true, u: 0 };
  }
  return mergePlanChoices(plans?.choices, legacy);
}
function settingsPatch(value, legacy = false) {
  const patch = {};
  for (const [key, val] of Object.entries(value)) {
    if (val === undefined || (legacy && ['plans', 'uk', 'goalWeek'].includes(key))) continue;
    if (key !== 'plans') { patch[`set/${key}`] = val; continue; }
    const plans = val || {};
    const keys = new Set([...Object.keys(cloudPlans), ...Object.keys(plans)]);
    keys.delete('choices');
    for (const id of keys) {
      if (/^[\w-]+$/.test(id) && sig(cloudPlans[id]) !== sig(plans[id])) patch[`set/plans/${id}`] = plans[id] ?? null;
    }
    for (const [id, choice] of Object.entries(mergePlanChoices(plans.choices))) {
      if (sig(cloudPlans.choices?.[id]) !== sig(choice)) patch[`set/plans/choices/${id}`] = choice;
    }
  }
  return patch;
}

async function post(url, body, form) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': form ? 'application/x-www-form-urlencoded' : 'application/json' },
    body: form ? new URLSearchParams(body).toString() : JSON.stringify(body),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error((j.error && j.error.message) || `HTTP ${r.status}`); e.code = (j.error && j.error.message) || ''; throw e; }
  return j;
}
const authUrl = m => `https://identitytoolkit.googleapis.com/v1/accounts:${m}?key=${SYNC.key}`;

function authError(e) {
  const c = String(e.code || e.message || '');
  if (/INVALID_LOGIN|INVALID_PASSWORD|EMAIL_NOT_FOUND/.test(c)) return st('eCreds');
  if (/EMAIL_EXISTS/.test(c)) return st('eExists');
  if (/WEAK_PASSWORD/.test(c)) return st('eWeak');
  if (/INVALID_EMAIL|MISSING_EMAIL/.test(c)) return st('eEmail');
  if (/TOO_MANY/.test(c)) return st('eMany');
  if (e instanceof TypeError) return st('eNet');
  return st('eOther');
}

/* ---------- account ---------- */
async function idToken() {
  if (idTok && Date.now() < idExp - 60000) return idTok;
  try {
    const j = await post(`https://securetoken.googleapis.com/v1/token?key=${SYNC.key}`, { grant_type: 'refresh_token', refresh_token: account.rt }, true);
    idTok = j.id_token;
    idExp = Date.now() + Number(j.expires_in || 3600) * 1000;
    if (j.refresh_token && j.refresh_token !== account.rt) { account.rt = j.refresh_token; persist(); }
    return idTok;
  } catch (e) {
    if (/TOKEN_EXPIRED|INVALID_REFRESH_TOKEN|USER_DISABLED|USER_NOT_FOUND/.test(e.code || '')) {
      syncLogout();
      toast(st('loggedOut'));
    }
    throw e;
  }
}

async function signedIn(uid, email, rt, tok, expiresIn) {
  if (account && account.uid !== uid) syncReset();
  account = { uid, email: email || '', rt };
  idTok = tok || '';
  idExp = tok ? Date.now() + Number(expiresIn || 3600) * 1000 : 0;
  syncForm = false;
  syncErr = '';
  hideBanner();
  await persistNow();
  syncConnect();
  renderSync();
}

async function emailAuth(register) {
  const email = $('#syncEmail').value.trim();
  const password = $('#syncPass').value;
  syncBusy = true; syncErr = ''; renderSync();
  try {
    const j = await post(authUrl(register ? 'signUp' : 'signInWithPassword'), { email, password, returnSecureToken: true });
    await signedIn(j.localId, j.email, j.refreshToken, j.idToken, j.expiresIn);
  } catch (e) {
    syncErr = authError(e);
  }
  syncBusy = false;
  renderSync();
}

// Google sign-in happens on the site in the real browser (Google does not allow it inside
// embedded web views); the site hands the session back to the app with this random state.
function googleAuth() {
  const a = new Uint8Array(16);
  crypto.getRandomValues(a);
  googleState = Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
  api.authBrowser(googleState, SYNC.site);
  syncErr = st('googleWait');
  renderSync();
}

async function onAuthResult(r) {
  if (!r || !googleState || r.state !== googleState || !r.rt) return;
  googleState = '';
  syncBusy = true; syncErr = ''; renderSync();
  try {
    const j = await post(`https://securetoken.googleapis.com/v1/token?key=${SYNC.key}`, { grant_type: 'refresh_token', refresh_token: r.rt }, true);
    const u = await post(authUrl('lookup'), { idToken: j.id_token });
    const email = u.users && u.users[0] && u.users[0].email;
    await signedIn(j.user_id, email, j.refresh_token, j.id_token, j.expires_in);
  } catch (e) {
    syncErr = authError(e);
  }
  syncBusy = false;
  renderSync();
}

function syncReset() {
  syncSent = { s: {}, p: {}, set: '' };
  syncLoaded = false;
  cloudPlans = {};
  settingsRetryAt = 0;
  clearTimeout(settingsPollT);
  tSent = ''; tU = 0;
  appsReady = false; appsSent = ''; appsSentAt = 0; appsSentU = 0; copySeenU = 0; appsRefused = false; programSources = {}; followed = new Set();
}

function syncLogout() {
  disconnect();
  account = null;
  idTok = ''; idExp = 0;
  syncReset();
  syncStatus = 'off';
  persistNow();
  renderSync();
}

/* ---------- live stream from the server ---------- */
function disconnect() {
  if (es) { es.close(); es = null; }
  clearTimeout(esTimer);
  clearTimeout(retryT);
}

function retry() {
  disconnect();
  if (!account) return;
  retryT = setTimeout(syncConnect, retryMs);
  retryMs = Math.min(retryMs * 2, 60000);
}

async function syncConnect() {
  disconnect();
  if (!account) return;
  syncStatus = syncStatus === 'ok' ? 'ok' : 'conn';
  renderSync();
  let tok;
  try { tok = await idToken(); } catch { if (account) { syncStatus = 'offline'; renderSync(); retry(); } return; }
  if (!account) return;
  const src = new EventSource(`${SYNC.db}/timer/${account.uid}.json?auth=${encodeURIComponent(tok)}`);
  es = src;
  const handle = kind => e => {
    if (es !== src) return;
    esAlive = Date.now();
    let m;
    try { m = JSON.parse(e.data); } catch { return; }
    if (m) onRemote(kind, m.path, m.data);
  };
  src.addEventListener('put', handle('put'));
  src.addEventListener('patch', handle('patch'));
  src.addEventListener('auth_revoked', () => { idTok = ''; syncConnect(); });
  src.addEventListener('cancel', () => { syncStatus = 'denied'; renderSync(); disconnect(); });
  src.onopen = () => { retryMs = 2000; esAlive = Date.now(); };
  // the database sends a keep-alive now and then: silence means the line is dead (a phone asleep, a network switch)
  src.addEventListener('keep-alive', () => { esAlive = Date.now(); });
  src.onerror = () => {
    if (es !== src) return;
    // A missing database answers 404, which EventSource reports the same way as no network.
    fetch(`${SYNC.db}/.json?shallow=true`).then(r => r.status === 404 ? 'nodb' : 'offline', () => 'offline')
      .then(s => { if (es === src || !es) { syncStatus = s; renderSync(); } });
    retry();
  };
  // Tokens live an hour: reconnect with a fresh one before it runs out.
  esTimer = setTimeout(() => { idTok = ''; syncConnect(); }, 50 * 60000);
}

let remoteChanged = 0;
let uiT = null;
function onRemote(kind, path, data) {
  const seg = String(path || '/').split('/').filter(Boolean);
  if (kind === 'patch') Object.entries(data || {}).forEach(([k, v]) => applyAt(seg.concat(k.split('/').filter(Boolean)), v, false));
  else applyAt(seg, data, true);
  syncStatus = settingsRetryAt ? 'denied' : 'ok';
  syncAt = Date.now();
  clearTimeout(uiT);
  uiT = setTimeout(afterRemote, 120);
}

function applyAt(seg, v, full) {
  if (!seg.length) {
    if (full) mergeAll(v || {});
    else Object.entries(v || {}).forEach(([k, x]) => applyAt([k], x, false));
    return;
  }
  const [kind, key, ...rest] = seg;
  if (kind === 't') { if (!key) applyRemoteTimer(v); else syncConnect(); return; }
  if (kind === 'apps') { if (seg.length === 1) applyRemoteApps(v); return; } // always written whole
  if (!['s', 'p', 'set'].includes(kind)) return;
  if (kind === 'set') {
    if (!key) applySettings(v);
    else { clearTimeout(settingsPollT); settingsPollT = setTimeout(pollSettings, 120); }
    return;
  }
  if (!key) { Object.entries(v || {}).forEach(([k, x]) => applyItem(kind, k, x)); return; }
  if (rest.length) { syncConnect(); return; } // a partial item: we never write those, reload everything
  applyItem(kind, key, v);
}

// First snapshot: merge both ways. Items the server lacks are sent again even if we think we sent them.
function mergeAll(d) {
  const s = d.s || {}, p = d.p || {};
  Object.entries(s).forEach(([k, v]) => applyItem('s', k, v));
  Object.entries(p).forEach(([k, v]) => applyItem('p', k, v));
  if (d.set) applySettings(d.set);
  if (d.t) applyRemoteTimer(d.t);
  applyRemoteApps(d.apps || null);
  for (const x of sessions) if (!s[dbKey(x.id)]) delete syncSent.s[x.id];
  for (const k of Object.keys(projects)) if (!p[dbKey(k)]) delete syncSent.p[k];
  if (!d.set) syncSent.set = '';
  syncLoaded = true;
  // one line in the log per start: what the cloud holds for the timer (helps when devices disagree)
  const ct = d.t;
  syncLog('load', `cloud timer: ${!ct ? 'none' : ct.series ? `series ${ct.series.id} ${ct.series.pausedAt ? 'paused' : 'running'}` : ct.running ? 'running' : 'idle'}, saved ${ct && ct.u ? new Date(ct.u).toISOString() : '-'}`);
}

function applyItem(kind, rawKey, v) {
  const key = unKey(rawKey);
  if (!v || typeof v !== 'object') return;
  const ru = Number(v.u) || 0;
  if (kind === 's') {
    const i = sessions.findIndex(x => x.id === key);
    const local = i >= 0 ? sessions[i] : null;
    if (v.del) {
      if (local && (local.u || 0) <= ru) { sessions.splice(i, 1); remoteChanged++; }
      if (!local || (local.u || 0) <= ru) syncSent.s[key] = '-' + ru;
      return;
    }
    const core = sessCore(v);
    if (!local && isDel(syncSent.s[key]) && ru <= delAt(syncSent.s[key])) { syncSent.s[key] = 'redel'; return; }
    if (!local) {
      // The same work logged on two devices (CSV imported on both): keep the smaller id everywhere.
      const k = sessionKey(core);
      const twin = sessions.find(x => sessionKey(x) === k);
      if (twin) {
        if (twin.id < key) { syncSent.s[key] = syncSent.s[key] || 'twin'; return; }
        sessions.splice(sessions.indexOf(twin), 1);
        if (!syncSent.s[twin.id]) syncSent.s[twin.id] = 'twin';
      }
      sessions.push({ id: key, ...core, u: ru });
      syncSent.s[key] = sig(core);
      remoteChanged++;
    } else if ((local.u || 0) < ru) {
      Object.assign(local, core, { u: ru });
      syncSent.s[key] = sig(core);
      remoteChanged++;
    } else if (sig(sessCore(local)) === sig(core)) {
      syncSent.s[key] = sig(core);
    }
  } else if (kind === 'p') {
    const local = projects[key];
    if (v.del) {
      if (local && (local.u || 0) <= ru) { delete projects[key]; remoteChanged++; }
      if (!local || (local.u || 0) <= ru) syncSent.p[key] = '-' + ru;
      return;
    }
    const core = projCore(v);
    if (!local && isDel(syncSent.p[key]) && ru <= delAt(syncSent.p[key])) { syncSent.p[key] = 'redel'; return; }
    if (!local || (local.u || 0) < ru) {
      projects[key] = { ...core, u: ru };
      syncSent.p[key] = sig(core);
      remoteChanged++;
    } else if (sig(projCore(local)) === sig(core)) {
      syncSent.p[key] = sig(core);
    }
  }
}

// Settings merge setting by setting (2.19): each one carries the time it was last changed (uk),
// so a change on the phone and another one on the PC both survive. A copy from an older version
// without uk counts as changed at its u, as before.
function applySettings(v) {
  if (!v || typeof v !== 'object') return;
  const ru = Number(v.u) || 0;
  const ruk = v.uk && typeof v.uk === 'object' ? v.uk : {};
  cloudPlans = v.plans && typeof v.plans === 'object' ? v.plans : {};
  const previousPlans = settings.plans || {};
  const choices = mergePlanChoices(planChoices(previousPlans), planChoices(cloudPlans));
  settings.uk = settings.uk || {};
  syncSent.sv = syncSent.sv || {};
  let changed = false, langChanged = false, behind = false;
  for (const k of SYNC_SETTINGS) {
    if (!(k in v)) continue;
    const rT = Number(ruk[k]) || ru, lT = Number(settings.uk[k]) || settings.u || 0;
    if (rT > lT) {
      if (sig(settings[k]) !== sig(v[k])) { if (k === 'lang') langChanged = true; changed = true; }
      settings[k] = k === 'plans' && v[k] ? JSON.parse(JSON.stringify(v[k])) : v[k];
      settings.uk[k] = rT;
      syncSent.sv[k] = sig(v[k]);
    } else if (sig(settings[k]) === sig(v[k])) syncSent.sv[k] = sig(v[k]);
    else behind = true; // ours is newer: it goes up with the next push
  }
  // A day's acknowledgement survives an unrelated edit with a newer settings clock.
  for (const plan of Object.values(settings.plans || {})) {
    if (!plan?.id) continue;
    for (const other of [previousPlans[plan.id], cloudPlans[plan.id]]) {
      if (other?.id !== plan.id || !/^\d{4}-\d{2}-\d{2}$/.test(other.last || '')) continue;
      if (other.last > (plan.last || '')) { plan.last = other.last; changed = true; }
    }
    if (plan.last && plan.last > (cloudPlans[plan.id]?.last || '')) behind = true;
  }
  if (Object.keys(choices).length) {
    const merged = { v: 1, ...settings.plans, choices };
    if (sig(settings.plans) !== sig(merged)) changed = true;
    settings.plans = merged;
    behind ||= sig(choices) !== sig(cloudPlans.choices);
  }
  if (v.focus && typeof v.focus === 'object') {
    if ((Number(v.focus.u) || 0) > (Number(settings.focus?.u) || 0)) { settings.focus = v.focus; changed = true; }
    if (sig(settings.focus) === sig(v.focus)) syncSent.focus = sig(v.focus);
  }
  settings.u = Math.max(settings.u || 0, ru);
  if (langChanged) applyI18n();
  syncSent.set = behind ? '' : sig(setCore());
  if (changed) remoteChanged++;
}

function afterRemote() {
  if (typeof reconcilePlanChoices === 'function') reconcilePlanChoices();
  if (typeof planTick === 'function') { planTick(true); renderPlans(); }
  if (dedupeSessions()) remoteChanged++;
  sessions.sort((a, b) => a.start - b.start);
  if (isUntouched()) setPhase(timer.phase); // new phase lengths apply to an untouched timer
  persist();
  if (remoteChanged) {
    render();
    renderLabelMeta();
    if (view === 'stats') renderStats();
    if (view === 'projects') renderProjects();
    remoteChanged = 0;
  }
  renderSync();
}

/* ---------- sending local changes ---------- */
function syncSchedule() {
  if (!account) return;
  clearTimeout(pushT);
  pushT = setTimeout(syncPush, Math.max(600, settingsRetryAt - Date.now()));
}

async function syncPush() {
  if (!account || !syncLoaded) return;
  if (pushing) { pushAgain = true; return; }
  const now = Date.now();
  const up = {}, marks = [];
  const seen = new Set();
  for (const x of sessions) {
    seen.add(x.id);
    const core = sessCore(x), g = sig(core);
    if (syncSent.s[x.id] === g) continue;
    if (!x.u || syncSent.s[x.id] !== undefined) x.u = now;
    up[`s/${dbKey(x.id)}`] = { ...core, u: x.u };
    marks.push(['s', x.id, g]);
  }
  for (const id of Object.keys(syncSent.s)) {
    if (seen.has(id) || isDel(syncSent.s[id])) continue;
    up[`s/${dbKey(id)}`] = { del: 1, u: now };
    marks.push(['s', id, '-' + now]);
  }
  for (const [k, p] of Object.entries(projects)) {
    const core = projCore(p), g = sig(core);
    if (syncSent.p[k] === g) continue;
    if (!p.u || syncSent.p[k] !== undefined) p.u = now;
    up[`p/${dbKey(k)}`] = { ...core, u: p.u };
    marks.push(['p', k, g]);
  }
  for (const k of Object.keys(syncSent.p)) {
    if (projects[k] || isDel(syncSent.p[k])) continue;
    up[`p/${dbKey(k)}`] = { del: 1, u: now };
    marks.push(['p', k, '-' + now]);
  }
  const core = setCore(), sg = sig(core);
  let outgoingSettings = null;
  if (syncSent.set !== sg && now >= settingsRetryAt) {
    if (!settings.u || syncSent.set) settings.u = now;
    // stamp only the settings that changed here since they were last in the cloud
    settings.uk = settings.uk || {};
    syncSent.sv = syncSent.sv || {};
    for (const k of SYNC_SETTINGS) {
      const g = sig(settings[k]);
      if (syncSent.sv[k] !== g) {
        if (k === 'plans') settings.uk.plans ||= now;
        else settings.uk[k] = now;
      }
    }
    outgoingSettings = { ...core, u: settings.u, uk: { ...settings.uk } };
    Object.assign(up, settingsPatch(outgoingSettings));
    marks.push(['set', '', sg]);
  }
  if (!marks.length) {
    if (settings.focus && syncSent.focus !== sig(settings.focus)) idToken().then(pushFocus).catch(() => {});
    return;
  }

  pushing = true;
  try {
    const tok = await idToken();
    const patch = body => fetch(`${SYNC.db}/timer/${account.uid}.json?auth=${encodeURIComponent(tok)}`, {
      method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
    });
    let r = await patch(up), settingsWritten = !!outgoingSettings;
    // Preserve the pending plan change when the server only accepts the old settings shape.
    if (!r.ok && outgoingSettings && r.status >= 400 && r.status < 500) {
      syncLog('push', `HTTP ${r.status}, sending settings in the plain form`);
      const records = Object.fromEntries(Object.entries(up).filter(([key]) => !key.startsWith('set/')));
      r = await patch({ ...records, ...settingsPatch(outgoingSettings, true) });
      if (r.ok) { settingsWritten = false; settingsRetryAt = Date.now() + 30000; }
    }
    if (r.ok) syncLog('push', 'ok'); else syncLog('push', `HTTP ${r.status}`);
    if (r.status === 401 || r.status === 403) { syncStatus = 'denied'; throw new Error('denied'); }
    if (r.status === 404) { syncStatus = 'nodb'; throw new Error('nodb'); }
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    for (const [kind, k, g] of marks) {
      if (kind !== 'set') syncSent[kind][k] = g;
      else if (settingsWritten) {
        syncSent.set = g;
        syncSent.sv = Object.fromEntries(SYNC_SETTINGS.map(key => [key, sig(outgoingSettings[key])]));
        settingsRetryAt = 0;
      }
    }
    syncStatus = settingsRetryAt ? 'denied' : 'ok';
    syncAt = Date.now();
    persist();
    pushFocus(tok);
  } catch (e) {
    if (syncStatus === 'ok' || syncStatus === 'conn') syncStatus = 'offline';
    clearTimeout(pushT);
    pushT = setTimeout(syncPush, 30000);
  }
  pushing = false;
  renderSync();
  if (pushAgain) { pushAgain = false; syncSchedule(); }
}

// Focus (2.21) is sent apart from the other settings: until the database rules know set/focus,
// it stays on each device and everything else syncs as before.
let focusRetryAt = 0, focusDenied = false;
async function pushFocus(tok) {
  const f = settings.focus;
  if (!f || syncSent.focus === sig(f) || Date.now() < focusRetryAt) return;
  const g = sig(f);
  try {
    const r = await fetch(`${SYNC.db}/timer/${account.uid}/set/focus.json?auth=${encodeURIComponent(tok)}`, {
      method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(f),
    });
    if (r.ok) { syncSent.focus = g; focusDenied = false; focusRetryAt = 0; persist(); syncLog('focus', 'ok'); }
    else { focusDenied = r.status >= 400 && r.status < 500; focusRetryAt = Date.now() + 5 * 60000; syncLog('focus', `HTTP ${r.status}`); }
  } catch { focusRetryAt = Date.now() + 60000; }
  if (typeof renderFocusDevices === 'function' && view === 'focus') renderFocusDevices();
}

/* ---------- live timer: t = the running phase, shared by every device ----------
   The timer is wall-clock based (endAt), so devices only exchange its state when somebody
   presses something; each device counts down on its own and ends the phase on its own.
   Both log the finished session, and the twin rule above merges the two copies. */
let tSent = '';   // signature of the timer state last sent or received
let tU = 0;       // time of that state
let tRetry = null;
const timerCore = () => ({
  phase: timer.phase, total: timer.total, running: !!timer.running,
  endAt: timer.running ? timer.endAt : 0,
  remaining: timer.running ? 0 : timer.remaining,
  startedAt: timer.startedAt || 0,
  label: $('#label').value.trim(),
  // the schedule, without this device's own bookkeeping
  series: series ? { id: series.id || '', start: series.start, count: series.count, work: series.work, brk: series.brk, every: series.every || 0, lbrk: series.lbrk || 0, auto: series.auto || 0, ack: series.ack || 0, pausedAt: series.pausedAt || 0, label: series.label || $('#label').value.trim() } : null,
});

// Called from renderOuter (about once a second): sends the state when it changed here.
// The timer must reach the other devices whatever version they run: if the cloud turns the full
// state down, the same state goes again in the shape every version knows (no new fields).
let timerLegacy = false, syncLogged = {};
const syncLog = (k, m) => { if (syncLogged[k] !== m) { syncLogged[k] = m; try { api.log(`sync ${k}: ${m}`); } catch {} } };
const legacyTimer = c => ({ ...c, series: c.series ? { id: c.series.id, start: c.series.start, count: c.series.count, work: c.series.work, brk: c.series.brk, pausedAt: c.series.pausedAt } : null });
async function putTimer(body) {
  const tok = await idToken();
  return fetch(`${SYNC.db}/timer/${account.uid}/t.json?auth=${encodeURIComponent(tok)}`, {
    method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
  });
}
async function syncTimer() {
  if (!account || !syncLoaded) return;
  const core = timerCore(), g = sig(core);
  if (g === tSent) return;
  tSent = g;
  tU = Date.now();
  try {
    let r = await putTimer({ ...(timerLegacy ? legacyTimer(core) : core), u: tU });
    if (!r.ok && !timerLegacy && r.status >= 400 && r.status < 500) {
      syncLog('timer', `HTTP ${r.status}, sending the plain form`);
      r = await putTimer({ ...legacyTimer(core), u: tU });
      if (r.ok) timerLegacy = true;
    }
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    syncLog('timer', 'ok');
  } catch (e) {
    syncLog('timer', String(e && e.message || e));
    clearTimeout(tRetry);
    tRetry = setTimeout(() => { if (tSent === g) tSent = ''; }, 10000); // offline: try again later
  }
}

// The timer alone, straight from the database (used to double-check the stream)
async function pollTimer() {
  try {
    const tok = await idToken();
    const r = await fetch(`${SYNC.db}/timer/${account.uid}/t.json?auth=${encodeURIComponent(tok)}`);
    if (!r.ok) return;
    const v = await r.json();
    if (!v || (Number(v.u) || 0) <= tU || unattended(v.series)) return;
    applyRemoteTimer(v);
    // the stream missed it, so it is not to be trusted: open it again (it reloads the rest too)
    syncLog('stream', `missed a timer change, reconnecting`);
    syncConnect();
  } catch {}
}
async function pollSettings() {
  const user = account;
  if (!user) return;
  try {
    const tok = await idToken();
    const r = await fetch(`${SYNC.db}/timer/${user.uid}/set.json?auth=${encodeURIComponent(tok)}`);
    if (!r.ok || account !== user) return;
    const value = await r.json();
    if (!value || account !== user) return;
    applySettings(value);
    afterRemote();
  } catch {}
}
async function checkCloudBeforePlanPrompt(id, legacy = false) {
  const user = account;
  if (!user) return true;
  if (!syncLoaded) return false;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);
  try {
    const tok = await idToken();
    const read = async path => {
      const r = await fetch(`${SYNC.db}/timer/${user.uid}/${path}.json?auth=${encodeURIComponent(tok)}`,
        { cache: 'no-store', signal: controller.signal });
      if (!r.ok) throw Error('plan check');
      return r.json();
    };
    const [value, active] = await Promise.all([read('set'), read('t')]);
    if (account !== user || controller.signal.aborted || !value) return false;
    applySettings(value);
    const same = active?.series?.id === id && !!active.series.ack;
    if (same) rememberStartedPlan(active.series);
    afterRemote();
    if (legacy) return !same;
    const due = duePlan();
    if (same || due?.id !== id || !value.plans?.[due.p.id]) return false;
    return !(active?.running && (active.series || active.endAt > Date.now()) && !unattended(active.series));
  } catch { return false; }
  finally { clearTimeout(timeout); }
}
function applyRemoteTimer(v) {
  if (!v || typeof v !== 'object' || (Number(v.u) || 0) <= tU) return;
  if (v.phase !== 'work' && v.phase !== 'break') return;
  if (unattended(v.series)) return; // an older version started it with nobody there
  const now = Date.now();
  // A phase that ran out long ago (the other device was closed): its end is not news.
  if (v.running && v.endAt < now - 60000 && !v.series) return;
  // This device is ending the same phase right now: let it finish (alert, log) on its own.
  if (timer.running && now >= timer.endAt - 1500 && v.phase !== timer.phase) return;
  tU = Number(v.u);
  const wasRunning = timer.running;
  // the task name first: sessions the series logs below must carry the other device's name, not ours
  if (typeof v.label === 'string' && document.activeElement !== $('#label') && $('#label').value.trim() !== v.label) {
    $('#label').value = v.label;
    renderLabelMeta();
  }
  if (validSeries(v.series)) {
    rememberStartedPlan(v.series);
    const same = series && ((series.id && series.id === v.series.id) || (series.start === v.series.start && series.count === v.series.count));
    series = { ...v.series, label: v.series.label || (typeof v.label === 'string' ? v.label : ''), logged: same ? series.logged : 0 };
    seriesPos = '';
    if (Math.abs(series.start - v.u) < 5000) begunElsewhere = series.start;
    applySeries(true); // a session the other device already logged is the same entry (series + start), never a second one
  } else if (series) { series = null; seriesPos = ''; }
  if (!series) {
    timer.phase = v.phase;
    timer.total = Number(v.total) || phaseMinutes(v.phase) * 60000;
    timer.running = !!v.running;
    timer.endAt = timer.running ? Number(v.endAt) : 0;
    timer.remaining = timer.running ? Math.max(0, timer.endAt - now) : Number(v.remaining) || timer.total;
    timer.startedAt = Number(v.startedAt) || 0;
  }
  tSent = sig(timerCore());
  api.schedule(timer.running ? Math.max(0, timer.endAt - now) : 0);
  if (timer.running && !wasRunning) api.closeAlert();
  render();
}

/* ---------- programs: counted on every computer, shown together everywhere ----------
   Each computer keeps its own copy in the cloud, apps/sources/<id>: 'pc' is the Windows list (every PC
   merges it into its own file, see apps_sync.go), a Mac has its own id. A device only ever replaces its
   own copy, so nobody wipes anybody. What you see is all copies added up by program (programs.js), so
   Premiere on Windows and on a Mac, of any year, is one row. apps/list holds the same sum for versions
   before 2.25. Those versions rewrite the whole record without "sources" (Windows 2.24), so every device
   remembers the copies it has seen and puts back the ones that went missing. A write only goes through if
   the record is still the one just read (ETag); otherwise it is read and merged again. A write the server
   refuses changes nothing there and is tried again later, never replaced by a smaller one.
   "legacy" is what a Mac sent before Macs had ids: a device's earlier copy, not one more device.
   Removing a program leaves a dated mark in apps/removed that hides it everywhere. */
let ownPrograms = [];      // counted on this computer, as the host gives them
let programSources = {};   // copies of the other computers (and our last one)
let programsGone = {};     // program -> when it was removed, ms
let appsReady = false, appsSent = '', appsSentAt = 0, appsSentU = 0, appsBusy = false, appsRetryT = null, appsRefused = false, copySeenU = 0, appsDevice = '', followed = new Set();
const PC_APPS = () => !ANDROID && !api.web && !!api.appsImport;
const TRACKS = () => !ANDROID && !api.web;
const asList = v => (Array.isArray(v) ? v : Object.values(v || {})).filter(a => a && typeof a === 'object' && a.exe);
const PROGRAMS_CACHE = 'yaytsa-programs'; // the other computers' numbers while offline (where the page has storage)

async function thisDevice() {
  if (!appsDevice) appsDevice = PC_APPS() ? 'pc' : ((await api.appsLocal()) || {}).device || '';
  return appsDevice;
}
// The cloud's copies by computer. A record from before "sources" holds the Windows list, an old Mac's, or
// both; Mac 2.24 may have filed such a mix under 'pc', where the next Windows write would drop the Mac part.
function sourcesOf(v) {
  const out = {};
  const put = (id, u, list) => {
    if (!list.length) return;
    const had = out[id];
    out[id] = had ? { u: Math.max(had.u, u), list: [...had.list, ...list.filter(a => !had.list.some(x => x.exe === a.exe))] } : { u, list };
  };
  for (const [id, s] of v?.sources ? Object.entries(v.sources) : [['pc', v]]) {
    const u = Number(s?.u) || 0, list = asList(s?.list);
    if (id !== 'pc') { put(id, u, list); continue; }
    put('pc', u, list.filter(a => /\.exe$/i.test(a.exe)));
    put('legacy', u, list.filter(a => !/\.exe$/i.test(a.exe)));
  }
  return out;
}
// Copies we have seen and the record lost (an older version rewrote it) come back; true if there were any
function restoreCopies(sources, me) {
  let lost = false;
  for (const [id, s] of Object.entries(programSources)) {
    if (id === me) continue;
    const now = sources[id];
    if (!now || (id !== 'pc' && now.u < s.u)) { sources[id] = s; lost = true; continue; }
    const gone = id === 'legacy' ? s.list.filter(a => !now.list.some(x => x.exe === a.exe)) : [];
    if (gone.length) { now.list = [...now.list, ...gone]; lost = true; }
  }
  return lost;
}
// Whether this computer counted something its copy in the cloud does not have (one still running is sent soon anyway)
const cloudIsBehind = copy => ownPrograms.some(a => {
  const c = copy?.list.find(x => x.exe === a.exe);
  return !c || !a.running && ((a.total?.run || 0) > (c.total?.run || 0) + 60 || (a.total?.active || 0) > (c.total?.active || 0) + 60);
});
function rememberCopies() {
  try { localStorage.setItem(PROGRAMS_CACHE, JSON.stringify({ uid: account.uid, sources: programSources })); }
  catch { persist(); } // the Windows page has no storage of its own: they go into the app's file
}
// The other computers' copies for the app's file; the pictures stay out of it
function copiesToKeep() {
  try { if (localStorage) return {}; } catch {}
  const others = Object.entries(programSources).filter(([id]) => id !== appsDevice && id !== 'pc');
  return others.length ? { copies: Object.fromEntries(others.map(([id, s]) => [id, { u: s.u, list: s.list.map(({ icon, ...a }) => a) }])) } : {};
}
/* Adding up: a program becomes days first, then days of every copy are joined. Time that overlaps is
   counted once; a day known to one copy only is passed on untouched. */
function programDays(a) {
  const days = new Map();
  for (const d of a.recent || []) if (d?.day && (d.run > 0 || d.active > 0)) days.set(d.day, { ...d });
  for (const d of a.activityHistory || []) if (d?.day) days.set(d.day, { ...days.get(d.day), ...d });
  const day = a.activityDay || a.hoursDay;
  if (day && (a.today?.run > 0 || a.today?.active > 0)) {
    const { activity, activitySince, hoursActive, slotsActive, hoursRun, slotsRun, open, openRough } = a;
    days.set(day, { ...days.get(day), day, run: a.today.run || 0, active: a.today.active || 0, activity, activitySince, hoursActive, slotsActive, hoursRun, slotsRun, ...(open ? { open, openRough } : {}) });
  }
  return days;
}
function joinDay(a, b) {
  if (!a) return b;
  const x = dayActivity(a).ranges, y = dayActivity(b).ranges, all = mergeActivity([...x, ...y]);
  const twice = (p, q, both) => activitySecondsOf(p) + activitySecondsOf(q) - activitySecondsOf(both);
  const sum = (k, less) => Math.min(86400, Math.max(a[k] || 0, b[k] || 0, (a[k] || 0) + (b[k] || 0) - less));
  const active = sum('active', twice(x, y, all)), p = dayOpen(a), q = dayOpen(b), open = mergeActivity([...p.ranges, ...q.ranges]);
  return { day: a.day, active, run: Math.max(active, sum('run', twice(p.ranges, q.ranges, open))), activity: all, activitySince: 0, open, openRough: p.estimated || q.estimated };
}
// Two copies of one computer's day: the fuller one, never their sum
const fullerDay = (a, b) => (!a || (b.active || 0) > (a.active || 0) || ((b.active || 0) === (a.active || 0) && (b.run || 0) > (a.run || 0)) ? b : a);
function combinePrograms(lists) {
  const groups = new Map();
  for (const { list, own, earlier } of lists) {
    for (const a of list) {
      const f = family(a.exe, a.name);
      let g = groups.get(f.exe);
      if (!g) groups.set(f.exe, g = { ...f, icon: '', running: false, added: 0, own: [], days: new Map(), extra: { run: 0, active: 0 } });
      if (own) { g.own.push(a.exe); g.running ||= !!a.running; if (a.icon) g.icon = a.icon; }
      g.icon ||= a.icon || '';
      g.added = Math.max(g.added, Number(a.added) || 0);
      const days = programDays(a), left = { run: a.total?.run || 0, active: a.total?.active || 0 };
      for (const [key, d] of days) {
        left.run -= d.run || 0; left.active -= d.active || 0;
        g.days.set(key, (earlier ? fullerDay : joinDay)(g.days.get(key), d));
      }
      for (const k of ['run', 'active']) g.extra[k] = earlier ? Math.max(g.extra[k], left[k]) : g.extra[k] + Math.max(0, left[k]); // older than the days we have
    }
  }
  const today = dayKey(Date.now()), from = n => dayKey(addDays(startOfDay(), 1 - n));
  const out = [];
  for (const { days, extra, ...g } of groups.values()) {
    if ((programsGone[g.exe] || 0) > g.added) continue;
    const since = n => {
      const k0 = n ? from(n) : '', s = { run: n ? 0 : extra.run, active: n ? 0 : extra.active };
      for (const [k, d] of days) if (k >= k0 && k <= today) { s.run += d.run || 0; s.active += d.active || 0; }
      return s;
    };
    const t = days.get(today) || {};
    out.push({
      ...g, today: since(1), week: since(7), month: since(30), quarter: since(90), total: since(0),
      recent: Array.from({ length: 90 }, (_, i) => { const day = from(90 - i), d = days.get(day) || {}; return { day, run: d.run || 0, active: d.active || 0 }; }),
      activityHistory: [...days].filter(([k, d]) => k !== today && (d.active > 0 || d.run > 0)).sort((a, b) => (a[0] < b[0] ? -1 : 1))
        .map(([day, d]) => ({ day, active: d.active || 0, run: d.run || 0, ...(d.open?.length ? { open: d.open, openRough: !!d.openRough } : {}), activity: d.activity || [], ...(d.activitySince != null ? { activitySince: d.activitySince } : {}),
          ...(d.hoursActive?.length ? { hoursActive: d.hoursActive } : {}), ...(d.slotsActive?.length ? { slotsActive: d.slotsActive } : {}) })),
      ...(t.open?.length ? { open: t.open, openRough: !!t.openRough } : {}),
      activityDay: today, hoursDay: today, activity: t.activity || [], ...(t.activitySince != null ? { activitySince: t.activitySince } : {}),
      hoursRun: t.hoursRun || [], hoursActive: t.hoursActive || [], slotsRun: t.slotsRun || [], slotsActive: t.slotsActive || [],
    });
  }
  return out;
}
function showPrograms() {
  // Macs first, then their earlier copy (it only fills what they lack), then Windows
  const order = id => (id === 'pc' ? 2 : id === 'legacy' ? 1 : 0);
  const lists = Object.entries(programSources).filter(([id]) => !appsDevice || id !== appsDevice).map(([id, s]) => ({ id, list: s.list, earlier: id === 'legacy' }));
  appStats = combinePrograms([{ id: appsDevice, list: ownPrograms, own: true }, ...lists].sort((a, b) => order(a.id) - order(b.id)));
  renderApps();
}
// Fresh numbers from this computer; a host that failed to answer keeps the last ones on screen
async function refreshPrograms(list) {
  if (TRACKS()) {
    await thisDevice();
    const now = list || await api.appsStats();
    if (Array.isArray(now)) ownPrograms = now;
  }
  showPrograms();
}
const trackedHere = () => new Set(ownPrograms.map(a => family(a.exe, a.name).exe));

function mergeGone(list) {
  let changed = false;
  for (const r of Object.values(list || {})) {
    const at = Number(r?.at);
    if (!r?.exe || !at) continue;
    const key = r.exe.startsWith('app:') ? r.exe : family(r.exe, '').exe;
    if (at > (programsGone[key] || 0)) { programsGone[key] = at; changed = true; }
  }
  if (changed) { settings.appsGone = programsGone; persist(); }
}

// The Windows list is taken into this PC's own file (host: apps_sync.go keeps the fuller copy of each day)
async function importPrograms(v, list) {
  const removed = {};
  for (const r of Object.values(v?.removed || {})) if (/\.exe$/i.test(r?.exe || '') && Number(r.at)) removed[r.exe] = Number(r.at);
  return list.length || Object.keys(removed).length ? await api.appsImport(list.map(({ icon, ...a }) => a), removed) || 0 : 0;
}
async function applyRemoteApps(v) {
  const user = account;
  if (!user) return;
  if (TRACKS()) await thisDevice();
  if (account !== user) return;
  const sources = sourcesOf(v), mine = sources[appsDevice];
  const lost = restoreCopies(sources, appsDevice);
  programSources = sources;
  rememberCopies();
  mergeGone(v?.removed);
  if (!TRACKS()) { showPrograms(); return; }
  let added = 0;
  const rewritten = !mine || mine.u !== copySeenU; // somebody else wrote our copy, or it is gone
  if (PC_APPS() && !(v && v.u && v.u === appsSentU)) { // unless it is our own copy coming back
    try { added = await importPrograms(v, mine?.list || []); }
    catch (e) { syncLog('apps', `import failed: ${e && e.message || e}`); return; }
  }
  copySeenU = mine?.u || 0;
  if (account !== user) return;
  appsReady = true;
  syncLog('apps', `cloud holds ${Object.entries(sourcesOf(v)).map(([id, s]) => `${id.slice(0, 8)}: ${s.list.length}`).join(', ') || 'no programs'}, ${added || 0} new here${lost ? ', putting back copies an older version dropped' : ''}`);
  await refreshPrograms();
  await followPrograms();
  if (added) toast(st('appsGot')(added));
  if (lost || (rewritten && cloudIsBehind(mine))) appsSent = ''; // the record needs us even if nothing changed here
  syncApps();
}// A program you follow on one computer is counted on this one too, if it is installed here;
// one removed on another computer stops being counted here
async function followPrograms() {
  let list = null;
  for (const a of [...ownPrograms]) {
    if ((programsGone[family(a.exe, a.name).exe] || 0) > (Number(a.added) || 0)) list = await api.appsUntrack(a.exe) || list;
  }
  const here = trackedHere(), want = new Set(appStats.map(a => a.exe).filter(k => !here.has(k) && !followed.has(k)));
  if (want.size) {
    want.forEach(k => followed.add(k));
    for (const c of await api.appsInstalled() || []) {
      const key = family(c.exe, c.name).exe;
      if (!want.delete(key)) continue;
      list = await api.appsTrack({ exe: c.exe, name: c.name, path: c.path }) || list;
    }
  }
  if (list) await refreshPrograms(list);
}
async function addProgram(c) {
  const key = family(c.exe, c.name).exe;
  delete programsGone[key];
  settings.appsGone = programsGone;
  await refreshPrograms(await api.appsTrack(c));
  appsSentAt = 0; // your own click does not wait for the once-a-minute limit
  syncApps();
}
async function removeProgram(key) {
  let list = null;
  for (const exe of appStats.find(a => a.exe === key)?.own || []) list = await api.appsUntrack(exe) || list;
  programsGone[key] = Date.now();
  settings.appsGone = programsGone;
  persist();
  await refreshPrograms(list);
  appsSentAt = 0; // your own click does not wait for the once-a-minute limit
  syncApps();
}

const programsSig = removed => sig([removed.map(r => [r.exe, r.at]), dayKey(Date.now()), ...ownPrograms.map(a => [a.exe, a.name, a.added, Math.round(a.total.run / 60), Math.round(a.total.active / 60), (a.icon || '').length, a.activity, a.activityHistory?.length])]);
async function programsRemoved() {
  const exes = PC_APPS() ? Object.entries((await api.appsRemoved()) || {}) : [];
  return [...Object.entries(programsGone), ...exes].map(([exe, at]) => ({ exe, at }));
}
async function syncApps() {
  if (!TRACKS() || !account || !syncLoaded || !appsReady || appsBusy) return;
  const user = account, refused = appsRefused;
  let again = false;
  appsBusy = true;
  clearTimeout(appsRetryT);
  try {
    const me = await thisDevice(), first = await programsRemoved();
    if (!me || (!ownPrograms.length && !first.length)) return; // nothing to say
    if (programsSig(first) === appsSent && (programSources[me] || !ownPrograms.length)) return;
    if (Date.now() - appsSentAt < 60000) { again = !appsSent; return; } // at most once a minute
    appsSentAt = Date.now();
    const url = `${SYNC.db}/timer/${user.uid}/apps.json?auth=${encodeURIComponent(await idToken())}`;
    for (let go = 0; go < 4; go++) {
      const got = await fetch(url, { cache: 'no-store', headers: { 'X-Firebase-ETag': 'true' } });
      if (account !== user) return;
      const etag = got.headers.get('ETag');
      if (!got.ok || !etag) { again = true; syncLog('apps push', got.ok ? 'no ETag, nothing sent' : `reading: HTTP ${got.status}`); return; }
      const prev = await got.json(), sources = sourcesOf(prev);
      if (account !== user) return;
      // another PC wrote since we last looked: its programs first, or our copy would replace them
      if (PC_APPS() && sources.pc && sources.pc.u !== copySeenU) {
        await importPrograms(prev, sources.pc.list);
        copySeenU = sources.pc.u;
        const now = await api.appsStats();
        if (Array.isArray(now)) ownPrograms = now;
      }
      mergeGone(prev?.removed);
      const removed = await programsRemoved(), g = programsSig(removed), u = Math.max(Date.now(), (Number(prev?.u) || 0) + 1);
      if (account !== user) return;
      // removals by file name are what Windows reads: a Mac passes them on
      const marks = new Map(removed.map(r => [r.exe, r.at]));
      for (const r of Object.values(prev?.removed || {})) if (r?.exe && Number(r.at) > (marks.get(r.exe) || 0)) marks.set(r.exe, Number(r.at));
      const icons = [...(sources[me]?.list || []), ...(programSources[me]?.list || [])];
      const mine = ownPrograms.map(({ path, owner, running, days, own: _, icon, ...a }) => ({ ...a, icon: icon || icons.find(x => x.exe === a.exe && x.icon)?.icon || '' }));
      restoreCopies(sources, me);
      if (mine.length) sources[me] = { u, list: mine };
      programSources = sources;
      showPrograms();
      const sum = appStats.map(({ own: _, running, ...a }) => a);
      appsSentU = u;
      const r = await fetch(url, {
        method: 'PUT', headers: { 'content-type': 'application/json', 'If-Match': etag },
        body: JSON.stringify({ u, list: sum, sources, ...(marks.size ? { removed: [...marks].map(([exe, at]) => ({ exe, at })) } : {}) }),
      });
      if (account !== user) return;
      if (r.ok) { appsSent = g; copySeenU = u; appsRefused = false; rememberCopies(); syncLog('apps push', 'ok'); return; }
      appsSentU = 0;
      if (r.status !== 412) { appsRefused = r.status >= 400 && r.status < 500; again = true; syncLog('apps push', `HTTP ${r.status}, the record in the cloud is unchanged, will try again`); return; }
      await new Promise(done => setTimeout(done, 150 + Math.random() * 350)); // somebody was faster: read theirs, merge, try again
    }
    again = true;
    syncLog('apps push', 'the record keeps changing, will try again');
  } catch (e) { again = true; syncLog('apps push', `not sent, will try again: ${e && e.message || e}`); }
  finally {
    appsBusy = false;
    if (again && account === user) appsRetryT = setTimeout(syncApps, 61000);
    if (refused !== appsRefused) renderSync();
  }
}/* ---------- settings UI ---------- */
function renderSync() {
  const box = $('#syncBox');
  if (!box) return;
  $('#syncTitle').textContent = st('gSync');
  if (account) {
    const at = syncAt ? hm(syncAt) : '';
    const status = { ok: appsRefused ? st('stApps') : st('stOk')(at), conn: st('stConn'), offline: st('stOffline'), denied: st('stDenied'), nodb: st('stNoDb'), off: '' }[syncStatus] || '';
    box.innerHTML = `
      <div class="set">
        <div class="set-text"><div class="set-name"></div><div class="set-desc sync-status ${esc(syncStatus)}"></div></div>
        <button class="ghost" id="syncLogout"></button>
      </div>`;
    box.querySelector('.set-name').textContent = account.email || st('syncName');
    box.querySelector('.set-desc').textContent = status;
    box.querySelector('#syncLogout').textContent = st('logout');
    return;
  }
  const typed = syncForm && $('#syncEmail') ? [$('#syncEmail').value, $('#syncPass').value] : null;
  box.innerHTML = `
    <div class="set">
      <div class="set-text"><div class="set-name">${esc(st('syncName'))}</div><div class="set-desc">${esc(st('syncDesc'))}</div></div>
    </div>
    <div class="sync-actions">
      <button class="ghost" id="syncGoogle"${syncBusy ? ' disabled' : ''}>${esc(st('google'))}</button>
      ${syncForm ? '' : `<button class="ghost" id="syncEmailBtn">${esc(st('withEmail'))}</button>`}
    </div>
    ${syncForm ? `
    <form class="sync-form" id="syncForm" autocomplete="on">
      <input class="text-input" id="syncEmail" type="email" autocomplete="username" required>
      <input class="text-input" id="syncPass" type="password" autocomplete="current-password" minlength="6" required>
      <div class="btn-row">
        <a class="sync-forgot" id="syncForgot" href="#">${esc(st('forgot'))}</a>
        <button type="button" class="ghost" id="syncCancel">${esc(st('cancel'))}</button>
        <button type="button" class="ghost" id="syncRegister"${syncBusy ? ' disabled' : ''}>${esc(st('register'))}</button>
        <button type="submit" class="ghost on" id="syncLogin"${syncBusy ? ' disabled' : ''}>${esc(st('login'))}</button>
      </div>
    </form>` : ''}
    <p class="sync-msg" ${syncErr ? '' : 'hidden'}></p>`;
  if (syncForm) {
    $('#syncEmail').placeholder = st('email');
    $('#syncPass').placeholder = st('password');
    if (typed) [$('#syncEmail').value, $('#syncPass').value] = typed;
  }
  box.querySelector('.sync-msg').textContent = syncErr;
}

function bindSync() {
  const box = $('#syncBox');
  box.addEventListener('click', e => {
    const b = e.target.closest('button, a');
    if (!b) return;
    if (b.id === 'syncGoogle') googleAuth();
    else if (b.id === 'syncEmailBtn') { syncForm = true; syncErr = ''; renderSync(); $('#syncEmail').focus(); }
    else if (b.id === 'syncCancel') { syncForm = false; syncErr = ''; renderSync(); }
    else if (b.id === 'syncRegister') { if ($('#syncForm').reportValidity()) emailAuth(true); }
    else if (b.id === 'syncLogout') syncLogout();
    else if (b.id === 'syncForgot') { e.preventDefault(); api.openUrl && api.openUrl(`${SYNC.site}#account`); }
  });
  box.addEventListener('submit', e => { e.preventDefault(); emailAuth(false); });
  if (api.onAuthResult) api.onAuthResult(onAuthResult);
  // Back in view (phone unlocked, window shown): the stream may have died while asleep, reconnect.
  api.onWindowVisible(v => { if (v && account && (ANDROID || !es)) syncConnect(); });
  window.addEventListener('online', () => { if (account) { retryMs = 2000; syncConnect(); syncSchedule(); } });
}

/* ---------- "sync is off" banner: on launch, at most once a day, until signed in ---------- */
const NAG_EVERY = 20 * 3600 * 1000;
function maybeNag() {
  if (account || Date.now() - (Number(settings.syncNagAt) || 0) < NAG_EVERY) return;
  settings.syncNagAt = Date.now();
  persist();
  $('#syncBannerText').textContent = st('bannerText');
  $('#syncBannerGo').textContent = st('bannerGo');
  const el = $('#syncBanner');
  el.classList.remove('out');
  el.hidden = false;
}
function hideBanner() {
  const el = $('#syncBanner');
  if (!el || el.hidden) return;
  el.classList.add('out');
  setTimeout(() => { el.hidden = true; el.classList.remove('out'); }, 260);
}
function bindBanner() {
  $('#syncBannerX').addEventListener('click', hideBanner);
  $('#syncBannerGo').addEventListener('click', () => {
    hideBanner();
    $('.tab[data-view="settings"]').click();
    setTimeout(() => {
      const box = $('#syncBox');
      const page = $('#view-settings');
      if (page.scrollHeight > page.clientHeight) page.scrollTo({ top: box.offsetTop - 120, behavior: 'smooth' });
      else box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      box.classList.remove('flash');
      void box.offsetWidth;
      box.classList.add('flash');
    }, 420);
  });
}

/* ---------- hooks for app.js ---------- */
const syncSnapshot = () => ({ account, sent: syncSent, ...(account ? copiesToKeep() : {}) });

function syncInit(data) {
  const d = data.sync || {};
  if (d.account && d.account.uid && d.account.rt) account = d.account;
  if (settings.appsGone && typeof settings.appsGone === 'object') programsGone = { ...settings.appsGone };
  try { const c = JSON.parse(localStorage.getItem(PROGRAMS_CACHE)); if (account && c?.uid === account.uid) programSources = c.sources || {}; } catch { if (account && d.copies && typeof d.copies === 'object') programSources = d.copies; }
  if (d.sent && typeof d.sent === 'object') syncSent = { s: d.sent.s || {}, p: d.sent.p || {}, set: d.sent.set || '', sv: d.sent.sv || {} };
  bindSync();
  bindBanner();
  renderSync();
  if (account) syncConnect();
  // The timer must agree everywhere, whatever happened to the live stream: a dead stream is
  // reopened, and the timer (a few hundred bytes) is checked every 30 s and whenever the window
  // comes back. Old and new versions all read and write the same timer state.
  const watch = () => {
    if (!account || !syncLoaded || document.hidden) return;
    pollTimer();
    pollSettings();
  };
  setInterval(watch, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) watch(); });
  if (api.onWindowVisible) api.onWindowVisible(v => { if (v) watch(); });
  else setTimeout(maybeNag, ANDROID ? 2600 : 1500); // after the launch animation
  // a computer sends its program stats every few minutes, so the others see them without opening Stats here
  if (TRACKS()) {
    const push = async () => { if (account && syncLoaded) { await refreshPrograms(); syncApps(); } };
    setTimeout(push, 20000);
    setInterval(push, 5 * 60000);
  }
}
