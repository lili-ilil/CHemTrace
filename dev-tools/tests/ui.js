// Steps (0.22.0): every step and its help box; the landscape panel of every compartment for every metal; every example,
// the release-pattern menu, urban runoff, microbes, the air weather and sampling plan (0.25.0, 0.26.0), compare sites, the priority-list import,
// remedial targets and Morris. Screenshots in tests/out/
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
  // new sources (0.23.0): excavated rock (arsenic) and rock-glacier drainage (nickel) give their release rows without NaN
  for(const [m, md, row] of [['As', 'spoil', 'aba'], ['Ni', 'rockgl', 'rgRel']]){
    await p.selectOption('#metalSel', m); await p.waitForTimeout(250); await go('inputs'); await tabOf('#f-medium'); await p.selectOption('#f-medium', md); await p.waitForTimeout(700);
    const ns = await p.evaluate(r => ({rows:document.querySelectorAll('#resGrid .res').length, txt:[...document.querySelectorAll('#resGrid .res')].map(x => x.innerText).join(' '), bad:/undefined|\bNaN\b/.test(document.querySelector('#resGrid').innerText)}), row);
    const hit = await p.evaluate(() => [...document.querySelectorAll('#resGrid .res .rl span:first-child')].map(x => x.textContent).filter(t => /Acid–base|rock-glacier|Lake: residence|colloids|labile/.test(t)));
    if(ns.bad || !hit.length) fails++; console.log('New source', m, md, '→', hit.join(' · '));
    await p.selectOption('#f-medium', 'soil'); await p.waitForTimeout(400);
  }
  // 0.24.0: waste source (pH phases, VVEA limits), clay layer in the profile, remediation options and sampling rules
  await p.selectOption('#metalSel', 'Zn'); await p.waitForTimeout(250); await go('inputs'); await tabOf('#f-medium'); await p.selectOption('#f-medium', 'waste'); await p.waitForTimeout(800);
  const ws = await p.evaluate(() => ({hit:[...document.querySelectorAll('#resGrid .res .rl span:first-child')].map(x => x.textContent).filter(t => /pH phases|Leachable metal|Leachate|VVEA/.test(t)), bad:/undefined|\bNaN\b/.test(document.querySelector('#resGrid').innerText)}));
  if(ws.bad || ws.hit.length < 4) fails++; console.log('Waste source Zn →', ws.hit.join(' · '));
  await p.selectOption('#f-medium', 'soil'); await p.waitForTimeout(400);
  await tabOf('#f-depTex'); await p.selectOption('#f-depTex', 'silt'); await p.fill('#f-clayTh', '2'); await p.waitForTimeout(800);
  const pf = await p.evaluate(() => ({rows:[...document.querySelectorAll('#profileBox .pf-tbl tbody tr')].map(r => r.cells[0].innerText.trim()), bad:/undefined|\bNaN\b/.test(document.querySelector('#profileBox').innerText)}));
  if(pf.bad || !pf.rows.some(r => /Clay layer/.test(r)) || !pf.rows.some(r => /silt/.test(r))) fails++; console.log('Texture and clay layer → profile rows:', pf.rows.join(' · '));
  await p.selectOption('#f-depTex', ''); await p.fill('#f-clayTh', '0'); await p.waitForTimeout(500);
  await go('time'); await p.waitForTimeout(800);
  const rmo = await p.evaluate(() => ({rows:document.querySelectorAll('#rmBody tbody tr').length, svg:!!document.querySelector('#rmBody svg'), bad:/undefined|\bNaN\b/.test(document.querySelector('#rmBody').innerText)}));
  await p.selectOption('#rm-type', 'prb'); await p.waitForTimeout(600);
  const rmo2 = await p.evaluate(() => ({leg:(document.querySelector('#rmBody .sc-legend') || {}).innerText || '', on:(document.querySelector('#rmBody tr.on td') || {}).innerText || ''}));
  await p.selectOption('#rm-type', 'cap'); await p.waitForTimeout(400);
  if(rmo.bad || rmo.rows !== 6 || !rmo.svg || !/barrier/i.test(rmo2.on)) fails++; console.log('Remediation options →', rmo.rows, 'rows; selected:', rmo2.on.trim());
  await p.selectOption('#metalSel', 'Pb'); await p.waitForTimeout(250); await go('site'); await p.click('#loadExample'); await p.waitForTimeout(800);
  await go('act'); await p.waitForTimeout(600);
  const sr = await p.evaluate(() => { const t = document.querySelector('#planBody').innerText; return {soundings:/soundings/.test(t), wells:/30 m/.test(t) || !/Groundwater/.test(t)}; });
  if(!sr.soundings) fails++; console.log('Sampling rules in the plan →', JSON.stringify(sr));
  // 0.25.0: weather classes, plume rise, valley, station-year import, stack height in the remedial targets
  await go('inputs'); await tabOf('#f-medium'); await p.selectOption('#f-medium', 'air'); await p.waitForTimeout(600);
  await tabOf('#f-stabMode'); await p.fill('#f-exitV', '12'); await p.fill('#f-stackD', '1.5'); await p.fill('#f-gasT', '140'); await p.dispatchEvent('#f-gasT', 'input'); await p.waitForTimeout(600);
  await p.selectOption('#f-terrain', 'valley'); await p.waitForTimeout(600);
  const av = await p.evaluate(() => ({fields:['stabMode', 'terrain', 'valleyAz', 'valleyW', 'valleyH', 'valleyUp', 'exitV', 'stackD', 'gasT', 'heatQ'].filter(k => document.querySelector('#f-' + k)).length, wind:!!document.querySelector('#f-windFrom'),
    met:[...document.querySelectorAll('#resGrid .res')].map(r => r.innerText).find(t => /Weather and plume rise used/.test(t)) || '', bad:/undefined|\bNaN\b/.test(document.querySelector('#resGrid').innerText)}));
  if(av.bad || av.fields !== 10 || av.wind || !/plume rise \d/.test(av.met) || !/valley/.test(av.met)) fails++; console.log('Air weather, plume rise, valley →', av.fields, 'inputs;', av.met.replace(/\s+/g, ' ').slice(0, 140));
  const hrs = ["station_abbr;reference_timestamp;fkl010h0;dkl010h0;gre000h0"]; for(let h = 0; h < 2000; h++){ const d = new Date(Date.UTC(2024, 0, 1) + h * 3600000), hr = d.getUTCHours();
    hrs.push(`XYZ;${String(d.getUTCDate()).padStart(2, '0')}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.2024 ${String(hr).padStart(2, '0')}:00;${(hr > 9 && hr < 17 ? 3 : 1.2) + (h % 5) * 0.4};${h % 3 ? 225 : 45};${Math.max(0, Math.round(700 * Math.sin(Math.PI * (hr - 6) / 12)))}`); }
  const tmpW = require('path').join(OUT, 'hourly.csv'); require('fs').writeFileSync(tmpW, hrs.join('\n'));
  await tabOf('#impFile'); await p.setInputFiles('#impFile', tmpW); await p.waitForTimeout(1500); await p.click('[data-imp-met]'); await p.waitForTimeout(1200);
  const iw = await p.evaluate(() => ({msg:document.querySelector('#impMsg').textContent, mode:(document.querySelector('#f-stabMode') || {}).value}));
  if(!/Weather for dispersion set/.test(iw.msg) || iw.mode !== 'imp') fails++; console.log('Station year import →', iw.msg.slice(0, 90), '| mode', iw.mode);
  await go('act'); await p.click('#remBtn'); await p.waitForTimeout(3000);
  const sh = await p.evaluate(() => ({rows:[...document.querySelectorAll('#remH tbody tr')].map(r => r.cells[0].innerText.trim() + ': ' + r.cells[3].innerText.trim()), rec:[...document.querySelectorAll('#remBody table:first-of-type tbody tr td:first-child')].map(t => t.innerText.trim()), bad:/undefined|\bNaN\b/.test(document.querySelector('#remBody').innerText)}));
  if(sh.bad || sh.rows.length !== 2 || !sh.rec.some(t => /dust deposition/.test(t))) fails++; console.log('Air targets and stack height →', sh.rows.join(' · '));
  await go('inputs'); await tabOf('#impFile'); await p.click('[data-imp-met-del]').catch(() => {}); await p.waitForTimeout(300); await tabOf('#f-medium'); await p.selectOption('#f-medium', 'soil'); await p.selectOption('#f-terrain', 'open').catch(() => {}); await p.waitForTimeout(400);
  // 0.26.0: sampling plan, results 30 times the model, next points and source search for a release to air
  await tabOf('#f-medium'); await p.selectOption('#f-medium', 'air'); await p.waitForTimeout(600); await tabOf('#f-terrain'); await p.selectOption('#f-terrain', 'open'); await p.waitForTimeout(500);
  await go('time'); await p.waitForTimeout(2000);
  await p.click('#sam [data-sa=plan]'); await p.waitForTimeout(1200);
  const s1 = await p.evaluate(() => ({pins:document.querySelectorAll('.sam-pin').length, rows:document.querySelectorAll('#sam tbody tr').length, kinds:[...document.querySelectorAll('#sam tbody tr .sam-why b')].map(b => b.textContent)}));
  const sInp = await p.evaluate(() => JSON.parse(localStorage.getItem('smp-adv')).inp), sPr = await p.evaluate(inp => CHemTrace.predictAt('Pb', inp, inp.samples), sInp);
  for(let i = 0; i < sPr.length; i++){ await p.fill('#samv-' + i, String(+(sInp.samples[i].kind === 'ref' ? sPr[i].background : sPr[i].background + 30 * sPr[i].added).toPrecision(3))); await p.press('#samv-' + i, 'Tab'); await p.waitForTimeout(150); }
  await p.waitForTimeout(600);
  const s2 = await p.evaluate(() => ({out:(document.querySelector('#sam .sam-out') || {}).innerText || '', bad:/undefined|\bNaN\b/.test(document.querySelector('#sam').innerText)}));
  await p.click('#sam [data-sa=next]'); await p.waitForTimeout(1000);
  const s3r = await p.evaluate(() => ({rows:document.querySelectorAll('#sam tbody tr').length, settled:/No further points/.test(document.querySelector('#samMsg').textContent)})), s3 = s3r.rows;
  await p.click('#sam [data-sa=srch]').catch(() => {}); await p.waitForTimeout(2500);
  const s4 = await p.evaluate(() => ({txt:(document.querySelector('#sam .sam-src') || {}).innerText || '', pin:!!document.querySelector('.sam-srcpin'), bad:/undefined|\bNaN\b/.test(document.querySelector('#sam').innerText)}));
  const sFac = Number((s2.out.match(/\(([\d.]+)× your input/) || [])[1]);
  if(s1.pins !== 6 || s1.rows !== 6 || s1.kinds[0] !== 'Reference' || s2.bad || s4.bad || !(Math.abs(sFac / 30 - 1) < 0.1) || (s3 <= 6 && !s3r.settled) || !/Most likely at/.test(s4.txt) || !s4.pin) fails++;
  console.log('Sampling plan →', s1.kinds.join(', '), '| results 30× the model give', sFac + '×', '| next round', s3r.settled ? 'settled' : (s3 - 6) + ' points', '|', (s4.txt.split('\n').find(l => /Most likely/.test(l)) || 'no source found').slice(0, 80));
  await p.click('#sam [data-sa=clear]'); await p.click('#sam [data-sa=clear]'); await p.waitForTimeout(300);
  await go('inputs'); await tabOf('#f-medium'); await p.selectOption('#f-medium', 'soil'); await p.waitForTimeout(400);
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
