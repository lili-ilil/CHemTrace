# CHemTrace validation run

Model 0.24.0 (2026-12-13), 54 cases.

- Best estimate with the inputs as reported: 25 good, 18 fair, 11 poor.
- Over the uncertain inputs (litmus pH ±0.5, unmeasured Fe oxides): 37 good, 9 fair, 8 poor.
- Kd measured inside the model's own 90% range: 41 of 41.

| Group | n | good | fair | good over inputs | fair over inputs | inside 90% range | median log10(model/measured) | RMSE (log10) |
|---|---|---|---|---|---|---|---|---|
| Soil Kd, Sweden: wetland soils (fen, peat, gyttja) | 27 | 8 | 11 | 19 | 1 | 27 of 27 | 0.19 | 0.92 |
| Soil Kd, Sweden: upland mineral soils | 14 | 4 | 7 | 5 | 8 | 14 of 14 | 0.71 | 0.95 |
| River Kd on particles, Western Europe | 7 | 7 | 0 | 7 | 0 | – | 0.00 | 0.19 |
| River dissolved share, Rhine | 2 | 2 | 0 | 2 | 0 | – | – | – |
| Shooting ranges, Switzerland | 4 | 4 | 0 | 4 | 0 | – | – | – |

| Case | Metal | Measured | Model | Model over inputs | Verdict | Over inputs | In 90% range | Note | Data quality |
|---|---|---|---|---|---|---|---|---|---|
| SE-A-Cd | Cd | 73 L/kg | 1.1e+2 | 62–1.9e+2 | within ×3 | inside the input range | yes | Site A: clayey till, fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-C-Cd | Cd | 1.9e+2 L/kg | 87 | 50–1.5e+2 | within ×3 | within ×3 | yes | Site C: sandy till, oak forest; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-D-Cd | Cd | 1.5e+2 L/kg | 6.8e+2 | 3.9e+2–1.2e+3 | within ×10 | within ×3 | yes | Site D: clay gyttja, fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-E-Cd | Cd | 2.2e+2 L/kg | 2.9e+2 | 1.6e+2–5.0e+2 | within ×3 | inside the input range | yes | Site E: peat, former fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-F-Cd | Cd | 1.5e+2 L/kg | 6.6e+2 | 3.8e+2–1.1e+3 | within ×10 | within ×3 | yes | Site F: clay gyttja, open fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-G-Cd | Cd | 1.2e+3 L/kg | 1.6e+2 | 91–2.7e+2 | within ×10 | within ×10 | yes | Site G: clayey till, arable; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-A-Cu | Cu | 4.5e+2 L/kg | 6.9e+2 | 5.4e+2–8.8e+2 | within ×3 | within ×3 | yes | Site A: clayey till, fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-C-Cu | Cu | 1.6e+2 L/kg | 8.3e+2 | 6.5e+2–1.1e+3 | within ×10 | within ×10 | yes | Site C: sandy till, oak forest; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-D-Cu | Cu | 9.3e+2 L/kg | 3.0e+3 | 2.3e+3–3.8e+3 | within ×10 | within ×3 | yes | Site D: clay gyttja, fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-E-Cu | Cu | 2.1e+3 L/kg | 2.1e+3 | 1.7e+3–2.7e+3 | within ×3 | inside the input range | yes | Site E: peat, former fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-F-Cu | Cu | 3.2e+3 L/kg | 2.9e+3 | 2.3e+3–3.7e+3 | within ×3 | inside the input range | yes | Site F: clay gyttja, open fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-G-Cu | Cu | 7.0e+2 L/kg | 1.1e+3 | 8.5e+2–1.4e+3 | within ×3 | within ×3 | yes | Site G: clayey till, arable; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-A-Ni | Ni | 3.8e+3 L/kg | 8.5e+2 | 3.7e+2–1.9e+3 | within ×10 | within ×3 | yes | Site A: clayey till, fen; pH by paste (litmus); Fe oxides unknown (preset default); Ni column aligned with Table 5-14 | pH measured with litmus paper on a paste: ±0.5 assumed; Ni column aligned with the report's Table 5-14 |
| SE-C-Ni | Ni | 5.3e+2 L/kg | 71 | 31–1.6e+2 | within ×10 | within ×10 | yes | Site C: sandy till, oak forest; pH by paste (litmus); Fe oxides unknown (preset default); Ni column aligned with Table 5-14 | pH measured with litmus paper on a paste: ±0.5 assumed; Ni column aligned with the report's Table 5-14 |
| SE-D-Ni | Ni | 4.6e+2 L/kg | 71 | 31–1.6e+2 | within ×10 | within ×3 | yes | Site D: clay gyttja, fen; pH by paste (litmus); Fe oxides unknown (preset default); Ni column aligned with Table 5-14 | pH measured with litmus paper on a paste: ±0.5 assumed; Ni column aligned with the report's Table 5-14 |
| SE-E-Ni | Ni | 7.1e+2 L/kg | 13 | 10–31 | off by more than ×10 | off by more than ×10 | yes | Site E: peat, former fen; pH by paste (litmus); Fe oxides unknown (preset default); Ni column aligned with Table 5-14 | pH measured with litmus paper on a paste: ±0.5 assumed; Ni column aligned with the report's Table 5-14 |
| SE-F-Ni | Ni | 4.5e+2 L/kg | 71 | 31–1.6e+2 | within ×10 | within ×3 | yes | Site F: clay gyttja, open fen; pH by paste (litmus); Fe oxides unknown (preset default); Ni column aligned with Table 5-14 | pH measured with litmus paper on a paste: ±0.5 assumed; Ni column aligned with the report's Table 5-14 |
| SE-G-Ni | Ni | 3.0e+3 L/kg | 1.6e+2 | 71–3.7e+2 | off by more than ×10 | within ×10 | yes | Site G: clayey till, arable; pH by paste (litmus); Fe oxides unknown (preset default); Ni column aligned with Table 5-14 | pH measured with litmus paper on a paste: ±0.5 assumed; Ni column aligned with the report's Table 5-14 |
| SE-A-Pb | Pb | 6.0e+3 L/kg | 5.2e+4 | 3.2e+4–8.5e+4 | within ×10 | within ×10 | yes | Site A: clayey till, fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-C-Pb | Pb | 2.0e+3 L/kg | 1.2e+4 | 7.6e+3–2.0e+4 | within ×10 | within ×10 | yes | Site C: sandy till, oak forest; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-D-Pb | Pb | 1.1e+4 L/kg | 1.2e+4 | 7.6e+3–2.0e+4 | within ×3 | inside the input range | yes | Site D: clay gyttja, fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-E-Pb | Pb | 1.7e+4 L/kg | 4.7e+3 | 2.9e+3–7.6e+3 | within ×10 | within ×3 | yes | Site E: peat, former fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-F-Pb | Pb | 4.4e+4 L/kg | 1.2e+4 | 7.6e+3–2.0e+4 | within ×10 | within ×3 | yes | Site F: clay gyttja, open fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-G-Pb | Pb | 2.5e+4 L/kg | 2.0e+4 | 1.2e+4–3.2e+4 | within ×3 | inside the input range | yes | Site G: clayey till, arable; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-A-Zn | Zn | 10 L/kg | 1.1e+3 | 5.6e+2–2.3e+3 | off by more than ×10 | off by more than ×10 | yes | Site A: clayey till, fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed; Zn suspect: one soil gave a negative Kd and the geometric mean (16 L/kg) sits at the 0th percentile of about 200 Canadian soils measured the same way |
| SE-C-Zn | Zn | 19 L/kg | 1.3e+2 | 66–2.8e+2 | within ×10 | within ×10 | yes | Site C: sandy till, oak forest; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed; Zn suspect: one soil gave a negative Kd and the geometric mean (16 L/kg) sits at the 0th percentile of about 200 Canadian soils measured the same way |
| SE-D-Zn | Zn | 5.4 L/kg | 1.3e+2 | 66–2.8e+2 | off by more than ×10 | off by more than ×10 | yes | Site D: clay gyttja, fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed; Zn suspect: one soil gave a negative Kd and the geometric mean (16 L/kg) sits at the 0th percentile of about 200 Canadian soils measured the same way |
| SE-F-Zn | Zn | 30 L/kg | 1.3e+2 | 66–2.8e+2 | within ×10 | within ×3 | yes | Site F: clay gyttja, open fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed; Zn suspect: one soil gave a negative Kd and the geometric mean (16 L/kg) sits at the 0th percentile of about 200 Canadian soils measured the same way |
| SE-G-Zn | Zn | 3.0e+2 L/kg | 2.8e+2 | 1.3e+2–5.6e+2 | within ×3 | inside the input range | yes | Site G: clayey till, arable; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed; Zn suspect: one soil gave a negative Kd and the geometric mean (16 L/kg) sits at the 0th percentile of about 200 Canadian soils measured the same way |
| SE-A-As | As | 34 L/kg | 7.3e+2 | 100–3.5e+3 | off by more than ×10 | within ×3 | yes | Site A: clayey till, fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed; oxalate Fe not measured: 0.5–20 g/kg tried |
| SE-C-As | As | 33 L/kg | 3.2e+3 | 4.5e+2–1.6e+4 | off by more than ×10 | off by more than ×10 | yes | Site C: sandy till, oak forest; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed; oxalate Fe not measured: 0.5–20 g/kg tried |
| SE-D-As | As | 3.2e+2 L/kg | 2.1e+2 | 28–9.8e+2 | within ×3 | inside the input range | yes | Site D: clay gyttja, fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed; oxalate Fe not measured: 0.5–20 g/kg tried |
| SE-E-As | As | 1.5e+2 L/kg | 1.3e+3 | 1.8e+2–6.2e+3 | within ×10 | within ×3 | yes | Site E: peat, former fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed; oxalate Fe not measured: 0.5–20 g/kg tried |
| SE-F-As | As | 5.2e+2 L/kg | 2.1e+2 | 28–9.8e+2 | within ×3 | inside the input range | yes | Site F: clay gyttja, open fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed; oxalate Fe not measured: 0.5–20 g/kg tried |
| SE-G-As | As | 1.3e+2 L/kg | 2.9e+3 | 4.0e+2–1.4e+4 | off by more than ×10 | within ×3 | yes | Site G: clayey till, arable; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed; oxalate Fe not measured: 0.5–20 g/kg tried |
| SE-A-Cr | Cr | 1.4e+2 L/kg | 3.0e+3 | 2.6e+3–3.4e+3 | off by more than ×10 | off by more than ×10 | yes | Site A: clayey till, fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-C-Cr | Cr | 2.5e+2 L/kg | 2.5e+3 | 2.1e+3–2.9e+3 | within ×10 | within ×10 | yes | Site C: sandy till, oak forest; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-D-Cr | Cr | 4.3e+2 L/kg | 7.0e+3 | 6.8e+3–7.1e+3 | off by more than ×10 | off by more than ×10 | yes | Site D: clay gyttja, fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-E-Cr | Cr | 3.7e+2 L/kg | 5.2e+3 | 4.8e+3–5.6e+3 | off by more than ×10 | off by more than ×10 | yes | Site E: peat, former fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-F-Cr | Cr | 4.8e+2 L/kg | 7.0e+3 | 6.8e+3–7.1e+3 | off by more than ×10 | off by more than ×10 | yes | Site F: clay gyttja, open fen; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| SE-G-Cr | Cr | 2.7e+2 L/kg | 2.1e+3 | 1.7e+3–2.5e+3 | within ×10 | within ×10 | yes | Site G: clayey till, arable; pH by paste (litmus); Fe oxides unknown (preset default) | pH measured with litmus paper on a paste: ±0.5 assumed |
| MEUSE-Cu | Cu | 7.9e+4 L/kg | 5.0e+4 | 5.0e+4–5.0e+4 | within ×3 | within ×3 | – | Meuse at Eijsden 2002–2012, total suspended sediment, median lgKd |  |
| MEUSE-Zn | Zn | 1.3e+5 L/kg | 1.3e+5 | 1.3e+5–1.3e+5 | within ×3 | within ×3 | – | Meuse at Eijsden 2002–2012, total suspended sediment, median lgKd |  |
| MOSEL-Cu | Cu | 5.0e+4 L/kg | 5.0e+4 | 5.0e+4–5.0e+4 | within ×3 | within ×3 | – | Mosel at the French outlet, suspended sediment 2012–2017, median lgKd |  |
| MOSEL-Zn | Zn | 7.9e+4 L/kg | 1.3e+5 | 1.3e+5–1.3e+5 | within ×3 | within ×3 | – | Mosel, suspended sediment, median lgKd |  |
| MOSEL-BS-Cu | Cu | 2.5e+4 L/kg | 5.0e+4 | 5.0e+4–5.0e+4 | within ×3 | within ×3 | – | Mosel, bed sediment (six stations), median lgKd; the model has no separate bed-sediment Kd |  |
| MOSEL-BS-Zn | Zn | 6.3e+4 L/kg | 1.3e+5 | 1.3e+5–1.3e+5 | within ×3 | within ×3 | – | Mosel, bed sediment, median lgKd |  |
| GARONNE-Cu | Cu | 5.0e+4 L/kg | 5.0e+4 | 5.0e+4–5.0e+4 | within ×3 | within ×3 | – | Garonne (France), mean lgKd cited in the same paper (its ref. 41) |  |
| RHINE-As | As | 0.91 fraction | 0.95 | 0.95–0.95 | within 0.1 | within 0.1 | – | Median dissolved 0.74 / total 0.81 µg/L at suspended solids median 5.6 mg/L |  |
| RHINE-Pb | Pb | 0–0.5 fraction | 0.26 | 0.26–0.26 | inside the range | inside the range | – | Dissolved Pb below detection in 12 of 13 samples, total median 0.18 µg/L: mostly particle-bound |  |
| CH-RANGE-Pb-seep | Pb | 40–700 µg/L | 1.3e+2 | 1.3e+2–1.3e+2 | inside the range | inside the range | – | Lab eluate 40–700 µg/L at 5 of 7 Swiss 300 m ranges (model gives pore water) |  |
| CH-RANGE-Pb-gw | Pb | 0.5–3 µg/L | 0.3 | 0.3–0.3 | within ×3 of the range | within ×3 of the range | – | Groundwater directly below 4 ranges, pH 6.4–7.5 |  |
| CH-RANGE-Sb-seep | Pb | 200–5000 µg/L | 5.0e+3 | 5.0e+3–5.0e+3 | inside the range | inside the range | – | Antimony in lab eluate 200–5,000 µg/L |  |
| CH-RANGE-Sb-gw | Pb | 2–50 µg/L | 56 | 56–56 | within ×3 of the range | within ×3 of the range | – | Antimony in groundwater below the ranges 2–50 µg/L |  |
