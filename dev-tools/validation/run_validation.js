// Validation harness: runs every case in cases.csv through the website's scripting API and compares it with the measured value.
// Usage: node dev-tools/validation/run_validation.js [cases.csv]   (site served at CHEMTRACE_URL, default http://localhost:8765)
// Writes results.json, report.md and summary.html (the table pasted into docs/validation.html) next to this script.
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
const URL = (process.env.CHEMTRACE_URL || 'http://localhost:8765').replace(/\/$/, '');
const DIR = __dirname, FILE = process.argv[2] || path.join(DIR, 'cases.csv');

function parseCSV(text){
  const rows = []; let row = [], cur = '', q = false;
  for(let i = 0; i < text.length; i++){
    const c = text[i];
    if(q){ if(c === '"'){ if(text[i + 1] === '"'){ cur += '"'; i++; } else q = false; } else cur += c; }
    else if(c === '"') q = true;
    else if(c === ','){ row.push(cur); cur = ''; }
    else if(c === '\n' || c === '\r'){ if(c === '\r' && text[i + 1] === '\n') i++; row.push(cur); cur = ''; if(row.some(x => x !== '')) rows.push(row); row = []; }
    else cur += c;
  }
  if(cur !== '' || row.length){ row.push(cur); rows.push(row); }
  const head = rows.shift();
  return rows.map(r => Object.fromEntries(head.map((h, j) => [h, r[j] === undefined ? '' : r[j]])));
}
// verdict per comparison type
function judge(c, model){
  if(!isFinite(model)) return {verdict:'error', err:NaN};
  if(c.compare === 'log'){
    const e = Math.log10(model / Number(c.measured));
    return {err:e, verdict:Math.abs(e) <= 0.5 ? 'within ×3' : Math.abs(e) <= 1 ? 'within ×10' : 'off by more than ×10'};
  }
  if(c.compare === 'range'){
    const lo = Number(c.lo), hi = Number(c.hi);
    if(model >= lo && model <= hi) return {err:0, verdict:'inside the range'};
    const e = model < lo ? (lo > 0 && model > 0 ? Math.log10(model / lo) : -Infinity) : Math.log10(model / hi);
    return {err:e, verdict:Math.abs(e) <= 0.5 ? 'within ×3 of the range' : Math.abs(e) <= 1 ? 'within ×10 of the range' : 'off by more than ×10'};
  }
  const e = model - Number(c.measured);   // 'abs': fractions
  return {err:e, verdict:Math.abs(e) <= 0.1 ? 'within 0.1' : Math.abs(e) <= 0.25 ? 'within 0.25' : 'off by more than 0.25'};
}
const good = v => /^within ×3|^inside|^within 0\.1/.test(String(v)), fair = v => /×10|0\.25/.test(String(v)) && !/more than/.test(String(v));
(async () => {
  const cases = parseCSV(fs.readFileSync(FILE, 'utf8'));
  const b = await chromium.launch(), p = await b.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL + '/index.html'); await p.waitForTimeout(1200);
  const version = await p.evaluate(() => CHemTrace.selfTest ? CHemTrace.selfTest().version : '');
  const out = [];
  // one model value for a set of inputs
  const runOne = (c, inp) => p.evaluate(({metal, inputs, output}) => {
    try{
      const r = CHemTrace.run(metal, inputs);
      const v = output.startsWith('internals.') ? r.internals[output.slice(10)] : output.startsWith('row:') ? ((r.results.find(y => y.id === output.slice(4)) || {}).value) : NaN;
      return {v, sigma:r.internals.KdSigma};
    }catch(e){ return {err:'ERR ' + e.message}; }
  }, {metal:c.metal, inputs:inp, output:c.output});
  for(const c of cases){
    const base = JSON.parse(c.inputs), res = await runOne(c, base);
    const val = typeof res.v === 'number' ? res.v : NaN, j = judge(c, val);
    // input uncertainty: every combination of the low and high value of each uncertain input ([lo, hi] absolute, [lo, hi, "add"] offsets)
    const vary = c.vary ? JSON.parse(c.vary) : {}, keys = Object.keys(vary), env = [val];
    for(let k = 0; k < (1 << keys.length) && keys.length; k++){
      const inp = Object.assign({}, base);
      keys.forEach((key, i) => { const [a, b, mode] = vary[key], x = (k >> i) & 1 ? b : a; inp[key] = mode === 'add' ? (Number(base[key]) || 0) + x : x; });
      const r = await runOne(c, inp); if(typeof r.v === 'number' && isFinite(r.v)) env.push(r.v);
    }
    const lo = Math.min(...env), hi = Math.max(...env);
    // verdict over the input range: does the measured value fall within (or near) what the model gives for plausible inputs?
    let envVerdict = j.verdict, envErr = j.err;
    if(keys.length && c.compare === 'log'){ const m = Number(c.measured); envErr = m >= lo && m <= hi ? 0 : m < lo ? Math.log10(lo / m) : Math.log10(hi / m); envVerdict = Math.abs(envErr) <= 0.5 ? (envErr === 0 ? 'inside the input range' : 'within ×3') : Math.abs(envErr) <= 1 ? 'within ×10' : 'off by more than ×10'; }
    // the model's own 90% range for Kd (σ in log units)
    const sg = Number(res.sigma), inBand = c.compare === 'log' && /Kd$/.test(c.output) && isFinite(sg) ? (Math.log10(Number(c.measured)) >= Math.log10(lo) - 1.645 * sg && Math.log10(Number(c.measured)) <= Math.log10(hi) + 1.645 * sg) : null;
    out.push(Object.assign({}, c, {model:val, modelLo:lo, modelHi:hi, sigma:isFinite(sg) ? sg : null, error:j.err, verdict:res.err || j.verdict, errorInputs:envErr, verdictInputs:res.err || envVerdict, inBand}));
  }
  await b.close();
  // statistics per group: bias = median log10(model/measured), share within ×3 and ×10 (or the tolerance of the comparison)
  const groups = [...new Set(out.map(r => r.group))].map(g => {
    const rs = out.filter(r => r.group === g), logs = rs.filter(r => r.compare === 'log').map(r => r.error).filter(isFinite).sort((a, b) => a - b);
    const med = logs.length ? logs[Math.floor(logs.length / 2)] : null, rmse = logs.length ? Math.sqrt(logs.reduce((a, x) => a + x * x, 0) / logs.length) : null;
    const gi = rs.filter(r => good(r.verdictInputs)).length, fi = rs.filter(r => fair(r.verdictInputs)).length, band = rs.filter(r => r.inBand !== null), inb = band.filter(r => r.inBand).length;
    return {group:g, n:rs.length, good:rs.filter(r => good(r.verdict)).length, fair:rs.filter(r => fair(r.verdict)).length, bias:med, rmse, goodInputs:gi, fairInputs:fi, nBand:band.length, inBand:inb};
  });
  const tot = {n:out.length, good:out.filter(r => good(r.verdict)).length, fair:out.filter(r => fair(r.verdict)).length,
    goodInputs:out.filter(r => good(r.verdictInputs)).length, fairInputs:out.filter(r => fair(r.verdictInputs)).length, nBand:out.filter(r => r.inBand !== null).length, inBand:out.filter(r => r.inBand).length};
  const inp = out.map(r => JSON.parse(r.inputs)), rng = k => { const v = inp.map(x => x[k]).filter(x => typeof x === 'number'); return v.length ? [Math.min(...v), Math.max(...v)] : null; };
  const domain = {pH:rng('pH'), oc:rng('oc')};
  fs.writeFileSync(path.join(DIR, 'results.json'), JSON.stringify({version, date:new Date().toISOString().slice(0, 10), total:tot, groups, domain, cases:out}, null, 1));
  const f = x => x == null || !isFinite(x) ? '–' : (Math.abs(x) >= 100 || (Math.abs(x) < 0.01 && x !== 0) ? x.toPrecision(2) : Number(x.toPrecision(2)).toString());
  const poor = (n, g, fa) => n - g - fa;
  const md = [`# CHemTrace validation run`, ``, `Model ${version}, ${out.length} cases.`, ``,
    `- Best estimate with the inputs as reported: ${tot.good} good, ${tot.fair} fair, ${poor(tot.n, tot.good, tot.fair)} poor.`,
    `- Over the uncertain inputs (litmus pH ±0.5, unmeasured Fe oxides): ${tot.goodInputs} good, ${tot.fairInputs} fair, ${poor(tot.n, tot.goodInputs, tot.fairInputs)} poor.`,
    `- Kd measured inside the model's own 90% range: ${tot.inBand} of ${tot.nBand}.`, ``,
    `| Group | n | good | fair | good over inputs | fair over inputs | inside 90% range | median log10(model/measured) | RMSE (log10) |`, `|---|---|---|---|---|---|---|---|---|`,
    ...groups.map(g => `| ${g.group} | ${g.n} | ${g.good} | ${g.fair} | ${g.goodInputs} | ${g.fairInputs} | ${g.nBand ? g.inBand + ' of ' + g.nBand : '–'} | ${g.bias == null ? '–' : g.bias.toFixed(2)} | ${g.rmse == null ? '–' : g.rmse.toFixed(2)} |`), ``,
    `| Case | Metal | Measured | Model | Model over inputs | Verdict | Over inputs | In 90% range | Note | Data quality |`, `|---|---|---|---|---|---|---|---|---|---|`,
    ...out.map(r => `| ${r.id} | ${r.metal} | ${r.compare === 'range' ? r.lo + '–' + r.hi : f(Number(r.measured))} ${r.unit} | ${f(r.model)} | ${f(r.modelLo)}–${f(r.modelHi)} | ${r.verdict} | ${r.verdictInputs} | ${r.inBand === null ? '–' : r.inBand ? 'yes' : 'no'} | ${r.note} | ${r.quality || ''} |`)].join('\n');
  fs.writeFileSync(path.join(DIR, 'report.md'), md + '\n');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const html = `<div class="tbl-wrap"><table><thead><tr><th>Group</th><th>Cases</th><th>Good / fair, inputs as reported</th><th>Good / fair, over uncertain inputs</th><th>Inside the model's 90% range</th><th>Bias (median log<sub>10</sub> model/measured)</th><th>Scatter (RMSE, log<sub>10</sub>)</th></tr></thead><tbody>`
    + groups.map(g => `<tr><td>${esc(g.group)}</td><td>${g.n}</td><td>${g.good} / ${g.fair}</td><td>${g.goodInputs} / ${g.fairInputs}</td><td>${g.nBand ? g.inBand + ' of ' + g.nBand : '–'}</td><td>${g.bias == null ? '–' : g.bias.toFixed(2)}</td><td>${g.rmse == null ? '–' : g.rmse.toFixed(2)}</td></tr>`).join('')
    + `</tbody></table></div>\n<details><summary>All ${out.length} cases</summary><div class="tbl-wrap"><table><thead><tr><th>Case</th><th>Metal</th><th>Measured</th><th>Model</th><th>Model over uncertain inputs</th><th>Verdict</th><th>In 90% range</th><th>Note and data quality</th></tr></thead><tbody>`
    + out.map(r => `<tr><td>${esc(r.id)}</td><td>${r.metal}</td><td>${r.compare === 'range' ? r.lo + '–' + r.hi : f(Number(r.measured))} ${esc(r.unit)}</td><td>${f(r.model)}</td><td>${f(r.modelLo)}–${f(r.modelHi)}</td><td>${esc(r.verdictInputs)}</td><td>${r.inBand === null ? '–' : r.inBand ? 'yes' : 'no'}</td><td>${esc(r.note)}${r.quality ? '. ' + esc(r.quality) : ''}</td></tr>`).join('')
    + `</tbody></table></div></details>\n`;
  fs.writeFileSync(path.join(DIR, 'summary.html'), html);
  console.log(md.split('\n').slice(0, 8 + groups.length + 2).join('\n'));
  if(errs.length) console.log('page errors:', errs);
  process.exit(errs.length ? 1 : 0);
})();
