import { people, events } from './sample-data.js';

const $ = (id) => document.getElementById(id);
const mins = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };

// Preview helper: ?time=14:05 pretends it is that time of day.
const fake = new URLSearchParams(location.search).get('time');
const nowDate = () => {
  const d = new Date();
  if (fake) { const m = mins(fake); d.setHours(Math.floor(m / 60), m % 60, 0, 0); }
  return d;
};

const fmt = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  const h12 = h % 12 || 12;
  return `${h12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};
const color = (e) => (people[e.who] || people.all).color;

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

function render() {
  const d = nowDate();
  const cur = d.getHours() * 60 + d.getMinutes();
  $('clock').textContent = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  $('date').textContent = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const allDay = events.filter((e) => e.allDay);
  const timed = events.filter((e) => !e.allDay).sort((a, b) => mins(a.start) - mins(b.start));

  const ad = $('allday');
  ad.hidden = allDay.length === 0;
  ad.replaceChildren(...allDay.map((e) => {
    const c = el('div', 'chip', e.title);
    c.style.setProperty('--c', color(e));
    return c;
  }));

  const nextIdx = timed.findIndex((e) => mins(e.start) > cur);
  const rows = timed.map((e, i) => {
    const over = mins(e.end) <= cur;
    const isNow = mins(e.start) <= cur && cur < mins(e.end);
    const isNext = i === nextIdx && !isNow;
    const row = el('div', 'event' + (over ? ' past' : '') + (isNow ? ' now' : '') + (isNext ? ' next' : ''));
    row.style.setProperty('--c', color(e));
    row.append(el('div', 'time', fmt(e.start)), el('div', 'bar'));
    const body = el('div');
    body.append(el('div', 'title', e.title));
    const meta = [people[e.who]?.name, e.place].filter(Boolean).join(' · ');
    if (meta) body.append(el('div', 'meta', meta));
    row.append(body, el('div', 'tag', isNow ? 'Now' : isNext ? 'Next' : ''));
    return row;
  });
  $('events').replaceChildren(...rows);
  $('empty').hidden = timed.some((e) => mins(e.end) > cur);

  // Keep the current/next event in view if the list overflows.
  $('events').querySelector('.now, .next')?.scrollIntoView({ block: 'nearest' });
}

render();
setInterval(render, 15_000); // refresh clock and now/next without reloading

// Keep the screen awake (best effort; needs a user gesture / HTTPS on some devices).
async function wake() { try { await navigator.wakeLock?.request('screen'); } catch {} }
wake();
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && wake());
