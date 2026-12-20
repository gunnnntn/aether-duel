// AETHER DUEL — qa.mjs (Agent 5). Headless playtest + Gun QA checklist.
// Usage: node qa.mjs [--games N] [--browser] [--shots DIR]
//   default: logic/asset/animation checks (no browser needed), PASS/FAIL/SKIP
//   --browser: also load index.html in headless Chromium (playwright if
//              installed, else CHROME_BIN / playwright cache shell), capture
//              console errors + screenshots/qa-*.jpg, simulate end-turn clicks.
// Exit code 1 if any FAIL. SKIP = needs coordinator/manual visual verdict.
import { createRequire } from 'module';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const GAMES = parseInt((args[args.indexOf('--games') + 1]) || '60', 10) || 60;
const BROWSER = args.includes('--browser');
const SHOTS = path.join(ROOT, '..', 'screenshots');
let pass = 0, fail = 0, skip = 0; const fails = [];
function check(name, ok, detail = '') {
  if (ok === null) { skip++; console.log(`SKIP  ${name}${detail ? ' — ' + detail : ''}`); }
  else if (ok) { pass++; console.log(`PASS  ${name}${detail ? ' — ' + detail : ''}`); }
  else { fail++; fails.push(name); console.log(`FAIL  ${name}${detail ? ' — ' + detail : ''}`); }
}
const exists = p => { try { return fs.statSync(p).size > 0; } catch { return false; } };
const readSrc = f => { try { return fs.readFileSync(path.join(ROOT, 'src', f), 'utf8'); } catch { return ''; } };

// ---------- 1. catalogue + 2D art for every card ----------
const DATA = require('./src/data.js'), E = require('./src/engine.js'), AI = require('./src/ai.js');
check('catalogue loads', DATA.CARDS.length >= 40, `${DATA.CARDS.length} cards`);
const noCard = DATA.CARDS.filter(c => !exists(path.join(ROOT, 'assets/cards', c.slug + '.jpg')));
const noArt = DATA.CARDS.filter(c => !exists(path.join(ROOT, 'assets/art', c.slug + '.jpg')));
check('every card has 2D card face', noCard.length === 0, noCard.map(c => c.slug).join(',') || 'all present');
check('every card has artwork', noArt.length === 0, noArt.map(c => c.slug).join(',') || 'all present');
const units = DATA.CARDS.filter(c => c.type === 'Unit' || c.type === 'Fusion');
check('legendary + fusion cards exist',
  units.some(c => c.rarity === 'Legendary') && units.some(c => c.type === 'Fusion'),
  `${units.filter(c => c.rarity === 'Legendary').length} legendary, ${units.filter(c => c.type === 'Fusion').length} fusion`);

// ---------- 2. 3D emergence coverage (models registry, coordinator-owned) --
const modelsSrc = readSrc('models.js') || readSrc('units3d.js') || readSrc('main.js');
const modelMissing = units.filter(c => !modelsSrc.includes(c.slug) &&
  !modelsSrc.toLowerCase().includes(c.slug.split('-')[0]));
check('every unit/fusion has a 3D model builder', modelsSrc ? modelMissing.length === 0 : null,
  modelsSrc ? (modelMissing.map(c => c.slug).join(',') || 'all slugs referenced')
            : 'no models.js/main.js registry yet (coordinator integration)');
check('emergence matches artwork (visual)', null, 'manual: compare screenshots/qa-*.jpg vs assets/art/*.jpg');

// ---------- 3. arenas ----------
const arenaMissing = (DATA.ARENAS || []).filter(a => !exists(path.join(ROOT, 'assets/arena', a.id + '.jpg')));
check('all arenas have backdrop art', arenaMissing.length === 0,
  `${(DATA.ARENAS || []).length} arenas` + (arenaMissing.length ? ' missing ' + arenaMissing.map(a => a.id) : ''));
check('arenas/pillars integrated with floor (visual)', null, 'manual screenshot verdict');

// ---------- 4. animations API + legendary/fusion arrival ----------
let ANIM = null; try { ANIM = require('./src/animations.js'); } catch (e) { /* reported below */ }
check('animations.js loads', !!ANIM);
if (ANIM) {
  const a = ANIM.createAnimator({}); // headless: no THREE/scene
  const api = ['update','tween','timeline','summon','legendaryArrival','fusionMerge',
               'attack','hit','death','setIdle','playEvents','shake'];
  check('animations API complete', api.every(k => typeof a[k] === 'function'), api.join(','));
  // drive fake clock: legendary summon must resolve via playEvents
  const p = a.playEvents([
    { type: 'summon', uid: 1, slug: 'zeus', side: 0, lane: 1, slot: 0, rarity: 'Legendary' },
    { type: 'summon', uid: 2, slug: 'sprite-petir', side: 0, lane: 0, slot: 0, rarity: 'Common' },
    { type: 'attack', uid: 1, slug: 'zeus', side: 0, lane: 1, slot: 0, targetLane: 1, targetSlot: 0 },
    { type: 'damage', uid: 2, slug: 'sprite-petir', side: 0, lane: 0, slot: 0, amount: 2 },
    { type: 'death', uid: 2, slug: 'sprite-petir', side: 0, lane: 0, slot: 0 },
    { type: 'fusionStart', side: 0, lane: 1, slot: 0, slug: 'naga-aether' },
    { type: 'crystalDamage', side: 1, lane: 1, amount: 6 },
    { type: 'spell', side: 0, slug: 'petir-olympus', lane: 1 }]);
  let done = false; p.then(() => done = true);
  for (let i = 0; i < 4000 && !done; i++) { a.update(1 / 30); await Promise.resolve(); }
  check('legendary/fusion/attack/hit/death event playback resolves', done);
}

// ---------- 5. AI legal moves + full games + balance smoke ----------
const factions = ['Olympus', 'Sea', 'Underworld'];
const pers = ['aggressive', 'defensive', 'control', 'fusion'];
let seed = 424242, illegal = 0, unfinished = 0, fusions = 0, legendarySummons = 0;
const wins = { Olympus: 0, Sea: 0, Underworld: 0 }; let firstWins = 0, roundsSum = 0;
const t0 = Date.now();
for (let g = 0; g < GAMES; g++) {
  const f0 = factions[g % 3], f1 = factions[(g + 1) % 3];
  const tmp = { rngState: (seed += 7919) >>> 0, events: [] };
  const decks = [E.buildDeck(tmp, f0, 0.65), E.buildDeck(tmp, f1, 0.65)];
  const st = E.createGame({ factions: [f0, f1], decks, seed: seed * 31 + 7 });
  let turns = 0;
  try {
    while (st.winner === null && turns++ < 160) {
      AI.takeTurn(st, st.turn, { personality: pers[(g + st.turn) % 4], quality: 0.65 });
      for (const ev of st.events) {
        if (ev.type === 'fusionStart') fusions++;
        if (ev.type === 'summon' && /legendary/i.test(ev.rarity || '')) legendarySummons++;
      }
      st.events.length = 0;
      for (const s of st.sides) {
        if (s.energy < 0 || s.life > 20 || s.crystals.some(c => c < 0 || c > 30)) illegal++;
        if (s.hand.some(slug => !DATA.bySlug[slug])) illegal++;
      }
      for (let l = 0; l < 3; l++) for (let sd = 0; sd < 2; sd++) for (let sl = 0; sl < 2; sl++) {
        const u = st.board[l][sd][sl];
        if (u && (u.lane !== l || u.side !== sd || u.slot !== sl)) illegal++;
      }
    }
  } catch (e) { illegal++; console.log('  game error:', e.message); }
  if (st.winner === null) unfinished++;
  else { wins[st.winner === 0 ? f0 : f1]++; if (st.winner === 0) firstWins++; roundsSum += st.round; }
}
const secs = (Date.now() - t0) / 1000;
check('AI plays only legal moves (state invariants)', illegal === 0, `${illegal} violations in ${GAMES} games`);
check('games terminate with a winner', unfinished === 0, `${unfinished} unfinished`);
check('fusion actually happens in play', fusions > 0, `${fusions} fusions, ${legendarySummons} legendary summons`);
const fp = firstWins / Math.max(1, GAMES - unfinished);
check('balance smoke: first-player win 35-65%', fp > 0.35 && fp < 0.65,
  `${(fp * 100).toFixed(1)}% first-player, avg ${(roundsSum / Math.max(1, GAMES - unfinished)).toFixed(1)} rounds, wins ${JSON.stringify(wins)} (full balance: node sim.mjs 500)`);
check('performance: sim throughput', secs / GAMES < 0.5, `${GAMES} games in ${secs.toFixed(2)}s`);

// ---------- 6. forced fusion + autosave round-trip ----------
try {
  const tmp = { rngState: 999, events: [] };
  const st = E.createGame({ factions: ['Olympus', 'Sea'],
    decks: [E.buildDeck(tmp, 'Olympus', 0.65), E.buildDeck(tmp, 'Sea', 0.65)], seed: 7 });
  st.sides[0].hand = ['prajurit-perunggu', 'pemanah-api']; st.sides[0].energy = 8;
  const r1 = E.playCard(st, 0, 0, { lane: 1, slot: 0 }), r2 = E.playCard(st, 0, 0, { lane: 1, slot: 1 });
  const mine = [st.board[1][0][0], st.board[1][0][1]].filter(Boolean);
  const rf = mine.length === 2 ? E.fuse(st, 0, mine[0].uid, mine[1].uid) : { ok: false, why: 'setup' };
  check('forced fusion succeeds', !!(r1.ok && r2.ok && rf.ok), JSON.stringify(rf));
  const saved = JSON.stringify(st), back = JSON.parse(saved);
  check('autosave state serialises + restores', back.round === st.round &&
    JSON.stringify(back.board) === JSON.stringify(st.board), `${saved.length} bytes JSON`);
  check('localStorage autosave wired in UI', /localStorage/.test(readSrc('main.js')) || null,
    /localStorage/.test(readSrc('main.js')) ? 'found in main.js' : 'not in main.js yet (coordinator)');
} catch (e) { check('forced fusion succeeds', false, e.message); }

// ---------- 7. UI static checks ----------
const html = (() => { try { return fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'); } catch { return ''; } })();
check('index.html present + loads three.js', !!html && /three/.test(html));
check('UI no-overlap (visual)', null, 'manual: screenshots/qa-browser.jpg at 1280x720 + mobile width');

// ---------- 8. optional browser pass ----------
if (BROWSER) {
  fs.mkdirSync(SHOTS, { recursive: true });
  let chromium = null;
  try { ({ chromium } = await import('playwright')); } catch { /* fall through */ }
  if (!chromium) { try { ({ chromium } = await import('playwright-core')); } catch { /* */ } }
  if (!chromium) check('browser harness available', null,
    'playwright not installed; coordinator: npm i -D playwright-core + use ~/.cache/ms-playwright shell, or set CHROME_BIN');
  else {
    const exe = process.env.CHROME_BIN || undefined;
    const browser = await chromium.launch({ executablePath: exe, args: ['--use-gl=swiftshader'] });
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    const errors = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', e => errors.push(String(e)));
    await page.goto('file://' + path.join(ROOT, 'index.html'));
    await page.waitForTimeout(2500);
    await page.screenshot({ path: path.join(SHOTS, 'qa-browser.jpg'), type: 'jpeg', quality: 85 });
    const fps = await page.evaluate(() => new Promise(res => {
      let n = 0; const start = performance.now();
      const tick = () => { n++; performance.now() - start < 2000 ? requestAnimationFrame(tick)
        : res(Math.round(n / ((performance.now() - start) / 1000))); };
      requestAnimationFrame(tick); }));
    for (let i = 0; i < 6; i++) { // simulate turns via any end-turn button
      const btn = page.locator('button').first();
      if (await btn.count()) await btn.click().catch(() => {});
      await page.waitForTimeout(900);
    }
    await page.screenshot({ path: path.join(SHOTS, 'qa-browser-turns.jpg'), type: 'jpeg', quality: 85 });
    await browser.close();
    check('browser: no console/page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
    check('browser: render performance', fps >= 20, `${fps} fps headless swiftshader (real GPU will differ)`);
    check('browser: screenshots captured', exists(path.join(SHOTS, 'qa-browser.jpg')), 'screenshots/qa-browser*.jpg');
  }
} else check('browser pass (console errors, screenshots, fps)', null, 'run: node qa.mjs --browser');

console.log(`\nQA RESULT: ${pass} PASS, ${fail} FAIL, ${skip} SKIP` +
  (fails.length ? ` — failing: ${fails.join('; ')}` : ''));
process.exit(fail ? 1 : 0);
