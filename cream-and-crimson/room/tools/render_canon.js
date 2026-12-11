// usage: node render_canon.js <episodeId> [outFile]
// Renders the episode's text AS PLAYED on the canon path: every earlier episode and this one are
// simulated with choices forced from room/story/save_after_<id>.md. For an episode with no save yet
// (e.g. a finale not played), choices are shown with ALL options and the path follows option 0,
// marked [UNPLAYED: following option 0].
const fs = require('fs'), vm = require('vm'), path = require('path');
const EPDIR = path.join(__dirname, '../../game/episodes'), STORY = path.join(__dirname, '../story');
const target = process.argv[2], out = process.argv[3];
let man = []; vm.runInNewContext(fs.readFileSync(path.join(EPDIR, 'manifest.js'), 'utf8'), { CC: { manifest: l => man = l } });
const key = e => (e.season ?? 1) * 1000 + (e.number ?? 0);
const list = man.filter(m => !m.hidden).sort((a, b) => key(a) - key(b));
const ti = list.findIndex(m => m.id === target); if (ti < 0) { console.error('no such episode ' + target); process.exit(1); }
const loadEp = id => { let e; const m = list.find(x => x.id === id); vm.runInNewContext(fs.readFileSync(path.join(EPDIR, m.file || id + '.js'), 'utf8'), { CC: { registerEpisode: x => e = x } }); return e; };
const forced = {};
function readSave(id) { const f = path.join(STORY, 'save_after_' + id + '.md'); if (!fs.existsSync(f)) return false; const txt = fs.readFileSync(f, 'utf8');
  for (const m of txt.matchAll(/^- `(\w+)` \([^)]*\) option (\d+)/gm)) forced[m[1]] = +m[2];
  for (const m of txt.matchAll(/^- ([a-z]\w*) ([^:\n]+?):/gm)) if (forced[m[1]] === undefined) forced[m[1]] = m[2].trim();
  return true; }
const SAFE = new Set(['Math', 'Number', 'String', 'Boolean', 'Array', 'Object', 'JSON', 'parseInt', 'parseFloat', 'isNaN', 'undefined', 'NaN', 'Infinity']);
const fnCache = new Map();
const compile = expr => { let fn = fnCache.get(expr); if (!fn) { fn = new Function('__sc', 'with(__sc){ return (' + expr + '\n); }'); fnCache.set(expr, fn); } return fn; };
function scope(st) {
  const statP = new Proxy(st.stats, { get: (o, k) => typeof k !== 'string' ? undefined : (k in o ? o[k] : 0) });
  const chose = (id, opt) => { const rows = st.history.filter(h => h.choiceId === id); if (!rows.length) return false; if (opt === undefined) return true; const h = rows[rows.length - 1]; if (typeof opt === 'number') return h.option === opt; const o = String(opt).toLowerCase(); return String(h.text || '').toLowerCase() === o || String(h.tag || '').toLowerCase() === o; };
  const b = { stat: statP, s: statP, flag: st.flags, f: st.flags, has: n => !!st.flags[n], chose };
  return new Proxy({}, { has: (o, k) => typeof k === 'string' && !SAFE.has(k), get: (o, k) => typeof k !== 'string' ? undefined : (k in b ? b[k] : undefined) });
}
const evalCond = (st, c) => { if (c === undefined || c === null || c === '') return true; try { return !!compile(String(c))(scope(st)); } catch (e) { return false; } };
function applyFx(st, fx) { if (!fx) return; for (const [k, v] of Object.entries(fx.stat || {})) st.stats[k] = (+st.stats[k] || 0) + (+v || 0); for (const [k, v] of Object.entries(fx.setStat || {})) st.stats[k] = +v || 0; for (const [k, v] of Object.entries(fx.flag || {})) st.flags[k] = JSON.parse(JSON.stringify(v)); }
function run(ep, st, emit, unplayed) {
  const S = ep.scenes; let scene = ep.start; const seen = new Set();
  outer: while (scene) {
    if (!S[scene] || seen.has(scene)) { emit(`[RENDER STOP: ${scene}]`); break; } seen.add(scene);
    const sc = S[scene]; emit(`\n## SCENE ${scene}${sc.title ? ' — ' + sc.title : ''}${sc.time ? ' (' + sc.time + ')' : ''}${sc.pov ? ' [POV ' + sc.pov + ']' : ''}${sc.location ? ' @ ' + sc.location : ''}\n`);
    const stack = [{ arr: sc.blocks || [], i: 0, then: null }];
    while (stack.length) {
      const fr = stack[stack.length - 1];
      if (fr.i >= fr.arr.length) { stack.pop(); if (fr.then) { scene = fr.then; continue outer; } continue; }
      const b = fr.arr[fr.i++];
      switch (b.t) {
        case 'p': emit(b.text); break;
        case 'beat': emit('— ' + b.text); break;
        case 'card': emit('[CARD] ' + b.text); break;
        case 'set': applyFx(st, b.fx); break;
        case 'if': { const br = evalCond(st, b.cond) ? b.then : b.else; if (br && br.length) stack.push({ arr: br, i: 0, then: null }); break; }
        case 'phone': emit('[PHONE' + (b.label ? ' ' + b.label : '') + ']\n' + (b.items || []).map(it => `  ${it.from || it.who || ''}${it.time ? ' (' + it.time + ')' : ''}: ${it.text}`).join('\n')); break;
        case 'goto': scene = b.scene; continue outer;
        case 'end': scene = null; continue outer;
        case 'choice': {
          const vis = (b.options || []).map((o, k) => ({ o, k })).filter(x => evalCond(st, x.o.cond));
          if (!vis.length) break;
          const fv = forced[b.id]; let pick;
          if (fv !== undefined) pick = typeof fv === 'number' ? vis.find(x => x.k === fv) : vis.find(x => String(x.o.tag || '').toLowerCase() === String(fv).toLowerCase());
          if (!pick) pick = vis[0];
          if (emit.quiet !== true) {
            emit(`\n>> CHOICE ${b.id}: `);
            for (const x of vis) emit(`   ${x === pick ? (unplayed ? '[UNPLAYED: following option 0] ->' : 'CHOSEN ->') : '   (not chosen)'} [${x.o.tag || x.k}] ${x.o.text}${x.o.locked || x.o.lockedHint ? ' {locked: ' + (x.o.lockedHint || '') + '}' : ''}`);
          }
          st.history.push({ ep: ep.id, choiceId: b.id, option: pick.k, text: pick.o.text, tag: pick.o.tag || null });
          applyFx(st, pick.o.fx);
          if (pick.o.goto) { scene = pick.o.goto; continue outer; }
          if (pick.o.blocks && pick.o.blocks.length) { stack.push({ arr: pick.o.blocks, i: 0, then: pick.o.then || null }); break; }
          if (pick.o.then) { scene = pick.o.then; continue outer; }
          break;
        }
      }
    }
    if (S[scene] && S[scene].next) { scene = S[scene].next; continue; }
    scene = null;
  }
}
const st = { stats: {}, flags: {}, history: [] };
const silent = () => {}; silent.quiet = true;
for (let i = 0; i < ti; i++) { readSave(list[i].id); run(loadEp(list[i].id), st, silent); st.history.push({ ep: list[i].id, ended: true }); }
const played = readSave(target);
const lines = []; const emit = s => lines.push(s);
const ep = loadEp(target);
emit(`# ${target.toUpperCase()} "${ep.title || ''}" — AS PLAYED on the canon path${played ? '' : ' (NOT YET PLAYED: choices show all options; flow follows option 0)'}`);
run(ep, st, emit, !played);
emit('\n## END STATE (stats/flags after this episode on this path)\n' + JSON.stringify({ stats: st.stats }, null, 0));
const txt = lines.join('\n\n').replace(/\n{3,}/g, '\n\n');
if (out) { fs.writeFileSync(out, txt); console.log(out + ': ' + txt.split(/\s+/).length + ' words'); } else process.stdout.write(txt);
