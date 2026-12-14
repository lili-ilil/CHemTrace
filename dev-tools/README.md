# dev-tools

Tools for checking and rebuilding the website. None of them is needed to view or publish the site.

## tests/ (Node.js and Playwright)

Start a local server in `docs`, port 8765:

```
cd docs
python -m http.server 8765
```

In a second terminal, from the repository folder:

```
npm install playwright
npx playwright install chromium
node dev-tools/tests/self_test.js
```

| File | What it checks |
|---|---|
| `self_test.js` | Runs `SMP.selfTest()`: 53 checks in version 0.26.0 (mass balance, Kd relations, unsaturated zone against a finite-difference solution, pore diffusion, high pH and chloride, waste phases and liner, remediation options, VVEA classes, soil microbes, sulfide budget, colloids, lake scavenging, excavated rock and rock glaciers, plume, air, stability classes, plume peak against the analytic solution, plume rise, valley, station-year import, air targets, sampling plan, update with results, source search on a synthetic twin, sample import, redox ladder, completeness of every metal, data import, priority rules, monthly engine) |
| `all_metals.js` | Every metal × release route × release pattern runs without NaN or undefined; prints key results; writes PHREEQC test files to `tests/out/pqi/` |
| `exports.js` | PHREEQC, HYDRUS, MODFLOW and JSON exports for every metal and route |
| `ui.js` | Every step and its help box, Calculate, the landscape panel for every metal, every example, the release-pattern menu, urban runoff, soil microbes, the new sources (excavated rock, rock-glacier drainage, waste), deposit texture and clay layer, remediation options, sampling rules, the air path's weather classes, plume rise, valley mode, station-year import and stack heights, the sampling plan with results and source search (0.26.0), compare sites, the priority-list import, remedial targets and Morris |
| `layout.js` | All pages and all seven steps at desktop and phone width: no sideways scrolling, no broken in-page links |
| `maps.js` | Site lookup backgrounds and the Map / Aerial image switch |
| `import.js` | Reads data files as the Import data tab does and prints what was recognised. Without arguments it reads `tests/samples`; pass your own files to check them, e.g. `node dev-tools/tests/import.js my_foen_file.csv` |

`tests/samples` holds one real MeteoSwiss excerpt (Bern-Zollikofen, monthly 2015–2024, Source: MeteoSwiss) and synthetic files in FOEN-style and laboratory layouts. The FOEN-style layouts are examples, not official templates: FOEN publishes no file format, so check real FOEN files with `import.js` and report any that are not read.

Each script exits with code 1 if something fails. Screenshots and files go to `tests/out/` (not uploaded). To test the published site instead, set `CHEMTRACE_URL`, for example `CHEMTRACE_URL=https://<user>.github.io/<repository> node dev-tools/tests/self_test.js`.

## phreeqc/ (Python and phreeqpython: `pip install phreeqpython`)

- `minteq.v4.dat`: the MINTEQ v4 database shipped with PHREEQC (USGS, public domain).
- `run_pq.py`: runs exported `.pqi` files and prints the batch result and the column breakthrough. `python dev-tools/phreeqc/run_pq.py "dev-tools/tests/out/pqi/*.pqi"`
- `check_ph.py`: confirms each batch holds its target pH. Same usage.

## generators/ (Python)

- `assumptions.py`: writes `docs/assumptions.html` (216 assumptions in 0.26.0, each developer assumption with the reason for its value; the generator warns when one has none) from the table inside the script, using the page header of `docs/validation.html`. Edit the table there, then run `python dev-tools/generators/assumptions.py`.
- `atlas_percentiles.py`: prints the soil-atlas percentiles for Cd, Cr, Cu, Ni and Zn used in `ATLAS_PCT` in `docs/assets/js/app.js`.

## Validation harness

`validation/cases.csv` holds measured cases (54 in 0.20.0: Swedish field-soil Kd, Western European river Kd, Rhine dissolved shares, Swiss shooting ranges), each with its source, the model inputs as JSON, the output to compare (`internals.<name>` or `row:<result id>`) and the comparison type (`log`, `range` or `abs`). An optional `vary` column gives inputs that were not measured well, as `[lo, hi]` or `[lo, hi, "add"]` offsets; the harness then reports the verdict over that input range and whether the measured value lies inside the model's own 90% range. A `quality` column records doubts about the data. With the site served locally, run `node dev-tools/validation/run_validation.js`; it writes `results.json`, `report.md` and `summary.html` (the table on the validation page). Add rows as new data come in; never tune a default to a case you keep in the test set.
