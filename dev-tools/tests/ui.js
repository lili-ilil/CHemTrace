// Steps (0.22.0): every step and its help box; the landscape panel of every compartment for every metal; every example,
// the release-pattern menu, urban runoff, microbes, compare sites, the priority-list import, remedial targets and Morris. Screenshots in tests/out/
const {chromium} = require('playwright'), path = require('path'), {URL, OUT, METALS} = require('./_base');
(async () => { const b = await chromium.launch(); const errs = []; const p = await b.newPage({viewport:{width:1400, height:950}});
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if(m.type() === 'error') errs.push(m.text()); });
  await p.goto(URL + '/index.html#step-site'); await p.waitForTimeout(800); let fails = 0;
  const go = async s => { await p.click('#stp-' + s); await p.waitForTimeout(300); };
  const tabOf = async id => p.evaluate(sel => { const el = document.querySelector(sel); const tp = el && el.closest('[role=tabpanel]'); if(tp) document.querySelector('#tab-' + tp.id.slice(3)).click(); }, id);
  // every step shows alone, and its help box opens with text
  for(const s of ['site', 'inputs', 'results', 'act', 'time', 'compare', 'export']){
    await go(s);
    const st = await p.evaluate(id => ({shown:[...document.querySelectorAll('.step')].filter(x => !x.hidden).map(x => x.dataset.step)}), s);
    await p.click(`#step-${s} .step-head .qbtn`); await p.waitForTimeout(100);
    const h = await p.evaluate(id => document.querySelector('#help-' + id).innerText.length, s);
    await p.click(`#step-${s} .step-head .qbtn`);
    if(st.shown.length !== 1 || st.shown[0] !== s || h < 200) fails++; console.log('Step', s, '→ shown', st.shown.join(','), '| help', h, 'characters');
  }
  await go('results');
  for(const m of METALS){
    await p.selectOption('#metalSel', m); await p.waitForTimeout(150);
    const bad = await p.evaluate(() => { const out = []; document.querySelectorAll('.hit').forEach(h => { h.dispatchEvent(new FocusEvent('focus')); if(/undefined|\bNaN\b/.test(document.querySelector('#panel').innerText)) out.push(h.dataset.c); }); return out; });
    if(bad.length) fails++; console.log('Explore', m, bad.length ? 'problems in ' + bad.join(', ') : 'ok');
  }
  await p.screenshot({path: path.join(OUT, 'results_landscape.png')});
  for(const m of METALS){
    await p.selectOption('#metalSel', m); await p.waitForTimeout(250); await go('site'); await p.click('#loadExample'); await p.waitForTimeout(700);
    const i = await p.evaluate(() => ({intro:document.querySelector('#resIntro').textContent.slice(0, 120), key:[...document.querySelectorAll('#resGrid .res')].slice(0, 3).map(r => r.querySelector('.rl span').textContent + ': ' + r.querySelector('.rv').textContent + ' [' + r.querySelector('.pill').textContent + ']'), bad:/undefined|\bNaN\b/.test(document.body.innerText)}));
    if(i.bad) fails++; console.log('\nAdvanced', m, '·', i.intro); i.key.forEach(k => console.log('  ' + k));
  }
  await p.selectOption('#metalSel', 'Pb'); await p.waitForTimeout(200); await go('inputs'); await tabOf('#f-medium');
  // Calculate opens the results; the input tabs have their own help
  await p.click('#tp-rel .qbtn'); const th = await p.evaluate(() => document.querySelector('#th-rel').innerText.length); await p.click('#tp-rel .qbtn');
  await p.click('#step-inputs [data-calc]'); await p.waitForTimeout(500);
  const calc = await p.evaluate(() => [...document.querySelectorAll('.step')].filter(x => !x.hidden).map(x => x.dataset.step)[0]);
  if(calc !== 'results' || th < 100) fails++; console.log('Calculate →', calc, '| tab help', th, 'characters');
  await go('inputs'); await tabOf('#f-medium');
  for(const md of ["soil", "gw", "river", "road", "sewer"]){ await p.selectOption('#f-medium', md); await p.waitForTimeout(400);
    console.log('Release pattern, Pb to', md, '→', await p.evaluate(() => { const e = document.querySelector('#f-pattern'); return e ? (e.disabled ? 'fixed: ' : 'free: ') + [...e.options].map(o => o.textContent).join('/') : 'missing'; })); }
  // urban runoff: every drainage system for copper and zinc, with a metal roof
  for(const m of ["Cu", "Zn"]){ await p.selectOption('#metalSel', m); await p.waitForTimeout(250);
    await tabOf('#f-swSys');
    for(const sys of ["comb", "sep", "inf"]){ await p.selectOption('#f-swSys', sys); await p.waitForTimeout(150); await p.fill('#f-swRoofM', '1000'); await p.dispatchEvent('#f-swRoofM', 'input'); await p.waitForTimeout(600);
      const i = await p.evaluate(() => ({w:[...document.querySelectorAll('#resGrid .res')].map(r => r.querySelector('.rl span').textContent + ': ' + r.querySelector('.rv').textContent).filter(t => /Washed|Where it goes|low flow/.test(t)), bad:/undefined|\bNaN\b/.test(document.body.innerText)}));
      if(i.bad || !i.w.length) fails++; console.log('Urban runoff', m, sys, '→', i.w.join(' · ') || 'no rows'); } }
  // microbes: switch on for a soil chromate release, the results and the microbes box change, no NaN
  await p.selectOption('#metalSel', 'Cr'); await p.waitForTimeout(250); await go('site'); await p.click('#loadExample'); await p.waitForTimeout(700);
  await go('inputs'); await tabOf('#f-medium'); await p.selectOption('#f-medium', 'soil'); await p.waitForTimeout(400);
  await p.click('#tab-mic'); await p.waitForTimeout(200); await p.selectOption('#f-microbes', 'on'); await p.waitForTimeout(800);
  const mbx = await p.evaluate(() => ({rows:document.querySelectorAll('#mbBox .mb-eff tbody tr').length, prof:document.querySelectorAll('#profileBox .pf-tbl tbody tr').length, bad:/undefined|\bNaN\b/.test(document.querySelector('#mbBox').innerText + document.querySelector('#profileBox').innerText)}));
  await p.selectOption('#f-microbes', 'off'); await p.waitForTimeout(600);
  if(mbx.bad || mbx.rows < 3 || mbx.prof < 3) fails++; console.log('Microbes on → effect rows', mbx.rows, '| soil profile rows', mbx.prof);
  // compare sites: add two scenarios, check the ranking table and remove them again
  await go('compare');
  await p.evaluate(() => { try{ localStorage.removeItem('smp-cmp'); }catch(e){} });
  await p.fill('#cmpName', 'Test A'); await p.click('#cmpAdd'); await p.waitForTimeout(300);
  await p.selectOption('#metalSel', 'Pb'); await p.waitForTimeout(250); await go('site'); await p.click('#loadExample'); await p.waitForTimeout(700); await go('compare');
  await p.fill('#cmpName', 'Test B'); await p.click('#cmpAdd'); await p.waitForTimeout(300);
  const cm = await p.evaluate(() => ({rows:[...document.querySelectorAll('#cmpBody tbody tr')].map(r => r.cells[1].innerText.split('\n')[0] + ': ' + r.cells[3].innerText), bad:/undefined|\bNaN\b/.test(document.querySelector('#cmp').innerText)}));
  if(cm.bad || cm.rows.length !== 2) fails++; console.log('Compare sites →', cm.rows.join(' · '));
  await p.click('#cmpClear'); await p.waitForTimeout(200);
  // priority list: import a small site table; remedial targets render
  const tmp = require('path').join(OUT, 'sites.csv'); require('fs').writeFileSync(tmp, "name;metal;release;amount_kg_per_yr;soil_pH;groundwater_measured_ug_L\nRange;Pb;soil;400;6,5;4\nGarden;Cd;soil;0.5;5.8;\nWell field;As;groundwater;0.05;7;\n");
  await p.setInputFiles('#cmpImport', tmp); await p.waitForTimeout(2500);
  const im = await p.evaluate(() => ({rows:document.querySelectorAll('#cmpBody tbody tr').length, msg:document.querySelector('#cmpMsg').textContent, check:(document.querySelector('#cmpBody tbody tr td:nth-child(7)') || {}).innerText || '', bad:/undefined|\bNaN\b/.test(document.querySelector('#cmp').innerText)}));
  if(im.bad || im.rows < 3 || !im.check) fails++; console.log('Priority list import →', im.msg, '| first check:', im.check.split('\n')[0]);
  await p.click('#cmpClear'); await p.waitForTimeout(200);
  await go('act'); await p.click('#remBtn'); await p.waitForTimeout(1200);
  const rm = await p.evaluate(() => ({rows:document.querySelectorAll('#remBody tbody tr').length, txt:document.querySelector('#remBody').innerText.slice(0, 160), bad:/undefined|\bNaN\b/.test(document.querySelector('#remBody').innerText)}));
  if(rm.bad) fails++; console.log('Remedial targets →', rm.rows, 'receptors');
  // global sensitivity: the Morris check renders a ranked table
  await go('results'); await p.click('#morrisBtn'); await p.waitForTimeout(900);
  const mo = await p.evaluate(() => ({rows:document.querySelectorAll('#morrisOut .sens-row:not(.sens-hd)').length, bad:/undefined|\bNaN\b/.test(document.querySelector('#morrisOut').innerText), first:(document.querySelector('#morrisOut .sens-row:not(.sens-hd) .sl') || {}).textContent}));
  if(mo.bad || !mo.rows) fails++; console.log('Morris check →', mo.rows, 'inputs, first:', mo.first);
  console.log('\npage errors:', errs); await b.close(); process.exit(fails || errs.length ? 1 : 0); })();
