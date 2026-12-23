const EX = {
  bench: ['Barbell bench press', 4, '6–10', 120, 'Mid and lower chest, triceps', ['Pull shoulder blades back and down into the bench', 'Feet flat and driving into the floor', 'Lower to mid-chest under control, elbows about 45–60° from your body'], 'Do not bounce the bar off your chest. Use a spotter or safety pins.'],
  incline: ['Incline dumbbell press', 3, '8–12', 90, 'Upper chest', ['Set the bench to about 30°', 'Press up and slightly together', 'Lower until you feel a good stretch'], 'A steeper bench turns this into a shoulder press.'],
  fly: ['Dumbbell fly', 3, '10–15', 75, 'Chest stretch and squeeze', ['Keep a soft, fixed bend in the elbows', 'Open wide in an arc, like hugging a tree', 'Squeeze the chest to bring the weights back'], 'Go light. Stop the stretch before your shoulders complain.'],
  dip: ['Chest dip', 3, '6–12', 90, 'Lower chest, triceps', ['Lean your torso forward to work the chest', 'Lower until upper arms are about level', 'Use an assisted machine if you cannot do 6 yet'], 'Do not drop deep or fast; it strains the shoulders.'],
  pushup: ['Push-up', 3, 'max', 60, 'Chest, triceps, core', ['Hands just wider than shoulders', 'Body in one straight line', 'Chest nearly to the floor, then lock out'], 'Do not let your hips sag.'],
  curl: ['Barbell curl', 3, '8–12', 75, 'Biceps', ['Elbows pinned by your sides', 'Curl up, pause, lower over 2–3 seconds', 'Stand tall with glutes tight'], 'No swinging from the hips. Drop the weight if you have to.'],
  hammer: ['Hammer curl', 3, '10–12', 60, 'Biceps, brachialis, forearms', ['Palms face each other throughout', 'Keep wrists straight', 'Alternate arms or curl both'], 'Do not let the elbows drift forward.'],
  closegrip: ['Close-grip bench press', 3, '8–10', 90, 'Triceps, inner chest', ['Hands about shoulder width', 'Elbows tucked close to your ribs', 'Press to full lockout'], 'A very narrow grip hurts the wrists.'],
  pushdown: ['Rope pushdown', 3, '10–15', 60, 'Triceps', ['Elbows stay at your sides', 'Spread the rope apart at the bottom', 'Squeeze for one second'], 'Do not lean your body weight onto the cable.'],
  overhead: ['Overhead tricep extension', 3, '10–12', 60, 'Triceps long head', ['Upper arms point to the ceiling', 'Lower behind your head for a full stretch', 'Brace your abs so your back does not arch'], 'Start light and move slowly.']
};
const DAYS = { Chest: ['bench', 'incline', 'dip', 'fly', 'pushup'], Arms: ['closegrip', 'curl', 'overhead', 'hammer', 'pushdown'], Both: ['bench', 'incline', 'curl', 'pushdown', 'hammer', 'overhead'] };

const $ = s => document.querySelector(s);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nice = k => new Date(k + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

const KEY = 'gym-data';
const blank = { sets: {}, water: {}, weight: {}, measures: {}, awake: false, goal: 3000, tab: 'Chest' };
let data = { ...blank };
try { data = { ...blank, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { alert('Could not save. Phone storage may be full.'); } };
navigator.storage?.persist?.();

/* ---------- Training ---------- */
function renderTrain() {
  $('#days').replaceChildren(...Object.keys(DAYS).map(n => {
    const b = el('button', n); b.setAttribute('aria-pressed', n === data.tab);
    b.onclick = () => { data.tab = n; save(); renderTrain(); };
    return b;
  }));
  $('#exercises').replaceChildren(...DAYS[data.tab].map(exercise));
}

function exercise(id) {
  const [name, nSets, reps, rest, muscles, hints, warn] = EX[id];
  const today = day(), history = data.sets[id] ||= {};
  const done = () => (history[today] || []).filter(Boolean).length;
  const card = el('details', null, 'card');
  const sum = el('summary'), title = el('div'), count = el('span', `${done()}/${nSets}`, 'count');
  title.append(el('h3', name), el('small', `${nSets} × ${reps} · ${muscles}`));
  sum.append(title, count);
  const stage = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  stage.setAttribute('viewBox', '0 -12 240 192'); stage.setAttribute('class', 'stage'); stage.dataset.ex = id;
  stage.setAttribute('role', 'img'); stage.setAttribute('aria-label', name + ' animation');
  const ul = el('ul'); hints.forEach(h => ul.append(el('li', h)));
  card.append(sum, stage, ul, el('p', warn, 'warn'));

  const lastDay = Object.keys(history).filter(k => k < today && history[k].some(Boolean)).sort().pop();
  const last = lastDay ? history[lastDay].filter(Boolean) : [];
  if (last.length) {
    let tip = `Last (${nice(lastDay)}): ` + last.map(s => `${s.kg || 'BW'}×${s.reps}`).join(', ');
    const top = +reps.split('–')[1];
    if (top && last.length >= nSets && last.every(s => s.reps >= top)) tip += ' — go heavier today.';
    card.append(el('p', tip, 'muted'));
  }

  for (let i = 0; i < nSets; i++) {
    const row = el('div', null, 'set'), kg = el('input'), r = el('input'), tick = el('button', '✓');
    const logged = history[today]?.[i], prev = logged || last[i] || last[last.length - 1];
    Object.assign(kg, { type: 'number', inputMode: 'decimal', step: '0.5', min: '0', placeholder: 'kg', value: prev?.kg || '' });
    Object.assign(r, { type: 'number', inputMode: 'numeric', min: '1', placeholder: 'reps', value: prev?.reps || '' });
    kg.setAttribute('aria-label', `Set ${i + 1} weight in kg`); r.setAttribute('aria-label', `Set ${i + 1} reps`);
    tick.setAttribute('aria-pressed', !!logged); tick.setAttribute('aria-label', `Log set ${i + 1}`);
    tick.onclick = () => {
      const list = history[today] ||= [];
      if (list[i]) list[i] = null;
      else {
        if (!(+r.value > 0)) return r.focus();
        const set = { kg: +kg.value || 0, reps: +r.value }, old = best(id);
        list[i] = set;
        if (old && score(set) > score(old)) { row.classList.add('pb'); tick.textContent = '★'; }
        startRest(rest);
      }
      if (!list[i]) { row.classList.remove('pb'); tick.textContent = '✓'; }
      tick.setAttribute('aria-pressed', !!list[i]); count.textContent = `${done()}/${nSets}`; save();
    };
    row.append(el('span', i + 1), kg, r, tick);
    card.append(row);
  }
  return card;
}

// Only open cards animate. One rep: down, short pause, up.
function tick(now) {
  const p = (now % 2800) / 2800;
  const ease = x => (1 - Math.cos(Math.PI * x)) / 2;
  const t = p < .45 ? ease(p / .45) : p < .55 ? 1 : p < .95 ? 1 - ease((p - .55) / .4) : 0;
  document.querySelectorAll('details[open] .stage').forEach(s => { s.innerHTML = Anim[s.dataset.ex](t); });
  requestAnimationFrame(tick);
}

/* ---------- Rest timer ---------- */
let restEnd = 0, restTimer, ctx;
function startRest(sec) {
  restEnd = Date.now() + sec * 1000;
  try { ctx ||= new AudioContext(); ctx.resume(); } catch {}
  clearInterval(restTimer); restTimer = setInterval(showRest, 250); showRest();
}
function showRest() {
  const left = Math.ceil((restEnd - Date.now()) / 1000);
  $('#rest').hidden = left <= 0;
  if (left > 0) return $('#restLeft').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  clearInterval(restTimer);
  if (ctx) { const o = ctx.createOscillator(); o.frequency.value = 880; o.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + .3); }
}
$('#restAdd').onclick = () => { restEnd += 30000; showRest(); };
$('#restSkip').onclick = () => { clearInterval(restTimer); $('#rest').hidden = true; };

/* ---------- Progress ---------- */
const CHEST = ['bench', 'incline', 'fly', 'dip', 'pushup'], ARMS = ['closegrip', 'curl', 'hammer', 'pushdown', 'overhead'];
// Estimated one-rep max (Epley). Bodyweight sets rank by reps, below any weighted set.
const score = s => s.kg ? 1000 + s.kg * (1 + s.reps / 30) : s.reps;
const topSet = list => list.filter(Boolean).reduce((a, b) => !a || score(b) > score(a) ? b : a, null);
const best = id => topSet(Object.values(data.sets[id] || {}).flat());
const label = s => s.kg ? `${s.kg} kg × ${s.reps}` : `${s.reps} reps`;
const trainedOn = (ids, key) => ids.some(id => data.sets[id]?.[key]?.some(Boolean));

function lineChart(svg, keys, vals) {
  svg.style.display = keys.length ? '' : 'none';
  if (!keys.length) return svg.innerHTML = '';
  const times = keys.map(k => Date.parse(k)), span = times.at(-1) - times[0];
  const lo = Math.min(...vals) - 1, hi = Math.max(...vals) + 1;
  const pts = vals.map((v, i) => [span ? 34 + 276 * (times[i] - times[0]) / span : 172, 140 - 125 * (v - lo) / (hi - lo)]);
  svg.innerHTML = `<polyline points="${pts.join(' ')}" fill="none" stroke="#FF5A1F" stroke-width="2.5"/>` +
    pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#E8F0F9"/>`).join('') +
    `<text x="0" y="18">${hi.toFixed(0)}</text><text x="0" y="143">${lo.toFixed(0)}</text><text x="34" y="157">${nice(keys[0])}</text><text x="310" y="157" text-anchor="end">${nice(keys.at(-1))}</text>`;
}

const monday = d => { const m = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12); m.setDate(m.getDate() - (m.getDay() + 6) % 7); return m; };
function weekCount(start, ids) {
  let n = 0;
  for (let i = 0; i < 7; i++) { const d = new Date(start); d.setDate(d.getDate() + i); if (trainedOn(ids, day(d))) n++; }
  return n;
}
let month = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
function renderCalendar() {
  const week = monday(new Date()), c = weekCount(week, CHEST), a = weekCount(week, ARMS);
  const met = w => weekCount(w, CHEST) >= 2 && weekCount(w, ARMS) >= 2;
  // The current week only adds to the streak once met; an unfinished week does not break it.
  let streak = met(week) ? 1 : 0;
  for (const w = new Date(week); ;) { w.setDate(w.getDate() - 7); if (!met(w)) break; streak++; }
  $('#streak').textContent = `This week: chest ${c}/2, arms ${a}/2. Streak: ${streak} week${streak === 1 ? '' : 's'}.`;

  $('#calTitle').textContent = month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  const cells = [...'MTWTFSS'].map(d => el('span', d, 'dow'));
  for (let i = (month.getDay() + 6) % 7; i > 0; i--) cells.push(el('span'));
  const last = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  for (let n = 1; n <= last; n++) {
    const key = day(new Date(month.getFullYear(), month.getMonth(), n));
    const tags = (trainedOn(CHEST, key) ? 'C' : '') + (trainedOn(ARMS, key) ? 'A' : '');
    const cell = el('div', n, (tags ? 'done ' : '') + (key === day() ? 'now' : ''));
    cell.append(el('small', tags));
    cells.push(cell);
  }
  $('#cal').replaceChildren(...cells);
}
$('#calPrev').onclick = () => { month.setMonth(month.getMonth() - 1); renderCalendar(); };
$('#calNext').onclick = () => { month.setMonth(month.getMonth() + 1); renderCalendar(); };

function renderStrength() {
  const id = $('#chartEx').value, history = data.sets[id] || {};
  const keys = Object.keys(history).filter(k => history[k].some(Boolean)).sort();
  const tops = keys.map(k => topSet(history[k]));
  const weighted = tops.some(s => s.kg);
  const shown = keys.filter((k, i) => !weighted || tops[i].kg);
  lineChart($('#strengthChart'), shown, shown.map(k => { const s = topSet(history[k]); return weighted ? s.kg * (1 + s.reps / 30) : s.reps; }));
  $('#strengthNote').textContent = !shown.length ? 'Log a set to start this graph.' : weighted ? 'Estimated one-rep max in kg, best set each day.' : 'Most reps in a set each day.';
}
$('#chartEx').append(...Object.entries(EX).map(([id, e]) => new Option(e[0], id)));
$('#chartEx').onchange = renderStrength;

function renderProgress() {
  renderCalendar();
  const rows = Object.keys(EX).map(id => [id, best(id)]).filter(x => x[1]);
  $('#bests').replaceChildren(...rows.map(([id, s]) => { const li = el('li'); li.append(el('span', EX[id][0]), el('b', label(s))); return li; }));
  if (!rows.length) $('#bests').append(el('li', 'No sets logged yet.'));
  renderStrength();
}

/* ---------- Measurements ---------- */
function renderMeasures() {
  const keys = Object.keys(data.measures).sort();
  for (const [part, name] of [['chest', 'Chest'], ['arm', 'Arm']]) {
    const has = keys.filter(k => data.measures[k][part]), vals = has.map(k => data.measures[k][part]);
    lineChart($(`#${part}Chart`), has, vals);
    const diff = vals.length > 1 ? vals.at(-1) - vals[0] : null;
    $(`#${part}Summary`).textContent = !vals.length ? '' : `${name} ${vals.at(-1).toFixed(1)} cm` + (diff == null ? '' : `, ${diff >= 0 ? '+' : ''}${diff.toFixed(1)} cm since ${nice(has[0])}`);
  }
  $('#measureList').replaceChildren(...keys.slice(-6).reverse().map(k => {
    const li = el('li'), del = el('button', '✕'), m = data.measures[k];
    del.setAttribute('aria-label', 'Delete measurements for ' + nice(k));
    del.onclick = () => { if (confirm(`Delete ${nice(k)}?`)) { delete data.measures[k]; save(); renderMeasures(); } };
    li.append(el('span', nice(k)), el('b', [m.chest && `Chest ${m.chest}`, m.arm && `Arm ${m.arm}`].filter(Boolean).join(' · ')), del);
    return li;
  }));
}
$('#measureForm').onsubmit = e => {
  e.preventDefault();
  const m = {};
  if ($('#mChest').value) m.chest = +$('#mChest').value;
  if ($('#mArm').value) m.arm = +$('#mArm').value;
  if (!m.chest && !m.arm) return;
  data.measures[day()] = { ...data.measures[day()], ...m };
  save(); e.target.reset(); document.activeElement.blur(); renderMeasures();
};

/* ---------- Keep screen on ---------- */
let lock;
async function applyAwake() {
  const b = $('#awake');
  b.setAttribute('aria-pressed', data.awake);
  b.textContent = `Keep screen on: ${data.awake ? 'on' : 'off'}`;
  if (!('wakeLock' in navigator)) { b.textContent = 'Keep screen on: not supported here'; b.disabled = true; return; }
  try {
    if (data.awake && !document.hidden && (!lock || lock.released)) lock = await navigator.wakeLock.request('screen');
    if (!data.awake) { await lock?.release(); lock = null; }
  } catch { b.textContent = 'Keep screen on: blocked (check Low Power Mode)'; }
}
$('#awake').onclick = () => { data.awake = !data.awake; save(); applyAwake(); };
document.addEventListener('visibilitychange', applyAwake);

/* ---------- Water ---------- */
function renderWater() {
  const total = (data.water[day()] || []).reduce((a, b) => a + b, 0);
  $('#ringFill').style.strokeDashoffset = 326.73 * (1 - Math.min(total / data.goal, 1));
  $('#ringFill').style.visibility = total ? 'visible' : 'hidden';
  $('#ringText').textContent = `${total} ml`;
  $('#ringGoal').textContent = total >= data.goal ? 'Goal reached' : `of ${data.goal} ml`;
  $('#waterGoal').value = data.goal;
  $('#waterWeek').replaceChildren(...[6, 5, 4, 3, 2, 1, 0].map(n => {
    const d = new Date(); d.setDate(d.getDate() - n);
    const sum = (data.water[day(d)] || []).reduce((a, b) => a + b, 0);
    const col = el('div'), bar = el('i', null, sum >= data.goal ? 'hit' : '');
    bar.style.height = `${Math.min(sum / data.goal, 1) * 75}%`;
    col.append(el('span', sum ? (sum / 1000).toFixed(1) : ''), bar, el('span', d.toLocaleDateString('en-GB', { weekday: 'narrow' })));
    return col;
  }));
}
document.querySelectorAll('[data-ml]').forEach(b => b.onclick = () => { (data.water[day()] ||= []).push(+b.dataset.ml); save(); renderWater(); });
$('#waterUndo').onclick = () => { data.water[day()]?.pop(); save(); renderWater(); };
$('#waterGoal').onchange = e => { data.goal = Math.min(Math.max(+e.target.value || 3000, 500), 8000); save(); renderWater(); };

/* ---------- Weight ---------- */
function renderWeight() {
  const keys = Object.keys(data.weight).sort();
  const chart = $('#weightChart'), sum = $('#weightSummary');
  $('#weightList').replaceChildren(...keys.slice(-10).reverse().map(k => {
    const li = el('li'), del = el('button', '✕');
    del.setAttribute('aria-label', 'Delete entry for ' + nice(k));
    del.onclick = () => { if (confirm(`Delete ${nice(k)}?`)) { delete data.weight[k]; save(); renderWeight(); } };
    li.append(el('span', nice(k)), el('b', `${data.weight[k].toFixed(1)} kg`), del);
    return li;
  }));
  lineChart(chart, keys, keys.map(k => data.weight[k]));
  if (!keys.length) { sum.textContent = 'No entries yet. Weigh in first thing, a few times a week.'; return; }
  const vals = keys.map(k => data.weight[k]), span = Date.parse(keys.at(-1)) - Date.parse(keys[0]);

  let text = `Now ${vals.at(-1).toFixed(1)} kg`;
  if (keys.length > 1) text += `, ${(vals.at(-1) - vals[0] >= 0 ? '+' : '')}${(vals.at(-1) - vals[0]).toFixed(1)} kg since ${nice(keys[0])}`;
  const days = span / 864e5;
  if (days >= 14) {
    const pct = (vals.at(-1) - vals[0]) / vals[0] / (days / 7) * 100;
    text += pct < .25 ? '. Slow gain: try eating 200–300 kcal more a day.' : pct > .5 ? '. Gaining fast: trim a few calories to limit fat.' : '. On track for a lean bulk.';
  }
  sum.textContent = text;
}
$('#weightForm').onsubmit = e => {
  e.preventDefault();
  data.weight[$('#weightDate').value] = +$('#weightKg').value;
  save(); $('#weightKg').value = ''; document.activeElement.blur(); renderWeight();
};

/* ---------- Music ---------- */
const audio = $('#audio');
let tracks = [], current = -1, url, shuffle = false;
const dbReady = new Promise((ok, no) => {
  const q = indexedDB.open('gym-music', 1);
  q.onupgradeneeded = () => q.result.createObjectStore('tracks', { keyPath: 'id', autoIncrement: true });
  q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error);
});
const store = async (mode, fn) => {
  const db = await dbReady;
  return new Promise((ok, no) => {
    const tx = db.transaction('tracks', mode), req = fn(tx.objectStore('tracks'));
    tx.oncomplete = () => ok(req?.result); tx.onerror = tx.onabort = () => no(tx.error);
  });
};

async function loadTracks() {
  const playing = tracks[current]?.id;
  tracks = await store('readonly', s => s.getAll());
  current = tracks.findIndex(t => t.id === playing);
  renderTracks();
}
function renderTracks() {
  $('#tracks').replaceChildren(...tracks.map((t, i) => {
    const li = el('li', null, i === current ? 'on' : ''), name = el('button', t.name, 'name'), del = el('button', '✕');
    name.onclick = () => playTrack(i);
    del.setAttribute('aria-label', 'Remove ' + t.name);
    del.onclick = async () => {
      if (!confirm(`Remove "${t.name}" from this app?`)) return;
      if (i === current) { audio.pause(); audio.removeAttribute('src'); current = -1; $('#trackName').textContent = 'No track'; }
      await store('readwrite', s => s.delete(t.id)); loadTracks();
    };
    li.append(name, del);
    return li;
  }));
}
function playTrack(i) {
  if (!tracks.length) return;
  current = (i + tracks.length) % tracks.length;
  if (url) URL.revokeObjectURL(url);
  url = URL.createObjectURL(tracks[current].blob);
  audio.src = url; audio.play().catch(() => {});
  $('#trackName').textContent = tracks[current].name;
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: tracks[current].name, artist: 'Gym' });
  renderTracks();
}
const step = dir => {
  if (shuffle && tracks.length > 1) {
    let n; do n = Math.floor(Math.random() * tracks.length); while (n === current);
    playTrack(n);
  } else playTrack(current < 0 ? 0 : current + dir);
};
$('#files').onchange = async e => {
  try {
    for (const f of e.target.files) await store('readwrite', s => s.add({ name: f.name.replace(/\.[^.]+$/, ''), blob: f }));
  } catch { alert('Could not store that file. Phone storage may be full.'); }
  e.target.value = ''; loadTracks();
};
$('#play').onclick = () => current < 0 ? step(1) : audio.paused ? audio.play() : audio.pause();
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);
$('#shuffle').onclick = e => { shuffle = !shuffle; e.target.setAttribute('aria-pressed', shuffle); };
const clock = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00';
audio.onplay = audio.onpause = () => { $('#play').textContent = audio.paused ? '▶︎' : '⏸︎'; $('#play').setAttribute('aria-label', audio.paused ? 'Play' : 'Pause'); };
audio.onended = () => step(1);
audio.ontimeupdate = audio.onloadedmetadata = () => {
  $('#tNow').textContent = clock(audio.currentTime); $('#tEnd').textContent = clock(audio.duration);
  $('#seek').value = audio.duration ? audio.currentTime / audio.duration * 1000 : 0;
};
$('#seek').oninput = e => { if (isFinite(audio.duration)) audio.currentTime = e.target.value / 1000 * audio.duration; };
if ('mediaSession' in navigator) {
  navigator.mediaSession.setActionHandler('play', () => audio.play());
  navigator.mediaSession.setActionHandler('pause', () => audio.pause());
  navigator.mediaSession.setActionHandler('previoustrack', () => step(-1));
  navigator.mediaSession.setActionHandler('nexttrack', () => step(1));
}

/* ---------- Backup ---------- */
$('#export').onclick = () => {
  const a = el('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
  a.download = `gym-backup-${day()}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('#import').onchange = async e => {
  try {
    const d = JSON.parse(await e.target.files[0].text());
    const obj = v => v && typeof v === 'object';
    if (!obj(d.sets) || !obj(d.water) || !obj(d.weight)) throw 0;
    if (!Object.entries(d.weight).every(([k, v]) => /^\d{4}-\d\d-\d\d$/.test(k) && typeof v === 'number')) throw 0;
    if (!confirm('Replace your current logs with this backup?')) return;
    if (d.measures && !Object.entries(d.measures).every(([k, m]) => /^\d{4}-\d\d-\d\d$/.test(k) && obj(m) && Object.values(m).every(v => typeof v === 'number'))) throw 0;
    data = { ...blank, measures: {}, ...d }; if (!DAYS[data.tab]) data.tab = 'Chest';
    data.goal = +data.goal || 3000; save(); renderAll();
  } catch { alert('That is not a Gym backup file.'); }
  finally { e.target.value = ''; }
};

/* ---------- Start ---------- */
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelectorAll('main section').forEach(s => s.hidden = s.id !== b.dataset.tab);
  document.querySelectorAll('nav button').forEach(x => x.setAttribute('aria-current', x === b));
  if (b.dataset.tab === 'progress') renderProgress();
  scrollTo(0, 0);
});
let shownDay;
function renderAll() {
  shownDay = day();
  $('#today').textContent = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  $('#weightDate').value = shownDay; $('#weightDate').max = shownDay;
  renderTrain(); renderProgress(); renderWater(); renderWeight(); renderMeasures(); applyAwake();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && day() !== shownDay) renderAll(); });
renderAll();
loadTracks().catch(() => {});
requestAnimationFrame(tick);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
