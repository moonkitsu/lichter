(() => {
  const YEAR = 2026;
  const KEY = 'lichter-' + YEAR;
  const ORDER = [7, 19, 2, 13, 22, 5, 16, 10, 1, 24, 11, 20, 4, 14, 8, 23, 17, 3, 12, 21, 6, 15, 9, 18];
  // Kerzenfarben nach den Vorbildern: warm oben, kühl unten
  const PALETTE = [
    ['#ffd29c', '#ff8fa3', '#7d6bff', '#ff9fb4'],
    ['#fff0b8', '#ffa36c', '#e2507f', '#ffb27a'],
    ['#b8f0ff', '#c3b1ff', '#ff9ecd', '#c7b6ff'],
    ['#ffe1f0', '#ff8fc4', '#5f6bff', '#ff9fd0'],
    ['#ffe3a8', '#ffb3c6', '#8f7bff', '#ffc2a8'],
    ['#c9fff1', '#8fd3ff', '#8c7dff', '#9fdcff'],
  ];

  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const testMode = params.has('test');

  let state = load();
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch { return fresh(); }
  }
  function fresh() { return { opened: {}, done: {}, notes: {}, testDay: null }; }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  // 0 = vor dem Advent, 1–24 = Tag, 25 = danach
  function realDay() {
    const d = new Date();
    if (d.getFullYear() > YEAR) return 25;
    if (d.getFullYear() < YEAR || d.getMonth() < 11) return 0;
    return Math.min(d.getDate(), 25);
  }
  function today() {
    return testMode && state.testDay !== null ? state.testDay : realDay();
  }

  const WD = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  // Ein Satz pro Wochentag, damit der Morgen nach dem Tag klingt
  const MOOD = {
    1: 'Montag. Langsam anfangen ist erlaubt.',
    2: 'Dienstag. Der Tag, an dem nie etwas Dramatisches passiert.',
    3: 'Mittwoch. Bergfest. Ab jetzt geht es bergab, im besten Sinn.',
    4: 'Donnerstag. Die Woche hat schon fast aufgegeben.',
    5: 'Freitag. Heute Abend gehört dir.',
    6: 'Samstag. Niemand braucht heute ein Protokoll von dir.',
    0: 'Sonntag. Langsam ist heute die richtige Geschwindigkeit.'
  };
  function dayInfo(n) {
    const date = new Date(YEAR, 11, n);
    const wd = date.getDay();
    const free = wd === 0 || wd === 6 || (window.ADVENT_FREE_DAYS || []).includes(n);
    return { wd, name: WD[wd], free };
  }
  function hello() {
    const h = new Date().getHours();
    return h < 11 ? 'Guten Morgen.' : h < 17 ? 'Hallo.' : 'Guten Abend.';
  }

  function render() {
    const t = today();
    const grid = $('grid');
    grid.innerHTML = '';
    ORDER.forEach((n, i) => {
      const p = PALETTE[(n * 5 + i) % PALETTE.length];
      const b = document.createElement('button');
      b.className = 'door';
      b.style.setProperty('--g', `linear-gradient(180deg, ${p[0]} 0%, ${p[1]} 48%, ${p[2]} 100%)`);
      b.style.setProperty('--glow', p[3] + 'aa');
      b.innerHTML = `<span class="flame"></span><span class="num">${n}</span>`;
      b.setAttribute('aria-label', 'Türchen ' + n);
      if (n <= t) b.classList.add('lit');
      if (n === t) b.classList.add('today');
      if (state.opened[n]) b.classList.add('opened');
      if (state.done[n]) b.classList.add('done');
      if (n === justLit) b.classList.add('ignite');
      b.addEventListener('click', () => tap(n, b));
      grid.appendChild(b);
    });
    $('status').textContent = statusText(t);
    $('dayline').textContent = (t >= 1 && t <= 24) ? MOOD[dayInfo(t).wd] : '';
    if (testMode) {
      $('test').hidden = false;
      $('day').value = t;
      $('dayLabel').textContent = t === 0 ? 'vor dem 1. Dezember' : t === 25 ? 'nach dem 24. Dezember' : t + '. Dezember';
    }
  }

  function statusText(t) {
    if (t === 0) {
      const d = new Date(), first = new Date(YEAR, 11, 1);
      const nights = Math.max(1, Math.ceil((first - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5));
      return testMode && state.testDay === 0 ? 'Noch vor dem ersten Licht.' :
        `Noch ${nights} Mal schlafen bis zum ersten Licht.`;
    }
    if (t === 25) return 'Alle Lichter brennen. Frohe Weihnachten.';
    return hello() + ' ' + (state.done[t] ? `Die ${t}. Kerze brennt.` : state.opened[t] ? `Das ${t}. Fenster ist offen.` : `Heute leuchtet das ${t}. Fenster.`);
  }

  let toastTimer;
  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function tap(n, el) {
    const t = today();
    if (n > t) {
      el.classList.remove('nope'); void el.offsetWidth; el.classList.add('nope');
      const k = n - t;
      toast(k === 1 ? 'Morgen. Einmal noch schlafen.' : `Noch ${k} Mal schlafen.`);
      if (navigator.vibrate) navigator.vibrate(30);
      return;
    }
    open(n);
  }

  let current = null;
  let justLit = null;
  function open(n) {
    current = n;
    const task = (window.ADVENT_TASKS || {})[n] || { text: 'Hier fehlt noch eine Aufgabe.', words: [] };
    const p = PALETTE[(n * 5 + ORDER.indexOf(n)) % PALETTE.length];
    $('card').style.setProperty('--g', `linear-gradient(135deg, ${p[0]}, ${p[1]} 50%, ${p[2]})`);
    $('cNum').textContent = n;
    const di = dayInfo(n);
    $('cDay').textContent = di.name + ', ' + n + '. Dezember · ' + (di.free ? 'frei' : 'Arbeitstag');
    $('cFreude').textContent = task.freude || '';
    $('cFreude').hidden = !task.freude;
    $('cLabel').textContent = di.free ? 'Aufgabe · wenn du Lust hast' : 'Aufgabe · fünf Minuten';
    $('cText').textContent = task.text;
    $('ph').hidden = !task.placeholder;
    $('cWords').innerHTML = '';
    (task.words || []).forEach(([de, ru]) => {
      const row = document.createElement('div');
      row.innerHTML = '<span></span><span></span>';
      row.children[0].textContent = de; row.children[1].textContent = ru;
      $('cWords').appendChild(row);
    });
    $('cWords').hidden = !(task.words || []).length;
    $('cNote').value = state.notes[n] || '';
    $('cExport').hidden = n !== 24;
    $('cExportText').hidden = true;
    setDoneButton();
    $('sheet').classList.add('show');
    if (!state.opened[n]) { state.opened[n] = true; save(); }
  }
  function setDoneButton() {
    const on = !!state.done[current];
    $('cDone').textContent = on ? 'Gemacht ✓' : 'Gemacht';
    $('cDone').classList.toggle('on', on);
  }
  function close() {
    if (current !== null) {
      const v = $('cNote').value.trim();
      if (v) state.notes[current] = v; else delete state.notes[current];
      save();
    }
    $('sheet').classList.remove('show');
    current = null;
    render();
    justLit = null;
  }

  $('cDone').addEventListener('click', () => {
    if (state.done[current]) { delete state.done[current]; justLit = null; } else { state.done[current] = true; justLit = current; }
    save(); setDoneButton();
  });
  $('cClose').addEventListener('click', close);

  // Alle eigenen Sätze als ein Text, nur zum Kopieren. Nichts wird gesendet.
  function exportText() {
    const v = $('cNote').value.trim();
    if (v) state.notes[24] = v; else delete state.notes[24];
    save();
    const lines = ['Vierundzwanzig Lichter — meine Antworten', ''];
    for (let n = 1; n <= 24; n++) {
      const note = state.notes[n], done = state.done[n];
      if (!note && !done) continue;
      const task = (window.ADVENT_TASKS || {})[n] || {};
      lines.push(`${n}. Dezember${done ? ' ✓' : ''}`);
      if (task.text) lines.push('Aufgabe: ' + task.text);
      if (note) lines.push('Ich: ' + note);
      lines.push('');
    }
    if (lines.length === 2) lines.push('Noch keine Antworten.');
    return lines.join('\n').trim();
  }
  $('cExport').addEventListener('click', async () => {
    const text = exportText();
    try {
      await navigator.clipboard.writeText(text);
      toast('Kopiert. Jetzt einfügen, wo du willst.');
    } catch {
      const ta = $('cExportText');
      ta.hidden = false; ta.value = text; ta.focus(); ta.select();
      toast('Text markiert. Kopieren und einfügen.');
    }
  });
  $('sheet').addEventListener('click', e => { if (e.target === $('sheet')) close(); });

  if (testMode) {
    $('day').addEventListener('input', e => { state.testDay = +e.target.value; save(); render(); });
    $('real').addEventListener('click', () => { state.testDay = null; save(); render(); });
    $('reset').addEventListener('click', () => {
      if (confirm('Alle Häkchen, Notizen und geöffneten Türchen löschen?')) {
        const td = state.testDay; state = fresh(); state.testDay = td; save(); render();
      }
    });
  }

  // Sterne einmal zeichnen
  function stars() {
    const c = $('stars'), dpr = Math.min(devicePixelRatio || 1, 2);
    const w = innerWidth, h = innerHeight;
    c.width = w * dpr; c.height = h * dpr;
    const x = c.getContext('2d');
    x.scale(dpr, dpr);
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < Math.round(w * h / 2600); i++) {
      const sy = rnd() ** 1.6 * h * .8, sx = rnd() * w, r = rnd() * 1.1 + .2;
      x.globalAlpha = .25 + rnd() * .7;
      x.fillStyle = rnd() > .85 ? '#ffd9c2' : '#ffffff';
      x.beginPath(); x.arc(sx, sy, r, 0, 7); x.fill();
    }
  }
  stars();
  addEventListener('resize', stars);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });

  render();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
