'use strict';
const $ = id => document.getElementById(id);

let d = {};
let shownAt = 0;
let nagTimer = null;
let sinceTimer = null, offerExpiry = null;
let ctx = null;
const isBreak = () => d.next === 'break';

function since() {
  const s = Math.floor((Date.now() - shownAt) / 1000);
  if (s < 60) { $('since').textContent = ''; return; }
  const m = Math.floor(s / 60);
  $('since').textContent = d.lang === 'en' ? `${m} min ago` : `${m} мин назад`;
}

function chime() {
  if (!d.sound) return;
  try {
    ctx = ctx || new AudioContext();
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;
    const notes = isBreak() ? [880, 659.25, 523.25] : [659.25, 880, 1318.5];
    notes.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      const t0 = now + i * 0.18;
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(0.2, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.1);
      o.connect(g).connect(ctx.destination);
      o.start(t0);
      o.stop(t0 + 1.2);
    });
  } catch {}
}

function nudge() {
  const c = $('card');
  c.classList.remove('nudge');
  void c.offsetWidth;
  c.classList.add('nudge');
}

// Tells the host that this reminder is really on the screen: two frames later its text has been drawn
let seq = 0;
window.alive = () => { const n = seq; requestAnimationFrame(() => requestAnimationFrame(() => window.alertApi.alive(n))); };

window.showAlert = (data, n) => {
  d = data || {};
  seq = n || 0;
  document.documentElement.dataset.theme = d.theme || 'dark';
  if (/^#[0-9a-f]{6}$/i.test(d.accent || '')) document.documentElement.style.setProperty('--pick', d.accent);
  $('title').textContent = d.title || '';
  $('body').textContent = d.body || '';
  $('go').textContent = d.goLabel || 'OK';
  $('ok').textContent = d.noLabel || d.okLabel || '×';
  const offer = !!d.offerId;
  $('card').classList.toggle('offer', offer);
  $('card').classList.toggle('plan', offer && !!d.noLabel);
  $('icons').hidden = !offer;
  $('ok').hidden = offer && !d.noLabel; // an offer has one button, or two when "no" is an answer of its own
  $('set').title = d.setLabel || '';
  $('x').title = d.okLabel || '';
  $('dot').classList.toggle('break', isBreak());
  $('go').classList.toggle('break', isBreak());
  $('go').style.display = d.hideGo ? 'none' : '';
  $('since').textContent = '';
  const card = $('card');
  card.hidden = false;
  card.style.animation = 'none';
  void card.offsetWidth;
  card.style.animation = '';

  shownAt = Date.now();
  clearInterval(nagTimer);
  clearInterval(sinceTimer);
  clearTimeout(offerExpiry);
  chime();
  // Nag: repeat the sound and shake until the user reacts
  const every = Math.max(5, Number(d.repeatSec) || 15) * 1000;
  if (d.repeatSec !== 0) nagTimer = setInterval(() => { chime(); nudge(); }, every);
  if (d.offerId) offerExpiry = setTimeout(() => act('expire'), Number(d.autoHide) || 120000);
  sinceTimer = setInterval(since, 5000);
  window.alive();
};

window.hideAlert = () => {
  clearInterval(nagTimer);
  clearInterval(sinceTimer);
  clearTimeout(offerExpiry);
  $('card').hidden = true;
};

const act = choice => window.alertApi.act(d.offerId ? `offer:${d.offerId}:${choice}` : choice);
$('go').addEventListener('click', () => act('start'));
$('ok').addEventListener('click', () => act(d.noLabel ? 'no' : 'dismiss'));
$('x').addEventListener('click', () => act('dismiss'));
$('set').addEventListener('click', () => act('settings'));
window.alertApi.ready();
