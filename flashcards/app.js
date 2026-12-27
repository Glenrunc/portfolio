'use strict';

/* ── Data: parse the card sources ──────────────────────────────────────────
   Format (see cards-onco.js): "# group", "## number | title", then cards made of
   "Q:", "A:" and optional "!:" lines, separated by a blank line. */

function hash(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

function parseSources(sources) {
  const groups = [];
  const decks = [];
  const usedIds = new Set();
  let group = null, deck = null, card = null, field = null;

  for (const source of sources) {
    for (const raw of source.split('\n')) {
      const line = raw.trimEnd();
      if (line.startsWith('## ')) {
        const [num, ...rest] = line.slice(3).split(' | ');
        let id = num.trim();
        for (let n = 2; usedIds.has(id); n++) id = `${num.trim()}-${n}`;
        usedIds.add(id);
        deck = { id, num: num.trim(), title: rest.join(' | ').trim(), group, cards: [] };
        group.decks.push(deck);
        decks.push(deck);
        field = null;
      } else if (line.startsWith('# ')) {
        group = { title: line.slice(2).trim(), decks: [], index: groups.length };
        groups.push(group);
        field = null;
      } else if (line.startsWith('Q: ')) {
        card = { q: line.slice(3), a: '', tip: '', deck };
        card.id = hash(deck.num + '|' + deck.title + '|' + card.q);
        deck.cards.push(card);
        field = 'q';
      } else if (line.startsWith('A: ')) {
        card.a = line.slice(3);
        field = 'a';
      } else if (line.startsWith('!: ')) {
        card.tip = line.slice(3);
        field = 'tip';
      } else if (line.trim() === '') {
        field = null;
      } else if (field && card) {
        card[field] += '\n' + line;
      }
    }
  }
  return { groups, decks, cards: decks.flatMap(d => d.cards) };
}

const DATA = parseSources(window.CARD_SOURCES || []);
const CARD_BY_ID = new Map(DATA.cards.map(c => [c.id, c]));
const DECK_BY_ID = new Map(DATA.decks.map(d => [d.id, d]));

/* QCM format (see qcm-onco.js): "## deck id", then questions made of "?:" (question),
   "+ " (true option), "- " (false option) and "=:" (correction), separated by a blank line. */
function parseQcm(sources) {
  const all = [];
  let deck = null, q = null;
  for (const d of DATA.decks) d.qcms = [];
  for (const source of sources) {
    for (const raw of source.split('\n')) {
      const line = raw.trimEnd();
      if (line.startsWith('## ')) {
        deck = DECK_BY_ID.get(line.slice(3).trim()) || null;
        q = null;
      } else if (line.startsWith('?: ') && deck) {
        q = { deck, q: line.slice(3), options: [], expl: '' };
        q.id = hash('qcm|' + deck.id + '|' + q.q);
        deck.qcms.push(q);
        all.push(q);
      } else if (q && (line.startsWith('+ ') || line.startsWith('- '))) {
        q.options.push({ text: line.slice(2), ok: line[0] === '+' });
      } else if (q && line.startsWith('=: ')) {
        q.expl = line.slice(3);
      } else if (line.trim() === '') {
        q = null;
      }
    }
  }
  return all;
}
const QCMS = parseQcm(window.QCM_SOURCES || []);

/* ── Storage ───────────────────────────────────────────────────────────── */

const KEY_PROGRESS = 'fc-progress-v1';
const KEY_FLAGS = 'fc-flags-v1';
const KEY_STREAK = 'fc-streak-v1';

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
// Returns false when the browser refuses to store (private mode, storage full, blocked cookies).
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    storageOK = true;
  } catch {
    storageOK = false;
  }
  return storageOK;
}

function storageWorks() {
  try {
    localStorage.setItem('fc-test', '1');
    localStorage.removeItem('fc-test');
    return true;
  } catch { return false; }
}

const KEY_META = 'fc-meta-v1';
let storageOK = storageWorks();

const progress = load(KEY_PROGRESS, {});      // cardId -> { b: box, d: due day, n: reviews, l: lapses }
const flags = new Set(load(KEY_FLAGS, []));   // cardIds flagged as "to check"
const streak = load(KEY_STREAK, { last: null, count: 0 });
const meta = load(KEY_META, { lastBackup: null, persistAsked: false }); // backup and storage status
const KEY_QCM = 'fc-qcm-v1';
const qcmResults = load(KEY_QCM, {});          // qcmId -> { s: last score 0–1, b: best score, n: attempts }

// Re-reads what another tab may have written, so that two open tabs never erase each other.
function refreshFromStorage() {
  const fresh = load(KEY_PROGRESS, {});
  for (const k of Object.keys(progress)) if (!(k in fresh)) delete progress[k];
  Object.assign(progress, fresh);
  flags.clear();
  for (const id of load(KEY_FLAGS, [])) flags.add(id);
  Object.assign(streak, load(KEY_STREAK, { last: null, count: 0 }));
  Object.assign(meta, load(KEY_META, meta));
  const freshQcm = load(KEY_QCM, {});
  for (const k of Object.keys(qcmResults)) if (!(k in freshQcm)) delete qcmResults[k];
  Object.assign(qcmResults, freshQcm);
}

function toggleFlag(id, on) {
  refreshFromStorage();
  (on ?? !flags.has(id)) ? flags.add(id) : flags.delete(id);
  save(KEY_FLAGS, [...flags]);
}

/* Persistent storage: asks the browser not to evict our data when space runs low.
   Browsers decide on their own; the answer is shown in the "Ma progression" section. */
let persisted = null;
async function checkPersisted() {
  if (!navigator.storage?.persisted) return;
  try { persisted = await navigator.storage.persisted(); } catch { persisted = null; }
}
async function askPersist() {
  if (!navigator.storage?.persist || persisted) return;
  try { persisted = await navigator.storage.persist(); } catch { /* not supported */ }
  meta.persistAsked = true;
  save(KEY_META, meta);
}

/* Backup file: everything needed to restore the progress on another device or browser. */
function backupData() {
  return { app: 'flashcards-edn', version: 1, exportedAt: new Date().toISOString(),
           progress, flags: [...flags], streak, qcm: qcmResults };
}

function exportBackup() {
  const blob = new Blob([JSON.stringify(backupData(), null, 1)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const d = new Date();
  const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  a.href = url;
  a.download = `flashcards-edn-sauvegarde-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  meta.lastBackup = Date.now();
  save(KEY_META, meta);
}

// Merges a backup into the current progress: for each card, keeps the most reviewed state,
// so importing an older file never erases newer work.
function mergeBackup(data) {
  if (!data || data.app !== 'flashcards-edn' || typeof data.progress !== 'object' || data.progress === null) {
    throw new Error('Ce fichier n\'est pas une sauvegarde de ces flashcards.');
  }
  refreshFromStorage();
  let added = 0, updated = 0;
  for (const [id, s] of Object.entries(data.progress)) {
    if (!s || typeof s.b !== 'number' || typeof s.d !== 'number' || typeof s.n !== 'number') continue;
    const cur = progress[id];
    if (!cur) { progress[id] = { b: s.b, d: s.d, n: s.n, l: s.l || 0 }; added++; }
    else if (s.n > cur.n) { progress[id] = { b: s.b, d: s.d, n: s.n, l: s.l || 0 }; updated++; }
  }
  for (const id of Array.isArray(data.flags) ? data.flags : []) flags.add(id);
  if (data.streak && typeof data.streak.count === 'number' && (data.streak.last ?? -1) > (streak.last ?? -1)) {
    Object.assign(streak, data.streak);
  }
  if (data.qcm && typeof data.qcm === 'object') {
    for (const [id, r] of Object.entries(data.qcm)) {
      if (!r || typeof r.s !== 'number' || typeof r.n !== 'number') continue;
      if (!qcmResults[id] || r.n > qcmResults[id].n) qcmResults[id] = { s: r.s, b: r.b ?? r.s, n: r.n };
    }
  }
  const ok = save(KEY_PROGRESS, progress) && save(KEY_FLAGS, [...flags]) && save(KEY_STREAK, streak)
    && save(KEY_QCM, qcmResults);
  if (!ok) throw new Error('Le navigateur a refusé d\'enregistrer la progression.');
  return { added, updated };
}

function today() {
  const now = new Date();
  return Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000);
}

/* ── Spaced repetition (Leitner boxes) ─────────────────────────────────── */

const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120]; // days, indexed by box
const MASTERED_BOX = 4;

function isDue(card) {
  const s = progress[card.id];
  return !!s && s.d <= today();
}
function isNew(card) { return !progress[card.id]; }
function isMastered(card) { const s = progress[card.id]; return !!s && s.b >= MASTERED_BOX; }

// What each answer button would do to a card, without applying it.
function schedule(card, rating) {
  const s = progress[card.id] || { b: 0, n: 0, l: 0 };
  let b = s.b, delay;
  if (rating === 1) { b = 0; delay = 0; }
  else if (rating === 2) { b = Math.max(1, s.b - 1); delay = Math.max(1, Math.round(INTERVALS[b] / 2)); }
  else if (rating === 3) { b = Math.min(INTERVALS.length - 1, s.b + 1); delay = INTERVALS[b]; }
  else { b = Math.min(INTERVALS.length - 1, s.b + 2); delay = INTERVALS[b]; }
  return { b, delay };
}

function rate(card, rating) {
  const s = progress[card.id] || { b: 0, n: 0, l: 0 };
  const { b, delay } = schedule(card, rating);
  const next = { b, d: today() + delay, n: s.n + 1, l: s.l + (rating === 1 ? 1 : 0) };
  // Write on top of what is stored now, not on top of what this tab loaded at start.
  refreshFromStorage();
  progress[card.id] = next;
  save(KEY_PROGRESS, progress);
  touchStreak();
  if (!meta.persistAsked) askPersist();
}

function touchStreak() {
  const t = today();
  if (streak.last === t) return;
  streak.count = streak.last === t - 1 ? streak.count + 1 : 1;
  streak.last = t;
  save(KEY_STREAK, streak);
}
function currentStreak() {
  return streak.last === today() || streak.last === today() - 1 ? streak.count : 0;
}

function delayLabel(days) {
  if (days === 0) return 'à revoir';
  if (days === 1) return 'demain';
  if (days < 30) return `${days} j`;
  return `${Math.round(days / 30)} mois`;
}

function stats(cards) {
  let fresh = 0, mastered = 0, due = 0;
  for (const c of cards) {
    if (isNew(c)) fresh++;
    else { if (isMastered(c)) mastered++; if (isDue(c)) due++; }
  }
  return { total: cards.length, fresh, mastered, learning: cards.length - fresh - mastered, due };
}

/* ── Rendering helpers ─────────────────────────────────────────────────── */

const app = document.getElementById('app');

function esc(s) {
  return s.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function inline(s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

// Turns the plain-text answer into paragraphs and lists.
function rich(text) {
  const out = [];
  let list = null;
  for (const line of text.split('\n')) {
    const bullet = line.match(/^- (.*)/);
    const numbered = line.match(/^\d+\. (.*)/);
    if (bullet || numbered) {
      const tag = bullet ? 'ul' : 'ol';
      if (!list || list.tag !== tag) { list = { tag, items: [] }; out.push(list); }
      list.items.push((bullet || numbered)[1]);
    } else if (line.trim()) {
      list = null;
      out.push(line);
    }
  }
  return out.map(x => typeof x === 'string'
    ? `<p>${inline(x)}</p>`
    : `<${x.tag}>${x.items.map(i => `<li>${inline(i)}</li>`).join('')}</${x.tag}>`).join('');
}

function bar(st) {
  if (!st.total) return '';
  const pct = n => (100 * n / st.total).toFixed(1);
  return `<div class="bar" role="img" aria-label="${st.mastered} maîtrisées, ${st.learning} en cours, ${st.fresh} nouvelles">
    <span class="bar-mastered" style="width:${pct(st.mastered)}%"></span>
    <span class="bar-learning" style="width:${pct(st.learning)}%"></span>
  </div>`;
}

function groupStyle(group) { return `--g: var(--g${group.index % 5})`; }

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function go(hash) { location.hash = hash; }

/* ── Views ─────────────────────────────────────────────────────────────── */

let searchTerm = '';

function viewHome() {
  const st = stats(DATA.cards);
  const days = currentStreak();
  const seen = st.total - st.fresh;

  app.innerHTML = `
    <header class="top">
      <div>
        <p class="eyebrow">Flashcards EDN · Session 2</p>
        <h1>Révisions</h1>
      </div>
      ${days ? `<span class="streak" title="Jours de révision consécutifs">${days} j d'affilée</span>` : ''}
    </header>

    <section class="today">
      <div class="today-main">
        <p class="today-count"><strong>${st.due}</strong> carte${st.due > 1 ? 's' : ''} à revoir aujourd'hui</p>
        <p class="muted">${st.mastered} maîtrisées · ${seen} vues · ${st.total} au total</p>
        ${bar(st)}
      </div>
      ${st.due
        ? `<button class="btn primary" data-action="due">Réviser maintenant</button>`
        : `<p class="hint">${seen ? 'Tout est à jour. Ouvre un item pour apprendre de nouvelles cartes.' : 'Commence par choisir un item ci-dessous.'}</p>`}
    </section>

    ${qcmHomeSection()}

    <div class="search">
      <input type="search" id="search" placeholder="Chercher un item ou une notion (ex. Breslow, TIH, 312)…"
             value="${esc(searchTerm)}" autocomplete="off" aria-label="Rechercher">
    </div>

    <div id="list"></div>

    ${saveSection(seen)}

    <footer class="foot">
      <p>Cartes rédigées avec l'aide d'une IA à partir du sommaire, sans relecture médicale.
        Vérifie toujours avec les référentiels des collèges, et signale une carte douteuse avec le drapeau ⚑.</p>
      <p>
        <a href="#/flags">Cartes signalées (${flags.size})</a> ·
        <button class="linklike" data-action="reset">Réinitialiser ma progression</button>
      </p>
    </footer>`;

  // The top of the page warns when progress is at risk.
  const warn = saveWarning(seen);
  if (warn) document.querySelector('.top').insertAdjacentHTML('afterend', warn);

  const input = document.getElementById('search');
  input.addEventListener('input', () => { searchTerm = input.value; renderList(); });
  renderList();
}

function qcmHomeSection() {
  const st = qcmStats(QCMS);
  return `
    <section class="qcm-home">
      <div>
        <h2>QCM</h2>
        <p class="muted">${st.total} questions à réponses multiples, notées comme à l'EDN.
          ${st.done ? `Faites : ${st.done} · moyenne ${pct(st.avg)}` : ''}</p>
      </div>
      <div class="qcm-home-actions">
        <button class="btn" data-action="qrandom">10 QCM au hasard</button>
        ${st.wrong ? `<button class="btn ghost" data-action="qerrors">Refaire mes erreurs (${st.wrong})</button>` : ''}
      </div>
    </section>`;
}

function isStandalone() {
  return window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
}
function isIOS() {
  return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}
function daysSince(ts) { return ts ? Math.floor((Date.now() - ts) / 86400000) : null; }

function saveWarning(seen) {
  if (!storageOK) {
    return `<div class="alert danger" role="alert"><strong>Ta progression n'est pas enregistrée.</strong>
      Le navigateur bloque le stockage (navigation privée ?). Ouvre la page dans un onglet normal.</div>`;
  }
  const since = daysSince(meta.lastBackup);
  if (seen >= 20 && (since === null || since >= 7)) {
    return `<div class="alert" role="status">
      ${since === null ? 'Tu n\'as encore jamais sauvegardé ta progression.' : `Dernière sauvegarde il y a ${since} jours.`}
      <button class="linklike" data-action="export">Télécharger une sauvegarde</button></div>`;
  }
  return '';
}

function saveSection(seen) {
  const since = daysSince(meta.lastBackup);
  const backupText = since === null ? 'jamais' : since === 0 ? 'aujourd\'hui' : since === 1 ? 'hier' : `il y a ${since} jours`;
  const status = !storageOK
    ? '<li class="bad">Stockage bloqué par le navigateur : rien n\'est enregistré.</li>'
    : `<li class="ok">Enregistrée automatiquement après chaque carte, sur cet appareil (${seen} cartes vues).</li>
       ${persisted === true ? '<li class="ok">Stockage protégé : le navigateur ne l\'effacera pas pour libérer de la place.</li>' : ''}
       ${isStandalone() ? '<li class="ok">Ouverte comme une appli depuis l\'écran d\'accueil.</li>' : ''}`;
  const installTip = isStandalone() ? '' : isIOS()
    ? `<p class="tip-install"><strong>Sur iPhone, ajoute la page à l'écran d'accueil</strong> (bouton Partager, puis « Sur l'écran
        d'accueil ») et ouvre-la toujours depuis cette icône. Sinon, Safari peut effacer la progression d'un site
        qui n'a pas été ouvert pendant 7 jours.</p>`
    : `<p class="tip-install">Astuce : ajoute la page à l'écran d'accueil (menu du navigateur, « Installer » ou « Ajouter à
        l'écran d'accueil »). Elle s'ouvre alors comme une appli, même hors ligne.</p>`;
  return `
    <section class="save">
      <h2>Ma progression</h2>
      <ul class="save-status">${status}</ul>
      <p class="muted">Effacer les données du navigateur, changer de téléphone ou passer en navigation privée fait
        repartir de zéro. Une sauvegarde régulière évite de tout perdre. Dernière sauvegarde : <strong>${backupText}</strong>.</p>
      <div class="save-actions">
        <button class="btn" data-action="export">Télécharger une sauvegarde</button>
        <button class="btn ghost" data-action="import">Restaurer une sauvegarde</button>
        <input type="file" id="import-file" accept="application/json,.json" hidden>
      </div>
      ${installTip}
    </section>`;
}

function renderList() {
  const list = document.getElementById('list');
  const term = searchTerm.trim().toLowerCase();
  if (term) { list.innerHTML = searchResults(term); return; }

  list.innerHTML = DATA.groups.map(g => {
    const gst = stats(g.decks.flatMap(d => d.cards));
    return `
      <section class="group" style="${groupStyle(g)}">
        <div class="group-head">
          <h2><span class="dot"></span>${esc(g.title)}</h2>
          <span class="group-actions">
            <button class="btn small ghost" data-action="qgroup" data-group="${g.index}">QCM</button>
            <button class="btn small ghost" data-action="group" data-group="${g.index}">
              ${gst.due ? `Réviser (${gst.due})` : 'Tout réviser'}
            </button>
          </span>
        </div>
        <ul class="decks">
          ${g.decks.map(d => {
            const s = stats(d.cards);
            const qs = qcmStats(d.qcms);
            return `<li><a class="deck" href="#/item/${encodeURIComponent(d.id)}">
              <span class="num">${esc(d.num)}</span>
              <span class="deck-body">
                <span class="deck-title">${esc(d.title)}</span>
                <span class="deck-meta">${s.total} cartes${s.due ? ` · <b>${s.due} à revoir</b>` : ''}${s.mastered === s.total ? ' · maîtrisé' : ''}${qs.done ? ` · QCM ${pct(qs.avg)}` : ''}</span>
                ${bar(s)}
              </span>
            </a></li>`;
          }).join('')}
        </ul>
      </section>`;
  }).join('');
}

function searchResults(term) {
  const decks = DATA.decks.filter(d => (d.num + ' ' + d.title).toLowerCase().includes(term));
  const cards = DATA.cards.filter(c => (c.q + ' ' + c.a + ' ' + c.tip).toLowerCase().includes(term)).slice(0, 40);
  if (!decks.length && !cards.length) return `<p class="empty">Aucun résultat pour « ${esc(term)} ».</p>`;
  return `
    ${decks.length ? `<h2 class="results-title">Items</h2><ul class="decks">${decks.map(d => `
      <li><a class="deck" style="${groupStyle(d.group)}" href="#/item/${encodeURIComponent(d.id)}">
        <span class="num">${esc(d.num)}</span>
        <span class="deck-body"><span class="deck-title">${esc(d.title)}</span></span>
      </a></li>`).join('')}</ul>` : ''}
    ${cards.length ? `<h2 class="results-title">Cartes</h2>${cards.map(c => `
      <details class="sheet-card" style="${groupStyle(c.deck.group)}">
        <summary><span class="num small">${esc(c.deck.num)}</span>${inline(c.q)}</summary>
        <div class="answer">${rich(c.a)}${c.tip ? `<div class="tip">${rich(c.tip)}</div>` : ''}</div>
      </details>`).join('')}` : ''}`;
}

function viewItem(id) {
  const d = DECK_BY_ID.get(id);
  if (!d) return go('#/');
  const s = stats(d.cards);
  const toLearn = s.due + s.fresh;
  app.innerHTML = `
    <header class="bar-top"><a class="back" href="#/">← Tous les items</a></header>
    <section class="item-head" style="${groupStyle(d.group)}">
      <p class="eyebrow"><span class="dot"></span>${esc(d.group.title)} · Item ${esc(d.num)}</p>
      <h1>${esc(d.title)}</h1>
      <p class="muted">${s.total} cartes · ${s.fresh} nouvelles · ${s.learning} en cours · ${s.mastered} maîtrisées</p>
      ${bar(s)}
    </section>
    <div class="actions">
      <button class="btn primary" data-action="learn" data-deck="${esc(d.id)}" ${toLearn ? '' : 'disabled'}>
        ${toLearn ? (s.fresh === s.total ? `Commencer (${toLearn})` : `Continuer (${toLearn})`) : 'Rien à revoir pour l\'instant'}
      </button>
      <button class="btn" data-action="cram" data-deck="${esc(d.id)}">Tout revoir, dans le désordre</button>
      ${d.qcms.length ? `<button class="btn" data-action="qdeck" data-deck="${esc(d.id)}">QCM de l'item (${d.qcms.length})${qcmStats(d.qcms).done ? ` · ${pct(qcmStats(d.qcms).avg)}` : ''}</button>` : ''}
      <a class="btn ghost" href="#/fiche/${encodeURIComponent(d.id)}">Lire la fiche</a>
    </div>
    <p class="hint">Conseil : lis la fiche une fois, puis teste-toi. Se forcer à répondre avant de retourner la carte, c'est ce qui fait retenir.</p>`;
}

function viewSheet(id) {
  const d = DECK_BY_ID.get(id);
  if (!d) return go('#/');
  app.innerHTML = `
    <header class="bar-top"><a class="back" href="#/item/${encodeURIComponent(d.id)}">← Item ${esc(d.num)}</a></header>
    <section class="item-head" style="${groupStyle(d.group)}">
      <p class="eyebrow"><span class="dot"></span>Fiche · Item ${esc(d.num)}</p>
      <h1>${esc(d.title)}</h1>
    </section>
    <ol class="sheet" style="${groupStyle(d.group)}">
      ${d.cards.map(c => `<li class="sheet-item">
        <h3>${inline(c.q)}</h3>
        <div class="answer">${rich(c.a)}${c.tip ? `<div class="tip">${rich(c.tip)}</div>` : ''}</div>
      </li>`).join('')}
    </ol>
    <div class="actions"><button class="btn primary" data-action="learn" data-deck="${esc(d.id)}">Me tester sur cet item</button></div>`;
}

function viewFlags() {
  const cards = DATA.cards.filter(c => flags.has(c.id));
  app.innerHTML = `
    <header class="bar-top"><a class="back" href="#/">← Accueil</a></header>
    <section class="item-head"><h1>Cartes signalées</h1>
      <p class="muted">Les cartes marquées ⚑ pendant tes révisions, à vérifier dans ton cours.</p></section>
    ${cards.length ? cards.map(c => `
      <details class="sheet-card" style="${groupStyle(c.deck.group)}">
        <summary><span class="num small">${esc(c.deck.num)}</span>${inline(c.q)}</summary>
        <div class="answer">${rich(c.a)}${c.tip ? `<div class="tip">${rich(c.tip)}</div>` : ''}
          <button class="btn small ghost" data-action="unflag" data-card="${c.id}">Retirer le signalement</button></div>
      </details>`).join('') : '<p class="empty">Aucune carte signalée.</p>'}`;
}

/* ── Study session ─────────────────────────────────────────────────────── */

let session = null;

function startSession(title, cards, backHash) {
  if (!cards.length) return;
  session = { title, queue: cards.slice(), pos: 0, revealed: false, counts: { 1: 0, 2: 0, 3: 0, 4: 0 },
              unique: new Set(cards.map(c => c.id)).size, cleared: new Set(), backHash };
  if (location.hash === '#/study') render();
  else go('#/study');
}

function learnQueue(cards) {
  const due = cards.filter(isDue).sort((a, b) => progress[a.id].d - progress[b.id].d);
  return [...due, ...cards.filter(isNew)];
}

function viewStudy() {
  if (!session) return go('#/');
  if (session.pos >= session.queue.length) return viewDone();

  const card = session.queue[session.pos];
  const pct = (100 * session.cleared.size / session.unique).toFixed(1);
  const flagged = flags.has(card.id);

  app.innerHTML = `
    <header class="study-top">
      <button class="icon-btn" data-action="quit" aria-label="Quitter la session">✕</button>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${session.unique}" aria-valuenow="${session.cleared.size}">
        <span style="width:${pct}%"></span>
      </div>
      <span class="progress-count">${session.cleared.size}/${session.unique}</span>
    </header>

    <article class="card ${session.revealed ? 'revealed' : ''}" style="${groupStyle(card.deck.group)}" aria-live="polite">
      <div class="card-tag">
        <span><span class="dot"></span>Item ${esc(card.deck.num)} · ${esc(card.deck.title)}</span>
        <button class="flag ${flagged ? 'on' : ''}" data-action="flag" aria-pressed="${flagged}"
                title="${flagged ? 'Carte signalée' : 'Signaler une erreur ou un doute'}">⚑</button>
      </div>
      <h2 class="question">${inline(card.q)}</h2>
      ${session.revealed ? `
        <div class="answer">${rich(card.a)}</div>
        ${card.tip ? `<div class="tip"><span class="tip-label">À retenir</span>${rich(card.tip)}</div>` : ''}` : ''}
    </article>

    <div class="study-actions">
      ${session.revealed ? `
        <p class="rate-prompt">Tu avais la bonne réponse ?</p>
        <div class="rate">
          ${[[1, 'Raté'], [2, 'Difficile'], [3, 'Bien'], [4, 'Facile']].map(([r, label]) => `
            <button class="rate-btn r${r}" data-action="rate" data-rating="${r}">
              <span>${label}</span><small>${delayLabel(schedule(card, r).delay)}</small>
            </button>`).join('')}
        </div>
        <p class="keys">Raccourcis : 1 · 2 · 3 · 4</p>` : `
        <button class="btn primary big" data-action="reveal">Voir la réponse</button>
        <p class="rate-prompt advice">Réponds dans ta tête avant de retourner la carte.</p>
        <p class="keys">Raccourci : Espace</p>`}
    </div>`;
}

function viewDone() {
  const c = session.counts;
  const tomorrow = DATA.cards.filter(x => progress[x.id] && progress[x.id].d === today() + 1).length;
  const back = session.backHash || '#/';
  app.innerHTML = `
    <section class="done">
      <h1>Session terminée</h1>
      <p class="muted">${esc(session.title)} · ${session.unique} carte${session.unique > 1 ? 's' : ''}</p>
      <div class="done-grid">
        <div class="r1"><strong>${c[1]}</strong><span>Raté</span></div>
        <div class="r2"><strong>${c[2]}</strong><span>Difficile</span></div>
        <div class="r3"><strong>${c[3]}</strong><span>Bien</span></div>
        <div class="r4"><strong>${c[4]}</strong><span>Facile</span></div>
      </div>
      <p>${tomorrow ? `${tomorrow} carte${tomorrow > 1 ? 's' : ''} reviendront demain.` : 'Rien de prévu pour demain sur ces cartes.'}
        Les cartes ratées reviennent vite, celles que tu connais s'espacent de plus en plus.</p>
      <div class="actions">
        <a class="btn primary" href="${back}">Continuer</a>
        <a class="btn ghost" href="#/">Accueil</a>
      </div>
    </section>`;
  session = null;
}

function answer(rating) {
  const card = session.queue[session.pos];
  rate(card, rating);
  session.counts[rating]++;
  if (rating === 1) {
    // Show a missed card again a few cards later in the same session.
    session.queue.splice(Math.min(session.pos + 4, session.queue.length), 0, card);
  } else {
    session.cleared.add(card.id);
  }
  session.pos++;
  session.revealed = false;
  render();
  window.scrollTo(0, 0);
}

/* ── QCM ───────────────────────────────────────────────────────────────── */

// EDN-style scoring for a multiple-answer question: count the "discordances" (options
// ticked that should not be, plus options not ticked that should be).
// 0 discordance = 1 point, 1 = 0.5, 2 = 0.2, 3 or more = 0.
function qcmScore(q, checked) {
  const disc = q.options.reduce((n, o, i) => n + (o.ok !== checked.has(i) ? 1 : 0), 0);
  return { disc, score: [1, 0.5, 0.2][disc] ?? 0 };
}

function recordQcm(q, score) {
  refreshFromStorage();
  const r = qcmResults[q.id] || { s: 0, b: 0, n: 0 };
  qcmResults[q.id] = { s: score, b: Math.max(r.b, score), n: r.n + 1 };
  save(KEY_QCM, qcmResults);
  touchStreak();
  if (!meta.persistAsked) askPersist();
}

function qcmStats(list) {
  const done = list.filter(q => qcmResults[q.id]);
  const avg = done.length ? done.reduce((s, q) => s + qcmResults[q.id].s, 0) / done.length : null;
  const wrong = done.filter(q => qcmResults[q.id].s < 1).length;
  return { total: list.length, done: done.length, avg, wrong };
}

function pct(x) { return `${Math.round(100 * x)} %`; }
function points(x) { return x.toLocaleString('fr-FR', { maximumFractionDigits: 1 }); }

let qsession = null;

function startQcm(title, list, backHash) {
  if (!list.length) return;
  qsession = {
    title, backHash,
    items: list.map(q => ({ q, order: shuffle(q.options.map((_, i) => i)) })), // options shuffled each time
    pos: 0, checked: new Set(), validated: false, scores: [],
  };
  if (location.hash === '#/qcm') render();
  else go('#/qcm');
}

function viewQcm() {
  if (!qsession) return go('#/');
  if (qsession.pos >= qsession.items.length) return viewQcmDone();
  const { q, order } = qsession.items[qsession.pos];
  const n = qsession.items.length;
  const v = qsession.validated;
  const result = v ? qcmScore(q, qsession.checked) : null;

  app.innerHTML = `
    <header class="study-top">
      <button class="icon-btn" data-action="qquit" aria-label="Quitter la série">✕</button>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${qsession.pos}">
        <span style="width:${(100 * (qsession.pos + (v ? 1 : 0)) / n).toFixed(1)}%"></span>
      </div>
      <span class="progress-count">${qsession.pos + 1}/${n}</span>
    </header>

    <article class="card qcm" style="${groupStyle(q.deck.group)}">
      <div class="card-tag"><span><span class="dot"></span>Item ${esc(q.deck.num)} · ${esc(q.deck.title)}</span></div>
      <h2 class="question">${inline(q.q)}</h2>
      <p class="qcm-hint">Une ou plusieurs réponses exactes.</p>
      <div class="options" role="group" aria-label="Propositions">
        ${order.map((i, k) => {
          const o = q.options[i];
          const on = qsession.checked.has(i);
          let cls = on ? 'on' : '';
          let mark = '';
          if (v) {
            if (o.ok && on) { cls = 'good'; mark = '<span class="mark">✓ juste</span>'; }
            else if (o.ok && !on) { cls = 'missed'; mark = '<span class="mark">à cocher</span>'; }
            else if (!o.ok && on) { cls = 'bad'; mark = '<span class="mark">✗ fausse</span>'; }
            else cls = 'neutral';
          }
          return `<button class="option ${cls}" data-action="qtoggle" data-opt="${i}" ${v ? 'disabled' : ''} aria-pressed="${on}">
            <span class="letter">${'ABCDE'[k] || k + 1}</span><span class="option-text">${inline(o.text)}</span>${mark}
          </button>`;
        }).join('')}
      </div>
      ${v ? `
        <div class="qcm-result s${String(result.score).replace('.', '')}">
          <strong>${points(result.score)} point${result.score > 1 ? 's' : ''}</strong>
          <span>${result.disc === 0 ? 'aucune discordance' : `${result.disc} discordance${result.disc > 1 ? 's' : ''}`}</span>
        </div>
        ${q.expl ? `<div class="tip"><span class="tip-label">Correction</span>${rich(q.expl)}</div>` : ''}` : ''}
    </article>

    <div class="study-actions">
      ${v
        ? `<button class="btn primary big" data-action="qnext">${qsession.pos + 1 < n ? 'Question suivante' : 'Voir mon score'}</button>
           <p class="keys">Raccourci : Entrée</p>`
        : `<button class="btn primary big" data-action="qvalidate" ${qsession.checked.size ? '' : 'disabled'}>Valider</button>
           <p class="keys">Raccourcis : A à E (ou 1 à 5) pour cocher · Entrée pour valider</p>`}
    </div>`;
}

function viewQcmDone() {
  const n = qsession.items.length;
  const total = qsession.scores.reduce((a, b) => a + b, 0);
  const missed = qsession.items.filter((_, i) => qsession.scores[i] < 1);
  const back = qsession.backHash || '#/';
  const missedList = missed.map(it => it.q);
  app.innerHTML = `
    <section class="done">
      <h1>Série terminée</h1>
      <p class="muted">${esc(qsession.title)} · ${n} question${n > 1 ? 's' : ''}</p>
      <div class="score-big"><strong>${points(total)}</strong><span>/ ${n} points · ${pct(total / n)}</span></div>
      <p>${missed.length
        ? `${missed.length} question${missed.length > 1 ? 's' : ''} à retravailler. Relis la fiche de l'item, puis refais-les.`
        : 'Sans faute. Bravo.'}</p>
      ${missed.length ? `<ul class="missed-list">${missed.map(it => `
        <li><a href="#/fiche/${encodeURIComponent(it.q.deck.id)}"><span class="num small" style="${groupStyle(it.q.deck.group)}">${esc(it.q.deck.num)}</span>${inline(it.q.q)}</a></li>`).join('')}</ul>` : ''}
      <div class="actions">
        ${missed.length ? '<button class="btn primary" data-action="qretry">Refaire mes erreurs</button>' : ''}
        <a class="btn ${missed.length ? '' : 'primary'}" href="${back}">Continuer</a>
      </div>
    </section>`;
  qsession.done = true;
  qsession.missed = missedList;
}

function qcmValidate() {
  if (!qsession.checked.size) return;
  const { q } = qsession.items[qsession.pos];
  const { score } = qcmScore(q, qsession.checked);
  qsession.validated = true;
  qsession.scores[qsession.pos] = score;
  recordQcm(q, score);
  render();
}

function qcmNext() {
  qsession.pos++;
  qsession.checked = new Set();
  qsession.validated = false;
  render();
  window.scrollTo(0, 0);
}

/* ── Events ────────────────────────────────────────────────────────────── */

app.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) {
    // Tapping the card itself reveals the answer.
    if (session && !session.revealed && e.target.closest('.card') && !e.target.closest('button')) {
      session.revealed = true; render();
    }
    return;
  }
  const a = el.dataset.action;
  if (a === 'due') {
    startSession('Révision du jour', DATA.cards.filter(isDue).sort((x, y) => progress[x.id].d - progress[y.id].d), '#/');
  } else if (a === 'group') {
    const g = DATA.groups[+el.dataset.group];
    const cards = g.decks.flatMap(d => d.cards);
    const queue = learnQueue(cards);
    startSession(g.title, queue.length ? queue : shuffle(cards), '#/');
  } else if (a === 'learn') {
    const d = DECK_BY_ID.get(el.dataset.deck);
    const queue = learnQueue(d.cards);
    startSession(`Item ${d.num}`, queue.length ? queue : d.cards, `#/item/${encodeURIComponent(d.id)}`);
  } else if (a === 'cram') {
    const d = DECK_BY_ID.get(el.dataset.deck);
    startSession(`Item ${d.num}`, shuffle(d.cards), `#/item/${encodeURIComponent(d.id)}`);
  } else if (a === 'reveal') {
    session.revealed = true; render();
  } else if (a === 'rate') {
    answer(+el.dataset.rating);
  } else if (a === 'flag') {
    toggleFlag(session.queue[session.pos].id);
    render();
  } else if (a === 'unflag') {
    toggleFlag(el.dataset.card, false);
    render();
  } else if (a === 'qtoggle') {
    const i = +el.dataset.opt;
    qsession.checked.has(i) ? qsession.checked.delete(i) : qsession.checked.add(i);
    render();
  } else if (a === 'qvalidate') {
    qcmValidate();
  } else if (a === 'qnext') {
    qcmNext();
  } else if (a === 'qquit') {
    const back = qsession.backHash || '#/';
    qsession = null;
    go(back);
  } else if (a === 'qretry') {
    startQcm(`${qsession.title} · erreurs`, qsession.missed, qsession.backHash);
  } else if (a === 'qrandom') {
    startQcm('Série au hasard', shuffle(QCMS).slice(0, 10), '#/');
  } else if (a === 'qerrors') {
    startQcm('Mes erreurs', shuffle(QCMS.filter(q => qcmResults[q.id] && qcmResults[q.id].s < 1)).slice(0, 20), '#/');
  } else if (a === 'qdeck') {
    const d = DECK_BY_ID.get(el.dataset.deck);
    startQcm(`QCM · item ${d.num}`, shuffle(d.qcms), `#/item/${encodeURIComponent(d.id)}`);
  } else if (a === 'qgroup') {
    const g = DATA.groups[+el.dataset.group];
    startQcm(`QCM · ${g.title}`, shuffle(g.decks.flatMap(d => d.qcms)).slice(0, 15), '#/');
  } else if (a === 'export') {
    exportBackup();
    render();
  } else if (a === 'import') {
    document.getElementById('import-file').click();
  } else if (a === 'quit') {
    const back = session.backHash || '#/';
    session = null;
    go(back);
  } else if (a === 'reset') {
    if (confirm('Effacer toute ta progression et tes signalements sur cet appareil ? Pense à télécharger une sauvegarde avant.')) {
      for (const k of Object.keys(progress)) delete progress[k];
      flags.clear();
      save(KEY_PROGRESS, progress); save(KEY_FLAGS, []);
      localStorage.removeItem(KEY_STREAK); streak.last = null; streak.count = 0;
      for (const k of Object.keys(qcmResults)) delete qcmResults[k];
      save(KEY_QCM, qcmResults);
      render();
    }
  }
});

// QCM keyboard: A–E or 1–5 tick an option (in displayed order), Enter validates then moves on.
document.addEventListener('keydown', e => {
  if (!qsession || qsession.done || location.hash !== '#/qcm' || e.target.closest?.('input, textarea')) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const { order } = qsession.items[qsession.pos] || {};
  if (!order) return;
  const k = e.key.toLowerCase();
  const idx = 'abcde'.indexOf(k) >= 0 ? 'abcde'.indexOf(k) : '12345'.indexOf(k);
  if (!qsession.validated && idx >= 0 && idx < order.length && k.length === 1) {
    const i = order[idx];
    qsession.checked.has(i) ? qsession.checked.delete(i) : qsession.checked.add(i);
    render();
  } else if (e.key === 'Enter') {
    e.preventDefault();
    qsession.validated ? qcmNext() : qcmValidate();
  }
});

document.addEventListener('keydown', e => {
  if (!session || location.hash !== '#/study' || e.target.closest?.('input, textarea')) return;
  if (session.pos >= session.queue.length) return;
  if (!session.revealed && (e.key === ' ' || e.key === 'Enter')) {
    e.preventDefault(); session.revealed = true; render();
  } else if (session.revealed && ['1', '2', '3', '4'].includes(e.key)) {
    answer(+e.key);
  } else if (e.key === 'Escape') {
    const back = session.backHash || '#/';
    session = null; go(back);
  }
});

/* ── Router ────────────────────────────────────────────────────────────── */

function render() {
  const h = decodeURIComponent(location.hash || '#/');
  if (h.startsWith('#/item/')) viewItem(h.slice(7));
  else if (h.startsWith('#/fiche/')) viewSheet(h.slice(8));
  else if (h === '#/study') viewStudy();
  else if (h === '#/flags') viewFlags();
  else if (h === '#/qcm') viewQcm();
  else viewHome();
}

// Restoring a backup file.
app.addEventListener('change', async e => {
  if (e.target.id !== 'import-file' || !e.target.files.length) return;
  const file = e.target.files[0];
  e.target.value = '';
  try {
    const data = JSON.parse(await file.text());
    if (!confirm('Restaurer cette sauvegarde ? Elle est fusionnée avec ta progression actuelle : pour chaque carte, l\'état le plus avancé est gardé.')) return;
    const { added, updated } = mergeBackup(data);
    alert(`Sauvegarde restaurée : ${added} cartes ajoutées, ${updated} mises à jour.`);
  } catch (err) {
    alert(err instanceof SyntaxError ? 'Ce fichier est illisible : ce n\'est pas une sauvegarde valide.' : err.message);
  }
  render();
});

// Another tab saved something: reload it so this tab does not show (or later overwrite) stale data.
window.addEventListener('storage', e => {
  if (!e.key || e.key.startsWith('fc-')) {
    refreshFromStorage();
    if (location.hash !== '#/study' && location.hash !== '#/qcm') render();
  }
});

// Offline support and home-screen install (only over https or on localhost).
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* the app works without it */ });
}

window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
render();
checkPersisted().then(() => { if ((location.hash || '#/') === '#/') render(); });
