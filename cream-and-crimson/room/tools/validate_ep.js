// usage: node validate_ep.js <episode.js> [majorIds comma list] [sims per fork path]
// Structural validator for a CC.registerEpisode file. Static checks + simulated playthroughs
// (fork choices enumerated, inline choices sampled) using the engine's own block semantics.
const fs = require('fs'), vm = require('vm');
const file = process.argv[2] || __dirname + '/../../game/episodes/s1e01.js';
const MAJOR = new Set((process.argv[3] || 'c01_dock,c02_hand,c03_wrist,c06_guesses,c07_argument,c08_deserved,c09_herq,c09b_hisq,c10_texts,c11_last').split(','));
const SIMS = +(process.argv[4] || 400);
let EP; vm.runInNewContext(fs.readFileSync(file, 'utf8'), { CC: { registerEpisode: e => EP = e } });
if (!EP) { console.log('FAIL: no registerEpisode'); process.exit(1); }
const S = EP.scenes, ids = Object.keys(S);
const errs = [], warns = [];
const E = m => errs.push(m), W = m => warns.push(m);

/* ---------- static walk ---------- */
const exprs = [], targets = [], choiceIds = {}, phoneIds = new Set(), flagsSet = new Set(), flagsRead = new Set(), choseRefs = [];
function scanText(t, where) { String(t || '').replace(/\{\{([\s\S]+?)\}\}/g, (m, e) => (exprs.push([e, where + ' {{}}']), m)); }
function scanFx(fx, where) { if (!fx) return; for (const k of Object.keys(fx.flag || {})) flagsSet.add(k); if (fx.log) scanText(fx.log, where); }
function scan(arr, sid, path) {
  (arr || []).forEach((b, i) => {
    const w = `${sid}[${path}${i}]`;
    if (!b || !b.t) { E(`${w}: block without t`); return; }
    if (['p', 'beat', 'card'].includes(b.t)) scanText(b.text, w);
    else if (b.t === 'goto') targets.push([b.scene, w + ' goto']);
    else if (b.t === 'set') scanFx(b.fx, w);
    else if (b.t === 'if') { exprs.push([b.cond, w + ' if']); scan(b.then, sid, path + i + '.then.'); scan(b.else, sid, path + i + '.else.'); }
    else if (b.t === 'phone') {
      if (b.thread) phoneIds.add(b.thread); if (b.owner) phoneIds.add(b.owner);
      (b.items || []).forEach(it => { if (it.from) phoneIds.add(it.from); scanText(it.text, w); });
    }
    else if (b.t === 'choice') {
      if (!b.id) E(`${w}: choice without id`);
      (choiceIds[b.id] = choiceIds[b.id] || []).push({ sid, w, n: (b.options || []).length, opts: b.options || [] });
      if (b.style === 'phone' && b.thread) phoneIds.add(b.thread);
      if (!(b.options || []).length) E(`${w}: choice ${b.id} has no options`);
      if ((b.options || []).every(o => o.cond)) W(`${w}: every option of ${b.id} is conditional (choice may be skipped)`);
      (b.options || []).forEach((o, k) => {
        const ow = `${w} ${b.id}#${k}`;
        if (o.cond) exprs.push([o.cond, ow + ' cond']);
        if (o.goto) targets.push([o.goto, ow + ' goto']);
        if (o.then) targets.push([o.then, ow + ' then']);
        if (o.goto && (o.blocks || o.then)) W(`${ow}: goto set, so blocks/then are ignored by the engine`);
        scanText(o.text, ow); scanFx(o.fx, ow); scan(o.blocks, sid, path + i + '.o' + k + '.');
      });
    }
    else if (b.t === 'end') { }
    else W(`${w}: unknown block type ${b.t}`);
  });
}
for (const id of ids) { const sc = S[id]; if (sc.next) targets.push([sc.next, id + ' next']); scan(sc.blocks, id, ''); }
if (!S[EP.start]) E(`start scene ${EP.start} missing`);
for (const [t, w] of targets) if (!S[t]) E(`${w}: target "${t}" does not exist`);

// expressions compile
const SAFE = new Set(['Math', 'Number', 'String', 'Boolean', 'Array', 'Object', 'JSON', 'parseInt', 'parseFloat', 'isNaN', 'undefined', 'NaN', 'Infinity']);
const fnCache = new Map();
function compile(expr) { let fn = fnCache.get(expr); if (!fn) { fn = new Function('__sc', 'with(__sc){ return (' + expr + '\n); }'); fnCache.set(expr, fn); } return fn; }
for (const [e, w] of exprs) {
  try { compile(String(e)); } catch (x) { E(`${w}: expression does not compile: ${e} (${x.message})`); continue; }
  String(e).replace(/chose\(\s*['"]([^'"]+)['"]\s*(?:,\s*([^)]+))?\)/g, (m, id, arg) => (choseRefs.push([id, arg, w]), m));
  String(e).replace(/has\(\s*['"]([^'"]+)['"]\s*\)/g, (m, f) => (flagsRead.add(f), m));
  String(e).replace(/\b(?:f|flag)\.([A-Za-z_$][\w$]*)/g, (m, f) => (flagsRead.add(f), m));
  String(e).replace(/\b(?:f|flag)\[['"]([^'"]+)['"]\]/g, (m, f) => (flagsRead.add(f), m));
}
for (const [id, arg, w] of choseRefs) {
  const c = choiceIds[id]; if (!c) { E(`${w}: chose('${id}') references a choice that does not exist`); continue; }
  if (arg !== undefined) {
    const a = arg.trim();
    if (/^\d+$/.test(a)) { if (!c.some(x => +a < x.n)) E(`${w}: chose('${id}', ${a}) option index out of range`); }
    else { const s = a.replace(/^['"]|['"]$/g, '').toLowerCase(); if (!c.some(x => x.opts.some(o => String(o.text || '').toLowerCase() === s || String(o.tag || '').toLowerCase() === s))) E(`${w}: chose('${id}', ${a}) matches no option text/tag`); }
  }
}
for (const f of flagsRead) if (!flagsSet.has(f)) W(`flag "${f}" is read but never set in this episode`);
// choice id uniqueness: unique within a scene; same id across scenes allowed only if those scenes are never on the same path (checked in sims)
for (const [cid, arr] of Object.entries(choiceIds)) { const bySc = {}; for (const x of arr) bySc[x.sid] = (bySc[x.sid] || 0) + 1; for (const [sid, n] of Object.entries(bySc)) if (n > 1) E(`choice id ${cid} used ${n}x in scene ${sid}`); }
// phone names
const cast = EP.cast || {};
for (const p of phoneIds) if (!cast[p] || !cast[p].name) E(`phone id "${p}" has no cast name`);
for (const c of EP.castIntro || []) if (!cast[c] || !cast[c].name) E(`castIntro "${c}" has no cast entry`);
for (const id of ids) if (S[id].pov && S[id].pov !== 'ensemble' && !(cast[S[id].pov] && cast[S[id].pov].name)) E(`${id}: pov "${S[id].pov}" has no cast name`);

// reachability (static graph)
const graph = {};
function exitsOf(arr, acc) { // returns true if control can fall off the end of arr
  for (const b of arr || []) {
    if (b.t === 'goto') { acc.t.add(b.scene); return false; }
    if (b.t === 'end') { acc.end = true; return false; }
    if (b.t === 'if') { const a = exitsOf(b.then, acc), c = b.else ? exitsOf(b.else, acc) : true; if (!a && !c) return false; continue; }
    if (b.t === 'choice') {
      let cont = false;
      for (const o of b.options || []) {
        if (o.goto) { acc.t.add(o.goto); continue; }
        const falls = o.blocks && o.blocks.length ? exitsOf(o.blocks, acc) : true;
        if (falls) { if (o.then) acc.t.add(o.then); else cont = true; }
      }
      if (!cont) return false;
    }
  }
  return true;
}
for (const id of ids) {
  const acc = { t: new Set(), end: false };
  if (exitsOf(S[id].blocks, acc)) { if (S[id].next) acc.t.add(S[id].next); else { acc.end = true; acc.implicitEnd = true; } }
  graph[id] = acc;
  if (acc.implicitEnd) E(`${id}: control falls off the end with no next and no end block`);
}
const seen = new Set([EP.start]), q = [EP.start];
while (q.length) { const id = q.shift(); for (const t of (graph[id] ? graph[id].t : [])) if (S[t] && !seen.has(t)) { seen.add(t); q.push(t); } }
for (const id of ids) if (!seen.has(id)) E(`scene ${id} unreachable from start`);
// every scene can reach an end
const canEnd = new Set(ids.filter(i => graph[i].end)); let grew = true;
while (grew) { grew = false; for (const i of ids) if (!canEnd.has(i) && [...graph[i].t].some(t => canEnd.has(t))) { canEnd.add(i); grew = true; } }
for (const i of ids) if (!canEnd.has(i)) E(`scene ${i} can never reach an end block`);

/* ---------- simulation ---------- */
const words = t => (String(t || '').replace(/\{\{[\s\S]+?\}\}/g, 'X').replace(/[*_]/g, '').match(/[A-Za-z0-9’'][A-Za-z0-9’'.,-]*/g) || []).length;
function makeState() { return { stats: {}, flags: {}, history: [] }; }
function scope(st) {
  const statP = new Proxy(st.stats, { get: (o, k) => typeof k !== 'string' ? undefined : (k in o ? o[k] : 0) });
  const chose = (id, opt) => { const rows = st.history.filter(h => h.choiceId === id); if (!rows.length) return false; if (opt === undefined) return true; const h = rows[rows.length - 1]; if (typeof opt === 'number') return h.option === opt; const o = String(opt).toLowerCase(); return String(h.text || '').toLowerCase() === o || String(h.tag || '').toLowerCase() === o; };
  const b = { stat: statP, s: statP, flag: st.flags, f: st.flags, has: n => !!st.flags[n], chose };
  return new Proxy({}, { has: (o, k) => typeof k === 'string' && !SAFE.has(k), get: (o, k) => typeof k !== 'string' ? undefined : (k in b ? b[k] : undefined) });
}
const evalCond = (st, c) => { if (c === undefined || c === null || c === '') return true; try { return !!compile(String(c))(scope(st)); } catch (e) { return false; } };
function applyFx(st, fx) { if (!fx) return; for (const [k, v] of Object.entries(fx.stat || {})) st.stats[k] = (+st.stats[k] || 0) + (+v || 0); for (const [k, v] of Object.entries(fx.setStat || {})) st.stats[k] = +v || 0; for (const [k, v] of Object.entries(fx.flag || {})) st.flags[k] = JSON.parse(JSON.stringify(v)); }
function simulate(forced, rng) {
  const st = makeState(); const run = { scenes: [], choices: [], words: 0, ended: false, err: null };
  let scene = EP.start, steps = 0;
  outer: while (scene) {
    if (!S[scene]) { run.err = 'missing scene ' + scene; break; }
    if (run.scenes.includes(scene)) { run.err = 'scene revisited (loop?): ' + scene; break; }
    run.scenes.push(scene);
    const stack = [{ arr: S[scene].blocks || [], i: 0, then: null }];
    while (stack.length) {
      if (++steps > 100000) { run.err = 'step cap'; break outer; }
      const fr = stack[stack.length - 1];
      if (fr.i >= fr.arr.length) { stack.pop(); if (fr.then) { scene = fr.then; continue outer; } continue; }
      const b = fr.arr[fr.i++];
      switch (b.t) {
        case 'p': case 'beat': case 'card': run.words += words(b.text); break;
        case 'set': applyFx(st, b.fx); break;
        case 'if': { const br = evalCond(st, b.cond) ? b.then : b.else; if (br && br.length) stack.push({ arr: br, i: 0, then: null }); break; }
        case 'phone': (b.items || []).forEach(it => run.words += words(it.text)); break;
        case 'goto': scene = b.scene; continue outer;
        case 'end': run.ended = true; scene = null; continue outer;
        case 'choice': {
          const vis = (b.options || []).map((o, k) => ({ o, k })).filter(x => evalCond(st, x.o.cond));
          if (!vis.length) break;
          let pick;
          if (forced[b.id] !== undefined) { pick = vis.find(x => x.k === forced[b.id]); if (!pick) { run.err = `forced option ${b.id}#${forced[b.id]} not visible`; break outer; } }
          else pick = vis[Math.floor(rng() * vis.length)];
          if (run.choices.some(c => c.id === b.id)) run.err = run.err || `choice id ${b.id} encountered twice on one path`;
          run.choices.push({ id: b.id, k: pick.k, scene, major: MAJOR.has(b.id) });
          run.words += words(b.prompt) + words(pick.o.text);
          st.history.push({ choiceId: b.id, option: pick.k, text: pick.o.text, tag: pick.o.tag || null });
          applyFx(st, pick.o.fx);
          if (pick.o.goto) { scene = pick.o.goto; continue outer; }
          if (pick.o.blocks && pick.o.blocks.length) { stack.push({ arr: pick.o.blocks, i: 0, then: pick.o.then || null }); break; }
          if (pick.o.then) { scene = pick.o.then; continue outer; }
          break;
        }
      }
    }
    // fell off the scene
    if (S[scene] && S[scene].next) { scene = S[scene].next; continue; }
    run.ended = true; run.implicit = true; scene = null;
  }
  return run;
}
let seed = 12345; const rng = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const fork1 = choiceIds['c06_guesses'] ? choiceIds['c06_guesses'][0].n : 1, fork2 = choiceIds['c10_texts'] ? choiceIds['c10_texts'][0].n : 1;
const report = [];
const allSceneHits = new Set();
for (let a = 0; a < fork1; a++) for (let c = 0; c < fork2; c++) {
  const runs = []; for (let n = 0; n < SIMS; n++) runs.push(simulate({ c06_guesses: a, c10_texts: c }, rng));
  const bad = runs.filter(r => r.err || !r.ended || r.implicit);
  if (bad.length) E(`path c06=${a} c10=${c}: ${bad.length}/${runs.length} sims failed: ${bad[0].err || (bad[0].implicit ? 'implicit end (no end block)' : 'did not end')}`);
  runs.forEach(r => r.scenes.forEach(s => allSceneHits.add(s)));
  const ws = runs.map(r => r.words).sort((x, y) => x - y);
  const chIds = [...new Set(runs.flatMap(r => r.choices.map(c => c.id)))];
  const majors = runs.map(r => r.choices.filter(c => c.major).length), totals = runs.map(r => r.choices.length);
  report.push({ path: `c06=${a} x c10=${c}`, scenes: runs[0].scenes.join(' > '), choices: chIds.map(i => MAJOR.has(i) ? i + '*' : i).join(' '),
    major: `${Math.min(...majors)}-${Math.max(...majors)}`, total: `${Math.min(...totals)}-${Math.max(...totals)}`,
    words: `min ${ws[0]} / avg ${Math.round(ws.reduce((x, y) => x + y, 0) / ws.length)} / max ${ws[ws.length - 1]}` });
}
for (const id of ids) if (!allSceneHits.has(id)) W(`scene ${id} never visited in simulation`);
let allWords = 0; (function count(arr) { for (const b of arr || []) { if (b.text && b.t !== 'choice') allWords += words(b.text); (b.items || []).forEach(it => allWords += words(it.text)); if (b.t === 'if') { count(b.then); count(b.else); } if (b.t === 'choice') { allWords += words(b.prompt); (b.options || []).forEach(o => { allWords += words(o.text); count(o.blocks); }); } } })([].concat(...ids.map(i => S[i].blocks)));

console.log(`EPISODE ${EP.id} "${EP.title}" — ${ids.length} scenes, ${Object.keys(choiceIds).length} choice ids, ${allWords} words written across all branches`);
console.log(`start=${EP.start}  phone ids: ${[...phoneIds].join(', ')}`);
console.log('\nPATHS (major choices marked *; inline choices sampled ' + SIMS + 'x per path)');
for (const r of report) console.log(`- ${r.path}: major ${r.major}, total choices ${r.total}, words ${r.words}\n    scenes: ${r.scenes}\n    choices: ${r.choices}`);
console.log(`\nERRORS (${errs.length})`); errs.forEach(e => console.log('  ' + e));
console.log(`WARNINGS (${warns.length})`); warns.forEach(w => console.log('  ' + w));
process.exit(errs.length ? 1 : 0);
