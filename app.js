const EX = {
  bench: ['Barbell bench press', 4, '6–10', 120, 'Mid and lower chest, triceps', ['Pull shoulder blades back and down into the bench', 'Feet flat and driving into the floor', 'Lower to mid-chest under control, elbows about 45–60° from your body'], 'Do not bounce the bar off your chest. Use a spotter or safety pins.'],
  incline: ['Incline dumbbell press', 3, '8–12', 90, 'Upper chest', ['Set the bench to about 30°', 'Press up and slightly together', 'Lower until you feel a good stretch'], 'A steeper bench turns this into a shoulder press.'],
  fly: ['Dumbbell fly', 3, '10–15', 75, 'Chest stretch and squeeze', ['Keep a soft, fixed bend in the elbows', 'Open wide in an arc, like hugging a tree', 'Squeeze the chest to bring the weights back'], 'Go light. Stop the stretch before your shoulders complain.'],
  dip: ['Chest dip', 3, '6–12', 90, 'Lower chest, triceps', ['Lean your torso forward to work the chest', 'Lower until upper arms are about level', 'Use an assisted machine if you cannot do 6 yet'], 'Do not drop deep or fast; it strains the shoulders.'],
  pushup: ['Push-up', 3, 'max', 60, 'Chest, triceps, core', ['Hands just wider than shoulders', 'Body in one straight line', 'Chest nearly to the floor, then lock out'], 'Do not let your hips sag.'],
  curl: ['Dumbbell curl', 3, '8–12', 75, 'Biceps, weight is per arm', ['Elbows pinned by your sides, palms turning up', 'Curl up, pause, lower over 2–3 seconds', 'Stand tall with glutes tight'], 'No swinging from the hips. Drop the weight if you have to.'],
  hammer: ['Hammer curl', 3, '10–12', 60, 'Biceps, brachialis, forearms', ['Palms face each other throughout', 'Keep wrists straight', 'Alternate arms or curl both'], 'Do not let the elbows drift forward.'],
  closegrip: ['Close-grip bench press', 3, '8–10', 90, 'Triceps, inner chest', ['Hands about shoulder width', 'Elbows tucked close to your ribs', 'Press to full lockout'], 'A very narrow grip hurts the wrists.'],
  pushdown: ['Rope pushdown', 3, '10–15', 60, 'Triceps', ['Elbows stay at your sides', 'Spread the rope apart at the bottom', 'Squeeze for one second'], 'Do not lean your body weight onto the cable.'],
  overhead: ['Overhead tricep extension', 3, '10–12', 60, 'Triceps long head', ['Upper arms point to the ceiling', 'Lower behind your head for a full stretch', 'Brace your abs so your back does not arch'], 'Start light and move slowly.']
};
Object.assign(EX, {
  pullup: ['Pull-up', 4, '5–10', 120, 'Back width, biceps', ['Start from a full hang', 'Drive elbows down to your ribs', 'Chin over the bar, then lower slowly'], 'Cannot do 5 yet? Use an assisted machine or a band.'],
  row: ['Bent-over barbell row', 4, '6–10', 120, 'Mid back, rear shoulders', ['Hinge at the hips with a flat back', 'Pull the bar to your lower ribs', 'Squeeze the shoulder blades together'], 'Do not jerk the weight up with your lower back.'],
  pulldown: ['Lat pulldown', 3, '8–12', 90, 'Lats', ['Chest up, slight lean back', 'Pull the bar to your upper chest', 'Let the arms straighten fully'], 'Never pull the bar behind your neck.'],
  cablerow: ['Seated cable row', 3, '10–12', 90, 'Mid back', ['Sit tall with soft knees', 'Pull to your stomach, elbows close', 'Pause, then reach forward under control'], 'Do not rock your torso back and forth.'],
  ohp: ['Overhead press', 4, '6–10', 120, 'Shoulders, triceps', ['Brace abs and glutes', 'Press in a straight line over your head', 'Move your head through once the bar passes'], 'Do not arch your lower back.'],
  lateral: ['Lateral raise', 3, '12–15', 60, 'Side shoulders', ['Slight bend in the elbows', 'Raise to shoulder height', 'Lower slowly'], 'Go light. Swinging takes the work away.'],
  squat: ['Back squat', 4, '6–10', 150, 'Quads, glutes', ['Bar on your upper back, feet shoulder width', 'Sit down between your heels', 'Knees follow your toes'], 'Set the safety bars. Keep your back flat.'],
  rdl: ['Romanian deadlift', 3, '8–10', 120, 'Hamstrings, glutes', ['Soft knees, push your hips back', 'Bar slides close to your legs', 'Stop when you feel a hamstring stretch'], 'Never round your back.'],
  lunge: ['Dumbbell split squat', 3, '8–12', 90, 'Legs, each side', ['Long stride, torso upright', 'Drop the back knee towards the floor', 'Push through the front heel'], 'Keep the front heel down.'],
  calf: ['Calf raise', 3, '12–20', 60, 'Calves', ['Full stretch at the bottom', 'Rise as high as you can', 'Pause at the top'], 'Do not bounce.'],
  crunch: ['Crunch', 3, '12–20', 45, 'Abs', ['Lower back stays on the floor', 'Curl ribs towards hips', 'Breathe out on the way up'], 'Do not pull on your neck.'],
  plank: ['Plank', 3, '30–60', 45, 'Core, seconds held', ['Elbows under shoulders', 'Straight line from head to heels', 'Squeeze glutes and abs'], 'Stop when your hips start to sag.', 'secs'],
  legraise: ['Hanging leg raise', 3, '8–15', 60, 'Lower abs, grip', ['Hang still first', 'Raise legs by tilting your pelvis up', 'Lower slowly'], 'No swinging. Bend your knees to make it easier.']
});
// Weekly programme, keyed by weekday (0 = Sunday). Entries are an exercise id, or [id, sets, reps, rest seconds].
const PROGRAMME = {
  1: { name: 'Upper strength', items: [['bench', 5, '4–6', 180], ['row', 5, '4–6', 180], ['ohp', 4, '5–8', 150], ['pullup', 3, '5–8', 120], ['closegrip', 3, '6–8', 120]] },
  2: { name: 'Legs and abs', items: ['squat', 'rdl', 'lunge', 'calf', 'legraise', 'plank'] },
  4: { name: 'Chest and back size', items: ['incline', 'pulldown', 'dip', 'cablerow', 'fly', 'curl'] },
  5: { name: 'Shoulders and arms', items: ['lateral', ['ohp', 3, '8–12', 90], 'curl', 'overhead', 'hammer', 'pushdown', 'crunch'] }
};
const DAYS = { Today: null, Chest: ['bench', 'incline', 'dip', 'fly', 'pushup'], Arms: ['closegrip', 'curl', 'overhead', 'hammer', 'pushdown'], Back: ['pullup', 'row', 'pulldown', 'cablerow'], Shoulders: ['ohp', 'lateral'], Legs: ['squat', 'rdl', 'lunge', 'calf'], Abs: ['crunch', 'legraise', 'plank'] };

const $ = s => document.querySelector(s);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nice = k => new Date(k + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

const KEY = 'gym-data';
const blank = { sets: {}, water: {}, weight: {}, measures: {}, awake: false, goal: 3000, tab: 'Today', start: '' };
let data = { ...blank };
try { data = { ...blank, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { alert('Could not save. Phone storage may be full.'); } };
navigator.storage?.persist?.();

/* ---------- Training ---------- */
function renderTrain() {
  if (!(data.tab in DAYS)) data.tab = 'Today';
  $('#days').replaceChildren(...Object.keys(DAYS).map(n => {
    const b = el('button', n); b.setAttribute('aria-pressed', n === data.tab);
    b.onclick = () => { data.tab = n; save(); renderTrain(); };
    return b;
  }));
  let items = DAYS[data.tab], intro = [];
  if (data.tab === 'Today') {
    const session = PROGRAMME[new Date().getDay()];
    items = session?.items || [];
    const note = el('div', null, 'card');
    note.append(el('h3', session ? session.name : 'Rest day'), el('p', session ? 'Today in your programme. Warm up for 5 minutes and do 2 light sets first.' : 'Muscle grows while you recover. Eat well, walk and sleep. Pick a body part above if you want to train anyway.', 'muted'));
    intro = [note];
  }
  $('#exercises').replaceChildren(...intro, ...items.map(x => exercise(...[].concat(x))));
}

// Starting weights in kg, used until a set has been logged. Reps start at the bottom of each range.
const PER_ARM = ['curl', 'hammer', 'incline', 'fly', 'lateral', 'lunge'];
const START_KG = { bench: 50, curl: 12, hammer: 12 };

function exercise(id, setsToday, repsToday, restToday) {
  const [name, baseSets, baseReps, baseRest, muscles, hints, warn, unit = 'reps'] = EX[id];
  const nSets = setsToday || baseSets, reps = repsToday || baseReps, rest = restToday || baseRest;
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
    Object.assign(kg, { type: 'number', inputMode: 'decimal', step: '0.5', min: '0', placeholder: PER_ARM.includes(id) ? 'kg/arm' : 'kg', value: prev ? prev.kg || '' : START_KG[id] || '' });
    Object.assign(r, { type: 'number', inputMode: 'numeric', min: '1', placeholder: unit, value: prev?.reps || parseInt(reps) || '' });
    kg.setAttribute('aria-label', `Set ${i + 1} weight in kg${PER_ARM.includes(id) ? ' per arm' : ''}`); r.setAttribute('aria-label', `Set ${i + 1} ${unit}`);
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
  if ($('#audio').paused) try { ctx ||= new AudioContext(); ctx.resume(); } catch {}
  clearInterval(restTimer); restTimer = setInterval(showRest, 250); showRest();
}
function showRest() {
  const left = Math.ceil((restEnd - Date.now()) / 1000);
  $('#rest').hidden = left <= 0;
  if (left > 0) return $('#restLeft').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  clearInterval(restTimer);
  if (ctx && $('#audio').paused) { const o = ctx.createOscillator(); o.frequency.value = 880; o.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + .3); }
}
$('#restAdd').onclick = () => { restEnd += 30000; showRest(); };
$('#restSkip').onclick = () => { clearInterval(restTimer); $('#rest').hidden = true; };

/* ---------- Progress ---------- */
const CHEST = ['bench', 'incline', 'fly', 'dip', 'pushup'], ARMS = ['closegrip', 'curl', 'hammer', 'pushdown', 'overhead'];
// Estimated one-rep max (Epley). Bodyweight sets rank by reps, below any weighted set.
const score = s => s.kg ? 1000 + s.kg * (1 + s.reps / 30) : s.reps;
const topSet = list => list.filter(Boolean).reduce((a, b) => !a || score(b) > score(a) ? b : a, null);
const best = id => topSet(Object.values(data.sets[id] || {}).flat());
const label = (s, unit = 'reps') => s.kg ? `${s.kg} kg × ${s.reps}` : `${s.reps} ${unit}`;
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
    const cell = el('div', n, (trainedOn(Object.keys(EX), key) ? 'done ' : '') + (key === day() ? 'now' : ''));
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
  $('#bests').replaceChildren(...rows.map(([id, s]) => { const li = el('li'); li.append(el('span', EX[id][0]), el('b', label(s, EX[id][7]))); return li; }));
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
// Tells iOS this is music, so it carries on when the screen locks or the silent switch is on.
if (navigator.audioSession) navigator.audioSession.type = 'playback';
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
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: tracks[current].name, artist: 'Gym', artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] });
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
  navigator.mediaSession.setActionHandler('seekto', e => { audio.currentTime = e.seekTime; });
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
    data = { ...blank, measures: {}, ...d }; 
    data.goal = +data.goal || 3000; save(); renderAll();
  } catch { alert('That is not a Gym backup file.'); }
  finally { e.target.value = ''; }
};

/* ---------- Plan ---------- */
const MENU = {
  Monday: ['Porridge (80 g oats, 300 ml milk), banana, scoop of whey', 'Chicken breast (150 g), rice (100 g dry), vegetables, olive oil', 'Greek yoghurt (250 g), berries, handful of nuts', 'Lean beef bolognese (150 g mince), pasta (100 g dry), salad', 'Cottage cheese (200 g)'],
  Tuesday: ['3 eggs, 2 slices wholegrain toast, fruit', 'Tuna and bean salad, 2 wholemeal pittas', 'Protein shake with milk, banana, peanut butter', 'Salmon fillet, potatoes (350 g), green vegetables', 'Greek yoghurt (200 g)'],
  Wednesday: ['Overnight oats with yoghurt, milk, seeds and berries', 'Turkey and avocado wrap (2 wraps), fruit', 'Cottage cheese on rice cakes', 'Chicken stir-fry with noodles and vegetables', 'Glass of milk (400 ml)'],
  Thursday: ['Porridge, banana, scoop of whey', 'Jacket potato, tuna, sweetcorn, salad', '2 boiled eggs, fruit, nuts', 'Lean pork or tofu, rice, mixed vegetables', 'Cottage cheese (200 g)'],
  Friday: ['Scrambled eggs, smoked salmon, toast', 'Chicken pasta salad', 'Protein shake, banana', 'Turkey chilli with beans, rice', 'Greek yoghurt (200 g)'],
  Saturday: ['Protein pancakes, yoghurt, berries', 'Beef or bean burger in a bun, salad', 'Hummus, pittas, carrot sticks', 'Prawn or chickpea curry, rice', 'Glass of milk (400 ml)'],
  Sunday: ['Eggs, beans, mushrooms, toast', 'Roast chicken (180 g), potatoes, vegetables', 'Greek yoghurt, granola', 'Lentil soup, 2 cheese and ham sandwiches', 'Cottage cheese (200 g)']
};
const MEALS = ['Breakfast', 'Lunch', 'Snack', 'Dinner', 'Before bed'];
const phase = w => w <= 2 ? 'Learn the lifts. Choose weights that leave 3 reps in the tank.' : w <= 6 ? 'Build. Add weight or reps every week, leaving 1–2 reps in the tank.' : w === 7 ? 'Push. Take the last set of each exercise close to your limit, with safeties or a spotter.' : 'Easy week. Do half the sets, then note your new bests.';
function renderPlan() {
  const week = data.start ? Math.floor(Math.round((Date.parse(day()) - Date.parse(data.start)) / 864e5) / 7) + 1 : 0;
  $('#planWeek').textContent = !week ? 'Eight weeks, four sessions a week, built for upper body strength and size.' : week > 8 ? 'Programme complete. Restart it using your new bests.' : `Week ${week} of 8. ${phase(week)}`;
  $('#planStart').textContent = week ? 'Restart from today' : 'Start today';
  $('#planDays').replaceChildren(...[1, 2, 3, 4, 5, 6, 0].map(n => {
    const s = PROGRAMME[n], d = el('details'), sum = el('summary');
    sum.append(el('span', ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][n]), el('b', s ? s.name : 'Rest'));
    d.append(sum);
    if (s) {
      const ul = el('ul');
      s.items.forEach(x => { const [id, sets, reps] = [].concat(x); ul.append(el('li', `${EX[id][0]}: ${sets || EX[id][1]} × ${reps || EX[id][2]}`)); });
      d.append(ul);
    } else sum.style.opacity = .6;
    return d;
  }));

  const keys = Object.keys(data.weight).sort(), kg = data.weight[keys.at(-1)];
  const water = kg && Math.round((kg * 35 + 500) / 250) * 250;
  $('#targets').textContent = kg ? `For ${kg} kg: about ${Math.round((kg * 33 + 300) / 50) * 50} kcal, ${Math.round(kg * 1.8)} g protein and ${water} ml water a day.` : 'Log your bodyweight in the Body tab to get your calorie, protein and water targets.';
  $('#useWater').hidden = !kg;
  $('#useWater').textContent = `Use ${water} ml as my water goal`;
  $('#useWater').onclick = () => { data.goal = water; save(); renderWater(); $('#useWater').textContent = 'Water goal set'; };

  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long' });
  $('#menu').replaceChildren(...Object.entries(MENU).map(([name, meals]) => {
    const d = el('details'), sum = el('summary'), ul = el('ul');
    d.open = name === today;
    sum.append(el('b', name));
    meals.forEach((m, i) => ul.append(el('li', `${MEALS[i]}: ${m}`)));
    d.append(sum, ul);
    return d;
  }));
}
$('#planStart').onclick = () => { if (data.start && !confirm('Restart the programme from week 1?')) return; data.start = day(); save(); renderPlan(); };

/* ---------- Start ---------- */
// iOS Safari ignores user-scalable=no, so block the pinch gesture too.
['gesturestart', 'gesturechange'].forEach(t => document.addEventListener(t, e => e.preventDefault()));
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelectorAll('main section').forEach(s => s.hidden = s.id !== b.dataset.tab);
  document.querySelectorAll('nav button').forEach(x => x.setAttribute('aria-current', x === b));
  if (b.dataset.tab === 'progress') renderProgress();
  if (b.dataset.tab === 'plan') renderPlan();
  if (b.dataset.tab === 'train') renderTrain();
  scrollTo(0, 0);
});
let shownDay;
function renderAll() {
  shownDay = day();
  $('#today').textContent = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  $('#weightDate').value = shownDay; $('#weightDate').max = shownDay;
  renderTrain(); renderPlan(); renderProgress(); renderWater(); renderWeight(); renderMeasures(); applyAwake();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && day() !== shownDay) renderAll(); });
renderAll();
loadTracks().catch(() => {});
requestAnimationFrame(tick);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
