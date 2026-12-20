// Automated playtest: full match flow in headless Chromium (Playwright).
// Usage: node test.mjs   (screenshots -> shots/, exits non-zero on console/page errors)
import http from 'http'; import fs from 'fs'; import path from 'path';
import { fileURLToPath } from 'url';
const root = path.dirname(fileURLToPath(import.meta.url));
let chromium;
try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = await import('/home/hatch/workspace/makefun/.shot-tools/node_modules/playwright/lib/server/registry/index.js').catch(()=>({}))); }
if (!chromium) {
  const { createRequire } = await import('module');
  const req = createRequire(import.meta.url);
  try { chromium = req('/home/hatch/workspace/makefun/.shot-tools/node_modules/playwright').chromium; }
  catch { chromium = req('/home/hatch/workspace/custom-skills/playwright-skill/node_modules/playwright').chromium; }
}
const MIME = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.mjs':'text/javascript'};
const server = http.createServer((req,res)=>{
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0] === '/' ? '/index.html' : req.url.split('?')[0]));
  fs.readFile(p,(e,d)=>{ if(e){res.writeHead(404);res.end('nf');}
    else { res.writeHead(200,{'Content-Type':MIME[path.extname(p)]||'application/octet-stream'}); res.end(d); } });
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base = `http://127.0.0.1:${server.address().port}`;
fs.mkdirSync(path.join(root,'shots'),{recursive:true});
const errors=[]; const log=[];
const exe = process.env.CHROME_EXE || '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-linux64/chrome-headless-shell';
const browser = await chromium.launch({executablePath: fs.existsSync(exe)?exe:undefined, args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const page = await browser.newPage({viewport:{width:1024,height:640}});
page.on('console',m=>{ if(m.type()==='error') errors.push('console: '+m.text()); });
page.on('pageerror',e=>errors.push('pageerror: '+e.message));
page.setDefaultTimeout(120000);
const shot = async name => { await page.screenshot({path:path.join(root,'shots',name+'.png'),timeout:120000}); log.push('shot '+name); };
const wait = ms => page.waitForTimeout(ms);
try {
  await page.goto(base+'/index.html'); await wait(900);
  await shot('01-menu');
  // ladder
  await page.click('#btn-play',{noWaitAfter:true}); await wait(400); await shot('02-ladder');
  await page.click('#btn-to-draft',{noWaitAfter:true}); await wait(400); await shot('03-draft-faction');
  await page.click('.faction-card:first-child',{noWaitAfter:true}); await wait(400); await shot('04-draft-pick');
  for (let i=0;i<8;i++){ await page.click('.draft-card:first-child',{noWaitAfter:true}); await wait(180); }
  await shot('05-draft-done');
  await page.click('#btn-start-duel',{noWaitAfter:true}); await wait(1600); await shot('06-arena-start');
  // play a card: give cheap unit, click it, click slot
  await page.evaluate(()=>{ __AD.give('prajurit-perunggu'); __AD.setEnergy(8); });
  await wait(300);
  const handCount = await page.locator('.hand-card').count();
  await page.locator('.hand-card').nth(handCount-1).click({force:true,noWaitAfter:true}); await wait(350);
  await shot('07-card-selected');
  await page.click('#slot-0-1-0',{noWaitAfter:true}); await wait(1500); await shot('08-emergence');
  // legendary arrival
  await page.evaluate(()=>{ __AD.give('zeus'); __AD.setEnergy(8); });
  await wait(250);
  const hc2 = await page.locator('.hand-card').count();
  await page.locator('.hand-card').nth(hc2-1).click({force:true,noWaitAfter:true}); await wait(250);
  await page.click('#slot-0-0-0',{noWaitAfter:true}); await wait(650); await shot('09-legendary-arrival');
  await wait(1600); await shot('10-legendary-standing');
  // second unit same lane as prajurit (lane1) then fusion via UI
  await page.evaluate(()=>{ __AD.give('pemanah-api'); __AD.setEnergy(8); });
  await wait(250);
  const hc3 = await page.locator('.hand-card').count();
  await page.locator('.hand-card').nth(hc3-1).click({force:true,noWaitAfter:true}); await wait(250);
  await page.click('#slot-0-1-1',{noWaitAfter:true}); await wait(1400);
  await page.evaluate(()=>__AD.setEnergy(8));
  await page.click('#slot-0-1-0',{noWaitAfter:true}); await wait(300);
  await page.click('#slot-0-1-1',{noWaitAfter:true}); await wait(400); await shot('11-fusion-ready');
  await page.click('#btn-fuse',{noWaitAfter:true}); await wait(2050); await shot('12-fusion');
  await wait(1600);
  // hero power (Olympus: target enemy unit or crystal) — end turn first so AI plays units
  await page.click('#btn-end',{noWaitAfter:true}); await page.waitForFunction(()=>__AD.state.turn===0,{timeout:120000}); await wait(800); await shot('13-after-combat-ai');
  const state1 = await page.evaluate(()=>({turn:__AD.state.turn,round:__AD.state.round,
    foeUnits:__AD.state.board.flatMap(l=>l[1]).filter(Boolean).length,
    myUnits:__AD.state.board.flatMap(l=>l[0]).filter(Boolean).length,
    crystals:__AD.state.sides.map(s=>s.crystals)}));
  log.push('state after round1 '+JSON.stringify(state1));
  await page.evaluate(()=>__AD.setEnergy(8));
  await page.click('#btn-hero',{noWaitAfter:true}); await wait(500); await shot('14-hero-targeting');
  const foeSlot = await page.evaluate(()=>{
    for(let l=0;l<3;l++)for(let s=0;s<2;s++) if(__AD.state.board[l][1][s]) return `#slot-1-${l}-${s}`;
    return '#crystal-1-0'; });
  await page.click(foeSlot,{noWaitAfter:true}); await wait(1600); await shot('15-hero-fired');
  // camera angle 2 (side view, depth proof)
  await page.evaluate(()=>__AD.setCamera([13,6.5,9],[0,1.2,-1])); await wait(700);
  await shot('16-camera-side');
  await page.evaluate(()=>__AD.clearCamera()); await wait(400);
  // arenas (unlock all, quick start each, screenshot)
  await page.evaluate(()=>__AD.unlockAll());
  for (const arena of ['olympus','sea','underworld','volcano']) {
    await page.evaluate(a=>__AD.quickStart('Sea',1,a), arena); await wait(1700);
    await page.evaluate(()=>{ __AD.give('kraken'); __AD.setEnergy(8); }); await wait(200);
    const n = await page.locator('.hand-card').count();
    await page.locator('.hand-card').nth(n-1).click({force:true,noWaitAfter:true}); await wait(200);
    await page.click('#slot-0-1-0',{noWaitAfter:true}); await wait(2300);
    await shot('17-arena-'+arena);
  }
  // surrender -> game over
  await page.click('#btn-surrender',{noWaitAfter:true}); await wait(1800); await shot('18-gameover');
  await page.click('#btn-gameover-menu',{force:true,noWaitAfter:true}); await wait(500);
  // collection
  await page.click('#btn-collection',{force:true,noWaitAfter:true}); await wait(700); await shot('19-collection');
  await page.click('#btn-collection-back',{force:true,noWaitAfter:true}); await wait(400);
  // tutorial
  await page.click('#btn-tutorial',{force:true,noWaitAfter:true}); await wait(1600); await shot('20-tutorial');
  for (let i=0;i<6;i++){ await page.click('#btn-tutorial-next',{force:true,noWaitAfter:true}); await wait(250); }
  await shot('21-tutorial-done');
  // narrow viewport
  await page.setViewportSize({width:480,height:900}); await wait(900);
  await shot('22-narrow-battle');
  await page.evaluate(()=>{ __AD.give('phoenix'); __AD.setEnergy(8); }); await wait(300);
  const n2 = await page.locator('.hand-card').count();
  await page.locator('.hand-card').nth(n2-1).scrollIntoViewIfNeeded();
  await page.locator('.hand-card').nth(n2-1).click({force:true,noWaitAfter:true}); await wait(300);
  await page.click('#slot-0-2-0',{noWaitAfter:true}); await wait(2400); await shot('23-narrow-phoenix');
  // gallery contact sheets per faction (accumulate stats across all 4 sheets = 43 models)
  await page.setViewportSize({width:1280,height:1000});
  const allStats = {};
  for (const fac of ['Olympus','Sea','Underworld','Fusion']) {
    await page.goto(base+'/gallery.html?sheet='+fac,{waitUntil:'domcontentloaded'}); await page.waitForSelector('.cell img.model'); await wait(1200);
    await page.screenshot({path:path.join(root,'shots','24-gallery-'+fac.toLowerCase()+'.png'),fullPage:true,timeout:90000});
    Object.assign(allStats, await page.evaluate(()=>window.__galleryStats));
    log.push('shot gallery '+fac);
  }
  const models = Object.entries(allStats).sort((a,b)=>b[1].triangles-a[1].triangles);
  const totalTris = models.reduce((a,[,s])=>a+s.triangles,0);
  const worst12 = models.slice(0,12);
  log.push(`gallery models=${models.length}/43 avgTris=${Math.round(totalTris/Math.max(1,models.length))} max=${models[0][0]} ${models[0][1].triangles} tris/${models[0][1].meshes} meshes`);
  log.push(`worst-case 12 units (heaviest models): ${worst12.reduce((a,[,s])=>a+s.triangles,0)} tris, ${worst12.reduce((a,[,s])=>a+s.meshes,0)} meshes [${worst12.map(([k])=>k).join(',')}]`);
  // FPS probe in battle (swiftshader — not real GPU)
  await page.goto(base+'/index.html'); await wait(800);
  await page.evaluate(()=>__AD.quickStart('Olympus',0,'sunset')); await wait(1500);
  // full board: place the 12 heaviest models in the 12 slots for render-cost proof
  await page.evaluate(slugs=>{
    const LANE_X=[-4.9,0,4.9], Z={1:[-3.1,-1.05],0:[1.35,3.55]}; let i=0;
    for(const side of [1,0]) for(let lane=0;lane<3;lane++) for(let slot=0;slot<2;slot++){
      const slug=slugs[i++], root=AD.MODELS.buildModel(slug,window.THREE);
      root.position.set(LANE_X[lane],0.27,Z[side][slot]);
      root.rotation.y=side===0?0.62:-0.55;
      root.scale.setScalar(1.38*(AD.MODELS.RARITY_SCALE[AD.DATA.bySlug[slug].rarity]||1));
      root.userData.seed=i; __AD.scene.add(root); __AD.models.set('perf'+i,root);
    }
  }, worst12.map(([k])=>k));
  await wait(1200); await shot('25-full-board-12units');
  const ri = await page.evaluate(()=>__AD.renderInfo());
  log.push(`full-board renderInfo: ${ri.calls} draw calls, ${ri.tris} triangles (arena + 12 heaviest units, swiftshader)`);
  const fps = await page.evaluate(()=>__AD.fpsProbe());
  log.push('fps (swiftshader headless) ≈ '+fps.toFixed(1));
} catch (e) {
  errors.push('test exception: '+e.message);
  try { await shot('99-failure'); } catch {}
}
console.log(log.join('\n'));
console.log(errors.length ? 'ERRORS:\n'+errors.join('\n') : 'NO CONSOLE/PAGE ERRORS');
await browser.close(); server.close();
process.exit(errors.length?1:0);
