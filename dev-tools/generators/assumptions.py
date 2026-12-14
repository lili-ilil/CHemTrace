import html, re, sys, os
# writes docs/assumptions.html; set CHEMTRACE_SITE to use another website folder
SITE = os.environ.get('CHEMTRACE_SITE') or os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'docs'))
src = open(os.path.join(SITE, 'validation.html'), encoding='utf-8').read()
head = src[:src.index('</style>')]
head = head.replace('<title>Validation · CHemTrace</title>','<title>Assumptions · CHemTrace</title>')
head = re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Every default and assumption in CHemTrace, with its value, what it affects and its basis: published source, Swiss data, legal value or developer assumption.">', head)
E = html.escape
VER = "0.26.0"
B = {"pub":("ok","Published"),"ch":("ok","Swiss data"),"law":("info","Legal value"),"dev":("check","Developer assumption")}
P = {"high":"High","med":"Medium","low":"Low"}
sections = [
 ("chem","Soil chemistry",[
  ("Pb Kd in soil","log Kd = 1.99 + 0.42·pH, kept within 10<sup>0.7</sup>–10<sup>5.0</sup> L/kg","All lead results in soil and seepage","pub","","Carlon et al. 2004; range from Allison &amp; Allison 2005"),
  ("Hg Kd in soil","Kd = Koc × organic carbon fraction, log Koc 5.5, kept within 10<sup>2.2</sup>–10<sup>5.8</sup> L/kg","All mercury results in soil and seepage","dev","high","Chosen so that 2% organic carbon gives the Allison &amp; Allison (2005) median (log 3.8)"),
  ("As Kd in soil","log Kd = 2.77 + 0.9·log Fe<sub>ox</sub> − 0.25·max(0, pH − 7) + 0.1·max(0, 7 − pH)","All arsenic results in soil and seepage","dev","high","Built for this tool and anchored to the Allison &amp; Allison (2005) median; US EPA advises measured Kd for arsenic"),
  ("As Kd adjustments","High phosphate −0.3; As(III) −0.7; periodically or permanently waterlogged −0.5 or −1.2; aquifer suboxic, anoxic or sulfidic −0.3, −1.2, −0.7 (log units)","Arsenic under reducing or phosphate-rich conditions","dev","high","Direction from general geochemistry; sizes set by the developer"),
  ("Cd, Cu, Zn and Ni Kd in soil","log Kd = a·pH + b·log OC + c with OC in %: Cd 0.48, 0.82, −0.65; Cu 0.21, 0.51, 1.75; Zn 0.62, 0, −0.97; Ni 0.72, 0, −1.75; kept within the Allison &amp; Allison soil ranges (log 0.1–5.0, 0.1–3.6, −1.0–5.0, 1.0–3.8)","All cadmium, copper, zinc and nickel results in soil, seepage and groundwater","pub","","Sauvé, Hendershot &amp; Allen 2000; ranges from Allison &amp; Allison 2005"),
  ("Cr(VI) Kd","log Kd = 1.1 + 0.5·log(Fe<sub>ox</sub>/5) − 0.2·(pH − 7), kept within 10<sup>−0.7</sup>–10<sup>3.3</sup> L/kg","Chromate in soil and groundwater","dev","high","Anchored to the Allison &amp; Allison (2005) Cr(VI) median (log 1.1) at 5 g/kg Fe oxides and pH 7; the slopes are the developer's"),
  ("Cr(III) Kd","10<sup>3.9</sup> L/kg; background chromium always counts as Cr(III)","Chromium released as Cr(III), and background seepage","pub","","Allison &amp; Allison 2005 median"),
  ("Share of chromium as Cr(VI)","Released as Cr(VI): soil well drained 80%, periodically waterlogged 30%, permanently 5%; aquifer oxic 100%, suboxic 50%, anoxic 5%, sulfidic 1%. Released as Cr(III): 1% of these (oxidation by Mn oxides). Effective Kd = 1 / (f<sub>6</sub>/Kd<sub>6</sub> + (1 − f<sub>6</sub>)/Kd<sub>3</sub>)","Chromium Kd, forms, travel time and Cr(VI) checks","dev","high","Direction from Palmer &amp; Puls 1994 (Fe(II) reduces Cr(VI) within minutes, organic matter within weeks at neutral pH); the shares are the developer's"),
  ("Cr(III) solubility limit","50 µg/L above pH 5, rising 30-fold per pH unit below","Chromium seepage when released as Cr(III)","dev","med","Palmer &amp; Puls 1994: Cr(OH)₃ keeps Cr(III) below about 50 µg/L at pH 5–12; the acidic slope is the developer's"),
  ("Solubility limit for Cd, Cu, Zn and Ni","None up to pH 8.5. Above it the oxide or hydroxide (zincite, tenorite, Cd(OH)<sub>2</sub>; litharge for lead) with its hydroxo complexes, log *K<sub>s</sub> 11.12, 7.64, 13.72, 12.62","Seepage in alkaline material and waste","dev","med","Course Environmental Geotechnics, Toolbox Chemistry, Table 1 (zero ionic strength). The PHREEQC export shows which minerals would precipitate"),
  ("Kd at high pH","Pb, Cd, Cu, Zn and Ni relations held at their pH 8.5 value; above it Kd × (1 − anionic hydroxo share) ÷ (the same at pH 8.5) for Pb, Zn, Cu and Cd, from the hydrolysis constants","Kd in concrete, cement, ash and over-limed soil","dev","high","Course Toolbox Chemistry: cations are soluble at both low and high pH; constants from its Table 1. Ni has no constants there and is only held"),
  ("Chloride complexes","Kd × (1 + Σβ<sub>n</sub>[Cl⁻]<sup>n</sup>) at 10 mg/L ÷ the same at the chloride in the soil water, for Cd, Pb, Zn and Cu; chloride complexes taken as not sorbing; activity corrections ignored; Hg not counted","Kd in topsoil, subsoil and deposits with salt or leachate","dev","med","Course Toolbox Chemistry, Table 1 (log β at zero ionic strength)"),
  ("Chloride defaults","10 mg/L (inside the Kd relations); 250 mg/L beside a salted road; 500 mg/L in incineration ash","Kd with chloride complexes","dev","high","Replace with chloride measured in suction-cup water or leachate"),
  ("Sulfidic conditions","Kd +0.5 log units for Pb, Hg, Cd, Cu, Zn and Ni","These metals in sulfidic aquifers","dev","low",""),
  ("Kd ranges","Clamped to the soil ranges in Allison &amp; Allison (2005)","Extreme inputs","pub","",""),
  ("Pb solubility limit","About 300 µg/L at pH 7–9, about 10 mg/L at pH 5 or below, log-linear in between","Lead seepage at high loads","ch","","Values from the FOEN shooting-range study (GEOTEST 2007); the interpolation is the developer's"),
  ("Kd on suspended matter","log Kd 4.0 (As), 5.7 (Pb), 5.3 (Hg), 5.0 (Cd), 4.7 (Cu), 5.1 (Zn), 4.3 (Ni), 5.1 (Cr(III)), 4.2 (Cr(VI))","Dissolved share in rivers and lakes","pub","","Medians from Allison &amp; Allison 2005 (Cr(VI): mean)"),
  ("Aquifer retardation","R = 1 + 1.8·Kd/n<sub>e</sub> (bulk density 1.8 kg/L) in gravel and sand; R = 1 in karst and fractured rock","Travel times and plume in groundwater","dev","med","Standard form; bulk density and the no-retardation rule are the developer's"),
  ("Subsoil Kd","Subsoil pH and organic carbon if entered, else the topsoil pH and 30% of the topsoil organic carbon; no phosphate effect; a measured topsoil Kd carries its ratio to the relation into the subsoil","Travel time and seepage at the water table","dev","med","Phosphate fertiliser stays mostly in the topsoil; the 30% is the developer's"),
  ("Reactive fraction by form","Salts 100%; CCA wood 50%; sulfide tailings 5%; Hg-rich sediment 50%; Hg⁰ 20%; cinnabar 1%; PbO dust 60%; metallic Pb 10%; fly ash 30%; galena 2%; phosphate fertiliser Cd 80%; Cu fungicide 80%; manure Cu and Zn 60%; incineration ash Cd and Zn 50%, Ni 30%; wear dust Cu 30%; tyre wear Zn 20%; metallic Ni 5%; chromite ore residue 30%; Cr(III) slag 5%; ores and serpentinite 2–5%","Seepage, leaching and forms","dev","high","Editable on the Release tab"),
  ("Reactive share of background","20%","Background seepage","dev","med",""),
  ("Antimony at shooting ranges","3% of the Pb mass; Kd 20 L/kg; mobile fraction 12%; solubility about 5 mg/L","Antimony results","ch","","FOEN shooting-range study; field seepage is much lower (see validation test 5)"),
 ]),
 ("site","Site data from the map",[
  ("Topsoil organic carbon","Soil carbon stock 0–120 cm ÷ 60","Hg Kd at map sites","dev","high","Assumes 60% of the stock in 0–30 cm and a bulk density of 1.2 t/m³"),
  ("Oxalate iron","1.5–9 g/kg by soil-atlas iron class","As Kd at map sites","dev","high",""),
  ("Soil-atlas classes to mg/kg","Agroscope percentiles; class value is the geometric mean of its bounds, 10th and 90th percentiles interpolated","Background of all eight metals at map sites","ch","","Percentiles from Agroscope; the conversion is the developer's"),
  ("Soil-atlas percentiles for Cd, Cr, Cu, Ni, Zn","Lognormal fitted to the published 10th, 50th and 90th percentiles, separately below and above the median, to give the 5th, 25th, 75th and 95th","Background Cd, Cr, Cu, Ni, Zn at map sites","dev","med","Percentiles from Reusser et al. 2023 (CHIMIA)"),
  ("Aquifer class to K and porosity","Gravel 3×10⁻³ or 1×10⁻³ m/s; moraine 1×10⁻⁴; karst 5×10⁻³ (porosity 0.02); fractured rock 1×10⁻⁶ or 1×10⁻⁷ (0.01)","Groundwater results at map sites","dev","med","Typical values, not site measurements"),
  ("Land use","Settlement → garden; unproductive land → forest","Which Swiss soil values apply","dev","low",""),
  ("Preset sites","All values of the four presets","Examples","dev","low","Illustrative"),
  ("Preset backgrounds for Cd, Cu, Zn, Ni, Cr","Soil, groundwater and river background in the four presets, e.g. Plateau soil Cd 0.25, Cr 30, Cu 20, Ni 27, Zn 64 mg/kg; groundwater Cd 0.01, Cr 0.3, Cu 0.5, Ni 0.5, Zn 1 µg/L","Results of the new metals before you enter site data","dev","med","Plateau soil from the soil-atlas medians; groundwater and river values set below the NAQUA and GSchV indicator values"),
  ("Preset places on the spread map","Visp, Kirchberg (BE), La Chaux-de-Fonds, Astano (TI)","Spread map before you set a source","dev","low","Illustrative; slope is not applied there"),
 ]),
 ("ero","Erosion and floods",[
  ("Erosion on arable land","0.7 t/ha/yr","Erosion and downslope transport","ch","","Mean measured at Frienisberg (BE), 1997–2007 (Prasuhn)"),
  ("Erosion on other land","Gardens 0.3, forest 0.05, industrial 1, bare berms and dumps 2 t/ha/yr","Erosion and downslope transport","dev","med",""),
  ("Enrichment and delivery","Eroded soil carries 1.5 times the metal; 10% reaches a stream","River loads from erosion","dev","med",""),
  ("Slope factor","Default erosion × S(slope)/S(5%), S from McCool et al. 1987","Erosion at a location you set","dev","med","Published factor; the 5% reference slope is the developer's"),
  ("Extreme flood","10 t/ha soil loss; 30% reaches the river; 10% of its particles settle on floodplains; suspended sediment ×10","Flood scenarios","dev","high",""),
  ("Snowmelt and storm","Discharge ×2 and sediment ×3; discharge ×5 and sediment ×10","River results under these water regimes","dev","med",""),
 ]),
 ("gw","Groundwater",[
  ("Dilution factor","US EPA soil screening method","Groundwater under the source","pub","",""),
  ("Travel time","Matrix flow through the layers below the topsoil: t = Σ L<sub>i</sub>·(θ<sub>i</sub> + ρ<sub>i</sub>·Kd<sub>i</sub>)/q, subsoil then loose deposits","Arrival at the water table","pub","","Advection with linear sorption, as in ALTEX-1D (LABO). Arrival is wrong in kind where fast paths exist (validation test 3)"),
  ("Plume","Domenico (1987); dispersivity 0.83·(log<sub>10</sub>x)<sup>2.414</sup> m (Xu &amp; Eckstein 1995); transverse ÷10, vertical ÷100","Spread map","pub","","The ratios are common defaults"),
  ("Source in the plume","Held at its peak concentration","Spread map","dev","low","Cautious"),
  ("Fast paths","0% in gravel and sand by default; karst and fractured rock treated as fast","Budget and spread map","dev","high","Editable on the Budget &amp; floods tab"),
  ("Path to surface water","500 m","When groundwater reaches the river or lake","dev","med",""),
  ("Direct releases are steady","Releases straight into groundwater or a river are yearly loads; a single event is possible only for releases to soil and air","Groundwater and river results","dev","low","For a one-off spill into groundwater, release it to the soil surface or spread its mass over the years it leaks"),
  ("Terrain direction","Plane fitted to the terrain within 1 km","Stand-in until you set the groundwater direction","dev","high","Support only"),
  ("Amber zone","At least 10% of the uncertainty runs above the standard","Spread map","dev","low",""),
  ("Depth of the soil","Base of the subsoil at 100 cm (Swiss Plateau), 80 cm (Valais, Ticino), 50 cm (Jura), editable","Thickness of the subsoil the seepage crosses","dev","med","Typical Swiss soil depths; replace with the profile or the cantonal soil map"),
  ("Loose deposits above the water table","Kd from the soil relations at the groundwater pH with the aquifer iron oxides and organic carbon, oxic, times the texture factor; texture not set: bulk density 1.8 kg/L, water content 0.12","Travel time and seepage at the water table","dev","high","Same Kd relations as the aquifer; clean gravel has less surface than soil, so this may hold too much metal back. Water content within 0.05–0.2 for sand and gravel at field capacity"),
  ("Texture of the deposits","Water content, bulk density (kg/L), diffusion factor G, Kd factor: gravel 0.08, 1.9, 0.6, 1; sandy gravel 0.10, 1.9, 0.6, 1; sand 0.12, 1.7, 0.6, 1; silty sand 0.18, 1.7, 0.4, 1.5; silt 0.25, 1.5, 0.25, 2; moraine 0.20, 2.0, 0.25, 2; clay 0.35, 1.5, 0.1, 4","Travel time and seepage at the water table","dev","high","G within the course ranges (0.5–0.7 coarse, 0.1–0.4 fine-grained, below 0.1 compact clay); the rest is judgement"),
  ("Pore diffusion","D = α·v + D<sub>p</sub>, D<sub>p</sub> = G·D<sub>0</sub>, D<sub>0</sub> = 10<sup>−9</sup> m²/s; adds 2·D<sub>p</sub>·t³/(L²·R) to the variance of the arrival time per layer","Spread of the travel times when seepage is slow","pub","","Course Environmental Geotechnics, Toolbox Transport (after Bear 1979 and Flury &amp; Gimmi 2002); D<sub>0</sub> 0.5–2·10<sup>−9</sup> m²/s"),
  ("Clay layer","Optional thickness at the base of the deposits: water content 0.35, bulk density 1.5 kg/L, Kd × 4, G 0.1; all seepage passes it","Travel time and seepage at the water table","dev","med","Clay conducts about 10<sup>−9</sup> m/s, less than the usual recharge, so water may in reality flow sideways above it"),
  ("Aquifer texture","Fills K and effective porosity: gravel 1.2·10<sup>−3</sup> m/s and 0.22; sandy gravel 4.5·10<sup>−4</sup> and 0.17; sand 2·10<sup>−4</sup> and 0.12; silty sand 1.4·10<sup>−5</sup> and 0.08; silt 2·10<sup>−7</sup> and 0.05","Groundwater flow, travel time and dilution","dev","low","Course Environmental Geotechnics after Lege et al. (1996): ranges of n<sub>e</sub> and k<sub>f</sub> by texture"),
  ("Dispersivity above the water table","10% of the distance from the topsoil base to the water table; travel times inverse-Gaussian, layers combined by mean and variance","How much a short release is spread out before it reaches the water table","dev","high","Same value as the dispersivity scale factor in the ALTEX-1D case studies (LABO). Field dispersivities in soils vary widely; set 1–5% for a cautious check"),
  ("Solubility at depth","Lead and Cr(III), and above pH 8.5 also Zn, Cu and Cd, capped at their solubility at the pH of the topsoil, the subsoil and the deposits, whichever is lowest","Seepage at the water table and groundwater for lead and Cr(III)","dev","med","Lead carbonates and Cr(OH)<sub>3</sub> precipitate where seepage meets a higher pH"),
  ("Seepage at the water table","Highest value over all time for a release lasting its duration, but at most until the horizon, followed by the topsoil draining","Groundwater under the source, long term","dev","med","Matches the topsoil peak used for seepage leaving the topsoil"),
  ("Colloid-facilitated transport","On by default; metal on colloids = sorbed content × colloid concentration; travels with the water without retardation","Seepage (filtered < 0.45 µm includes colloids), groundwater, spread map","pub","","Course: environmental colloids, exercise 3 (colloid-facilitated Pb transport) and dye-traced Pb along preferential flow paths (Knechtenhofer, ETH Zurich 2003)"),
  ("Mobile colloid concentration","20, 10, 3, 1 mg/L below pH 5.5, 6.5, 7.3 and in calcareous soil","Colloid-bound metal","dev","high","Calcium makes colloids coagulate (Schulze–Hardy rule; course); the values are the developer's, the course exercise used 60 mg/L"),
  ("Colloid filtration","Share passing = e<sup>−k·L</sup>, k = 2 per m, four times less along fast paths","Colloid-bound metal at the water table","dev","high","Course exercise 3 used 0.5 and 3.5 per m over 2 m of sand"),
 ]),
 ("sw","Rivers and lakes",[
  ("Lake water residence time","Lake Zurich 1.2, Lake Neuchâtel 8.2, Lake Geneva 11.4, Lake Lugano north basin 11.9 years","Metal in lake water","ch","","Canton of Schwyz; lake data summaries"),
  ("Lake trapping","90% of river particles settle","Lake sediment and downstream shares","dev","med","Bulk sediment retention measured at about 97–98%"),
  ("Methylation index","Points for bottom-water oxygen, trophic state, methylation on settling particles in oxic lakes (0.5–1.5 by trophic state), wetlands, DOC, pH and sulfate","Mercury methylation potential","dev","med","Qualitative ranking. The settling-particle term follows Lake Geneva, where sulfate-reducing microbes in settling particles methylate mercury in a fully oxic water column (course: Biogeochemistry of Trace Elements)"),
  ("Trophic state and bottom-water oxygen","With oxygen on Estimate: nutrient-poor lakes oxic; moderately or very nutrient-rich lakes seasonally anoxic","Lake redox, methylation, forms in lake water","dev","med","General limnology; many Swiss Plateau lakes have seasonal anoxia"),
  ("Season","Summer: seasonal anoxia counts as anoxic; winter: oxic; the multi-year budget runs May–September as summer","Methylation index and forms in lake water","dev","med",""),
  ("Hg⁰ escape from lake water","10% of the lake-water Hg per year; ×2 from May to September, ×2/7 in the other months","Hg in lake water and the air share of the budget","dev","high","Scaled from inland-lake evasion of about 1 ng/m²/h (Denkenberger et al. 2012); shallow lakes lose much more"),
  ("Methylmercury in lake water","3%, 10% or 20% of the dissolved Hg for oxic, seasonal or permanent anoxia, plus wetland and trophic terms (+2% or +5%); ×0.7 in summer, ×1.2 in winter; at most 40%","Forms in lake water","dev","high","Summer factor for breakdown by light (Sellers et al. 1996)"),
  ("Methylated arsenic in lake water","Year 3, 5, 10%; summer 5, 10, 20%; winter 2, 2, 3% for nutrient-poor, moderate and nutrient-rich lakes","Forms in lake water","dev","med","Algae methylate arsenic in summer"),
  ("Lake chemistry","Dissolved metal leaves with the water, escapes as Hg⁰ or is scavenged by settling particles (see Lake scavenging); nothing returns from the sediment","Dissolved metal in lakes","dev","low","Sediment release under bottom-water anoxia is not modelled"),
  ("Lake scavenging","1/τ<sub>element</sub> = 1/τ<sub>water</sub> + k<sub>Hg⁰</sub> + f<sub>p</sub>·v<sub>s</sub>/z; lake SSC 2 mg/L, settling velocity 2 m/day, mean depth by preset (Zurich 49, Neuchâtel 64, Geneva 153, Lugano north 171 m)","Dissolved metal in lakes, lake sediment, recovery time","dev","high","Element-specific residence times and scavenged-type distributions (course: systems approach and residence time). SSC and settling velocity are the developer's"),
  ("Lake recovery time","Cₜ − C_in = (C₀ − C_in)·e<sup>−t/τ</sup>; reported as years until the added metal is below 10% of the background","Lake residence-time row","pub","","Course: systems approach and residence time (more realistic response with inflow)"),
  ("Labile metal","Bound to DOC = K·DOC/(1 + K·DOC), K from the bound share at 15 mg/L (Cu, Pb 0.9; Hg 0.95; Ni 0.5; Zn 0.3; Cd 0.2); labile = the rest","River labile-metal row and DGT in the measurement plan","dev","med","Free-ion model and DGT (course: biological use); metals in natural waters are 80–99.9% complexed. The EU sets its Ni and Pb river standards as bioavailable concentrations"),
 ]),
 ("redox","Redox ladder (optional)",[
  ("Electron balance","O₂ 4, NO₃⁻ to N₂ 5, organic carbon 4, SO₄²⁻ to H₂S 8 electrons; Mn(IV) 2 and Fe(III) 1 per atom, Mn oxides reduced before Fe oxides; dissolved hydrocarbons 0.42 mmol e⁻ per mg; COD 0.125 mmol e⁻ per mg O₂","Predominant electron-accepting process and aquifer redox condition with the ladder on","pub","","Standard redox stoichiometry; hydrocarbons from benzene 0.38, toluene 0.39, alkanes 0.44"),
  ("Organic contamination","Counts only as an electron donor; its own fate and transformation products are not calculated; release of arsenic naturally present in the sediment is not calculated","The ladder with organic contamination set","dev","med","Organic transformation would be poorly constrained at screening level"),
  ("Oxide stock","All Mn and Fe oxides count as available to microbes; bulk density 1.8 kg/L","Time until sulfate is reduced","dev","high","Only part of the oxides is microbially available, so the real time can be shorter"),
  ("Reaction zone","The first 10 m of the aquifer below the source","Time until sulfate is reduced","dev","med",""),
  ("Time horizon","The process reached by the budget year is the predominant one and sets the redox condition; the ladder names the dominant process and does not calculate species","All results with the ladder on","dev","med",""),
  ("Water regime from saturation","Fewer than 14 days well drained, up to 180 periodic, more permanent; below 1% organic carbon one step drier","Soil water regime with the ladder on","dev","med",""),
  ("Default water chemistry","O₂ 8, NO₃⁻ 15, SO₄²⁻ 30 mg/L; organic carbon 1 mg C/L; Mn oxides 0.2 g/kg","The ladder until you enter data","dev","med","Illustrative Swiss Plateau groundwater"),
 ]),
 ("exports","Exports for specialised models",[
  ("PHREEQC water chemistry","Ca 40, Mg 8, Na 5, K 1.5, Cl 10 mg/L; 10 °C; soil air 1% CO₂, river 0.1%, each unless entered on the Water analysis tab; charge balance on the first ion not measured","PHREEQC file","dev","high","Placeholders: replace with a water analysis"),
  ("PHREEQC redox and pH","Oxic set by dissolved O₂; suboxic pe 4, anoxic 0, sulfidic −3.5, or pe from a measured Eh, held by adding H₂; pH held with CO₂ (HCl below pH 6.5, NaOH for Pb, Cd, Cu, Zn and Ni with a measured alkalinity); arsenate added as a sodium salt matched to the pH, chromate as Na₂CrO₄, Cr(III) as Cr(OH)₃, the other metals as carbonates","PHREEQC file","dev","med",""),
  ("PHREEQC sorption","Hydrous ferric oxide from the oxalate Fe: 0.2 weak and 0.005 strong sites per Fe, 600 m²/g, 89 g per mol Fe","PHREEQC file","pub","","Dzombak &amp; Morel 1990; organic-matter binding not included"),
  ("HYDRUS hydraulic parameters","Loam: θr 0.078, θs 0.43, α 0.036 /cm, n 1.56, Ks 24.96 cm/d","HYDRUS sheet","pub","","Carsel &amp; Parrish 1988; replace with Rosetta estimates from texture"),
  ("MODFLOW 6 set-up","3 layers; vertical K = K/10; bulk density 1.8 t/m³; fixed heads for the gradient; dispersivity from Xu &amp; Eckstein at the receptor distance; slow seepage beyond the horizon starts at once","MODFLOW script","dev","med",""),
 ]),
 ("exp","Exposure",[
  ("Child soil ingestion","0.25 g/d, 10 kg body weight","Child dose","ch","","As in the Agroscope derivation of the Swiss Hg value"),
  ("Health reference points","As BMDL<sub>05</sub> 0.06 and Pb BMDL<sub>01</sub> 0.50 µg/kg bw per day; inorganic Hg TWI 4 and Cd TWI 2.5 µg/kg bw per week; Cu ADI 0.07 mg/kg bw per day; Ni TDI 13 µg/kg bw per day; Cr(III) TDI 0.3 mg/kg bw per day; Zn oral reference dose 0.3 mg/kg bw per day; Cr(VI) TDI 1.1 µg/kg bw per day","Child dose ratings","pub","","EFSA 2024, 2010, 2012, 2009, 2023, 2020, 2014; US EPA IRIS (Zn); Food Safety Commission of Japan 2019 (Cr(VI))"),
  ("Dose ratings with a tolerable intake","Above 100% of the TWI, ADI, reference dose or TDI: critical; above 10%: warning","Child dose for Hg, Cd, Cu, Zn, Ni and Cr","dev","med","The 10% step follows the Swiss Hg value, which allots 10% of the TWI to soil"),
  ("Cr(VI) dose","Only the Cr(VI) share of the added chromium counts; background chromium is Cr(III)","Child dose for chromium","dev","med",""),
  ("Relative bioavailability","100% by default","Child dose","dev","med","Cautious; often 30–50% for arsenic"),
 ]),
 ("forms","Forms by phase",[
  ("Form shares","As(III) share by soil water regime; methylmercury shares; HgS and lead sulfide shares in reducing conditions; lead carbonate share by pH; and the other rules in the methods","Forms-by-phase panel","dev","high","Methylmercury in lake sediment is supported by Swiss data (Lake Geneva about 0.4%, Lake Maggiore below 2%)"),
  ("Form shares of Cd, Cu, Zn, Ni, Cr","Carbonate shares by pH (Cd, Cu, Zn); sulfide shares in reducing soil, aquifer and sediment; Cu in soil water 98% and in rivers 90% bound to organic carbon; chromate share of dissolved Cr from the Cr(VI) share and its about 500 times weaker sorption","Forms-by-phase panel","dev","high","Cu organic binding: more than 99% in Swiss drainage water (Aldrich et al. 2002)"),
  ("Scenario definitions","Waterlogged: permanently waterlogged soil, anoxic aquifer; acidified: pH −1.5; floods: 1 in 10 years; anoxic lake: permanent anoxia, many wetlands","Forms-by-phase panel","dev","low",""),
 ]),
 ("unc","Uncertainty",[
  ("Input spreads","Kd σ 0.7 log (Pb, Hg, Cu, Ni), 0.8 (As, Cd, Zn, Cr), 0.3 if measured; suspended-matter Kd 0.5; erosion 0.4; conductivity 0.3 log units; infiltration ±30%; reactive fraction ×0.5–1.5; deposition share ×0.5–2; background ±30%","All ranges and the sensitivity chart","dev","high","Judgement-based and deliberately wide"),
  ("Runs","400 runs with a fixed seed","All ranges","pub","","Standard Monte Carlo method"),
  ("Wetland and organic soils","Kd uncertainty widened by 0.5 log units when the soil is periodically or permanently waterlogged or holds more than 10% organic carbon; the best estimate is kept","Ranges and ratings in fens, peat, gyttja and other wet or organic soils","dev","med","Out-of-region test (0.20.1): 7 of the 8 poor soil Kd cases were wetland soils, off in both directions; widening puts all 27 inside the 90% range"),
  ("Soil pH","Varied by ±0.3 pH units (1σ) around the input; the soil Kd regressions and the Pb and Cr(III) solubility follow it in the same run","All soil, seepage and groundwater ranges","dev","med","Added in 0.19.0 so that pH and Kd vary together instead of independently; a measured Kd keeps its own spread"),
  ("Global check","Morris elementary effects: 20 trajectories on a 4-level grid between the 2.5% and 97.5% quantile of each input; μ* ranks the overall effect, σ/μ* flags non-linearity or interaction","\u201cWhat drives the uncertainty?\u201d","pub","","Morris 1991; μ* after Campolongo, Cariboni &amp; Saltelli 2007"),
 ]),
 ("air","Air and land surface",[
  ("Size split by chemical form","% of Hg⁰ gas / Hg(II) gas / fine / coarse / large particles, for example Pb fly ash 0/0/90/10/0, PbO dust 0/0/60/30/10, Hg(II) salt 20/60/20/0/0, Cu fungicide spray 0/0/30/50/20, brake and catenary wear 0/0/20/60/20, ores, manure and fertiliser 0/0/10/40/50","How much of an air release lands nearby","dev","high","Hg split from US EPA speciation factors for waste incineration (Godfrey et al. 2020); particle splits loosely follow EMEP/EEA PM2.5/TSP ratios"),
  ("Dry deposition velocities","Open land / forest, cm/s: Hg(II) gas 1.0 / 1.7, fine 0.1 / 0.3, coarse 0.5 / 1.5, large dust 3.5 / 4.0, Hg⁰ 0 / 0.06 (leaf uptake)","Deposition near and far","pub","","Zhang &amp; He 2014; Zhang et al. 2012; Obrist et al. 2021; the coarse values are the least certain"),
  ("Washout by rain","Fine 6×10⁻⁵, coarse and Hg(II) gas 3×10⁻⁴, large 6.7×10⁻⁴ per second per mm/h of rain","Wet deposition","pub","","US EPA HHRAP 2005 example values; the Hg(II) value is the developer's"),
  ("Plume","Averaged over wind sectors, mixing height 700 m on open land; since 0.25.0 summed over the six stability classes, with plume rise if stack data are given (see the next section)","Deposition pattern and air concentration","dev","med","Standard screening form; mixing height from the Payerne and Schaffhausen boundary-layer climatology (Collaud Coen et al. 2014), rounded"),
  ("Wind","Mean 2.5 m/s at 10 m; the prevailing direction you set gets its share in a 90° sector, the rest is spread evenly","Most exposed point and map","ch","","Graf et al. 2019: 1.4–2.5 m/s on the Swiss Plateau"),
  ("Most exposed point","Searched beyond 100 m from the source","Deposition and air results","dev","med","Treats the first 100 m as the plant site"),
  ("Regional and far","Deposited between the footprint and 50 km counts as regional; beyond 50 km as carried far","Budget rows","dev","low",""),
  ("Forest and sealed shares","Forest 30% (100% if the land use is forest); sealed 5% for fields, 30% for gardens, 50% for industrial land","Where deposition goes","dev","med",""),
  ("Hg leaf uptake and litter","Uptake April to October, reaching the soil with the litter in October and November","Hg in forest soils","pub","","Wohlgemuth et al. 2020; litterfall 10–25 µg/m²/yr in European forests"),
  ("Snow cover","D = 0.114·h − 32 days, centred on early February at 1000 m; all year above about 3200 m","Snow storage and melt","ch","","Hydrological Atlas of Switzerland plate 3.6 (northern Alps), shortened by about 20 days for today's climate (Klein et al. 2016); the south side has less snow"),
  ("Hg re-emission from snow","50% of the Hg landing on snow returns to air before melt","Mercury budget","pub","","Model: 57% at 45–60°N (Durnford et al. 2012)"),
  ("Snowmelt runoff","30% of what the snowpack held runs off to streams at melt","Meltwater pulse to rivers","dev","high",""),
  ("Drainage of sealed surfaces and roads","Route shares by road type; retention direct 15%, road shoulder 100%, oil separator 30%, SABA 90%, sewage works 70%","Road and roof runoff","ch","","Steiner &amp; Hermann 2023 for FOEN (tyre-wear retention used for metals)"),
  ("Hg⁰ emission from soil","10 ng/m²/h per mg/kg soil Hg; ×10 for elemental Hg, ×0.1 for cinnabar","Hg topsoil loss and Hg in air","pub","","Fits 1–2 ng/m²/h for background soils (Zhu et al. 2016) and 15–800 at 2–25 mg/kg (Floreani et al. 2023); the form factors are the developer's"),
  ("Blown dust","0.05%/yr on industrial ground, 0.01% on fields, 0.005% in gardens, 0 in forest; 30% of it leaves the area","Small loss from bare soil","dev","med",""),
  ("Road emission factors","Pb 0.076 mg per car-km today; 10 mg per car-km in the leaded-petrol era; heavy vehicles count four times","Road releases","dev","high","Today's value from the EMEP/EEA Guidebook 2023 (brake and tyre wear); the leaded-era value and the heavy-vehicle factor are assumptions"),
  ("Road partition","Today 40% on the road surface, 50% beside the road, 10% in air; leaded era 20/30/50; 30% of road-surface dust blown back to the roadside; 75% of roadside deposition within 5 m","Roadside soil and runoff","dev","high","75% within 5 m from Sieber, Kawecki &amp; Nowack 2019 (Empa)"),
  ("Glacier ice","Pb 2 ng/g, Hg 0.01 ng/g, As 0.1 ng/g in 1950–1990 ice; 20% of the melt comes from that ice","Glacier melt releases","dev","high","Pb from the Colle Gnifetti record (decade means 1.0–2.7 ng/g, Sigl et al. 2018); Hg, As and the meltwater share are assumptions"),
  ("Background air","Pb in PM10 and Pb deposition at the nearest suitable NABEL station (2024); gaseous Hg from Osterwalder et al. 2024; Hg wet deposition 5 µg/m²/yr; Cd deposition 0.03 µg/(m²·d) and Cd in PM10 0.05 ng/m³, Zn deposition 10 µg/(m²·d) (NABEL 2023, low end); none for Cu, Ni, Cr; PM10 and PM2.5 from the FOEN maps (2023–2025)","LRV comparisons","ch","","Added for comparison only, not to the mass budget"),
  ("Air limits","LRV Pb in PM10 500 ng/m³ and Cd 1.5 ng/m³; LRV deposition Pb 100, Cd 2, Zn 400 µg/(m²·d); EU target values As 6 and Ni 20 ng/m³; WHO guideline for inorganic Hg vapour 1 µg/m³; none for Cu, Zn and Cr in air","Air results","law","","LRV Annex 7; EU Directive 2004/107/EC; WHO Air Quality Guidelines for Europe 2000"),
 ]),
 ("prio","Screening priority and measurement plan",[
  ("Consequence classes","High: drinking water, children in gardens, people breathing, fish eaters; medium: crops, streams, groundwater resource, seepage at a contaminated site, deposition; low: soil life (VBBo guide value)","Where to act first","dev","med","Ordering by who is exposed; the classes are the developer's"),
  ("Time to impact","Now; within 5 years; 5–25 years; later. A remedy is assumed to need about 5 years from planning to effect","Where to act first","dev","med",""),
  ("Rating rules","Measured above the Swiss value: act now; model above in at least half the runs but measured below: measure first; at least 90% of runs above with impact within 5 years and high or medium consequence: act now; at least 90% above for soil life: measure first; at least 90% above with arrival only by slow matrix flow: measure first; at least 90% above but later: monitor; 10–90% of runs above: measure first; above under a stress test or within a factor of 2: monitor; otherwise record only","Where to act first","dev","high","A screening rule set, not a legal classification; the user can override every rating"),
  ("Stress tests","Waterlogged soil and anoxic aquifer; soil pH 1.5 units lower; storm runoff (discharge ×5, sediment ×10); low river flow: Q347 if imported, otherwise a third of the mean discharge","Monitor ratings for results below the value today","dev","high","The low-flow third is an assumption; use an imported Q347 where possible"),
  ("Soil value for crops and gardens","The lowest of the VBBo trigger value and the AltlV remediation value for that land use, otherwise the VBBo guide value; for chromium the remediation value (it refers to Cr(VI)) is left out","Ratings of the crop and garden links","law","","VBBo Annex 1; AltlV Annex 3"),
  ("Background above the value","If the background alone is above the Swiss value, the release is judged by what it adds: less than 10% of the value, record only; 10–100%, monitor; more, the usual rules","Ratings where the natural or diffuse background is high (e.g. the lead dose from ordinary garden soil)","dev","med","Keeps a high background from being blamed on a small release; the background itself is left to the canton's monitoring"),
  ("Site comparison","Ranked by the highest rating of any link, then consequence, time to impact and the ratio to the Swiss value","Compare sites table","dev","med","An ordering rule for planning, not a weighting of risks; scenarios are recalculated with the current model"),
  ("Child dose in the rating","Compared with 10% of the health reference","Rating of the child soil-ingestion link","law","","The share the Swiss Hg value allots to soil; applied to all metals for consistency"),
  ("Measured values","The highest measured value at or below the source, or downgradient, is compared; reference samples are not; values below detection count only as non-detects","Ratings with imported data","dev","med",""),
  ("Remedial targets","The model run backwards: the largest release at which seepage (AltlV value), groundwater (drinking-water limit, or AltlV value if not used for drinking) or the river (GSchV) just meets its value, by secant steps; best estimate and the 10th percentile over 200 uncertainty runs; a target needing over 10% metal in topsoil counts as not limiting","Remedial-target table","dev","med","Same idea as remedial-target back-calculations in contaminated-land practice (for example the UK Environment Agency worksheet); targets inherit every model assumption"),
  ("Sites imported from a table","Columns left empty keep the chosen preset's values; measured soil and seepage values count as at the source, groundwater and river values as downgradient","Priority list for many sites","dev","low","State the inputs you know; defaults make sites look more alike than they are"),
  ("Measurement plan","Direct measurement of each exposed medium rated act now, measure first or monitor; the inputs with a rank correlation of at least 0.3 with those results; a fast-path test where arrival rests on matrix flow; the flow direction if not set","What to measure next","dev","med","Sampling methods follow general practice; investigations under the AltlV and VBBo follow the federal guidance"),
 ]),
 ("imp","Data import",[
  ("Q347","The daily mean discharge reached or exceeded on 347 days a year: the 18/365 quantile of the daily means (needs daily or finer data; finer data are averaged per day)","Low-flow stress test","law","","Waters Protection Act (GSchG) Art. 4, there averaged over ten years; CHemTrace uses the period you import"),
  ("Annual precipitation","Mean of complete years only (at least 330 days, or 12 months, with values); sub-daily values are summed per day","Precipitation input","dev","low",""),
  ("Depth to groundwater from levels","Site elevation minus the highest measured level, at least 0.5 m","Depth to the water table","dev","med","Cautious: uses the shallowest water table in the record"),
  ("Units","Water ng/L, µg/L, mg/L to µg/L; soil µg/kg, mg/kg to mg/kg; air µg/m³ to ng/m³; deposition mg/(m²·d) to µg/(m²·d); a value whose unit does not fit the chosen medium is skipped","Measured values","dev","low",""),
  ("Recognising columns","By name (German, French, Italian, English), unit and content; MeteoSwiss parameter codes rre150 (precipitation) and tre200 (air temperature); every guess can be corrected","Import tab","dev","med","FOEN has no published file format; tested with MeteoSwiss station files and FOEN-style layouts"),
 ]),
 ("time","Over time (monthly)",[
  ("Monthly temperature without a record","12.0 − 0.0055 × elevation (°C) as the annual mean, with a seasonal swing of ±9.2 °C (coldest in January)","Snow and recharge by month","dev","med","Fits Bern (553 m): about 9 °C, January 0 °C, July 18 °C"),
  ("Monthly recharge","Water reaching the soil × (1 − T/25), between 0.1 and 1, scaled so the average year gives your infiltration share of precipitation","Leaching by month","dev","high","A stand-in for evapotranspiration; wet months and years recharge more"),
  ("Snow","Precipitation in months below 0 °C is stored and melts in the next month above 0 °C","Timing of leaching, erosion and river peaks","dev","med",""),
  ("Monthly erosion","Annual erosion × (water reaching the ground)<sup>1.5</sup>, scaled so the average year gives the annual rate","River peaks after storms and snowmelt","dev","high","Rain erosivity rises faster than rain amount; the exponent is the developer's"),
  ("Monthly river flow","Imported monthly discharge, otherwise the mean discharge × water reaching the ground ÷ its monthly mean (at least 10% of the mean)","Dissolved metal in the river by month","dev","high","Crude without a record: import a discharge series"),
  ("Groundwater lag","Seepage reaches groundwater with the travel-time distribution of the subsoil and deposits (same as the screening model, at the mean recharge); the fast-path share arrives within the month","Groundwater by month","dev","high","Same caveat as the travel time (validation test 3)"),
  ("Warmer climate","+4.9 °C; winter precipitation +10%, summer −15%, spring and autumn the mean of both; heavy rain +10% on erosion","Future weather option","dev","high","Temperature from CH2025 for Switzerland at 3 °C global warming; the precipitation and heavy-rain values are the developer's defaults: set them from the CH2025 web atlas"),
 ]),
 ("sewer","Urban runoff and sewers",[
  ("Metal roofs","Copper 1.3 g/m² a year (bare and pre-patinated); titanium-zinc 3.2 g/m² a year (pre-patinated; bare zinc sheet about 2.6)","Urban runoff of Cu and Zn","pub","","Galster &amp; Helmreich 2022, Water 14: 291; steep façades release less, flat roofs more"),
  ("Road runoff: Cu and Zn","Cu 65 and Zn 440 µg/L","Urban runoff from roads","ch","","Busy road in Burgdorf (Eawag road-runoff study)"),
  ("Road runoff: other metals","As 1, Hg 0.05, Pb 10, Cd 0.5, Ni 8, Cr 8 µg/L","Urban runoff from roads","dev","high","Replace with measured runoff from the site"),
  ("Other roofs","As 0.5, Hg 0.02, Pb 5, Cd 0.2, Cu 20, Zn 100, Ni 2, Cr 2 µg/L","Urban runoff from tile and flat roofs","dev","high","Roofs with some metal flashings and gutters; editable on the Release tab"),
  ("Runoff coefficients","Roofs 0.9, roads 0.8 of the annual precipitation","Runoff volume","dev","low",""),
  ("Combined-sewer overflows","20% of the stormwater leaves untreated through overflows","Metal reaching the river from a combined system","dev","high","Varies widely with the network and its retention volume; ask the canton or the plant for measured overflow volumes"),
  ("Held back in the treatment plant","As 40, Hg 85, Pb 85, Cd 70, Cu 85, Zn 75, Ni 40, Cr 75% into the sludge; Swiss sludge is incinerated, so this share leaves the water path","Effluent load","dev","high","Within the range reported for conventional activated-sludge plants; replace with the plant's inflow and effluent data"),
  ("Infiltration swales","90% held back in the swale topsoil, the rest reaches groundwater","Infiltrating systems","dev","med","Model the swale itself as a soil release to see how fast it fills up"),
  ("Effluent at low flow","Effluent load at Q347 if imported, otherwise a third of the mean discharge","River check below the plant","dev","high","Same low-flow rule as the stress test; the result covers only the runoff modelled here, not the household wastewater"),
 ]),
 ("mic","Soil microbes (optional)",[
  ("Microbial processes","Off by default; on applies the four processes below to the topsoil and subsoil, not to a measured Kd and not to the loose deposits","All soil results when switched on","dev","med","The deposits above the water table are taken as too poor in organic carbon for microbial activity, which is cautious for chromium"),
  ("Cr(VI) bioreduction rate","0.03 per day without oxygen; ×0.3 periodically waterlogged, ×0.1 well drained; × organic carbon/2% (kept within ×0.25–4); subsoil × its organic carbon/topsoil organic carbon","Chromate share, chromium seepage and groundwater","pub","","Xiao et al. 2012, J. Environ. Qual. 41:1452: first-order, 0.011–0.11 per day in seven soils without oxygen, correlated with dissolved and total organic matter, Fe(II) and bacterial diversity. The oxygen and depth scaling are the developer's"),
  ("Cr(VI) left in the topsoil","k<sub>6</sub>/(k<sub>6</sub> + k<sub>red</sub>), k<sub>6</sub> = leaching rate of Cr(VI) alone plus other losses","Chromium Kd and the Cr(VI) remediation check","dev","med","Steady state of reduction against leaching; for a single event it is an average over the topsoil residence time"),
  ("Methylmercury share","Soil: 0.5%, 1%, 3% of total Hg (well drained, periodically, permanently waterlogged). Seepage: 2%, 10%, 30% of dissolved Hg","Methylmercury rows","dev","high","Grigal 2003, J. Environ. Qual. 32:393: below 1% in soils, wetlands produce methylmercury; Mitchell et al. 2008 report pore-water hot spots above 22%. The seepage shares are those of the forms by phase"),
  ("Arsenic volatilisation","0.0001%, 0.0005%, 0.001% of topsoil As per year (well drained, periodically, permanently waterlogged), to air","Mass budget (air row)","pub","","Mestrot et al. 2011, Environ. Sci. Technol. 45:1798: up to 240 mg/ha/yr from paddy soil with 11.3 mg/kg As (about 0.001% per year). Laboratory incubations give more (0.014% in 3 weeks, Mestrot et al. 2009)"),
  ("Metal sulfides","Sulfide budget in permanently waterlogged soil: the reducible sulfate (default 3 mmol/kg) is shared in order of sulfide insolubility Hg, Cu, Cd, Pb, Zn, Ni (other metals at background, this one at background plus everything released); share bound f<sub>S</sub> at most 90%; Kd ÷ (1 − f<sub>S</sub>). No net retention in periodically waterlogged soil","Soil and subsoil Kd in waterlogged soil","dev","high","Order from sulfide solubilities (Rickard & Luther 2006, as taught in the course); sulfate supply and stability control which metals precipitate (course: metal sulfide formation in floodplain soils). A strict order is an idealisation: in the course experiment Cd and Pb also formed sulfide colloids. The 90% cap stands for incomplete reaction and mobile sulfide colloids"),
  ("Dissolved organic carbon from decomposition","Extra DOC 10 mg/L by default; Kd ÷ (1 + f<sub>DOC</sub>·DOC<sub>extra</sub>/15 mg/L); f<sub>DOC</sub>: Cu 0.9, Pb 0.9, Hg 0.95, Ni 0.5, Zn 0.3, Cd 0.2","Soil and subsoil Kd","dev","high","DOC binding matters most for Cu and Pb and little for Cd (Temminghoff 1998). Fest 2007 measured 12–14 mg/L DOC in column solutions of dried Dutch sandy topsoils (2005 samples). The shares are the developer's"),
  ("Processes not added again","As(V) to As(III) in waterlogged soil and Hg(II) to Hg⁰ in topsoil","Avoids double counting","dev","low","Already in the water-regime Kd change (Masscheleyn et al. 1991: 13 times more dissolved As at −200 mV) and the measured soil Hg⁰ emission"),
  ("Temperature of microbial rates","×2 per 10 °C (Q10 = 2) relative to 25 °C, with the annual mean air temperature from elevation (12 − 0.0055 × elevation)","Cr(VI) bioreduction rate","dev","med","Soil reduction slows with temperature (course experiment at 23, 14 and 5 °C); Q10 = 2 is a common rule for soil respiration"),
 ]),
 ("src23","Excavated rock and rock-glacier drainage",[
  ("Acid–base accounting","AP = 2 × sulfide-S/32 g/mol; NP = 2 × CaCO₃/100 g/mol (mol H⁺/kg); NNP = NP − AP","pH of the fill and the acid warning","pub","","Course: acid production and neutralisation potential (Biogeochemistry of Trace Elements, acid drainage)"),
  ("Fill pH","7.8 if NNP ≥ 0 (carbonate-buffered). If NNP &lt; 0: buffered for NP/(AP·k<sub>ox</sub>) years, then acidic (pH 4); cations use pH 4, arsenate pH 7.8, each the phase where it is more mobile","Kd and solubility in the fill","dev","high",""),
  ("Sulfide oxidation","2%/yr uncovered above the water table, 0.2%/yr covered and compacted, 0.01%/yr below the water table; held at the first-year rate for 100/rate years or until the horizon","Release from excavated rock","dev","high","Rates depend on grain size, oxygen supply and microbes (pyrite oxidation, course exercise 2)"),
  ("Metal in sulfides","50% of the metal in the rock; the rest counts as the fill's background","Release from excavated rock","dev","high","Measure by sequential extraction or mineralogy"),
  ("Placed rock density","1.8 t/m³; water content of the fill 0.15","Release and leaching from excavated rock","dev","low",""),
  ("Rock-glacier metal export","Ni 85, Zn 230, Cu 30 kg per km² of catchment and year","Release to the river","pub","","Moradi et al. 2024, The Cryosphere 18:5153: Val Costainas (GR), May–October totals of 940 and 650 kg Ni and 2,570 and 1,830 kg Zn (2021, 2022) from 9.41 km². Cu from the highest spring value of 32 µg/L (Seelig et al. 2025) and 1,000 mm runoff (developer's)"),
 ]),
 ("geo24","Landfill waste, remediation options and sampling (0.24.0)",[
  ("Waste body","Bulk density 1.7 t/m³, water content 0.27; the stock (content × leachable share) is placed once and leaves with the seepage","Release from waste","pub","","Course Environmental Geotechnics, landfilling: bulk density about 1.7 g/cm³, water content about 27%"),
  ("Waste pH phases","pH 12.4 while lime lasts, pH 8 while carbonate lasts, then pH 4","Kd and solubility in the waste","pub","","Course: saturated portlandite pH 12.4 (Toolbox Chemistry); acid neutralisation figure pH 12 → 8 → 4"),
  ("Years at pH above 12","Bottom ash 20, cement-stabilised waste 50, rubble 0","Length of the alkaline phase","dev","high","Course: soluble lime reacts within years, pH above 9 usually lasts n × 10 years"),
  ("Carbonate in waste","0.5 mol/kg CaCO<sub>3</sub>","Length of the carbonate phase","pub","","Course: after the first years CaCO<sub>3</sub> controls pH, carbonate content 0.5 mol/kg"),
  ("Acid brought by seepage","5 meq/L (seepage with soil CO<sub>2</sub> dissolves about 2.5 mmol/L of calcite); carbonate phase = 2 × carbonate × density × thickness ÷ (seepage × 5 meq/L)","Length of the carbonate phase","dev","high","Gives n × 100 to n × 1,000 years for one to several metres, the course's order for the CaCO<sub>3</sub> phase"),
  ("Leachable share of waste metal","30% of the total content","Stock that can leave the waste","dev","high","Replace by an eluate test (water:solid 10:1)"),
  ("Default waste contents","Bottom ash, mg/kg: As 20, Hg 0.5, Pb 1,500, Cd 5, Cu 3,000, Zn 4,000, Ni 150, Cr 500","Stock in the waste","dev","high","Illustrative only; enter your analysis"),
  ("Waste organic carbon","Bottom ash 2%, rubble 1%, cement-stabilised waste 0.5%","Kd relations in the waste","dev","med",""),
  ("Most mobile phase","Each metal is judged in the pH phase reached within the horizon where its Kd is lowest; the Over time step follows the phases","Seepage from waste","dev","med",""),
  ("Liner leakage","Mineral liner 0.8 m at 10<sup>−9</sup> m/s with 0.3 m of leachate on it: about 43 mm a year; plastic sheet on 0.5 m of mineral liner: about 0.5 mm a year","Seepage reaching the ground below a landfill","dev","high","Liner thickness and conductivity from the VVEA (course); the leachate head and the leakage through sheet defects are judgement"),
  ("Liner life","50 years; afterwards all seepage reaches the ground","Groundwater below a landfill","pub","","Course: technical barriers are designed to last 50 years; VVEA aftercare 50 years"),
  ("VVEA classes","Unpolluted, weakly polluted, landfill type B, types D and E (mg/kg, per metal as in the manual)","VVEA class of excavated rock, waste and dug-up soil","law","","VVEA Annex 3 no. 1 and 2, Annex 5 no. 2 and 5, as shown in the course (VVEA 2016); check the current text"),
  ("GSchV discharge requirements","As 0.1 mg/L, Zn 2 mg/L for leachate discharged into water","Leachate collected by the drainage","law","","As cited in the course; other metals: GSchV Annex 3.2"),
  ("Cap","10% of the seepage still passes for 50 years, no erosion, the release stops; then back to normal","Remediation options","dev","high","Course: barriers are never fully tight; a finite life of about 50 years must be assumed"),
  ("Liming target","Topsoil pH 6.5 (only if the soil is more acidic)","Remediation options","dev","med",""),
  ("Excavation","95% of the added metal removed at once, the release stops; background stays","Remediation options","dev","med",""),
  ("Reactive barrier","90% of the metal in groundwater below the source removed for 20 years","Remediation options","dev","high","Course case (chromate, wood-pole site): a double row of piles removed 97%, a single row was not enough, and the barrier was judged unusable after about 10 years"),
  ("Immobilisation","Topsoil Kd × 5 for 30 years","Remediation options","dev","high",""),
  ("Cap in the monthly run","Travel through the unsaturated zone advances with the cumulative seepage (stretched time axis); the comparison without a measure uses the same axis; dilution follows the reduced seepage","Remediation options","dev","med","Diffusion during the cap is in the variance of the kernel, not stretched separately"),
  ("Fit for the site","Liming poor for arsenic and chromate and above pH 6.5; reactive barrier only in porous aquifers, filling by metal; excavation limited below a shallow water table; soil washing only for sandy and silty soil","Remediation options","pub","","Course: suitability table, in situ versus ex situ, barrier pros and cons; FOEN (2014) Assessment of remediation options"),
  ("Sampling rules","Wells as close to the source as possible, rarely more than 30 m; at least 4 samplings a year downgradient and 2 upgradient, 2 more in the plume in a detailed investigation; 10 + 10p soundings to 0.5 m and 3 + 3p to 2 m, 1 + p wells, 2 + p and 1 + p soil analyses for p hectares; about 200 g of sample per mm of the largest grain","What to measure next","pub","","Course Environmental Geotechnics, investigation of polluted sites"),
 ]),
 ("air25","Weather, plume rise and valleys for the air path (0.25.0)",[
  ("Stability classes and plume widths","Pasquill A–F; σz = az·x/√(1 + bz·x) for A–D and az·x/(1 + bz·x) for E–F with (az, bz) A 0.20, 0; B 0.12, 0; C 0.08, 0.0002; D 0.06, 0.0015; E 0.03, 0.0003; F 0.016, 0.0003 (x in m)","Deposition pattern and air concentration from stacks","pub","","Briggs (1973) open country, as in the course Air Pollution Modeling and Chemistry (ETH/Empa), slide 11; the slide lists bz = 0.00015 for D, Briggs' original 0.0015 is kept"),
  ("Class shares","A 5.9%, B 15.3%, C 21.1%, D 9.0%, E 17.0%, F 31.7% of the hours","Annual means of deposition and air","ch","","One year of hourly data at Zürich-Affoltern (MeteoSwiss), shown in the course (slide 19): 514, 1,345, 1,854, 787, 1,487 and 2,783 hours"),
  ("Class winds","A 1.5, B 2.5, C 3.5, D 5.5, E 3.0, F 1.5 m/s, scaled so that the classes average to your mean wind","Dilution and deposition in each class","dev","med","Middle of the wind ranges in which each class occurs in the course's Pasquill table (slide 13, Blackadar 1997), checked against the Affoltern wind roses"),
  ("Same shares everywhere","The Affoltern shares are used for every preset and map site","Annual means outside the Swiss Plateau","dev","high","The course gives only this station; import a local station year to replace it"),
  ("Wind at stack height","u(H) = u<sub>10</sub>·ln(H/z<sub>0</sub>)/ln(10/z<sub>0</sub>) for 10–200 m; z<sub>0</sub> 0.1 m on fields, 0.5 m in gardens and industrial areas, 1 m in forest; neutral profile","Dilution at the stack","dev","med","Logarithmic wind profile of the surface layer (course chapter 3); the roughness lengths are rounded textbook values"),
  ("Heat flux","Q = 1.36×10<sup>−3</sup>·R′·(T − 283.15 K) MW, with R′ the flue-gas flow at 0 °C (m³/s) from exit velocity, diameter and gas temperature; buoyancy flux F = g·v·d²/4·(T − T<sub>a</sub>)/T, or 8.8 m⁴/s³ per MW if only the heat flux is given","Plume rise","pub","","VDI 3782 Part 3 (course slide 16); Briggs (1975)"),
  ("Plume rise","Below 1.4 MW (cold): (0.35·d·v + 84·√Q)/u (Moses &amp; Carson); from 1.4 MW (warm): 21.425·F<sup>¾</sup>/u (F &lt; 55) or 38.71·F<sup>⅗</sup>/u in classes A–D, 2.6·(F/(u·s))<sup>⅓</sup> in E and F; momentum rise 3·d·v/u; the rise grows as 1.6·F<sup>⅓</sup>·x<sup>⅔</sup>/u until its final height","Effective height and the most exposed point","pub","","VDI 3782 Part 3 as shown in the course (slide 16); Briggs (1975) as used in US EPA ISC3"),
  ("Stable stratification for plume rise","dθ/dz = 0.020 K/m in class E and 0.035 K/m in class F","Plume rise on stable nights","pub","","US EPA ISC3 defaults; the course's class-I example assumes 15 K/km"),
  ("Mixing height and the plume","A plume that would rise above the mixing height stays at it; a stack above it leaves the ground free of gas and fine dust (settling dust still falls)","Concentrations below an inversion","pub","","Course slide 8 (reflection at the boundary-layer top)"),
  ("Calm hours","Wind below 0.5 m/s is set to 0.5 m/s; the direction of calm hours is spread over all sectors","Imported station years","dev","med",""),
  ("Pasquill class from radiation","Strong irradiation from 600 W/m², moderate from 300 W/m², night below 50 W/m²; a calm night (&lt; 2 m/s) counts as F; without cloud cover a night hour counts half for each cloud column; mixed classes (A–B) half each","Imported station years without a class column","dev","high","Course Pasquill table (slide 13, Blackadar 1997); the radiation limits stand for its strong, moderate and low irradiation"),
  ("Wind directions of a station year","16 sectors of 22.5°, per class","Most exposed point and map with a station year","dev","low",""),
  ("Valley channel","The wind keeps within ±22.5° of the valley axis; the plume width stops growing at the valley width; up- and down-valley share 50% each (or from the station year)","Concentrations along a valley","dev","high","Course chapter 4: a Gaussian plume assumes flat terrain; complex terrain needs a wind-field model"),
  ("Valley defaults","Visp preset: axis 75° (up the Rhone valley towards Brig), width 2000 m, mixing height 500 m","Air results for the Visp preset","dev","high","Read from the national map and judgement; enter the values for your valley"),
  ("Lowest stack height","Searched between 10 and 300 m for the best estimate and 40 uncertainty runs; below 10 m building downwash is not modelled","Remedial targets for air releases","dev","med",""),
  ("Remedial targets for air","Dust deposition and metal in air at the most exposed point against the LRV limits (annual means, continuing release); topsoil averaged over the footprint against the Swiss soil value for the land use","Remedial targets for air releases","dev","low",""),
 ]),
 ("sam26","Sampling plan and source search for releases to air (0.26.0)",[
  ("Points near the stack","No planned point closer than 50 m to the stack","Sampling plan","dev","low",""),
  ("Reference point","Against the main wind, within 5 km, where 90% of the uncertainty runs add less than 2% to the background; if there is no such place, where the release adds least","Sampling plan","dev","med",""),
  ("Zone edges","Along the main direction, where 50% and where 10% of the runs exceed the Swiss value (topsoil: VBBo guide, else trigger, else AltlV remediation value; gauges: LRV deposition limit); without exceedance, where the deposit is a third of the peak and where it adds 10% to the background","Sampling plan","dev","med",""),
  ("Spacing of points","At least 30 m, or 30% of the distance of the nearer point from the stack","Sampling plan and next points","dev","low",""),
  ("Candidate places","Every second ring of the deposition model (about 12% apart) from 50 m to 20 km, in 36 directions; in a valley along the axis","Sampling plan and next points","dev","low",""),
  ("Fit of the release","Release scale c that minimises Σ (log₁₀ result − log₁₀(background + c·added))², c from 1/1,000 to 1,000 times the input (source search 1/10,000 to 10,000); below detection counts as half the detection limit","Update with results, source search","dev","med",""),
  ("Misfit allowance","σ = 0.3 log₁₀ units (a factor 2); run weights ∝ exp(−SSE/2σ²); if fewer than 10 runs would carry the weight, the allowance widens until 10 do","Updated zones, source probability","dev","high",""),
  ("Background from samples","Median of the measured reference points of the same sample type; else the topsoil background input or the background deposition","Update with results, source search","dev","low",""),
  ("Residual field","Log factor between each result and the updated best estimate, on the added metal and at most 10 either way, spread with exp(−distance/200 m) and shrunk towards zero (weight 0.5 for no information)","Updated zones near the samples","dev","high","Inverse-distance weighting, not kriging: no variogram is fitted"),
  ("Next points","Places with a 10–90% chance of exceeding the Swiss value, largest p·(1−p) first; for a metal without a value, the largest spread of the runs where the release adds at least 10% to the background","Next points","dev","med",""),
  ("Flagged results","A result 10 times or more above or below the updated model","Update with results","dev","low",""),
  ("Source search","41 × 41 grid over the samples plus a margin of at least 1 km or half their spread; at least 4 results, 2 of them 1.5 times the background or more; one source with your stack height, weather and particles","Source search","dev","high",""),
  ("Deposition gauges","Collect what lands on open land, without snow re-emission or forest capture; only for a continuing release","Sampling with deposition gauges","dev","low","Bergerhoff bulk deposition gauges, as used by NABEL"),
 ]),
 ("law","Swiss limit values",[
  ("Limits","TBDV drinking water as amended on 19 June 2026 (Pb 5 µg/L, to be met by 1 February 2036; total Cr 20 µg/L); AltlV Annex 1 and 3 as of 1 December 2025 (As 10 µg/L; Pb in gardens 300 mg/kg); GSchV; VBBo guide and trigger values; LRV","All status labels","law","","Check against the current text on fedlex.admin.ch"),
  ("Trigger values by land use","Agriculture: Pb 200, Cd 2 (food and fodder), Cu 150 (fodder) mg/kg; gardens: Pb 200, Cd 2 (food crops)","Soil status labels","law","","VBBo Annex 1; the stricter food-crop values are used for gardens"),
  ("Chromium values","AltlV seepage value (20 µg/L) and garden remediation value (100 mg/kg) refer to Cr(VI): the remediation value is compared with the Cr(VI) share of the added chromium; seepage compares total dissolved Cr","Chromium status labels","dev","low","Cautious for Cr(III)"),
 ]),
]
# why each developer assumption (and each published value that needed a choice) has its value (0.23.1)
WHY = {
"chem|Hg Kd in soil":"No Swiss soil Kd for mercury exists. Hg(II) binds to sulfur groups in organic matter, so Kd is scaled with organic carbon, and log Koc 5.5 makes a typical soil (2% organic carbon) hit the median of the largest compilation. A central value, not an extreme one; the limits keep it inside the measured range.",
"chem|As Kd in soil":"No generic regression exists (US EPA advises site Kd). Arsenate sorbs mainly on iron oxides and less at high pH, so Kd rises with oxalate iron and falls above pH 7. The slopes are rounded judgement; the intercept puts a typical soil (5 g/kg Fe oxides, pH 7) on the published median, so the default is central.",
"chem|As Kd adjustments":"Each step stands for a known mechanism: phosphate competes for sorption sites, As(III) sorbs less than As(V), waterlogging dissolves the iron oxides that hold arsenic, and sulfide binds part of it. The sizes are rounded judgement; −1.2 for permanent waterlogging is close to the 13-fold rise in dissolved arsenic at −200 mV measured by Masscheleyn et al. (1991).",
"chem|Cr(VI) Kd":"Chromate is an anion like arsenate, so it gets the same direction (more iron oxides and lower pH, more sorption) with weaker slopes, because it sorbs less. Anchored to the published Cr(VI) median at typical conditions.",
"chem|Share of chromium as Cr(VI)":"Fe(II) and organic matter reduce chromate, faster the less oxygen there is, so the shares fall from oxic to sulfidic. 80% rather than 100% in well-drained soil because soil organic matter reduces some chromate even with oxygen; 1% of Cr(III) oxidised because manganese oxides do this only slowly. Rounded to order the classes, not measured.",
"chem|Cr(III) solubility limit":"Cr(OH)₃ solubility is well established between pH 5 and 12; the rise below pH 5 is a simplified hydroxide equilibrium that keeps results continuous.",
"chem|Solubility limit for Cd, Cu, Zn and Ni":"Below pH 8.5 their carbonate and hydroxide limits lie far above typical site concentrations, and organic complexes (copper) raise the real solubility; leaving them out there can only overestimate seepage. Above 8.5 the course's hydroxide equilibria are the best available bound and also show the metals dissolving again at high pH.",
"chem|Kd at high pH":"The relations were fitted on soils up to about pH 8, so extrapolating them to pH 12 gives Kd far beyond any measurement. Holding them at 8.5, the edge of natural soils, follows rule 1; lowering Kd by the share in negatively charged hydroxo complexes takes the direction from known chemistry (surfaces above their charge point repel anions) and the size from the course constants. Treating only the anionic complexes as non-sorbing is a middle choice: the neutral ones are taken to sorb like the cation.",
"chem|Chloride complexes":"Chloride complexes are weakly sorbed, so treating them as not sorbing at all leans towards more mobility (rule 3). The constants are the course's; ignoring activity corrections overstates complexation slightly, also cautious. Mercury is left out because in soil it stays bound to organic thiol groups; applying the solution constants would raise its mobility by orders of magnitude without evidence from soils.",
"chem|Chloride defaults":"10 mg/L is typical of rain-fed soil water and is taken as already inside the published relations. No Swiss measurement of chloride in soil water beside roads was found; 250 mg/L is a round yearly mean within a few metres of a salted road, below the winter and spring peaks. 500 mg/L for ash: its salts wash out within decades (course), so a long-term mean is far below the first leachate.",
"chem|Sulfidic conditions":"Metal sulfides are many orders of magnitude less soluble than the metal in oxic water. One step of 0.5 log units (×3) stands for partial binding without assuming that all metal precipitates. Nickel binds sulfide more weakly, but in a sulfidic aquifer sulfide is usually in excess of the trace metals, so it is kept in.",
"chem|Aquifer retardation":"1.8 kg/L is a typical bulk density of gravel. Karst and fractured rock get no retardation because water runs in conduits with little contact surface, which is cautious for arrival times.",
"chem|Subsoil Kd":"Subsoil holds less organic matter than topsoil; 30% is a rounded middle value for the layer down to about 1 m, not a measurement. Phosphate is left out because fertiliser phosphate stays in the topsoil. The result keeps the subsoil less sorptive than the topsoil, which is cautious.",
"chem|Reactive fraction by form":"Only metal that can exchange with water drives leaching. Salts are fully reactive; minerals such as sulfides, metallic lead or cinnabar dissolve slowly, so they get small shares ordered by how soluble they are. Rounded judgement; enter a leaching test to replace it.",
"chem|Reactive share of background":"Natural metal sits mostly inside minerals; about a fifth is taken as exchangeable so that the background still shows in seepage. Rounded judgement.",
"site|Topsoil organic carbon":"The KOBO map gives a carbon stock down to 120 cm, not a topsoil content. Putting 60% of it in the top 30 cm and using 1.2 t/m³ converts the stock into a percentage typical of Swiss mineral soils.",
"site|Oxalate iron":"Only total iron is mapped. Reactive (oxalate) iron is a part of it that grows with the total, so each atlas class gets a value across the range typical of soils, which lets the arsenic Kd respond to the map.",
"site|Soil-atlas percentiles for Cd, Cr, Cu, Ni, Zn":"Only three percentiles are published. A lognormal fitted separately below and above the median keeps all three exact and gives smooth classes in between.",
"site|Aquifer class to K and porosity":"The map gives a class, not a measurement. Each class gets a mid-range textbook value so that flow and dilution have the right order of magnitude.",
"site|Land use":"The BFS classes do not match the model's land uses one to one. Settlements are taken as gardens because children eating soil is the most sensitive use there, which is cautious.",
"site|Preset sites":"Four contrasting Swiss settings, so that users start from realistic combinations of climate, soil and aquifer. Each value is typical of the setting, not site data.",
"site|Preset backgrounds for Cd, Cu, Zn, Ni, Cr":"Soil values are the atlas medians. Groundwater and river values are set a little below typical NAQUA and NADUF values so that the added metal stays visible; replace them with local data.",
"site|Preset places on the spread map":"Places that fit each preset, only to show the map.",
"ero|Erosion on other land":"Only arable land has a Swiss measurement (0.7 t/ha/yr). The other land uses are scaled by how much the soil is covered: gardens less, forest far less, industrial and bare ground more. Rounded judgement.",
"ero|Enrichment and delivery":"Eroded soil is richer in fine particles, which carry more metal, so a middle enrichment of 1.5 is used. Only part of the eroded soil reaches a stream; 10% is a rounded judgement for small catchments.",
"ero|Slope factor":"The slope equation is published; 5% is taken as the slope behind the land-use defaults, a judgement for Swiss arable land.",
"ero|Extreme flood":"A plausible size for a rare flood on bare soil, set high to show the flood pathway clearly. No Swiss event data were used.",
"ero|Snowmelt and storm":"Round multipliers for how discharge and suspended sediment rise at snowmelt and in storms; sediment rises faster than discharge.",
"gw|Source in the plume":"Holding the source at its peak overestimates the plume when the source declines, which is cautious.",
"gw|Fast paths":"No generic share exists. Keeping 0% makes the slow matrix flow the default and the fast-path test a deliberate choice. Setting a share to match the shooting-range data would be fitting the model to its own test, so it was not done.",
"gw|Path to surface water":"A typical distance from a source to the nearest stream on the Swiss Plateau; set it from the map.",
"gw|Direct releases are steady":"The dilution equations describe a steady load. A one-off spill into an aquifer needs a transient model.",
"gw|Terrain direction":"Groundwater often follows the terrain; used only until you set the flow direction.",
"gw|Amber zone":"The same 10% threshold as 'possible exceedance' on the result cards, so map and cards agree.",
"gw|Depth of the soil":"Swiss soils are mostly 50–120 cm deep, shallower on limestone and in the Alps. One rounded value per preset until you enter a profile or the cantonal soil map.",
"gw|Texture of the deposits":"The course gives the diffusion factor ranges; finer textures hold more water at field capacity and carry more exchange sites (clay minerals: kaolinite 3–15, smectite 80–120 cmol/kg in the course), so water content and the Kd factor rise from gravel to clay. The numbers are rounded judgement within usual ranges; gravel and sand keep the factor 1 because the aquifer relation already describes that material.",
"gw|Clay layer":"Clay holds water near field capacity and sorbs more than the gravel the relation describes. Letting all seepage pass the layer instead of perching is cautious for groundwater (rule 3).",
"gw|Aquifer texture":"The middle (on a log scale for K) of each range in the course table, so a chosen texture gives a typical rather than an extreme value; it only fills the fields, which stay editable.",
"gw|Loose deposits above the water table":"No Kd relation exists for unsaturated gravel. Using the aquifer relation under oxic conditions keeps deposits and aquifer consistent. 0.12 lies in the range of sand and gravel at field capacity (0.05–0.2). It may hold metal back too much, because clean gravel has less surface than soil.",
"gw|Dispersivity above the water table":"The same scale factor as in the case studies of the German tool ALTEX-1D, so results can be compared with it. A larger value spreads a short release more; 1–5% is a cautious check.",
"gw|Solubility at depth":"Lead carbonates and Cr(OH)₃ precipitate where seepage meets a higher pH, common where acidic topsoil lies on calcareous subsoil or gravel.",
"gw|Seepage at the water table":"Using the release until the horizon matches how the topsoil peak is defined, so the water-table value can never exceed the seepage it comes from.",
"gw|Mobile colloid concentration":"No Swiss field values were found. Colloids disperse where calcium is washed out and rainwater is low in salts, and clump in calcium-rich water (Schulze–Hardy rule), so the value falls with pH. 20 mg/L at the acidic end is a third of the course example (60 mg/L of dispersed soil); 1 mg/L in calcareous soil keeps the term small where clumping dominates.",
"gw|Colloid filtration":"The middle of the course exercise range (0.5–3.5 per metre). Four times less along fast paths because wide pores filter less; with this choice colloids matter mainly along open paths, as in the dye-tracer observation of lead in soil.",
"sw|Lake trapping":"Measured bulk retention is 97–98%. 90% is lower because metals ride on the finest particles, which settle least, which is cautious for the river downstream.",
"sw|Methylation index":"A points scheme ranks the known drivers without pretending to predict concentrations. Bottom-water anoxia gets the most points because it dominates methylation in lakes; the settling-particle term for oxic lakes is kept smaller because it is documented in one lake so far.",
"sw|Trophic state and bottom-water oxygen":"Nutrient-rich lakes grow more algae, whose decay uses up bottom oxygen; many Swiss Plateau lakes have seasonal anoxia, so this is the default without oxygen data.",
"sw|Season":"A stratified summer and a mixed winter are typical for Swiss lakes.",
"sw|Hg⁰ escape from lake water":"Scaled from measured inland-lake evasion; doubled in summer because sunlight drives the reduction to Hg⁰.",
"sw|Methylmercury in lake water":"Ordered by bottom-water oxygen, the main control, with a summer correction for breakdown by light.",
"sw|Methylated arsenic in lake water":"Algae methylate arsenic mainly in productive summers, so the shares follow the trophic state; rounded.",
"sw|Lake chemistry":"Exchange back from the sediment, for example release under bottom-water anoxia, has too few data for a screening rule.",
"sw|Lake scavenging":"Suspended matter of 2 mg/L is typical of clear lakes and 2 m/day a typical settling velocity of lake particles; both are rounded judgement and not Swiss measurements. Mean depths: Lake Zurich 49 m and Lake Neuchâtel 64 m as listed on Wikipedia; Lake Geneva 153 m and Lake Lugano north basin 171 m from memory, not yet checked. The structure follows the element residence time taught in the course.",
"sw|Labile metal":"The bound shares at 15 mg/L reflect that copper and lead bind strongly and cadmium weakly to organic matter (course; Temminghoff 1998); the numbers are rounded judgement and only show the labile share, never replace the comparison with Swiss values.",
"redox|Organic contamination":"The breakdown of the organic pollutant itself is outside the tool. Counting it as an electron donor captures its main effect on metals.",
"redox|Oxide stock":"There are no data on how much of the oxides microbes can use; counting all of them is the simplest bound. It makes the time to reach reducing conditions longer than it may be.",
"redox|Reaction zone":"About 10 m is a typical scale over which redox zones develop below a source; rounded judgement.",
"redox|Time horizon":"Naming the process reached at the budget year links the ladder to the time scale you are looking at.",
"redox|Water regime from saturation":"Soil oxygen is used up within about two weeks of saturation, and half a year of saturation makes a soil reducing; low organic carbon slows this, hence one step drier.",
"redox|Default water chemistry":"Typical oxic groundwater of the Swiss Plateau, so the ladder starts from a realistic state.",
"exports|PHREEQC water chemistry":"Placeholders of a typical Swiss calcium-bicarbonate water so the file runs; the Water analysis tab replaces them.",
"exports|PHREEQC redox and pH":"pe values typical of each redox class so PHREEQC lands in the right regime.",
"exports|MODFLOW 6 set-up":"A minimal three-layer model with the usual anisotropy (vertical conductivity a tenth of horizontal) so the script runs and can be refined.",
"exp|Dose ratings with a tolerable intake":"The Swiss mercury value allots 10% of the tolerable intake to soil; the same 10% step is used for all metals so the ratings are comparable.",
"exp|Cr(VI) dose":"Cr(VI) is the toxic form at relevant doses; natural chromium is Cr(III).",
"exp|Relative bioavailability":"100% is the cautious default without a bioaccessibility test.",
"forms|Form shares":"Indicative shares from general geochemistry to show which forms dominate; methylmercury in lake sediment is checked against Swiss data.",
"forms|Form shares of Cd, Cu, Zn, Ni, Cr":"Same approach; copper's binding to organic matter is supported by Swiss drainage-water data.",
"forms|Scenario definitions":"Contrasting but plausible conditions, chosen to show how the forms shift.",
"unc|Input spreads":"Deliberately wide so that the 90% range covers most published values; in the out-of-region test all 41 measured Kd values fell inside it.",
"unc|Wetland and organic soils":"Widened rather than shifted because the errors in wetland soils went both ways.",
"unc|Soil pH":"±0.3 pH units covers spatial variation and measurement error of soil pH.",
"air|Size split by chemical form":"Mercury from published speciation factors; the other splits follow how each source emits (fly ash fine, dust coarse), rounded.",
"air|Plume":"The standard screening form; mixing height from Swiss boundary-layer climatology. Until 0.24.0 neutral stability stood for the average condition; the course shows that an annual mean needs all classes, which 0.25.0 adds.",
"air|Most exposed point":"The first 100 m usually lie inside the plant site.",
"air|Regional and far":"50 km roughly separates regional deposition from long-range transport at screening level.",
"air|Forest and sealed shares":"Typical Swiss shares by land use; enter your own.",
"air|Snowmelt runoff":"Part of the metal stored in snow runs off over frozen ground at melt; 30% is a rounded judgement.",
"air|Blown dust":"Ordered by how much bare soil there is: industrial ground most, forest none; small rounded values.",
"air|Road emission factors":"Today's value from the European emission guidebook; the leaded-era value from the lead content of petrol; heavy vehicles count four times because they burn and wear more.",
"air|Road partition":"From Empa's road-particle modelling (75% within 5 m).",
"air|Glacier ice":"Lead from a Swiss ice core; arsenic and mercury ice values are scarce, so rounded values of the reported order; 20% of the melt from that period is a judgement.",
"prio|Consequence classes":"Ordered by who is exposed and how directly: drinking water and children first.",
"prio|Time to impact":"About 5 years from planning a measure to its effect separates 'now' from 'later'.",
"prio|Rating rules":"Measurements outrank the model; without measurements, the share of runs above the value decides.",
"prio|Stress tests":"Each tests one plausible bad condition; a third of the mean discharge is a rough low flow (Q347) for Swiss rivers when none is imported.",
"prio|Background above the value":"Keeps a small release from being blamed for a naturally high background; 10% of the value counts as a meaningful contribution.",
"prio|Site comparison":"An ordering for planning, not a weighting of risks.",
"prio|Measured values":"The highest value at or below the source decides exposure; reference samples show the background.",
"prio|Remedial targets":"The back-calculation used in practice; the 10th percentile gives a target met in 90% of runs; above 10% metal in topsoil the receptor no longer limits the release.",
"prio|Sites imported from a table":"Empty columns keep the preset values so every site can be calculated.",
"prio|Measurement plan":"Direct measurements of what is exposed first, then the inputs that drive the uncertainty.",
"imp|Annual precipitation":"Only complete years avoid a bias from gaps.",
"imp|Depth to groundwater from levels":"The shallowest level is the cautious choice for leaching.",
"imp|Units":"Standard unit conversions.",
"imp|Recognising columns":"FOEN has no single file format, so columns are recognised by name, unit and content.",
"time|Monthly temperature without a record":"A lapse rate fitted to Bern's climate, good enough to time snow and recharge.",
"time|Monthly recharge":"A simple stand-in for evapotranspiration that keeps the yearly recharge equal to your input.",
"time|Snow":"The simplest snow storage that still delays melt.",
"time|Monthly erosion":"Rain erosivity grows faster than rain amount; the exponent 1.5 is a judgement.",
"time|Monthly river flow":"Crude without a record: import a discharge series.",
"time|Groundwater lag":"The same travel-time distribution as the screening model, so both agree.",
"time|Warmer climate":"The temperature is from the Swiss climate scenarios CH2025; the precipitation changes and +10% heavy rain are rounded judgement in the direction of the scenarios.",
"sewer|Road runoff: other metals":"The Burgdorf measurements cover only copper and zinc; the others are typical orders of magnitude for road runoff.",
"sewer|Other roofs":"Roofs with some metal parts give more copper and zinc than other metals; rounded.",
"sewer|Runoff coefficients":"Standard engineering values for roofs and roads.",
"sewer|Combined-sewer overflows":"A typical share; it varies widely between networks.",
"sewer|Held back in the treatment plant":"Within the reported range for activated-sludge plants; arsenic and nickel are held back least because they stay dissolved.",
"sewer|Infiltration swales":"Swale topsoil holds most metals; 90% is a rounded judgement.",
"sewer|Effluent at low flow":"The same low-flow rule as the stress test.",
"mic|Microbial processes":"Off by default so results stay comparable with earlier versions and the validation. The deposits are left out because microbes need organic carbon, which is scarce in gravel; this is cautious for chromium.",
"mic|Cr(VI) bioreduction rate":"0.03 per day lies in the lower half of the measured 0.011–0.11, because field soils hold less Fe(II) and dissolved organic matter than the incubations without oxygen. Oxygen competes with chromate as electron acceptor, so the rate is cut to 0.3 in periodically and 0.1 in well-drained soil; these two factors are judgement.",
"mic|Cr(VI) left in the topsoil":"Reduction competes with leaching for the chromate; the steady-state ratio is the simplest way to express that competition.",
"mic|Methylmercury share":"Drained soils hold below 1% methylmercury (Grigal 2003), so 0.5%; wetter soils methylate more, so 1% and 3% are rounded steps. The seepage shares are those already used in the forms by phase, so both parts of the platform agree.",
"mic|Arsenic volatilisation":"Converted from the highest field flux (240 mg/ha/yr from paddy soil with 11.3 mg/kg As): over 0–20 cm at 1.3 t/m³ that is about 0.001% per year, used for permanently waterlogged soil and scaled down for drier soil, where methylation is weaker. The flux comes from a news summary of the paper and has not been checked against the original.",
"mic|Metal sulfides":"The order comes from sulfide solubilities. The default 3 mmol/kg is the floodplain soil in the course (2.8). The 90% cap stands for slow, incomplete reaction and for sulfide colloids that stay mobile. Periodically waterlogged soil keeps no net sulfide because sulfides oxidise again when the soil dries, which the course stresses.",
"mic|Dissolved organic carbon from decomposition":"Copper and lead bind strongly to organic matter, cadmium and zinc weakly (course; Temminghoff 1998); the shares are rounded. The 15 mg/L already inside the Kd relations is a weak anchor: Fest (2007) measured 12–14 mg/L in column solutions of dried Dutch sandy topsoils, not in the field. 10 mg/L extra is a moderate increase, for example after manure or compost.",
"mic|Processes not added again":"To avoid counting the same effect twice.",
"mic|Temperature of microbial rates":"Q10 = 2 is a common rule of thumb for soil microbial activity, not checked against a specific source. 25 °C is the temperature of the incubations the chromium rate comes from.",
"air25|Stability classes and plume widths":"These are the curves the course teaches and the most used open-country set. For class D the course slide prints bz = 0.00015, which gives a plume about twice as deep at 5 km as Briggs' published 0.0015; the original keeps the value used before 0.25.0 and agrees with the classic Pasquill–Gifford curve (σz about 32–38 m at 1 km).",
"air25|Class shares":"Real hourly data from a Swiss Plateau station, shown in the course for exactly this purpose (a dispersion catalogue). It replaces the single neutral class, which on the Plateau occurs in only 9% of the hours.",
"air25|Class winds":"Concentration goes with 1/wind, so each class needs its own wind: unstable and stable classes occur with light wind, neutral with strong wind. The course table gives the wind ranges in which each class occurs; the middle of each range, scaled to the site's mean wind, keeps the annual mean wind right.",
"air25|Same shares everywhere":"No other Swiss station climatology is in the course or in openly published form. Alpine valleys probably have more stable hours (cold-air pools), so this is not cautious there; the station-year import exists to replace it.",
"air25|Wind at stack height":"The course says to use the wind at stack height or the boundary-layer mean, not the 10 m wind. The neutral log profile is the simplest form; stable nights would make the wind grow faster with height. Roughness lengths are typical values for crops, built-up areas and forest.",
"air25|Calm hours":"A Gaussian plume divides by the wind, so calm hours need a floor. 0.5 m/s is the order of anemometer thresholds; the floor applies to so few hours that the annual mean barely depends on it.",
"air25|Pasquill class from radiation":"The course table classifies by sun strength, which hourly station files give as global radiation. 600 and 300 W/m² are about the clear-sky radiation at 60° and 35° sun elevation, the classic limits for strong and moderate insolation; below 50 W/m² the sun is too low to drive convection, as in Turner's rule that the hour around sunrise and sunset counts as night. The table leaves calm nights blank; F is the usual reading. Splitting unknown night cloud evenly avoids choosing clear or cloudy for the user.",
"air25|Wind directions of a station year":"16 sectors are the usual wind-rose resolution and enough for a screening map.",
"air25|Valley channel":"Valley winds follow the axis, and the valley sides stop the plume spreading sideways, which a flat-terrain plume cannot show. One sector of a 16-point rose (±22.5°) is the narrowest spread the direction data resolve; half up and half down valley reflects day-time up-valley and night-time down-valley winds. A wind-field model (GRAMM/GRAL, AUSTAL) is needed for real terrain.",
"air25|Valley defaults":"The Rhone runs from west-southwest to east-northeast between Sion and Brig; 2 km is the width of the valley floor near Visp; winter cold-air pools in Alpine valleys are a few hundred metres deep, and 500 m lies between surface inversions (100–200 m, course) and the 700 m used on open land.",
"air25|Lowest stack height":"Buildings disturb plumes from stacks that are not well above them (downwash), which the model leaves out, so heights below 10 m are not offered; 300 m is above the tallest Swiss stacks. 40 runs keep the search quick while giving a stable 90% value.",
"air25|Remedial targets for air":"The LRV deposition and air limits are annual means, so they apply to a continuing release; the footprint topsoil row uses the same soil values as the soil result.",
"sam26|Points near the stack":"The first 50 m around a stack are usually the plant's own ground, often sealed or disturbed, and the long-term plume model is least certain there (building downwash, rings only a few metres wide).",
"sam26|Reference point":"A reference must show the natural background of the same soil, so it goes where the model expects almost nothing; against the main wind a source adds least. 2% of the background is far below the scatter of soil samples, so the release cannot be mistaken for background. Within 5 km the soil and geology are more likely to be comparable.",
"sam26|Zone edges":"How far the zone above the Swiss value reaches decides where soil is removed, covered or restricted, so the first points test where half and where one in ten of the runs cross it. Without any exceedance, points along the fall-off show how fast the deposit drops, which pins down the release best.",
"sam26|Spacing of points":"Two samples closer than the model can tell apart add little. The model's rings are log-spaced, so the spacing grows with distance like the model's own resolution; 30 m keeps composite samples near the stack apart.",
"sam26|Candidate places":"The resolution of the deposition model itself: finer places would not change the answer. 36 directions are the sectors of the spread map.",
"sam26|Fit of the release":"Metal contents of soil are roughly log-normal and the release is usually the least known input, so the fit works on logarithms and scales only the release. Half the detection limit is a common substitution for results below detection in screening.",
"sam26|Misfit allowance":"Topsoil samples from one field often differ by about a factor 2 (patchy deposition, mixing depth, ploughing), and a long-term plume cannot reproduce single points better than that. A smaller allowance would make the map follow noise; keeping at least 10 weighted runs keeps the 10% amber criterion meaningful.",
"sam26|Background from samples":"A background measured on the same soil beats a regional value, and the median resists one odd reference sample.",
"sam26|Residual field":"Near a sample the result should count more than the model, far away the model. 200 m is judgement, about the spacing of a first sampling round around a small stack; with enough samples it should come from a fitted variogram.",
"sam26|Next points":"A result where the chance of exceeding is near 50% changes the zone most, which p·(1−p) measures; where all runs agree, a sample confirms but changes nothing. The 10–90% band matches the amber criterion of the map.",
"sam26|Flagged results":"A factor 10 is far beyond the scatter of soil samples (factor 2) and the spread of the runs, so such a result points to something the model does not contain: a second source, a local spot or an error.",
"sam26|Source search":"A 41 × 41 grid keeps the search under a second; the margin lets a source outside the sampled area be found. Two results clearly above the background are the least that can show a direction and a fall-off; with fewer, almost every place fits. Searching over stack height as well would multiply the run time and needs more results than a first round gives.",
"sam26|Deposition gauges":"A gauge stands in the open and catches what falls in; snow loss and canopy capture happen on the ground, not in the gauge.",
"geo24|Years at pH above 12":"The course says lime reacts within the first years and pH above 9 lasts decades. Bottom ash sits in the middle of that range, cement-stabilised waste holds more lime (longer) and rubble is buffered by carbonate from the start. Rounded judgement within the course's order of magnitude.",
"geo24|Acid brought by seepage":"Seepage takes up CO₂ in the soil and dissolves calcite to about the hardness of Swiss calcareous groundwater (2–3 mmol/L calcium). Taking 2.5 mmol/L reproduces the course's order of magnitude for the carbonate phase; organic acids or sulfide oxidation in a landfill would shorten it, which the user can mimic with a smaller carbonate content.",
"geo24|Leachable share of waste metal":"Much of the metal in slag sits in glass and metal pieces that do not dissolve on the time scale of interest. 30% is a middle value, the same order as for fly ash on the chemical-form list; an eluate test replaces the Kd and makes the share matter less.",
"geo24|Default waste contents":"Only to make the waste type run with plausible orders of magnitude for treated bottom ash (developer's rounded literature ranges, not checked against a Swiss source). Every real case needs its own analysis.",
"geo24|Waste organic carbon":"Unburnt carbon in bottom ash is typically a few percent, rubble holds some soil and wood, cement-stabilised waste little. Rounded judgement; it matters for Cd and Cu Kd.",
"geo24|Most mobile phase":"The pH of a landfill changes over centuries, and the phase where each metal is most mobile differs (zinc at high pH, cadmium at low pH). Choosing the worst phase within the horizon is cautious (rule 3); the monthly run shows when it applies.",
"geo24|Liner leakage":"Darcy's law through the liner with a leachate head of 0.3 m, a round value for a working drainage layer. A plastic sheet leaks only through defects; a few litres per hectare and day is a common order of magnitude for good contact with the clay below, about 0.5 mm a year.",
"geo24|Cap":"No cover is fully tight and edges and settlements let water in, so 10% passing is a round, cautious share; after its life the cap is taken as not maintained (rule 3).",
"geo24|Liming target":"A common agricultural target that lowers Cd and Zn uptake; staying below pH 8.5 avoids remobilising lead and zinc and keeps arsenate sorbed.",
"geo24|Excavation":"Excavation rarely gets everything: some contaminated soil stays at the edges and at depth. The background stays because clean fill also has a natural content.",
"geo24|Reactive barrier":"The course case reached 97% with a double row and failed with a single row, so 90% is a round middle for a working barrier, and 20 years lies between the course case (about 10) and typical design lives.",
"geo24|Immobilisation":"Amendments often cut the leachable metal by half to nine-tenths; ×5 (80% less in solution) is a middle value. 30 years because their long-term behaviour is uncertain (course): after that the effect is taken as gone, which is cautious.",
"geo24|Cap in the monthly run":"Advection and dispersion through the unsaturated zone scale with the water that moves, so stretching time by the seepage share is the simplest consistent way to slow travel under a seal; running the comparison on the same axis keeps the two curves comparable.",
"src23|Fill pH":"Calcite buffers drainage near pH 7.5–8, so 7.8 while carbonate lasts. Acid drainage in the course examples reaches pH 3 and below; pH 4 is a moderate acidic value. Since 0.23.1 each metal takes the phase where it is more mobile: cations the acidic phase, arsenate (which sorbs more at low pH) the buffered phase, so the choice is cautious for every metal.",
"src23|Sulfide oxidation":"No measurement for Swiss spoil was found. Pyrite needs oxygen and water to oxidise: an open, unsaturated fill oxidises fastest, a covered one less and below the water table almost no oxygen arrives. The three values span two orders of magnitude to show this; each is rounded judgement.",
"src23|Metal in sulfides":"Half is a neutral start without sequential extraction or mineralogy; in sulfide-rich rock arsenic is often mostly in sulfides, so raise it there.",
"src23|Placed rock density":"Typical of compacted crushed rock. Since 0.23.1 the fill also uses it, with a water content of 0.15, instead of the soil values.",
"src23|Rock-glacier metal export":"Mean of the two measured monitoring periods in one catchment, divided by its 9.41 km². The totals cover May to October only, so taking them as yearly is a lower bound. Copper has no measured flux, so the highest spring value (32 µg/L) × 1,000 mm runoff, which is high.",
"law|Chromium values":"Comparing total chromium with values meant for Cr(VI) can only overestimate the risk, which is cautious.",
}

rows_all = [r for _,_,rs in sections for r in rs]
_miss = [f"{sid}|{r[0]}" for sid,_,rs in sections for r in rs if r[3] == "dev" and f"{sid}|{r[0]}" not in WHY]
if _miss: print("no reason given for:", _miss, file=sys.stderr)
cnt = {k:sum(1 for r in rows_all if r[3]==k) for k in B}
hi = sum(1 for r in rows_all if r[3]=="dev" and r[4]=="high")
toc = '\n'.join(f'      <a href="#{sid}">{E(t)}</a>' for sid,t,_ in sections)
def row(r, rid):
    item,val,used,basis,prio,note = r
    why = WHY.get(rid.rsplit("-", 1)[0] + "|" + item)
    if why: note = (note + " " if note else "") + f'<span class="why"><b>Why this value:</b> {E(why)}</span>'
    cls,lab = B[basis]
    pr = f'<span class="prio {prio}">{P[prio]}</span>' if basis=="dev" else ""
    dp = prio if basis=="dev" else ""
    rv = (f'<td class="rv"><select data-f="v" aria-label="Your verdict on {E(item)}"><option value="">–</option><option>Agree</option><option>Disagree</option>'
          f'<option>Better value</option><option>Not my field</option></select><textarea data-f="c" rows="2" aria-label="Better value or comment on {E(item)}" placeholder="Better value or comment"></textarea>'
          f'<input data-f="s" aria-label="Source for {E(item)}" placeholder="Source"></td>')
    return f'<tr data-id="{rid}" data-prio="{dp}" data-basis="{basis}"><td><b>{E(item)}</b></td><td>{val}</td><td>{E(used)}</td><td><span class="pill {cls}">{lab}</span>{pr}</td><td>{note}</td>{rv}</tr>'
body = ''.join(f'''
      <section id="{sid}">
        <h2>{E(t)}</h2>
        <div class="tbl-wrap"><table>
          <thead><tr><th>Item</th><th>Value</th><th>Affects</th><th>Basis</th><th>Source and reason</th><th class="rv">Your review</th></tr></thead>
          <tbody>{''.join(row(r, f"{sid}-{i+1}") for i, r in enumerate(rs))}</tbody>
        </table></div>
      </section>''' for sid,t,rs in sections)
page = head + '''.man-body .tbl-wrap table{min-width:760px}
.prio{display:inline-block; margin-left:6px; font-family:var(--f-mono); font-size:10.5px; text-transform:uppercase; letter-spacing:.04em; color:var(--ink-3)}
.prio.high{color:var(--crit)}
.prio.med{color:var(--warn)}
td .pill{white-space:nowrap}
.rv{display:none}
body.reviewing .rv{display:table-cell; min-width:200px}
.rv select,.rv textarea,.rv input{display:block; width:100%; box-sizing:border-box; margin:0 0 4px; font:inherit; font-size:12.5px; padding:4px 6px; border:1px solid var(--rule); border-radius:3px; background:var(--paper); color:var(--ink)}
body.only-high tr[data-id]:not([data-prio="high"]){display:none}
body.only-dev tr[data-id]:not([data-basis="dev"]){display:none}
.why{display:block; margin-top:6px; padding-left:8px; border-left:2px solid var(--warn); color:var(--ink-2)}
.review{border:1px solid var(--rule); border-radius:4px; padding:14px 16px; background:var(--surface); margin:14px 0}
.review .rvrow{display:flex; flex-wrap:wrap; gap:8px 12px; align-items:center; margin-top:8px}
.review input[type=text]{font:inherit; font-size:13px; padding:6px 8px; border:1px solid var(--rule); border-radius:3px; background:var(--paper); color:var(--ink); min-width:0; flex:1 1 180px}
</style>
</head>
<body>
<div class="wrap">
  <header class="top">
    <div class="title-block">
      <a class="logo-link" href="index.html" aria-label="CHemTrace home"><svg class="logo-svg" viewBox="3.1 -70.8 550.3 72.8" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path fill="#FF3B3B" d="M38.8 -10.4Q51.9 -10.4 56.9 -23.4L69.5 -18.7Q65.4 -8.7 57.6 -3.9Q49.8 1 38.8 1Q22.2 1 13.2 -8.4Q4.1 -17.8 4.1 -34.7Q4.1 -51.7 12.8 -60.7Q21.6 -69.8 38.2 -69.8Q50.3 -69.8 57.9 -65Q65.5 -60.1 68.6 -50.7L55.9 -47.2Q54.3 -52.4 49.6 -55.4Q44.9 -58.5 38.5 -58.5Q28.7 -58.5 23.7 -52.4Q18.6 -46.4 18.6 -34.7Q18.6 -22.9 23.8 -16.6Q29 -10.4 38.8 -10.4ZM123.3 0V-29.5H93.3V0H78.9V-68.8H93.3V-41.4H123.3V-68.8H137.7V0Z"/><path fill="currentColor" d="M173 1Q161.1 1 154.7 -6.1Q148.3 -13.1 148.3 -26.7Q148.3 -39.7 154.8 -46.8Q161.3 -53.8 173.2 -53.8Q184.6 -53.8 190.6 -46.3Q196.6 -38.7 196.6 -24.2V-23.8H162.7Q162.7 -16.1 165.6 -12.1Q168.5 -8.2 173.7 -8.2Q181 -8.2 182.9 -14.5L195.8 -13.4Q190.2 1 173 1ZM173 -45.2Q168.2 -45.2 165.6 -41.8Q163 -38.4 162.8 -32.4H183.3Q183 -38.8 180.3 -42Q177.6 -45.2 173 -45.2ZM238.1 0V-29.6Q238.1 -43.6 230.1 -43.6Q226 -43.6 223.4 -39.3Q220.8 -35.1 220.8 -28.3V0H207V-41Q207 -45.3 206.9 -48Q206.8 -50.7 206.6 -52.8H219.7Q219.9 -51.9 220.1 -47.9Q220.4 -43.8 220.4 -42.3H220.6Q223.1 -48.4 226.9 -51.1Q230.7 -53.9 235.9 -53.9Q248 -53.9 250.6 -42.3H250.9Q253.6 -48.5 257.4 -51.2Q261.1 -53.9 266.9 -53.9Q274.7 -53.9 278.7 -48.6Q282.8 -43.4 282.8 -33.5V0H269.1V-29.6Q269.1 -43.6 261.1 -43.6Q257.1 -43.6 254.6 -39.7Q252 -35.8 251.8 -29V0ZM326.7 -57.7V0H312.3V-57.7H290.1V-68.8H349V-57.7ZM351.5 0V-40.4Q351.5 -44.8 351.4 -47.7Q351.3 -50.6 351.1 -52.8H364.2Q364.4 -52 364.6 -47.5Q364.8 -43 364.8 -41.6H365Q367 -47.1 368.6 -49.4Q370.2 -51.7 372.3 -52.8Q374.5 -53.9 377.7 -53.9Q380.3 -53.9 381.9 -53.1V-41.7Q378.6 -42.4 376.1 -42.4Q370.9 -42.4 368.1 -38.2Q365.2 -34.1 365.2 -25.9V0ZM402.6 1Q395 1 390.7 -3.2Q386.4 -7.4 386.4 -14.9Q386.4 -23.1 391.7 -27.4Q397.1 -31.7 407.2 -31.8L418.6 -32V-34.7Q418.6 -39.9 416.8 -42.4Q415 -44.9 410.9 -44.9Q407.1 -44.9 405.3 -43.2Q403.5 -41.5 403.1 -37.5L388.8 -38.1Q390.1 -45.8 395.8 -49.8Q401.6 -53.8 411.5 -53.8Q421.5 -53.8 426.9 -48.9Q432.3 -43.9 432.3 -34.9V-15.6Q432.3 -11.2 433.3 -9.5Q434.3 -7.8 436.7 -7.8Q438.2 -7.8 439.7 -8.1V-0.7Q438.5 -0.4 437.5 -0.1Q436.5 0.1 435.5 0.2Q434.6 0.4 433.5 0.5Q432.4 0.6 430.9 0.6Q425.7 0.6 423.3 -2Q420.8 -4.5 420.3 -9.4H420Q414.3 1 402.6 1ZM418.6 -24.5 411.6 -24.4Q406.8 -24.2 404.8 -23.3Q402.8 -22.5 401.7 -20.7Q400.7 -18.9 400.7 -16Q400.7 -12.3 402.4 -10.4Q404.2 -8.6 407 -8.6Q410.3 -8.6 412.9 -10.4Q415.6 -12.1 417.1 -15.2Q418.6 -18.3 418.6 -21.8ZM468.1 1Q456.1 1 449.5 -6.2Q443 -13.3 443 -26.1Q443 -39.2 449.6 -46.5Q456.2 -53.8 468.3 -53.8Q477.6 -53.8 483.7 -49.1Q489.8 -44.4 491.4 -36.2L477.5 -35.5Q477 -39.6 474.6 -42Q472.3 -44.4 468 -44.4Q457.4 -44.4 457.4 -26.7Q457.4 -8.4 468.2 -8.4Q472.1 -8.4 474.7 -10.9Q477.3 -13.3 478 -18.2L491.7 -17.6Q491 -12.2 487.9 -7.9Q484.7 -3.7 479.6 -1.3Q474.5 1 468.1 1ZM523.3 1Q511.4 1 505 -6.1Q498.6 -13.1 498.6 -26.7Q498.6 -39.7 505.1 -46.8Q511.6 -53.8 523.5 -53.8Q534.9 -53.8 540.9 -46.3Q546.9 -38.7 546.9 -24.2V-23.8H513Q513 -16.1 515.8 -12.1Q518.7 -8.2 524 -8.2Q531.2 -8.2 533.2 -14.5L546.1 -13.4Q540.5 1 523.3 1ZM523.3 -45.2Q518.5 -45.2 515.8 -41.8Q513.2 -38.4 513.1 -32.4H533.6Q533.2 -38.8 530.5 -42Q527.8 -45.2 523.3 -45.2Z"/></svg></a>
      <span class="kicker">Contaminants in Swiss landscapes · now As · Hg · Pb · Cd · Cu · Zn · Ni · Cr, more in progress</span>
      <h1>Assumptions</h1>
      <p class="lede">Every default and assumption in the model, what it affects and where it comes from. Version ''' + VER + ''', 14 December 2026.</p>
    </div>
    <a class="btn" href="index.html">Open the platform</a>
  </header>

  <div class="man">
    <nav class="toc" aria-label="Contents">
      <b>Contents</b>
      <a href="#read">How to read this page</a>
''' + toc + '''
      <a href="validation.html">Validation →</a>
    </nav>

    <main class="man-body">
      <section id="read">
        <h2>How to read this page</h2>
        <p class="lead">''' + f'{len(rows_all)} items are listed. {cnt["dev"]} are developer assumptions, set for this tool without a published source; {hi} of them are marked high priority for expert review because they drive key results.' + '''</p>
        <div class="tbl-wrap"><table>
          <thead><tr><th>Basis</th><th>Meaning</th><th>Items</th></tr></thead>
          <tbody>
            <tr><td><span class="pill ok">Published</span></td><td>Equation or value from a peer-reviewed or official international source</td><td>''' + str(cnt["pub"]) + '''</td></tr>
            <tr><td><span class="pill ok">Swiss data</span></td><td>Measured in Switzerland or taken from a Swiss agency report</td><td>''' + str(cnt["ch"]) + '''</td></tr>
            <tr><td><span class="pill info">Legal value</span></td><td>Set in Swiss ordinances; check the current text</td><td>''' + str(cnt["law"]) + '''</td></tr>
            <tr><td><span class="pill check">Developer assumption</span></td><td>Set by the developer for this tool; needs expert review. Priority <span class="prio high">High</span> <span class="prio med">Medium</span> <span class="prio low">Low</span> shows how much it moves key results</td><td>''' + str(cnt["dev"]) + '''</td></tr>
          </tbody>
        </table></div>
        <h3 id="how-chosen">How the developer assumptions were chosen</h3>
        <p>Where no Swiss or published value fits, the developer picked one by these rules. Each such row says, under <i>Why this value</i>, which rule it follows.</p>
        <ol>
          <li><b>Anchor to the nearest published number.</b> A compilation median, a Swiss measurement or a course example, so the default is typical rather than extreme.</li>
          <li><b>Take the direction from known chemistry, the size from judgement.</b> For example, that waterlogging lowers the arsenic Kd is established; by how much is a rounded choice.</li>
          <li><b>When unsure, lean towards more exposure.</b> If a value is uncertain and one side would underestimate a risk, the default sits on the cautious side (for example 100% bioavailability, settlements treated as gardens, the fill pH where each metal is most mobile).</li>
          <li><b>Round, and widen the uncertainty instead of pretending precision.</b> Round numbers signal a judgement; the Monte Carlo spreads are deliberately wide.</li>
          <li><b>Do not tune to the test data.</b> Defaults were not changed to make the validation cases fit; where a mismatch remains, it is reported.</li>
          <li><b>Keep it editable.</b> Almost every value can be replaced in step 2, and measured data always win.</li>
        </ol>
        <div class="review" id="review">
          <b>Are you an expert in one of these fields? Please review the assumptions.</b>
          <p style="margin:6px 0 0">Show the review fields, mark each item you know (agree, disagree, better value), add a value or source, and download your review as a CSV file. Start with the items marked high priority. Your entries stay in this browser until you download them.</p>
          <div class="rvrow">
            <button type="button" class="btn" id="rvToggle" aria-pressed="false">Review these assumptions</button>
            <label><input type="checkbox" id="rvHigh"> High priority only</label>
            <label><input type="checkbox" id="rvDev"> Developer assumptions only</label>
            <span class="mini" id="rvCount" role="status">0 reviewed</span>
          </div>
          <div class="rvrow">
            <label class="sr-only" for="rvName">Your name</label><input type="text" id="rvName" placeholder="Your name" autocomplete="name">
            <label class="sr-only" for="rvOrg">Institution</label><input type="text" id="rvOrg" placeholder="Institution" autocomplete="organization">
          </div>
          <div class="rvrow">
            <button type="button" class="btn ghost" id="rvCsv">Download my review (CSV)</button>
            <a class="btn ghost" href="mailto:litail@ethz.ch?subject=CHemTrace%20assumption%20review">Email it to the developer</a>
            <span class="mini">Attach the downloaded file to the email.</span>
          </div>
        </div>
        <p>Most values can be changed in step 2 (Inputs), and entering measured data replaces the default. The equations are listed under "Screening equations and assumptions" on the platform, and the comparison with measurements is on the <a href="validation.html">validation page</a>.</p>
      </section>''' + body + '''
      <p class="back"><a href="index.html">← Back to the platform</a> · <a href="manual.html">User manual</a> · <a href="validation.html">Validation</a></p>
    </main>
  </div>
<script>
(function(){
  var KEY = "chemtrace-review-v1", VERSION = "''' + VER + '''", st = {};
  try{ st = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; }catch(e){}
  st.items = st.items || {};
  var body = document.body, tog = document.getElementById("rvToggle"), hi = document.getElementById("rvHigh"), cnt = document.getElementById("rvCount");
  function filled(x){ return x && (x.v || x.c || x.s); }
  function count(){ var n = 0; for(var k in st.items){ if(filled(st.items[k])) n++; } cnt.textContent = n + " reviewed"; }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){} count(); }
  document.querySelectorAll("tr[data-id]").forEach(function(tr){
    var id = tr.getAttribute("data-id"), x = st.items[id] || {};
    tr.querySelectorAll("[data-f]").forEach(function(el){
      el.value = x[el.getAttribute("data-f")] || "";
      el.addEventListener("input", function(){ var y = st.items[id] || (st.items[id] = {}); y[el.getAttribute("data-f")] = el.value; save(); });
      el.addEventListener("change", function(){ var y = st.items[id] || (st.items[id] = {}); y[el.getAttribute("data-f")] = el.value; save(); });
    });
  });
  ["rvName", "rvOrg"].forEach(function(k){ var el = document.getElementById(k); el.value = st[k] || ""; el.addEventListener("input", function(){ st[k] = el.value; save(); }); });
  tog.addEventListener("click", function(){ var on = !body.classList.contains("reviewing"); body.classList.toggle("reviewing", on); tog.setAttribute("aria-pressed", String(on)); tog.textContent = on ? "Hide the review fields" : "Review these assumptions"; });
  hi.addEventListener("change", function(){ body.classList.toggle("only-high", hi.checked); });
  var dv = document.getElementById("rvDev"); if(dv) dv.addEventListener("change", function(){ body.classList.toggle("only-dev", dv.checked); });
  function csv(){
    var q = function(v){ v = String(v == null ? "" : v).replace(/\\s+/g, " ").trim(); return /[",;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var rows = [["id", "section", "item", "value", "basis", "priority", "verdict", "better_value_or_comment", "source", "reviewer", "institution", "date", "model_version"]];
    document.querySelectorAll("tr[data-id]").forEach(function(tr){
      var x = st.items[tr.getAttribute("data-id")]; if(!filled(x)) return;
      var td = tr.children;
      rows.push([tr.getAttribute("data-id"), tr.closest("section").querySelector("h2").textContent, td[0].textContent, td[1].textContent, td[3].querySelector(".pill").textContent,
        tr.getAttribute("data-prio"), x.v || "", x.c || "", x.s || "", st.rvName || "", st.rvOrg || "", new Date().toISOString().slice(0, 10), VERSION]);
    });
    return rows.map(function(r){ return r.map(q).join(","); }).join("\\r\\n") + "\\r\\n";
  }
  document.getElementById("rvCsv").addEventListener("click", function(){
    var b = new Blob([csv()], {type:"text/csv;charset=utf-8"}), a = document.createElement("a");
    a.href = URL.createObjectURL(b); a.download = "chemtrace-assumption-review.csv"; document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  });
  count();
})();
</script>

  <footer>CHemTrace · screening estimates for contaminants in Switzerland (now As, Hg, Pb, Cd, Cu, Zn, Ni and Cr).<span class="copy">© 2026 Li-Ling T. ETH Zürich · Version ''' + VER + ''', 14 December 2026 · Contact: <a href="mailto:litail@ethz.ch">litail@ethz.ch</a></span></footer>
</div>
</body>
</html>
'''
open(os.path.join(SITE, 'assumptions.html'), 'w', encoding='utf-8').write(page)
print(len(rows_all), cnt, 'high', hi)
