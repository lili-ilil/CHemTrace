/* CHemTrace (formerly Swiss Metal Pathways) – app */
(function(){
"use strict";

/* ================= METALS ================= */
const METALS = {
  As:{name:"Arsenic", site:"Mine dump",
    sig:"A metalloid that switches between arsenate As(V) and the more mobile, more toxic arsenite As(III) as redox conditions change. Iron oxides are its main sink: when they dissolve, arsenic is released.",
    forms:["As(V) arsenate · H₂AsO₄⁻ / HAsO₄²⁻","As(III) arsenite · H₃AsO₃","Arsenopyrite · FeAsS","Methylated · MMA, DMA","Arsenobetaine (fish, non-toxic)"],
    sources:["Geogenic: As-rich crystalline rock and ore in Valais, Graubünden and Ticino","Old mine dumps and sulfide waste","Historical arsenical pesticides and CCA-treated wood","Combustion and waste incineration"],
    health:["high","Inorganic As is a Group 1 carcinogen (skin, lung, bladder). Chronic exposure also causes skin lesions, cardiovascular disease and diabetes. Drinking water and rice are the main routes."],
    lever:"Keep arsenic bound to iron oxides: avoid reducing conditions in soils and aquifers, and treat affected drinking water with iron-based adsorbents."},
  Hg:{name:"Mercury", site:"Waste canal",
    sig:"The only metal that travels the globe as a gas. Its danger depends on methylation: microbes in oxygen-poor water turn inorganic mercury into methylmercury, which builds up in fish.",
    forms:["Hg⁰ · elemental vapour","Hg(II) · HgCl₂, Hg–thiol complexes","HgS · cinnabar / metacinnabar","CH₃Hg⁺ · methylmercury"],
    sources:["Legacy chemical industry: Lonza Visp wastewater until the mid-1970s, spread with dredged canal sediment","Waste incineration and crematoria (dental amalgam)","Long-range atmospheric deposition","Glacier melt releasing stored legacy Hg"],
    health:["high","Methylmercury harms the developing brain and crosses the placenta. Hg⁰ vapour damages the nervous system and lungs; inorganic Hg salts damage the kidneys."],
    lever:"Stop methylation: keep lake bottoms and sediments oxic, keep Hg away from wetlands, and capture Hg in flue gas before it enters the global pool."},
  Pb:{name:"Lead", site:"Range berm",
    sig:"A particle-loving metal. Pb²⁺ binds tightly to organic matter, iron and manganese oxides and phosphate, so it moves mostly with particles and stays close to where it lands, often for centuries.",
    forms:["Pb²⁺ sorbed to humus and oxides","Metallic Pb (bullets)","Cerussite PbCO₃ / hydrocerussite","Pyromorphite Pb₅(PO₄)₃Cl","Galena PbS"],
    sources:["About 4,000 shooting-range sites; about 100 t of Pb still fired per year","Legacy leaded petrol in roadside soils","Old paint, roof flashing and façades","Waste incineration fly ash"],
    health:["high","No known safe level (WHO). Lowers children's IQ and causes behaviour problems; raises blood pressure and harms kidneys in adults. Stored in bone and released again in pregnancy."],
    lever:"Trap it where it lands: artificial bullet traps, soil removal, phosphate stabilisation, and particle retention in runoff and rivers."}
};

/* ================= COMPARTMENTS ================= */
const C = {
 air:{name:"Atmosphere", zone:"Boundary layer to free troposphere", base:{As:3,Hg:5,Pb:3},
  As:{forms:[["As₂O₃ (arsenolite) on fine particles","From smelting, coal and waste combustion"],["Arsine and methylarsines · AsH₃, (CH₃)₃As","Trace gases from wetlands and microbes; minor fluxes"]],
   what:"Arsenic travels almost entirely on fine particles (PM2.5). Rain and dry deposition remove it within days to weeks, so most of it lands in the region where it was emitted.",
   risk:["med","Inhaled As-bearing particles are a lung-cancer risk near smelters and coal plants. At Swiss background levels, air is a minor route compared with water and food."],
   trap:["Fabric filters or electrostatic precipitators at the stack","Cool flue gas before filtering so As₂O₃ condenses onto particles","Control dust from tailings and soil remediation works"],
   swiss:"The LRV sets immission limits for lead and cadmium, but none for arsenic.",
   inputs:["emission rate","particle size","stack height","wind field","rain intensity"],
   sc:{storm:[0,"Rain scavenges particles efficiently: wet deposition peaks."]}},
  Hg:{forms:[["Hg⁰ · gaseous elemental mercury","More than 90% of airborne Hg; lifetime of months to about a year"],["Hg(II) · HgCl₂, HgBr₂ (gaseous oxidised)","Water-soluble, deposits close to sources"],["Particle-bound Hg","Deposits with dust and rain"]],
   what:"Hg⁰ mixes around the globe and is slowly oxidised to Hg(II), which rain and snow wash out. Soils, snow and lakes reduce part of it back to Hg⁰ and re-emit it, so mercury can hop several times before it is buried.",
   risk:["med","Outdoor Hg⁰ is far below harmful levels. Indoor vapour from spills, amalgam work or contaminated ground can be harmful."],
   trap:["Activated carbon (often brominated) injected into or fixed in the flue gas","Wet scrubbers capture Hg(II); Hg⁰ must be oxidised first","Amalgam separators in dental practices"],
   swiss:"Switzerland is a Party to the Minamata Convention on Mercury.",
   inputs:["emission speciation (Hg⁰ / Hg(II) / particulate)","global background","wind & precipitation"],
   sc:{storm:[0,"Wet deposition of Hg(II) peaks during storms."]}},
  Pb:{forms:[["Pb on fine and coarse particles · PbO, PbSO₄","Industrial and combustion sources"],["Pb halides from leaded petrol","The historical main source"],["Resuspended road and soil dust","Today a large share of airborne Pb"]],
   what:"Lead has no significant gas phase and falls out with particles, mostly near its sources. Fine particles travel far: Alpine ice recorded lead from medieval mining in Britain.",
   risk:["med","Inhalation is now a minor route in Switzerland. It was the main route in the leaded-petrol era."],
   trap:["Fabric filters or electrostatic precipitators at the stack","Street sweeping and dust control","Stable lead isotopes (²⁰⁶Pb/²⁰⁷Pb) fingerprint the source"],
   swiss:"LRV limits: Pb in PM10 500 ng/m³ and Pb in dust deposition 100 µg/(m²·d), both as annual means.",
   inputs:["emission rate","particle size","deposition velocity","wind & precipitation"],
   sc:{storm:[0,"Rain scavenges Pb-bearing particles: wet deposition peaks."]}}
 },
 glacier:{name:"Glacier & snowpack", zone:"Above ~2,500 m · ice archive", base:{As:2,Hg:3,Pb:2},
  As:{forms:[["As(V) on mineral dust and cryoconite","Geogenic and deposited"],["Dissolved arsenate in meltwater","Released during melt"]],
   what:"Snow and firn store atmospheric deposition layer by layer, and fine mineral dust in the ice carries geogenic arsenic. Melting releases both, mostly bound to glacial flour.",
   risk:["low","No direct exposure. Matters as a delayed source to rivers and reservoirs."],
   trap:["Proglacial lakes and hydropower reservoirs trap glacial flour and the As sorbed to it","Check reservoir sediments before flushing operations"],
   swiss:"Swiss glaciers are losing volume quickly, so deposits stored in the ice are being released now.",
   inputs:["glacier extent & melt (GLAMOS)","suspended sediment","As in ice and cryoconite"],
   sc:{melt:[1,"Melt season moves the stored load into the river within weeks."]}},
  Hg:{forms:[["Hg(II) in fresh snow","Partly photoreduced to Hg⁰ and re-emitted"],["Hg bound to cryoconite and organic matter","Archived in firn and ice"]],
   what:"Fresh snow loses part of its mercury back to the air within days, as sunlight reduces Hg(II) to Hg⁰. What stays is archived in firn and ice and released when the glacier melts.",
   risk:["low","No direct exposure. A growing, climate-sensitive source to downstream lakes."],
   trap:["Proglacial lakes and reservoirs trap particle-bound Hg; watch their anoxic bottom water for methylation"],
   swiss:"A 2026 study of two French Alpine lakes found mercury accumulation roughly doubling in the glacier-fed lake, consistent with Hg released from shrinking ice.",
   inputs:["glacier melt (GLAMOS)","Hg in ice and cryoconite","reservoir operation"],
   sc:{melt:[1,"Legacy Hg leaves with meltwater and sediment."]}},
  Pb:{forms:[["Pb-bearing aerosol particles","Stored layer by layer in snow and ice"]],
   what:"Alpine ice is an archive of lead pollution. The Colle Gnifetti ice core records medieval lead mining, industrialisation, and the rise and fall of leaded petrol.",
   risk:["low","No direct exposure. Melt releases particle-bound Pb to rivers."],
   trap:["Reservoirs and proglacial lakes settle out particle-bound Pb"],
   swiss:"Colle Gnifetti lies on Monte Rosa, on the Swiss–Italian border.",
   inputs:["melt rate","Pb in ice"],
   sc:{melt:[1,"Melt releases particle-bound Pb from older ice layers."]}}
 },
 bedrock:{name:"Bedrock & ore veins", zone:"Crystalline Alps and valley basement", base:{As:2,Hg:1,Pb:1},
  As:{forms:[["Arsenopyrite FeAsS, As-bearing pyrite","Primary minerals in ore veins"],["Scorodite FeAsO₄·2H₂O, As on Fe oxides","Weathering products"]],
   what:"Oxygen and water oxidise sulfide minerals and release arsenate. Freshly formed iron oxides catch much of it again; the rest enters fracture water and streams.",
   risk:["med","Indirect: springs and wells fed by fractured crystalline rock can exceed 10 µg/L."],
   trap:["The source is natural and diffuse, so manage it at the water supply","Choose or blend low-As springs","Iron-oxide adsorption filters at the spring"],
   swiss:"Elevated groundwater arsenic occurs almost only in the Alps and south of the Alps, mainly in crystalline fractured aquifers (FOEN, NAQUA).",
   inputs:["geology (GeoCover)","fracture flow paths","spring As, Fe, O₂"],
   sc:{reducing:[1,"Reducing fracture water keeps As as mobile As(III) and dissolves Fe oxides."]}},
  Hg:{forms:[["Cinnabar HgS","Rare in Switzerland; one of the least soluble minerals"],["Trace Hg in sulfide ores",""]],
   what:"Natural mercury in Swiss rocks is low. Weathering releases very little, so geogenic Hg is rarely a management target here.",
   risk:["low","Negligible from rock in Switzerland."],
   trap:["No action normally needed"],
   swiss:"",
   inputs:["geology (GeoCover)"], sc:{}},
  Pb:{forms:[["Galena PbS","In ore veins"],["Pb in K-feldspar and other silicates","Diffuse background"],["Anglesite PbSO₄, cerussite PbCO₃","Weathering products"]],
   what:"Galena weathers slowly. The Pb²⁺ it releases is quickly caught again as carbonate, sulfate or sorbed species.",
   risk:["low","Natural background rarely needs control."],
   trap:["No action normally needed"],
   swiss:"",
   inputs:["geology (GeoCover)"], sc:{acidic:[1,"Acidic water weathers galena faster and keeps Pb²⁺ in solution."]}}
 },
 forest:{name:"Mountain forest soil", zone:"~1,000–1,800 m · often acidic", base:{As:2,Hg:2,Pb:2},
  As:{forms:[["As(V) inner-sphere complexes on Fe/Al oxides","Main binding form"],["Organo-As, DMA","From microbial methylation"]],
   what:"Forest canopies comb particles out of the air, so forest soils collect deposition. Unlike cationic metals, arsenate binds better at low pH; it desorbs above pH 8 and where phosphate competes for sites.",
   risk:["low","Little direct exposure."],
   trap:["Keep forest cover to stabilise soil and limit erosion of As-bearing particles"],
   swiss:"Many Alpine forest soils on crystalline rock are acidic and naturally As-rich.",
   inputs:["pH","Fe/Al oxides (oxalate)","organic carbon","throughfall"],
   sc:{acidic:[-1,"Low pH strengthens arsenate sorption on Fe oxides, the opposite of Pb."],reducing:[2,"Waterlogged patches reduce As(V) to As(III) and dissolve Fe oxides."]}},
  Hg:{forms:[["Hg(II) bound to thiol (–SH) groups of organic matter","Main binding form"],["Hg⁰","Re-emitted to air"]],
   what:"Leaves take up Hg⁰ from the air and drop it with litterfall, so forest floors are major mercury sinks. Hg(II) sticks to reduced sulfur in organic matter and moves mainly with dissolved organic carbon (DOC).",
   risk:["low","Little direct exposure; feeds Hg to streams with DOC."],
   trap:["Protect forest wetlands and peat from drainage and repeated flooding, which promote methylation"],
   swiss:"NABO background Hg in Swiss topsoils is about 0.03–0.29 mg/kg.",
   inputs:["organic carbon & DOC export","litterfall","wetland fraction"],
   sc:{reducing:[1,"Waterlogged organic soils and wetlands become methylation hotspots."],acidic:[1,"Acidic soils export more DOC-bound Hg to streams."]}},
  Pb:{forms:[["Pb²⁺ bound to humus","Main binding form"],["Pb–DOC complexes","In acidic seepage water"]],
   what:"Forest humus holds decades of atmospheric lead. Below about pH 5, Pb becomes more soluble and moves downward with dissolved organic carbon.",
   risk:["low","Little direct exposure."],
   trap:["Liming acidic soils to pH 6.5–7 lowers Pb solubility; not above about 8.5, where lead dissolves again","Keep humus layers intact: erosion moves the Pb stock"],
   swiss:"NABO has tracked Pb in topsoil at over 100 long-term sites since 1985.",
   inputs:["pH","organic carbon","DOC","humus thickness"],
   sc:{acidic:[1,"Below pH ~5, sorption weakens and Pb leaches with DOC."]}}
 },
 farm:{name:"Farmland & gardens", zone:"Valley floor · ~450–700 m", base:{As:2,Hg:2,Pb:1},
  As:{forms:[["As(V) sorbed on Fe oxides and clay edges","Aerated soils"],["As(III)","Waterlogged soils"]],
   what:"In aerated, calcareous valley soils arsenate stays on iron oxides. Phosphate fertiliser competes for the same sites and can push As into solution. Flooding or heavy irrigation dissolves Fe oxides and releases As(III).",
   risk:["med","Vegetable uptake is usually low. Soil ingestion by children and rice from flooded fields are the main concerns."],
   trap:["Iron-based amendments (Fe oxides, zero-valent iron) immobilise As","Avoid phosphate amendments on As-rich soils: P displaces arsenate","Avoid long waterlogging; drain"],
   swiss:"In some old orchards and vineyards, historical arsenical pesticides such as lead arsenate left As and Pb together in topsoil.",
   inputs:["pH","Fe oxides","P status","drainage class","background As"],
   sc:{reducing:[2,"Waterlogging dissolves Fe oxides: As(III) is released."],acidic:[-1,"Acidic soils hold arsenate more strongly."],storm:[1,"Erosion moves As-bearing particles to the river."]}},
  Hg:{forms:[["Hg(II)–organic matter complexes","Main binding form"],["HgS and Hg on Fe oxides",""],["Hg⁰","Spills and contaminated sediment"]],
   what:"Mercury binds strongly in topsoil and moves little downward. It leaves mainly through erosion, re-emission as Hg⁰ and, in flooded soils, as methylmercury.",
   risk:["med","Soil ingestion by children in gardens and playgrounds. Swiss remediation value: 2 mg/kg."],
   trap:["Excavation and disposal of hotspots (the Visp approach)","Thermal desorption for heavily contaminated soil","Stabilisation with sulfur or thiol sorbents in aerated soil"],
   swiss:"Around Visp (VS), mercury from Lonza wastewater reached gardens and fields via dredged canal sediment. By 2026 Lonza had removed about 3,500 kg of Hg from 174 residential parcels and about 175,000 m² in total.",
   inputs:["total Hg","organic carbon","land use","flooding frequency"],
   sc:{reducing:[1,"Flooded fields can form methylmercury."],storm:[1,"Erosion moves Hg-rich topsoil."]}},
  Pb:{forms:[["Pb²⁺ on organic matter, Fe/Mn oxides, clay","Main binding form"],["Cerussite PbCO₃","Calcareous soils"],["Pyromorphite Pb₅(PO₄)₃Cl","Where phosphate is present"]],
   what:"In neutral and calcareous soils lead hardly moves and stays in the top 20 cm for centuries. It leaves the field mainly by erosion and as soil stuck to vegetables, not through roots.",
   risk:["med","Children ingest soil and dust hand-to-mouth; leafy vegetables carry soil particles."],
   trap:["Phosphate amendments turn Pb into insoluble pyromorphite (not on As-rich soils)","Excavate where remediation values are exceeded","Raised beds and clean topsoil in gardens"],
   swiss:"VBBo guide value 50 mg/kg; trigger value 200 mg/kg for food and fodder crops. AltlV remediation values: 300 mg/kg in gardens and playgrounds, 2,000 mg/kg in agriculture.",
   inputs:["total Pb","pH","organic carbon","P","erosion risk"],
   sc:{acidic:[1,"Below pH ~5, Pb starts to leach."],storm:[1,"Erosion is the main way Pb leaves the field."]}}
 },
 town:{name:"Town & industry", zone:"Stacks, roofs, roads, sewers", base:{As:3,Hg:4,Pb:3},
  As:{forms:[["As in fly ash and flue-gas particles","Waste incineration, combustion"],["CCA-treated wood","Chromated copper arsenate"],["Industrial effluents","Glass, electronics, metallurgy"]],
   what:"Urban arsenic comes mostly from point sources: combustion, specific industries and old treated wood. Runoff carries particles into the sewer.",
   risk:["med","Occupational exposure and burning treated wood are the main concerns."],
   trap:["Flue-gas cleaning at the source","Collect CCA-treated wood separately; never burn it","Iron coagulation in industrial wastewater pre-treatment"],
   swiss:"SwissPRTR lists facility releases of As, Hg and Pb to air, water and soil above reporting thresholds.",
   inputs:["SwissPRTR releases","emission inventory","sewer catchment"],
   sc:{storm:[1,"Sewer overflows send untreated runoff to the river."]}},
  Hg:{forms:[["Hg⁰ and Hg(II) in flue gas","Waste incineration, crematoria"],["Hg in wastewater","Amalgam, legacy products"]],
   what:"Today's Swiss emissions are small compared with the legacy. Mercury thermometers, batteries and most lamps are phased out.",
   risk:["med","Mainly through the air and food chain."],
   trap:["Activated carbon and scrubbers in flue gas","Amalgam separators in dental practices","Separate collection of Hg-containing waste"],
   swiss:"SwissPRTR reports facility mercury releases to air and water.",
   inputs:["SwissPRTR releases","stack parameters","Hg speciation"],
   sc:{storm:[1,"Sewer overflows bypass treatment."]}},
  Pb:{forms:[["Pb in old paint, roof flashing, façades","Washed off by rain"],["Roadside Pb from leaded petrol","Legacy; leaded petrol banned in 2000"],["Pb in incineration fly ash",""]],
   what:"Runoff from roofs, façades and roads carries lead particles into sewers and streams. Historic urban soils often hold centuries of lead.",
   risk:["med","Dust and soil in older neighbourhoods; old paint during renovation."],
   trap:["Road runoff treatment (SABA): settling and filter soils","Infiltration through biologically active soil (swales)","Lead-safe renovation of old paint"],
   swiss:"FOEN names roof, façade and road runoff, leaded-petrol legacy, old paint and ammunition as human sources of Pb in groundwater.",
   inputs:["impervious area","runoff","building age","traffic legacy"],
   sc:{storm:[1,"First flush washes Pb particles off roofs and roads."]}}
 },
 site:{name:"Contaminated site", zone:"", base:{As:3,Hg:3,Pb:2},
  As:{zone:"Mine dump", forms:[["Arsenopyrite and scorodite in tailings",""],["Ferric arsenates, As-rich Fe oxides","Secondary minerals"],["Dissolved As(V) in acidic seepage",""]],
   what:"Exposed sulfide waste oxidises much faster than intact rock. Seepage can carry high arsenate loads; iron precipitates downstream catch part of them.",
   risk:["med","Local: seepage water, dust, and soil ingestion on or near the dump."],
   trap:["Cover and cap to cut oxygen and water inflow","Permeable reactive barrier with zero-valent iron or Fe oxides in the seepage path","Collect seepage and treat with Fe(III) coagulation"],
   swiss:"Contaminated sites are listed in the cantonal registers (Kataster der belasteten Standorte).",
   inputs:["waste mineralogy","seepage flux & chemistry","cover design"],
   sc:{storm:[1,"Heavy rain flushes oxidation products out of the dump."],reducing:[1,"Reducing seepage carries As(III)."]}},
  Hg:{zone:"Chemical waste canal & landfill", forms:[["Hg⁰ droplets and HgS","In sediments and waste"],["Hg(II) complexes","In seepage"],["CH₃Hg⁺","Formed in anoxic zones"]],
   what:"Chlor-alkali and other Hg-based processes left mercury in canals and landfills. These keep releasing Hg for decades, and their anoxic zones can methylate it.",
   risk:["high","Local direct contact, vapour, and contaminated fish downstream."],
   trap:["Dredge and dispose of canal sediments","Sealing (cut-off) walls around landfills","Activated-carbon caps on sediments to cut MeHg uptake"],
   swiss:"Still open at Visp: removing Hg from the Grossgrundkanal and remediating the Gamsenried landfill, where a sealing wall is planned.",
   inputs:["Hg inventory & speciation","hydraulic gradients","redox zones"],
   sc:{reducing:[1,"Anoxic zones methylate Hg."],storm:[1,"Floods remobilise canal sediment."]}},
  Pb:{zone:"Shooting range", forms:[["Metallic Pb bullets and fragments",""],["Hydrocerussite Pb₃(CO₃)₂(OH)₂, cerussite PbCO₃, PbO","Corrosion crusts"],["Antimony (Sb) co-contaminant","More mobile than Pb, as antimonate"]],
   what:"Bullets in earth berms corrode over decades, and berm soil can hold tens of grams of lead per kilogram. Antimony from the bullet alloy migrates faster than lead.",
   risk:["med","Local soil contact; grazing animals; groundwater where the water table is shallow."],
   trap:["Artificial (closed) bullet traps at active ranges","Excavate and dispose of berm soil","Phosphate or Fe amendments for residual contamination (watch Sb)"],
   swiss:"About 4,000 shooting-range sites are in the cantonal registers, with tens of thousands of tonnes of Pb and Sb in the ground. Over 1,200 were remediated by 2025; federal (VASA) funding requires completion by 2045.",
   inputs:["rounds fired","berm volume","pH, carbonate, P","depth to groundwater"],
   sc:{acidic:[1,"Acidic soil speeds corrosion and leaching."],storm:[1,"Runoff erodes berm soil."]}}
 },
 people:{name:"People & food chain", zone:"Wells, gardens, fish, air", base:{As:0,Hg:0,Pb:0},
  As:{forms:[["Inorganic As(III) / As(V)","In water and rice; toxic"],["Arsenobetaine","In fish; practically non-toxic"]],
   what:"Exposure is mostly by ingestion. The body methylates inorganic arsenic to MMA and DMA for excretion; some trivalent intermediates are themselves toxic.",
   risk:["high","IARC Group 1 carcinogen (skin, lung, bladder). Also skin lesions, cardiovascular disease and diabetes. WHO drinking-water guideline: 10 µg/L."],
   trap:["Treat drinking water at the source (see Groundwater)","Vary rice sources; cook rice in excess water"],
   swiss:"Swiss drinking-water maximum: 10 µg/L (TBDV).",
   inputs:["drinking-water source","diet (rice, seafood)","sensitive groups"], sc:{}},
  Hg:{forms:[["CH₃Hg⁺ from fish","About 95% absorbed by the gut"],["Hg⁰ vapour","Inhaled; about 80% absorbed"],["Hg²⁺ salts","Poorly absorbed"]],
   what:"Methylmercury crosses the placenta and the blood–brain barrier, so the fetus is the most sensitive receptor.",
   risk:["high","MeHg harms the developing brain (EFSA tolerable weekly intake 1.3 µg/kg body weight). Hg⁰ vapour damages nerves and lungs; inorganic Hg damages kidneys."],
   trap:["Fish advice: pregnant women limit large predatory fish","Ventilate and clean Hg spills professionally; never vacuum them"],
   swiss:"Swiss remediation value for Hg in garden and playground soil: 2 mg/kg (AltlV).",
   inputs:["fish consumption","garden use","indoor vapour sources"], sc:{}},
  Pb:{forms:[["Pb²⁺ in dust, soil, food and water",""],["Pb stored in bone","Over 90% of the adult body burden; stays for decades"]],
   what:"Children absorb a much larger share of ingested lead than adults. Lead stored in bone returns to the blood during pregnancy.",
   risk:["high","No known safe level (WHO). Lowers IQ, raises blood pressure, harms kidneys. IHME attributes more than 3.5 million deaths worldwide in 2023 to lead exposure."],
   trap:["Clean soil in playgrounds and gardens","Wet-clean house dust","Flush taps; replace old lead pipes"],
   swiss:"Swiss remediation value for Pb in garden and playground soil: 300 mg/kg (AltlV, lowered from 1,000 mg/kg).",
   inputs:["children's play areas","garden produce","housing age"], sc:{}}
 },
 wwtp:{name:"Wastewater treatment (ARA)", zone:"Sewer outlet to river", base:{As:3,Hg:2,Pb:1},
  As:{forms:[["Dissolved As(V)","Largely passes through"],["As on Fe-sludge flocs","Where iron salts are dosed"]],
   what:"Conventional treatment removes only part of the arsenic. Removal improves where iron salts are dosed for phosphorus removal.",
   risk:["low","Diluted in the receiving river."],
   trap:["Iron salt dosing for P removal also co-precipitates arsenate","Sludge goes to incineration, not to fields"],
   swiss:"Since 2006 sewage sludge may no longer be spread on Swiss farmland; it is incinerated.",
   inputs:["inflow load","Fe dosing","sludge fate"],
   sc:{storm:[1,"Combined sewer overflows bypass treatment."]}},
  Hg:{forms:[["Hg on sludge particles","Most of the load"],["Hg–DOC complexes","In the effluent"]],
   what:"Most of the incoming mercury ends up in sewage sludge.",
   risk:["low","Small direct effect; sludge handling matters."],
   trap:["Sludge incineration with flue-gas Hg capture","Amalgam separators upstream"],
   swiss:"Since 2006 sewage sludge may no longer be spread on Swiss farmland; it is incinerated.",
   inputs:["influent load","sludge Hg","overflow frequency"],
   sc:{storm:[1,"Combined sewer overflows bypass treatment."]}},
  Pb:{forms:[["Pb bound to sludge","Most of the load"],["Small dissolved fraction","In the effluent"]],
   what:"Lead follows particles, so primary and secondary settling move most of it into the sludge.",
   risk:["low","Effective barrier in dry weather."],
   trap:["Sludge incineration; metals end up in the ash","Source control upstream"],
   swiss:"Since 2006 sewage sludge may no longer be spread on Swiss farmland; it is incinerated.",
   inputs:["influent load","overflow frequency"],
   sc:{storm:[2,"Sewer overflows release untreated, particle-rich water."]}}
 },
 river:{name:"River", zone:"Glacier-fed · high suspended load", base:{As:4,Hg:3,Pb:3},
  As:{forms:[["Dissolved arsenate · H₂AsO₄⁻ / HAsO₄²⁻","Dominant in oxygenated water"],["As on Fe-oxide-coated suspended particles",""]],
   what:"In oxygenated rivers As(V) dominates. Glacier-fed rivers carry heavy suspended loads that adsorb or release arsenic depending on pH and particle iron content.",
   risk:["low","Rivers rarely exceed limits; they matter as transport to lakes and to bank-filtration wells."],
   trap:["Sediment retention basins capture the particulate fraction","Monitor bank-filtration wells near As-rich tributaries"],
   swiss:"NADUF stations track river chemistry and loads; Eawag publishes the data openly.",
   inputs:["discharge (FOEN)","suspended sediment","dissolved & total As"],
   sc:{melt:[0,"Suspended load peaks; the particulate As share rises."],storm:[1,"Floods mobilise As-bearing sediment."]}},
  Hg:{forms:[["Hg(II) on suspended particles","Main transport form"],["Hg(II)–DOM complexes","Dissolved"],["Traces of MeHg",""]],
   what:"Rivers move mercury mostly on particles and with dissolved organic matter, so loads spike with floods and snowmelt.",
   risk:["low","Matters as transport to lakes and fish."],
   trap:["Sediment traps and retention basins below hotspots","Dredge contaminated reaches such as canals"],
   swiss:"Mercury from Visp entered the Rhone through the Grossgrundkanal.",
   inputs:["discharge & suspended sediment","DOC","total & dissolved Hg"],
   sc:{storm:[1,"Floods move most of the particle-bound Hg."],melt:[1,"Snowmelt flushes Hg from soils and glaciers."]}},
  Pb:{forms:[["Pb on suspended particles","Dominant"],["Pb–carbonate and Pb–DOM complexes","Minor dissolved share"]],
   what:"Most river lead travels on suspended sediment, so a few flood days can carry a large share of the annual load.",
   risk:["low","Matters as transport to lakes and floodplains."],
   trap:["Sediment retention basins and wetlands capture particle-bound Pb","Stabilise banks of contaminated floodplains"],
   swiss:"NADUF stations track river chemistry and loads; Eawag publishes the data openly.",
   inputs:["discharge & suspended sediment","floodplain soils"],
   sc:{storm:[1,"Floods carry most of the particle-bound Pb."],melt:[1,"Snowmelt raises the suspended load."]}}
 },
 lake:{name:"Lake water column", zone:"Epilimnion over hypolimnion", base:{As:3,Hg:3,Pb:2},
  As:{forms:[["As(V)","Oxic surface water"],["As(III) and DMA","Excreted by phytoplankton"],["As(III)","Anoxic bottom water"]],
   what:"Algae take up arsenate by mistake for phosphate and excrete As(III) and methylated forms. Settling iron-rich particles carry arsenic to the bottom.",
   risk:["low","Lake water used for drinking is treated; concentrations are usually low."],
   trap:["Keep the hypolimnion oxygenated: anoxia releases As (and P) from sediments"],
   swiss:"Several Swiss lakes, such as Baldeggersee, Sempachersee and Hallwilersee, have been artificially aerated to counter bottom-water anoxia.",
   inputs:["stratification & O₂ profile","residence time","Fe & P cycling"],
   sc:{reducing:[2,"Anoxic bottom water: As(III) builds up as Fe oxides dissolve."]}},
  Hg:{forms:[["Hg(II) and Hg⁰","Dissolved"],["CH₃Hg⁺ methylmercury","Made by anaerobic microbes carrying hgcAB genes"],["MeHg in plankton and fish","Biomagnified"]],
   what:"Methylation happens at oxic–anoxic boundaries and in sediments, and in deep lakes also on settling particles in oxic water. Methylmercury biomagnifies up to a million-fold or more from water to predatory fish.",
   risk:["high","Fish is the main human route for methylmercury."],
   trap:["Aeration keeps bottom water oxic and limits methylation","Cut Hg inputs from catchment hotspots","Fish consumption advice for large predatory fish"],
   swiss:"University of Geneva researchers (2022) found mercury methylation by anaerobic microbes in the oxic water column of a deep lake, on settling particles.",
   inputs:["O₂ profile & stratification","sulfate, DOC, productivity","food-web structure"],
   sc:{reducing:[2,"Anoxic hypolimnion: methylation increases and MeHg accumulates."],acidic:[1,"Fish in acidic lakes tend to carry more Hg."]}},
  Pb:{forms:[["Pb on settling particles","Main form"],["Low dissolved Pb²⁺",""]],
   what:"Sinking particles scavenge lead within days to weeks, so dissolved concentrations stay low.",
   risk:["low","Lake water and fish carry little Pb."],
   trap:["The lake is itself an efficient trap: avoid resuspending its sediment"],
   swiss:"",
   inputs:["particle settling flux","inflow load"], sc:{}}
 },
 sediment:{name:"Lake sediment", zone:"Final sink and archive", base:{As:1,Hg:2,Pb:1},
  As:{forms:[["As(V) on Fe(III) oxyhydroxides","Oxic surface layer"],["As(III)","After reductive dissolution"],["As sulfides, As on FeS and pyrite","Sulfidic layers"]],
   what:"The oxic top millimetres act as an iron-oxide lid that catches arsenic diffusing upward. Deeper down, arsenic cycles between dissolved As(III) and sulfide phases.",
   risk:["low","Indirect, through release to the water."],
   trap:["Preserve the oxic sediment surface (aeration)","Cap with Fe-rich or reactive material where release is a problem"],
   swiss:"",
   inputs:["sediment Fe, S, organic C","porewater profiles","bottom-water O₂"],
   sc:{reducing:[2,"The Fe-oxide lid dissolves; As(III) escapes to the water."]}},
  Hg:{forms:[["HgS, Hg on sulfides and organic matter","Main sink"],["CH₃Hg⁺ in porewater","Produced here"]],
   what:"Sediments are both the main mercury sink and the main methylation reactor. Sulfate- and iron-reducing bacteria produce methylmercury; too much sulfide binds Hg as HgS and slows methylation again.",
   risk:["med","Feeds methylmercury into the food web."],
   trap:["Activated-carbon or biochar caps reduce MeHg flux and uptake","Clean sand caps on hotspots","Keep bottom water oxygenated"],
   swiss:"Sediment cores record the history of atmospheric mercury deposition, which peaked in the 20th century.",
   inputs:["sediment Hg, S, organic C","porewater MeHg","bioturbation"],
   sc:{reducing:[1,"More methylation and MeHg release."]}},
  Pb:{forms:[["Pb on Fe/Mn oxides and organic matter",""],["PbS","Sulfidic sediment"]],
   what:"Lead is well preserved in sediment, and under sulfidic conditions it forms PbS, which is even less soluble. ²¹⁰Pb dating gives these sediment layers their age.",
   risk:["low","Only if resuspended."],
   trap:["Leave stable sediment in place; dredging can remobilise Pb"],
   swiss:"",
   inputs:["sediment Pb profile","²¹⁰Pb dating"],
   sc:{reducing:[-1,"Sulfide forms; Pb is locked as PbS."]}}
 },
 gw:{name:"Groundwater", zone:"Valley gravel and fractured-rock aquifers", base:{As:3,Hg:2,Pb:1},
  As:{forms:[["As(V)","Oxic gravel aquifers"],["As(III)","Reducing aquifers with Fe²⁺"],["Thioarsenates","Sulfidic water"]],
   what:"Groundwater is where arsenic matters most for health. In oxic Swiss gravel aquifers it is mostly below 1 µg/L; fractured crystalline aquifers in the Alps can exceed 10 µg/L.",
   risk:["high","Drinking water is the main exposure route for inorganic arsenic. Swiss limit: 10 µg/L."],
   trap:["Granular ferric hydroxide (GFH) adsorption filters","Oxidise As(III) to As(V), then coagulate with Fe(III) and filter","Permeable reactive barriers with zero-valent iron","Blend with low-As water or change the source"],
   swiss:"FOEN NAQUA: As is above the 10 µg/L drinking-water limit at one site each in Valais and Graubünden, and above the indicator value at about 1% of sites.",
   inputs:["aquifer type","O₂, NO₃⁻, Fe²⁺, Mn²⁺","flow velocity & direction","wells & protection zones"],
   sc:{reducing:[2,"As(III) dominates and Fe oxides dissolve: concentrations can rise sharply."],acidic:[-1,"Arsenate sorbs more strongly at lower pH."]}},
  Hg:{forms:[["Hg(II)–DOM complexes","Main dissolved form"],["Dissolved Hg⁰",""]],
   what:"Usually very low, because soils hold mercury. Exceptions are plumes below landfills and chemical sites, where DOC and chloride can mobilise it.",
   risk:["med","Low in general; relevant below contaminated sites. Swiss drinking-water limit: 1 µg/L."],
   trap:["Pump-and-treat with activated carbon or thiol resins","Permeable reactive barriers with zero-valent iron or sulfur-modified media","Hydraulic containment with sealing walls"],
   swiss:"Swiss drinking-water maximum: 1 µg/L (TBDV).",
   inputs:["DOC, Cl⁻, redox","plume extent","well capture zones"],
   sc:{reducing:[1,"Reductive dissolution of Fe oxides releases bound Hg."]}},
  Pb:{forms:[["Pb²⁺ and Pb–carbonate complexes","Dissolved"],["Colloid-bound Pb","Fast transport"]],
   what:"Usually below 1 µg/L. Exceptions are karst aquifers, where water flows fast through open conduits, and colloid-facilitated transport.",
   risk:["low","No NAQUA site exceeds 10 µg/L. The drinking-water limit falls from 10 to 5 µg/L (to be met by February 2036); old lead pipes and brass fittings can add Pb at the tap."],
   trap:["Protect karst recharge areas (Jura) from Pb sources","Coagulation-filtration or ion exchange if needed"],
   swiss:"FOEN NAQUA: Pb is above the 1 µg/L indicator value at over 4% of sites, mainly in Jura karst and Mittelland gravel aquifers.",
   inputs:["aquifer type (karst vs gravel)","colloids, DOC, pH"],
   sc:{acidic:[1,"Lower pH keeps more Pb dissolved."]}}
 }
};
const ORDER = ["air","glacier","bedrock","forest","farm","site","town","wwtp","river","lake","sediment","gw","people"];

/* ================= PATHWAYS ================= */
// [id, from, to, process, d]
const PATHS = [
 ["stack_air","town","air","emission","M892,298 C886,248 836,206 762,180 S652,152 600,142"],
 ["air_glacier","air","glacier","deposition","M600,142 C520,122 400,92 262,96"],
 ["air_forest","air","forest","deposition","M640,160 C580,190 506,228 462,262"],
 ["air_farm","air","farm","deposition","M700,170 C690,250 660,320 640,378"],
 ["air_lake","air","lake","deposition","M770,170 C890,210 1010,300 1070,390"],
 ["air_people","air","people","inhalation","M830,200 C825,270 815,320 808,352"],
 ["glacier_river","glacier","river","meltwater","M352,178 C380,205 410,232 440,258 S500,315 530,340 S570,378 600,402"],
 ["river_lake","river","lake","river inflow","M600,402 C660,416 720,404 780,410 S880,418 940,410 S975,405 1000,404"],
 ["bedrock_gw","bedrock","gw","fracture flow","M200,330 C240,420 320,500 430,540 S600,530 700,505"],
 ["bedrock_river","bedrock","river","weathering & springs","M300,322 C330,318 360,300 404,226"],
 ["forest_gw","forest","gw","leaching","M470,320 C480,400 520,460 600,490"],
 ["forest_river","forest","river","erosion & DOC","M440,282 C455,302 478,330 504,318"],
 ["farm_gw","farm","gw","leaching","M640,424 C642,445 646,470 650,500"],
 ["farm_river","farm","river","erosion","M626,392 C630,398 634,404 640,410"],
 ["site_gw","site","gw","seepage","M738,404 C742,440 760,478 800,505"],
 ["site_river","site","river","runoff","M760,396 C766,400 772,405 780,410"],
 ["town_wwtp","town","wwtp","sewer","M884,384 C896,390 906,392 918,393"],
 ["wwtp_river","wwtp","river","effluent","M930,396 C934,401 938,405 944,409"],
 ["town_river","town","river","storm overflow","M862,384 C866,396 870,406 876,414"],
 ["gw_people","gw","people","wells","M836,500 L836,384"],
 ["gw_lake","gw","lake","exfiltration","M900,500 C940,500 980,495 1010,490"],
 ["lake_sediment","lake","sediment","settling","M1086,430 C1088,470 1092,505 1096,540"],
 ["sediment_lake","sediment","lake","release from sediment","M1150,544 C1150,515 1148,492 1146,468"],
 ["lake_people","lake","people","fish & drinking water","M1110,472 C1020,430 900,390 840,372"],
 ["soil_air","farm","air","re-emission","M652,380 C642,320 632,260 620,200"],
 ["farm_people","farm","people","crops & soil contact","M690,384 C730,372 760,368 786,372"],
 ["glacier_air","glacier","air","snow re-emission","M236,74 C262,46 304,40 360,52"],
 ["lake_air","lake","air","evasion","M1150,388 C1150,340 1140,290 1120,240"]
];
const GWPATHS = new Set(["bedrock_gw","forest_gw","farm_gw","site_gw","gw_lake","gw_people"]);

// weight, phase (d dissolved, p particle, g gas)
const W = {
 As:{stack_air:[.5,"p"],air_glacier:[.3,"p"],air_forest:[.3,"p"],air_farm:[.3,"p"],air_lake:[.2,"p"],air_people:[.15,"p"],
  glacier_river:[.5,"p"],river_lake:[.7,"d"],bedrock_gw:[.9,"d"],bedrock_river:[.6,"d"],forest_gw:[.2,"d"],forest_river:[.25,"p"],
  farm_gw:[.3,"d"],farm_river:[.3,"p"],site_gw:[.6,"d"],site_river:[.5,"d"],town_wwtp:[.3,"d"],wwtp_river:[.3,"d"],town_river:[.1,"p"],
  gw_people:[.9,"d"],gw_lake:[.5,"d"],lake_sediment:[.5,"p"],sediment_lake:[.15,"d"],lake_people:[.2,"d"],soil_air:[.05,"g"],
  farm_people:[.3,"p"],glacier_air:[0,"g"],lake_air:[0,"g"]},
 Hg:{stack_air:[.9,"g"],air_glacier:[.6,"d"],air_forest:[.7,"g"],air_farm:[.5,"d"],air_lake:[.6,"d"],air_people:[.2,"g"],
  glacier_river:[.5,"p"],river_lake:[.6,"p"],bedrock_gw:[.05,"d"],bedrock_river:[.1,"p"],forest_gw:[.1,"d"],forest_river:[.5,"d"],
  farm_gw:[.1,"d"],farm_river:[.4,"p"],site_gw:[.5,"d"],site_river:[.6,"p"],town_wwtp:[.5,"p"],wwtp_river:[.2,"p"],town_river:[.15,"p"],
  gw_people:[.1,"d"],gw_lake:[.1,"d"],lake_sediment:[.7,"p"],sediment_lake:[.3,"d"],lake_people:[.8,"d"],soil_air:[.6,"g"],
  farm_people:[.3,"p"],glacier_air:[.5,"g"],lake_air:[.5,"g"]},
 Pb:{stack_air:[.5,"p"],air_glacier:[.4,"p"],air_forest:[.5,"p"],air_farm:[.5,"p"],air_lake:[.4,"p"],air_people:[.2,"p"],
  glacier_river:[.5,"p"],river_lake:[.8,"p"],bedrock_gw:[.1,"d"],bedrock_river:[.2,"p"],forest_gw:[.1,"d"],forest_river:[.4,"p"],
  farm_gw:[.05,"d"],farm_river:[.6,"p"],site_gw:[.2,"d"],site_river:[.5,"p"],town_wwtp:[.6,"p"],wwtp_river:[.15,"p"],town_river:[.5,"p"],
  gw_people:[.1,"d"],gw_lake:[.05,"d"],lake_sediment:[.9,"p"],sediment_lake:[.02,"d"],lake_people:[.05,"d"],soil_air:[0,"g"],
  farm_people:[.7,"p"],glacier_air:[0,"g"],lake_air:[0,"g"]}
};
const MODS = {
 reducing:{As:{bedrock_gw:1.5,farm_gw:2.5,site_gw:1.5,sediment_lake:4,gw_people:1.5,forest_gw:2,gw_lake:1.4},
           Hg:{lake_people:1.6,sediment_lake:2,site_gw:1.3},
           Pb:{sediment_lake:.5}},
 acid:{As:{farm_gw:.6,forest_gw:.6,gw_people:.85},
       Hg:{forest_river:1.3,lake_people:1.3},
       Pb:{forest_gw:4,farm_gw:5,site_gw:3,gw_people:2,bedrock_gw:2}},
 melt:{all:{glacier_river:2.5,river_lake:1.5,glacier_air:1.2,bedrock_river:1.3}},
 storm:{all:{farm_river:3,site_river:2,forest_river:2,town_river:4,river_lake:2,wwtp_river:1.5,air_glacier:1.5,air_forest:1.5,air_farm:1.5,air_lake:1.5}},
 base:{all:{gw_lake:1.5,river_lake:.7}}
};
/* ================= Cd, Cu, Zn, Ni, Cr (added in 0.14.0) ================= */
Object.assign(METALS, {
  Cd:{name:"Cadmium", site:"Ash landfill",
    sig:"A soft metal that stays mobile as the free Cd²⁺ ion in acidic soils. Crops take it up readily, so food, not water, is the main route to people, and it builds up in the kidneys for decades.",
    forms:["Cd²⁺ on clay, oxides and organic matter (exchangeable)","Free Cd²⁺ and CdCl⁺ in soil water","Otavite · CdCO₃ in calcareous soil","Greenockite · CdS in reduced sediment","Cd in sphalerite · ZnS ores, together with zinc"],
    sources:["Mineral phosphate fertilisers: median about 47 mg Cd per kg P on the Swiss market","Geogenic: Jurassic limestone in the Jura; soils locally above 10 mg/kg","Waste incineration ash, and sewage sludge spread on fields until 2006","Zinc-related industry and batteries"],
    health:["high","Builds up in the kidneys over decades and weakens bones. Group 1 carcinogen (lung, by inhalation). EFSA tolerable weekly intake: 2.5 µg/kg body weight."],
    lever:"Keep soils near neutral (pH 6.5–7) by liming, limit cadmium in phosphate fertilisers, and choose low-uptake crops on affected land."},
  Cu:{name:"Copper", site:"Vineyard",
    sig:"An essential nutrient that harms soil life and aquatic organisms at low levels. Copper binds strongly to organic matter in soil and in water, which keeps it in the topsoil and lowers its toxicity in rivers.",
    forms:["Cu²⁺ bound to soil organic matter","Cu–DOC complexes: almost all dissolved Cu in natural waters","Malachite · Cu₂CO₃(OH)₂ and other carbonates","Cu sulfides · CuS, Cu₂S in reduced sediment","Metallic Cu: roofs, wires, ammunition jackets"],
    sources:["Copper fungicides in vineyards and orchards: 1.4–2.4 kg Cu per ha and year","Copper roofs and façades: 30–60 t Cu per year in Switzerland","Brake wear and railway contact wires","Feed additives reaching soil with manure"],
    health:["low","Essential for people; harmful only at high intake. EFSA acceptable daily intake: 0.07 mg/kg body weight per day. The main concern is ecotoxicity: Cu harms algae, invertebrates and fish at a few µg/L."],
    lever:"Cut inputs at the source (less copper fungicide, fewer bare copper roofs) and pass roof and road runoff through filter soils."},
  Zn:{name:"Zinc", site:"Infiltration swale",
    sig:"The main trace metal in urban runoff. Zinc is fairly mobile in acidic soils and matters mostly for aquatic life, not for people.",
    forms:["Zn²⁺ on oxides, clay and organic matter","Free Zn²⁺ in water","Smithsonite · ZnCO₃ and hydrozincite in calcareous soil","Sphalerite · ZnS in ore and reduced sediment","Metallic and galvanised Zn: gutters, roofs, crash barriers"],
    sources:["Runoff from metal roofs and gutters: about 3.6 mg/L Zn on average","Tyre wear: road runoff supplies about 30% of the zinc in the Rhine","Feed additives in pig and cattle manure","Waste incineration and the zinc industry"],
    health:["low","Essential nutrient; too much causes copper deficiency. US EPA oral reference dose: 0.3 mg/kg body weight per day. Zinc matters mainly for aquatic organisms."],
    lever:"Pass roof and road runoff through filter soils or swales before it infiltrates or reaches streams, and reduce zinc in animal feed."},
  Ni:{name:"Nickel", site:"Serpentinite slope",
    sig:"Mostly natural in Switzerland: soils on serpentinite and other ultramafic rock hold hundreds of mg/kg. Nickel stays fairly mobile as Ni²⁺ in acidic water and is the most common contact allergen.",
    forms:["Ni in serpentine and other silicate minerals","Ni²⁺ on Fe and Mn oxides and clay","Free Ni²⁺ in water","Ni sulfides in reduced sediment","Metallic Ni and stainless steel"],
    sources:["Geogenic: serpentinite and ophiolite rock, e.g. soils up to 928 mg/kg near Davos","Plating and metal finishing","Fuel-oil and coal combustion","Wear of stainless steel and alloys"],
    health:["med","The most common contact allergen. Inhaled nickel compounds are Group 1 carcinogens. EFSA tolerable daily intake: 13 µg/kg body weight."],
    lever:"Know the geology before excavating, because serpentinite soil is a natural source. Contain and treat plating waste at the source."},
  Cr:{name:"Chromium", site:"Chromate works",
    sig:"Two metals in one: Cr(III) is nearly insoluble and of low toxicity, while chromate Cr(VI) is mobile, toxic and carcinogenic. Iron(II), sulfide and organic matter reduce Cr(VI) to Cr(III); manganese oxides can oxidise it back.",
    forms:["Chromate Cr(VI) · CrO₄²⁻ / HCrO₄⁻, mobile","Cr(III) hydroxide · Cr(OH)₃, nearly insoluble","Cr(III) in chromite and spinel (geogenic)","Cr(III) bound to organic matter","Cr(VI) sorbed on iron oxides"],
    sources:["Chrome plating and chromite ore processing, e.g. the former works at Rivera (TI)","Geogenic Cr(VI) in Molasse groundwater between Lausanne and Bern","Tanneries (Cr(III)) and wood preservatives (Cr(VI))","Steel slag and cement"],
    health:["high","Cr(VI) is a Group 1 carcinogen (lung, by inhalation) and causes small-intestine tumours in animals when swallowed. Cr(III) has low toxicity: EFSA tolerable daily intake 300 µg/kg body weight."],
    lever:"Turn Cr(VI) into Cr(III) with reducing barriers (zero-valent iron, Fe(II)), and keep Cr(III) waste away from manganese oxides and oxidising conditions."}
});

const C_EXT = {
 air:{
  Cd:{forms:[["CdO and CdCl₂ on fine particles","Incineration and metal industry"],["Cd in resuspended soil dust",""]],
   what:"Cadmium travels on fine particles and has no lasting gas phase outdoors. Rain and dry deposition remove it within days to weeks.",
   risk:["low","Swiss air levels are far below the limit; NABEL measured less than 0.05 ng/m³ in PM10 in 2023."],
   trap:["Fabric filters and wet scrubbers at incinerators","Dust control at metal works"],
   swiss:"LRV limits: Cd in PM10 1.5 ng/m³ and Cd in dust deposition 2 µg/(m²·d), annual means.",
   inputs:["emission rate","particle size","stack height","wind & rain"],
   sc:{storm:[0,"Rain scavenges particles: wet deposition peaks."]}},
  Cu:{forms:[["Cu on coarse wear particles","Brakes and railway contact wires"],["Cu on fine combustion particles",""]],
   what:"Airborne copper comes mostly from abrasion: brake pads and railway contact wires. These coarse particles settle close to roads and tracks.",
   risk:["low","Inhalation is a minor route; deposition along roads and railways matters more for soil."],
   trap:["Brake pads with less copper","Street sweeping near busy roads"],
   swiss:"Railways: copper makes up about 3% of the fine dust (PM10) from rail traffic.",
   inputs:["traffic and rail activity","particle size","distance to source"],
   sc:{storm:[0,"Rain washes particles out of the air."]}},
  Zn:{forms:[["Zn on tyre-wear and road-dust particles","Mostly coarse"],["ZnO and ZnCl₂ on fine particles","Incineration and metal works"]],
   what:"Zinc in air comes from tyre wear, road dust, incineration and metal works. Most of it lands near the source.",
   risk:["low","No health concern at Swiss air levels."],
   trap:["Filters at incinerators and metal works","Road-dust control"],
   swiss:"LRV limit: Zn in dust deposition 400 µg/(m²·d); NABEL 2023 measured about 10 at rural stations and up to 100 in cities.",
   inputs:["emission rate","particle size","traffic","wind & rain"],
   sc:{storm:[0,"Wet deposition peaks during rain."]}},
  Ni:{forms:[["Ni on fine combustion particles","Fuel oil, metal works"],["Ni in mineral dust","Geogenic, from serpentinite areas"]],
   what:"Nickel travels on particles. Fuel-oil combustion and metal works emit fine particles; dust from serpentinite soil adds coarse ones.",
   risk:["low","Inhaled nickel compounds are carcinogenic, but Swiss air levels are low."],
   trap:["Filters on combustion plants and metal works","Dust control when excavating serpentinite"],
   swiss:"Switzerland sets no air limit for nickel; the EU target value is 20 ng/m³ in PM10.",
   inputs:["emission rate","particle size","stack height"],
   sc:{storm:[0,"Rain scavenges particles."]}},
  Cr:{forms:[["Cr(III) on dust and combustion particles","Most airborne Cr"],["Cr(VI) aerosol","Plating baths, welding, cement"]],
   what:"Most airborne chromium is Cr(III) on particles. Cr(VI) comes from plating, stainless-steel welding and cement, and slowly reduces to Cr(III) in air and on surfaces.",
   risk:["med","Inhaled Cr(VI) causes lung cancer, mainly at workplaces; outdoor levels are low."],
   trap:["Extraction and scrubbers on plating baths","Mist suppressants","Fume extraction when welding stainless steel"],
   swiss:"Switzerland sets no outdoor air limit for chromium.",
   inputs:["emission rate","Cr(VI) share","particle size"],
   sc:{storm:[0,"Rain washes particles out."]}}
 },
 glacier:{
  Cd:{forms:[["Cd on mineral dust and in snow","Deposited from air"]],
   what:"Snow and ice archive cadmium deposited from air. Melt releases it, partly dissolved, partly on glacial flour.",
   risk:["low","No direct exposure; a delayed source to rivers."],
   trap:["Reservoirs and proglacial lakes trap particle-bound Cd"],
   swiss:"Alpine ice cores record the rise and fall of European cadmium emissions in the 20th century.",
   inputs:["melt rate","Cd in ice","suspended sediment"],
   sc:{melt:[1,"Melt moves the stored load into the river."]}},
  Cu:{forms:[["Cu on mineral dust","Mostly geogenic"]],
   what:"Glacial flour carries copper from the rock. Deposited copper from air is a small addition.",
   risk:["low","No direct exposure."],
   trap:["Reservoirs trap glacial flour"],
   swiss:"No Swiss glacier copper problem is known.",
   inputs:["melt rate","suspended sediment"],
   sc:{melt:[1,"Melt carries particle-bound Cu downstream."]}},
  Zn:{forms:[["Zn on mineral dust and in snow",""]],
   what:"Snow and ice store zinc from air and rock dust; melt releases it with glacial flour and meltwater.",
   risk:["low","No direct exposure."],
   trap:["Reservoirs trap glacial flour"],
   swiss:"No Swiss glacier zinc problem is known.",
   inputs:["melt rate","suspended sediment"],
   sc:{melt:[1,"Melt carries the stored load downstream."]}},
  Ni:{forms:[["Ni in rock flour","Geogenic, high below serpentinite"]],
   what:"Where glaciers erode serpentinite or ophiolite, the glacial flour is rich in nickel and chromium.",
   risk:["low","No direct exposure."],
   trap:["Reservoirs and proglacial lakes trap fine sediment"],
   swiss:"Ophiolite rock occurs in Graubünden and Valais, so some catchments carry naturally Ni-rich sediment.",
   inputs:["geology of the catchment","suspended sediment"],
   sc:{melt:[1,"Melt moves Ni-rich flour into the river."]}},
  Cr:{forms:[["Cr(III) in chromite and silicate rock flour","Geogenic"]],
   what:"Glacial flour from ultramafic rock carries Cr(III) in resistant minerals; little of it dissolves.",
   risk:["low","No direct exposure."],
   trap:["Reservoirs trap fine sediment"],
   swiss:"Chromium-rich ophiolite rock occurs in Graubünden and Valais.",
   inputs:["geology of the catchment","suspended sediment"],
   sc:{melt:[1,"Melt moves Cr-bearing flour downstream."]}}
 },
 bedrock:{
  Cd:{forms:[["Cd in sphalerite and other sulfides","Ore veins"],["Cd in oolitic limestone","Jura"]],
   what:"Some Jurassic limestones in the Jura are naturally rich in cadmium, and soils weathered from them inherit it.",
   risk:["med","Geogenic Cd raises soil levels above the guide value in parts of the Jura."],
   trap:["Lime and use low-uptake crops on naturally Cd-rich soil"],
   swiss:"Soils on Jurassic limestone in the Jura hold 0.3–2 mg/kg Cd, locally up to about 20 mg/kg (Quezada-Hinojosa et al.).",
   inputs:["geological map","soil atlas Cd class"],
   sc:{acidic:[1,"Weathering in acidic water releases more Cd."]}},
  Cu:{forms:[["Chalcopyrite CuFeS₂ and other sulfides","Ore veins"]],
   what:"Copper ores are rare and small in Switzerland. Weathering sulfides release Cu with acid, but it binds again to soil and sediment.",
   risk:["low","Local around old mines."],
   trap:["Cover old mine waste"],
   swiss:"Small historical copper mines existed in the Alps, for example in Valais.",
   inputs:["mine inventory","geology"],
   sc:{acidic:[1,"Acid rock drainage dissolves Cu."]}},
  Zn:{forms:[["Sphalerite ZnS","Ore veins"],["Zn in carbonate rock",""]],
   what:"Zinc ores occur in small Alpine deposits. Weathering sphalerite releases Zn and Cd together.",
   risk:["low","Local around old mines."],
   trap:["Cover old mine waste"],
   swiss:"Historical lead-zinc mining took place in Graubünden, for example at S-charl.",
   inputs:["mine inventory","geology"],
   sc:{acidic:[1,"Acid drainage dissolves Zn."]}},
  Ni:{forms:[["Ni in serpentine, olivine and pentlandite","Ultramafic rock"]],
   what:"Serpentinite and other ultramafic rocks hold about 0.1–0.3% nickel. Weathering frees Ni²⁺, which partly sorbs to the iron and manganese oxides that form.",
   risk:["med","Natural source of high Ni in soil and in some springs."],
   trap:["Map serpentinite areas before using spring water or excavated soil"],
   swiss:"Elevated nickel in Swiss groundwater is mostly natural, from ultramafic rock.",
   inputs:["geological map (ophiolites)","spring chemistry"],
   sc:{acidic:[1,"Acidic weathering releases more Ni."]}},
  Cr:{forms:[["Cr(III) in chromite and Cr-spinel","Very resistant"],["Cr(III) in pyroxene and serpentine",""]],
   what:"Ultramafic rock and some sandstones carry Cr(III) minerals. Manganese oxides in soil and aquifer can oxidise released Cr(III) to mobile chromate Cr(VI).",
   risk:["med","Natural Cr(VI) in springs and groundwater where Mn oxides meet Cr-bearing rock."],
   trap:["Monitor springs in Molasse sandstone and ophiolite areas for Cr(VI)"],
   swiss:"Natural Cr(VI) occurs in springs and groundwater of the Molasse between Lausanne and Bern (FOEN NAQUA).",
   inputs:["geology (Molasse, ophiolite)","Mn oxides","spring Cr(VI)"],
   sc:{reducing:[-1,"Reducing water keeps Cr as insoluble Cr(III)."]}}
 },
 forest:{
  Cd:{forms:[["Cd²⁺ on humus and clay","Exchangeable"],["Dissolved Cd²⁺","Acidic soil water"]],
   what:"Acidic forest soils hold cadmium weakly. Below about pH 5 it leaches into deeper soil and springs.",
   risk:["med","Leaching to springs in acidic, sandy forest soils."],
   trap:["Avoid acidifying inputs; keep the humus layer"],
   swiss:"90% of Swiss topsoils hold less than 0.62 mg/kg Cd (geochemical soil atlas); the VBBo guide value is 0.8 mg/kg.",
   inputs:["pH","organic carbon","atmospheric deposition"],
   sc:{acidic:[2,"Acidification mobilises Cd strongly."],storm:[1,"Runoff carries litter-bound Cd."]}},
  Cu:{forms:[["Cu bound to humus","Strongly"],["Cu–DOC complexes","In seepage and streams"]],
   what:"Copper stays in the humus layer. What moves leaves with dissolved organic carbon into streams.",
   risk:["low","Low inputs in forests."],
   trap:["No action normally needed"],
   swiss:"Forest soils receive copper mainly from air deposition.",
   inputs:["organic carbon","DOC export"],
   sc:{storm:[1,"Storms flush DOC-bound Cu into streams."]}},
  Zn:{forms:[["Zn²⁺ on humus and oxides",""],["Dissolved Zn²⁺","Acidic soil water"]],
   what:"Like cadmium, zinc leaches from acidic forest soils into deeper soil and springs.",
   risk:["low","Mainly an ecological concern."],
   trap:["Avoid acidifying inputs"],
   swiss:"VBBo guide value: 150 mg/kg Zn.",
   inputs:["pH","organic carbon"],
   sc:{acidic:[2,"Acidification mobilises Zn."]}},
  Ni:{forms:[["Ni in silicate minerals","Geogenic"],["Ni²⁺ on oxides and humus",""]],
   what:"On serpentinite, forest soils are naturally rich in nickel and chromium, and nickel moves where they are acidic.",
   risk:["low","Mostly natural; vegetation is adapted."],
   trap:["Know where serpentinite soils are"],
   swiss:"VBBo guide value: 50 mg/kg Ni. Soils on serpentinite exceed it naturally.",
   inputs:["geology","pH"],
   sc:{acidic:[1,"Acidic water releases Ni."]}},
  Cr:{forms:[["Cr(III) in minerals and on humus","Immobile"],["Cr(VI)","Only where Mn oxides oxidise Cr(III)"]],
   what:"Forest humus reduces chromate quickly, so Cr(VI) rarely persists in forest topsoil.",
   risk:["low","Mostly natural Cr(III)."],
   trap:["No action normally needed"],
   swiss:"VBBo guide value: 50 mg/kg Cr (total).",
   inputs:["geology","organic carbon","Mn oxides"],
   sc:{}}
 },
 farm:{
  Cd:{forms:[["Cd²⁺ on clay, oxides and organic matter","Exchangeable"],["Otavite CdCO₃","Calcareous soil"],["Cd in phosphate fertiliser residues",""]],
   what:"Cadmium is one of the most mobile metals in soil. Crops take it up readily, especially in acidic, sandy soils and from leafy vegetables, cereals and tobacco.",
   risk:["high","Crop uptake is the main route to people. VBBo trigger value for food and fodder crops: 2 mg/kg."],
   trap:["Liming to pH 6.5–7 lowers Cd uptake (not higher: over-liming mobilises other metals and arsenate)","Phosphate fertilisers low in Cd","Low-uptake crops and cultivars on affected fields"],
   swiss:"Mineral phosphate fertiliser is the main Cd input to Swiss arable soil: the market median is about 47 mg Cd per kg P.",
   inputs:["total Cd","pH","organic carbon","P fertiliser history","crop type"],
   sc:{acidic:[2,"Below pH ~6, Cd uptake and leaching rise sharply."],reducing:[-1,"Waterlogging forms CdS, which holds Cd."],storm:[1,"Erosion moves Cd-rich topsoil."]}},
  Cu:{forms:[["Cu bound to organic matter","Main binding form"],["Cu on Fe/Mn oxides and clay",""],["Cu carbonates","Calcareous soil"]],
   what:"Copper accumulates in the topsoil wherever fungicides or manure bring it. It hardly leaches but harms earthworms and soil microbes.",
   risk:["med","Ecotoxic to soil life; low risk for people. VBBo guide value 40 mg/kg, trigger value 150 mg/kg for fodder crops."],
   trap:["Reduce copper fungicide (organic farming relies on it)","Reduce Cu in feed additives","Lime acidic vineyard soils"],
   swiss:"NABO: vineyard soils reach up to 391 mg/kg Cu; Ticino vineyards 35–900 mg/kg.",
   inputs:["total Cu","organic carbon","pH","fungicide and manure history"],
   sc:{acidic:[1,"Acidic soil releases more Cu."],storm:[1,"Erosion is the main way Cu leaves the field."]}},
  Zn:{forms:[["Zn²⁺ on oxides, clay and organic matter",""],["Zn carbonates","Calcareous soil"]],
   what:"Zinc builds up on grassland fertilised with pig and cattle manure. It leaches more easily than copper or lead in acidic soil.",
   risk:["low","Mainly ecological; plant toxicity at high levels."],
   trap:["Reduce zinc in feed additives","Lime acidic soils"],
   swiss:"Manure brings about 370 g Zn and 80 g Cu per ha and year to intensive grassland.",
   inputs:["total Zn","pH","manure use"],
   sc:{acidic:[2,"Acidification leaches Zn."],storm:[1,"Erosion moves Zn-rich topsoil."]}},
  Ni:{forms:[["Ni in silicate minerals","Geogenic, low availability"],["Ni²⁺ on oxides and clay",""]],
   what:"Most nickel in farm soil is natural and held in minerals. Acidic soils release more of it to crops.",
   risk:["low","Plant uptake is limited except on serpentinite soils."],
   trap:["Liming on naturally Ni-rich soils"],
   swiss:"VBBo guide value: 50 mg/kg Ni (total), 0.2 mg/kg soluble.",
   inputs:["geology","pH","total Ni"],
   sc:{acidic:[1,"Acidic soil makes Ni more available."]}},
  Cr:{forms:[["Cr(III) in minerals and as Cr(OH)₃","Immobile"],["Cr(VI)","From tannery sludge, slag or chromate spills"]],
   what:"Soil humus reduces most added Cr(VI) to Cr(III) within weeks to months at neutral pH. Cr(III) then stays in place.",
   risk:["low","Cr(III) is of low concern; Cr(VI) spills need action."],
   trap:["Add organic matter or Fe(II) to reduce Cr(VI)","Avoid manganese-rich amendments on Cr-rich soil"],
   swiss:"VBBo guide value: 50 mg/kg Cr (total).",
   inputs:["total Cr","Cr(VI) share","organic carbon","Mn oxides"],
   sc:{reducing:[-1,"Reducing soil turns Cr(VI) into Cr(III)."]}}
 },
 town:{
  Cd:{forms:[["Cd on incineration and road dust",""],["Dissolved Cd in runoff",""]],
   what:"Urban cadmium comes from incineration, old paint pigments and plastics stabilisers. Runoff carries it into sewers.",
   risk:["low","Urban Cd levels are usually low today."],
   trap:["Flue-gas cleaning at incinerators","Separate collection of batteries"],
   swiss:"Incineration filter ash is rich in Cd, Zn and Pb; acid washing recovers the zinc.",
   inputs:["incineration plants","runoff"],
   sc:{storm:[1,"Sewer overflows send untreated runoff to the river."]}},
  Cu:{forms:[["Dissolved Cu in roof runoff","Mostly Cu–DOC"],["Cu on brake and catenary dust",""]],
   what:"Copper roofs and façades shed copper with every rain. Brake wear and railways add particles. Runoff goes to sewers, streams or infiltration.",
   risk:["med","Main source of Cu in urban streams."],
   trap:["Coat or replace copper roofs","Filter soils or adsorbers for roof runoff","Street sweeping"],
   swiss:"Runoff from metal roofs averages 1.8 mg/L Cu; copper roofs and façades release 30–60 t Cu a year in Switzerland.",
   inputs:["roof materials","road traffic","drainage system"],
   sc:{storm:[2,"First flush carries most of the load."]}},
  Zn:{forms:[["Dissolved Zn in roof runoff",""],["Zn on tyre-wear particles",""]],
   what:"Zinc gutters, roofs and crash barriers and tyre wear make zinc the largest metal load in urban runoff.",
   risk:["med","Zn briefly exceeds the river value after storms."],
   trap:["Filter soils or swales for roof and road runoff","Coated zinc products"],
   swiss:"Runoff from a busy road in Burgdorf averaged 440 µg/L Zn and 65 µg/L Cu.",
   inputs:["roof materials","traffic","drainage system"],
   sc:{storm:[2,"Storms flush roof and road Zn into streams and sewers."]}},
  Ni:{forms:[["Ni on combustion and wear particles",""],["Dissolved Ni in plating effluent",""]],
   what:"Plating shops and metal finishing release nickel to the sewer; combustion and steel wear add particles.",
   risk:["low","Industrial pre-treatment keeps levels low."],
   trap:["Pre-treatment of plating effluent (precipitation, ion exchange)"],
   swiss:"Industrial effluent must be pre-treated before entering public sewers.",
   inputs:["industries","sewer inflow"],
   sc:{storm:[1,"Overflows bypass treatment."]}},
  Cr:{forms:[["Cr(VI) in plating effluent",""],["Cr(III) on dust and slag",""]],
   what:"Chrome plating and metal finishing are the main urban Cr(VI) sources. Pre-treatment reduces Cr(VI) to Cr(III) before discharge.",
   risk:["med","Spills and old plating sites are the concern."],
   trap:["Reduce Cr(VI) to Cr(III) and precipitate before discharge","Bunded plating baths"],
   swiss:"Old plating sites are listed in the cantonal registers of polluted sites.",
   inputs:["industries","site history"],
   sc:{storm:[1,"Overflows bypass treatment."]}}
 },
 site:{
  Cd:{zone:"Incineration ash landfill", forms:[["Cd in filter ash and slag","Partly soluble chlorides"],["Dissolved Cd in leachate","Acidic or chloride-rich"]],
   what:"Incineration filter ash concentrates cadmium, zinc and lead. Chloride-rich, acidic leachate can mobilise Cd.",
   risk:["med","Leachate to groundwater if the barrier fails."],
   trap:["Acid washing of filter ash to recover Zn and Cd","Multi-barrier landfills with leachate collection"],
   swiss:"Contaminated sites are listed in the cantonal registers. AltlV remediation value for Cd: 20 mg/kg in gardens and playgrounds, 30 mg/kg in agriculture.",
   inputs:["ash type","leachate pH and chloride","barrier status"],
   sc:{acidic:[2,"Acidic leachate releases Cd."],storm:[1,"Rain drives leachate."]}},
  Cu:{zone:"Vineyard slope", forms:[["Cu bound to topsoil organic matter","From fungicides"],["Cu on eroded particles",""]],
   what:"Decades of copper sprays build up in vineyard topsoil. Copper leaves mainly with eroded soil down the slope.",
   risk:["med","Soil life harmed; erosion carries Cu to streams."],
   trap:["Cover crops against erosion","Less copper spraying","Lime acidic vineyard soils"],
   swiss:"Vineyards receive 1.4–2.4 kg Cu per ha and year from plant protection. AltlV remediation value: 1,000 mg/kg.",
   inputs:["spray history","slope","erosion","pH"],
   sc:{storm:[2,"Erosion moves Cu-rich soil."],acidic:[1,"Acidic soil releases Cu."]}},
  Zn:{zone:"Infiltration swale", forms:[["Zn on filter-soil particles",""],["Dissolved Zn²⁺","Breaks through in acidic soil"]],
   what:"Swales and infiltration basins catch roof and road runoff. Over years their soil fills with zinc and copper until they need replacing.",
   risk:["med","Breakthrough to groundwater when the filter soil is saturated or acidic."],
   trap:["Replace the top layer of filter soil when it is saturated","Keep the filter soil calcareous"],
   swiss:"Swale soils collect zinc and copper from runoff year after year. AltlV remediation value for Zn: 2,000 mg/kg.",
   inputs:["catchment roofs and roads","filter-soil pH","age"],
   sc:{acidic:[2,"Acidic filter soil lets Zn through."],storm:[1,"Storm runoff adds load."]}},
  Ni:{zone:"Serpentinite soil", forms:[["Ni in serpentine minerals","Geogenic"],["Ni²⁺ on oxides",""]],
   what:"Soils on serpentinite hold hundreds of mg/kg nickel and chromium by nature. Excavating and moving them spreads it.",
   risk:["med","Natural, but it can exceed values when the soil is moved elsewhere."],
   trap:["Test excavated soil before reuse","Keep serpentinite soil where it is"],
   swiss:"Davos: soils up to 928 mg/kg Ni and 809 mg/kg Cr below serpentinite. AltlV remediation value for Ni in gardens: 1,000 mg/kg.",
   inputs:["geology","total Ni","excavation plans"],
   sc:{acidic:[1,"Acidic water mobilises Ni."]}},
  Cr:{zone:"Former chromate site", forms:[["Chromate Cr(VI) in soil and residue","Mobile"],["Cr(III) hydroxide","After reduction"]],
   what:"Chromite ore processing residue and plating spills leave Cr(VI) that leaches into groundwater as a plume.",
   risk:["high","Cr(VI) plumes reach wells and springs."],
   trap:["Permeable reactive barrier with zero-valent iron","In-situ reduction with Fe(II) or sulfide","Excavation of the source"],
   swiss:"Rivera (TI): Cr(VI) in the groundwater below a former chromite ore processing site (Wanner et al. 2012). AltlV remediation value for Cr(VI) in gardens: 100 mg/kg.",
   inputs:["Cr(VI) in soil and water","aquifer redox","Fe(II), sulfide"],
   sc:{reducing:[-2,"Reducing conditions turn Cr(VI) into immobile Cr(III)."]}}
 },
 people:{
  Cd:{forms:[["Cd in food","Cereals, potatoes, vegetables, shellfish"],["Cd in tobacco smoke",""]],
   what:"Only a few percent of swallowed cadmium is absorbed, but it stays in the kidneys for decades. Iron deficiency increases uptake.",
   risk:["high","Kidney damage and bone loss. EFSA tolerable weekly intake: 2.5 µg/kg body weight."],
   trap:["Limit Cd in fertilisers and soils","Do not smoke"],
   swiss:"Swiss drinking-water maximum: 3 µg/L (TBDV).",
   inputs:["diet","smoking","garden produce"], sc:{}},
  Cu:{forms:[["Cu in food and drinking water",""]],
   what:"The body regulates copper well. Too much causes stomach upset; Wilson's disease patients cannot excrete it.",
   risk:["low","EFSA acceptable daily intake: 0.07 mg/kg body weight per day."],
   trap:["Flush taps after stagnation in copper pipes"],
   swiss:"Swiss drinking-water maximum: 1 mg/L (TBDV).",
   inputs:["water pipes","diet"], sc:{}},
  Zn:{forms:[["Zn in food",""]],
   what:"Zinc is an essential nutrient; deficiency is more common than excess.",
   risk:["low","US EPA oral reference dose: 0.3 mg/kg body weight per day."],
   trap:["No action normally needed"],
   swiss:"Swiss drinking-water maximum: 5 mg/L (TBDV).",
   inputs:["diet"], sc:{}},
  Ni:{forms:[["Ni in food and water",""],["Ni in contact with skin","Jewellery, coins"]],
   what:"Swallowed nickel can trigger eczema in people already sensitised. Skin contact is the main route of sensitisation.",
   risk:["med","EFSA tolerable daily intake: 13 µg/kg body weight."],
   trap:["Flush taps after stagnation (nickel from fittings)"],
   swiss:"Swiss drinking-water maximum: 20 µg/L (TBDV).",
   inputs:["water fittings","diet"], sc:{}},
  Cr:{forms:[["Cr(VI) in drinking water","From plumes or natural sources"],["Cr(III) in food","Low toxicity"]],
   what:"Stomach acid reduces much of swallowed Cr(VI) to Cr(III), but not all. Cr(VI) in drinking water is the main concern.",
   risk:["high","Cr(VI) is carcinogenic. Swiss drinking-water maximum for total chromium: 20 µg/L since August 2026."],
   trap:["Treat Cr(VI) water: reduction with Fe(II) and filtration, or ion exchange","Change the source"],
   swiss:"Swiss drinking-water maximum: 20 µg/L total chromium (TBDV, in force since 1 August 2026).",
   inputs:["drinking-water source","Cr(VI) analysis"], sc:{}}
 },
 wwtp:{
  Cd:{forms:[["Cd on sludge particles",""],["Dissolved Cd","In the effluent"]],
   what:"Treatment moves part of the cadmium into sludge; the rest leaves in the effluent.",
   risk:["low","Diluted in the river."],
   trap:["Source control (batteries, pigments)","Sludge goes to incineration"],
   swiss:"Since 2006 sewage sludge may no longer be spread on Swiss farmland.",
   inputs:["inflow load","sludge Cd"],
   sc:{storm:[1,"Combined sewer overflows bypass treatment."]}},
  Cu:{forms:[["Cu on sludge flocs","Most of the load"],["Cu–DOC complexes","In the effluent"]],
   what:"Treatment plants catch much of the copper in sludge, but effluent still carries dissolved Cu bound to organic carbon.",
   risk:["low","Effluent dilution matters in small streams."],
   trap:["Source control at roofs and industry","Fourth treatment stage (activated carbon) removes part of the Cu"],
   swiss:"GSchV value for dissolved Cu in rivers: 2 µg/L.",
   inputs:["inflow load","dilution at Q347"],
   sc:{storm:[1,"Overflows send untreated runoff to the river."]}},
  Zn:{forms:[["Zn on sludge particles",""],["Dissolved Zn","In the effluent"]],
   what:"Zinc is the largest metal load reaching treatment plants. Removal varies from little to most of the dissolved part.",
   risk:["low","Effluent adds zinc to rivers all year; storm overflows add peaks."],
   trap:["Source control: separate roof runoff and infiltrate it through filter soil"],
   swiss:"GSchV value for dissolved Zn in rivers: 5 µg/L.",
   inputs:["inflow load","dilution"],
   sc:{storm:[1,"Overflows bypass treatment."]}},
  Ni:{forms:[["Dissolved Ni","Passes treatment"]],
   what:"Nickel stays mostly dissolved, so treatment removes less of it than of lead or copper.",
   risk:["low","Diluted in the river."],
   trap:["Pre-treat plating effluent at the source"],
   swiss:"GSchV value for dissolved Ni in rivers: 5 µg/L.",
   inputs:["industrial inflow","dilution"],
   sc:{storm:[1,"Overflows bypass treatment."]}},
  Cr:{forms:[["Cr(III) on sludge",""],["Cr(VI)","Only from untreated industrial discharge"]],
   what:"Municipal sewage contains mostly Cr(III), which settles with sludge. Cr(VI) reaches plants only through faulty industrial pre-treatment.",
   risk:["low","Low in normal operation."],
   trap:["Pre-treatment at plating shops"],
   swiss:"GSchV value for dissolved Cr (III and VI) in rivers: 2 µg/L.",
   inputs:["industrial inflow","sludge Cr"],
   sc:{storm:[1,"Overflows bypass treatment."]}}
 },
 river:{
  Cd:{forms:[["Dissolved Cd²⁺ and chloride complexes",""],["Cd on suspended particles",""]],
   what:"In Swiss rivers cadmium is mostly very low today. A large part travels on suspended particles.",
   risk:["low","Large rivers usually meet the GSchV value of 0.05 µg/L dissolved."],
   trap:["Reduce erosion of Cd-rich soil"],
   swiss:"GSchV values for Cd: 0.05 µg/L dissolved, 0.2 µg/L total.",
   inputs:["suspended sediment","hardness","DOC"],
   sc:{storm:[1,"Suspended sediment and particle-bound Cd rise."]}},
  Cu:{forms:[["Cu–DOC complexes","Most dissolved Cu"],["Cu on suspended particles",""]],
   what:"Copper exceeds the river value mainly in small streams fed by roof, road and vineyard runoff. Organic matter binds most dissolved Cu and lowers its toxicity.",
   risk:["med","Small streams in towns and wine-growing areas can exceed the GSchV value."],
   trap:["Treat runoff at the source","Buffer strips along vineyards"],
   swiss:"GSchV values for Cu: 2 µg/L dissolved, 5 µg/L total.",
   inputs:["DOC","suspended sediment","land use upstream"],
   sc:{storm:[2,"Runoff peaks carry the Cu load."]}},
  Zn:{forms:[["Dissolved Zn²⁺",""],["Zn on suspended particles",""]],
   what:"Zinc peaks after storms, when roof and road runoff reach small streams.",
   risk:["med","Briefly exceeds the GSchV value of 5 µg/L dissolved after storms."],
   trap:["Treat road and roof runoff"],
   swiss:"Road runoff supplies about 30% of the zinc in the Rhine.",
   inputs:["urban share of catchment","suspended sediment"],
   sc:{storm:[2,"Storm runoff raises Zn sharply."]}},
  Ni:{forms:[["Dissolved Ni²⁺","Mostly dissolved"],["Ni on particles","From ultramafic catchments"]],
   what:"Nickel stays mostly dissolved in rivers. Catchments with serpentinite carry natural nickel on particles.",
   risk:["low","Below the GSchV value of 5 µg/L dissolved in most rivers."],
   trap:["Pre-treat industrial effluent"],
   swiss:"GSchV values for Ni: 5 µg/L dissolved, 10 µg/L total.",
   inputs:["geology of the catchment","effluent share"],
   sc:{storm:[1,"Particle-bound Ni rises with sediment."]}},
  Cr:{forms:[["Cr(III) on particles","Most river Cr"],["Dissolved Cr(VI)","From groundwater or effluent"]],
   what:"Most chromium in rivers travels as Cr(III) on particles. Dissolved Cr(VI) comes from groundwater, springs and industrial effluent.",
   risk:["low","Usually below the GSchV value."],
   trap:["Control industrial effluent"],
   swiss:"GSchV values for Cr: 2 µg/L dissolved (Cr(III) and Cr(VI)), 5 µg/L total.",
   inputs:["suspended sediment","Cr(VI) analysis"],
   sc:{storm:[1,"Suspended Cr(III) rises with sediment."]}}
 },
 lake:{
  Cd:{forms:[["Dissolved Cd²⁺",""],["Cd taken up by plankton","Sinks with it"]],
   what:"Plankton take up cadmium in summer and carry it to the sediment as they sink.",
   risk:["low","Low concentrations in Swiss lakes."],
   trap:["Reduce inputs"],
   swiss:"Swiss lakes have low cadmium levels today.",
   inputs:["inflow load","productivity"],
   sc:{reducing:[-1,"Sulfide in anoxic bottom water precipitates CdS."]}},
  Cu:{forms:[["Cu–DOC complexes",""],["Cu on settling particles",""]],
   what:"Strong organic ligands bind almost all dissolved copper in lakes, which lowers free Cu²⁺ to very low levels.",
   risk:["low","Toxicity is reduced by organic complexation."],
   trap:["Reduce inputs"],
   swiss:"Eawag studies in Swiss lakes found strong organic ligands binding almost all dissolved copper.",
   inputs:["DOC","inflow load"],
   sc:{}},
  Zn:{forms:[["Dissolved Zn²⁺",""],["Zn on settling particles",""]],
   what:"Zinc is taken up by algae and settles with them, like cadmium.",
   risk:["low","Low in Swiss lakes."],
   trap:["Reduce inputs"],
   swiss:"No Swiss lake zinc problem is known.",
   inputs:["inflow load"],
   sc:{reducing:[-1,"Sulfide precipitates ZnS in anoxic bottom water."]}},
  Ni:{forms:[["Dissolved Ni²⁺","Stays in solution"]],
   what:"Nickel stays longer in lake water than lead or copper because it binds less to particles.",
   risk:["low","Low in Swiss lakes."],
   trap:["Reduce inputs"],
   swiss:"No Swiss lake nickel problem is known.",
   inputs:["inflow load"],
   sc:{}},
  Cr:{forms:[["Dissolved Cr(VI)","Oxic water"],["Cr(III) on particles","Settles"]],
   what:"In oxic lake water chromium is partly Cr(VI); anoxic bottom water reduces it to Cr(III), which settles.",
   risk:["low","Low in Swiss lakes."],
   trap:["Reduce inputs"],
   swiss:"No Swiss lake chromium problem is known.",
   inputs:["oxygen","inflow load"],
   sc:{reducing:[-1,"Anoxic water reduces Cr(VI) to Cr(III), which settles."]}}
 },
 sediment:{
  Cd:{forms:[["CdS","Anoxic sediment"],["Cd on organic matter and oxides",""]],
   what:"Anoxic sediment binds cadmium as sulfide. Dredging or oxygenation can release it again.",
   risk:["low","Only a concern where sediment is disturbed."],
   trap:["Leave contaminated sediment undisturbed or cap it"],
   swiss:"Lake sediments archive the decline of Cd inputs since the 1970s.",
   inputs:["sulfide","redox","dredging plans"],
   sc:{reducing:[-1,"Sulfide holds Cd."]}},
  Cu:{forms:[["Cu sulfides","Anoxic sediment"],["Cu on organic matter",""]],
   what:"Sediment is the final sink for copper. Urban stream sediments carry the highest loads.",
   risk:["med","Urban stream sediments often exceed sediment quality targets."],
   trap:["Control runoff at the source"],
   swiss:"Stream sediments downstream of towns carry the highest copper loads.",
   inputs:["sediment Cu","settled area upstream"],
   sc:{reducing:[-1,"Sulfides hold Cu."]}},
  Zn:{forms:[["ZnS","Anoxic sediment"],["Zn on oxides and organic matter",""]],
   what:"Zinc accumulates in urban stream and lake sediments.",
   risk:["med","Sediment quality targets are often missed downstream of towns."],
   trap:["Control runoff at the source"],
   swiss:"Stream sediments downstream of towns carry the highest zinc loads.",
   inputs:["sediment Zn","settled area upstream"],
   sc:{reducing:[-1,"ZnS holds Zn."]}},
  Ni:{forms:[["Ni on oxides and in minerals",""],["NiS","Anoxic sediment"]],
   what:"Sediment nickel is mostly natural, from the rocks of the catchment.",
   risk:["low","Mostly geogenic."],
   trap:["No action normally needed"],
   swiss:"Catchments with ophiolite rock have naturally Ni-rich sediment.",
   inputs:["geology","sediment Ni"],
   sc:{}},
  Cr:{forms:[["Cr(III) in minerals and hydroxides","Stable"]],
   what:"Chromium in sediment is Cr(III) and stays put under reducing conditions.",
   risk:["low","Stable unless oxidised."],
   trap:["No action normally needed"],
   swiss:"Sediment Cr is mostly natural.",
   inputs:["sediment Cr","redox"],
   sc:{}}
 },
 gw:{
  Cd:{forms:[["Dissolved Cd²⁺","Oxic, slightly acidic water"],["Cd on aquifer oxides",""]],
   what:"Cadmium in groundwater is usually below 0.05 µg/L. Higher values occur under arable land and in some Jura aquifers.",
   risk:["low","Usually far below the drinking-water limit of 3 µg/L."],
   trap:["Lime acidic soils in the catchment","Limit Cd-rich fertiliser"],
   swiss:"FOEN NAQUA 2018: Cd above the 0.05 µg/L indicator value at 29 of 524 sites.",
   inputs:["pH","land use in the catchment","geology"],
   sc:{acidic:[2,"Acidic water keeps Cd dissolved."],reducing:[-1,"Sulfide precipitates Cd."]}},
  Cu:{forms:[["Dissolved Cu, mostly organic complexes",""]],
   what:"Copper rarely moves far in aquifers. Elevated values come from roof, track and road infiltration and from pipes.",
   risk:["low","Usually far below the drinking-water limit of 1,000 µg/L."],
   trap:["Filter soils in infiltration systems"],
   swiss:"FOEN NAQUA 2018: Cu above the 2 µg/L indicator value at 94 of 524 sites (about 18%).",
   inputs:["infiltration of runoff","DOC"],
   sc:{acidic:[1,"Acidic water carries more Cu."]}},
  Zn:{forms:[["Dissolved Zn²⁺",""]],
   what:"Zinc is the trace metal most often elevated in Swiss groundwater, mostly from infiltrated roof and road runoff. Galvanised well fittings can add Zn to samples.",
   risk:["low","Usually far below the drinking-water limit of 5,000 µg/L."],
   trap:["Filter soils in infiltration systems","Replace galvanised well fittings"],
   swiss:"FOEN NAQUA 2018: Zn above the 5 µg/L indicator value at 145 of 524 sites (about 28%).",
   inputs:["infiltration of runoff","pH","well materials"],
   sc:{acidic:[2,"Acidic water keeps Zn dissolved."]}},
  Ni:{forms:[["Dissolved Ni²⁺",""]],
   what:"Elevated nickel in Swiss groundwater is mostly natural, from serpentinite and ophiolite rock.",
   risk:["low","One NAQUA site above the drinking-water limit of 20 µg/L in 2018."],
   trap:["Blend or change the source where Ni is naturally high"],
   swiss:"FOEN NAQUA 2018: Ni above the 5 µg/L indicator value at 5 of 524 sites; elevated values are mostly geogenic.",
   inputs:["geology","pH"],
   sc:{acidic:[1,"Acidic water releases Ni."]}},
  Cr:{forms:[["Chromate Cr(VI)","Oxic water; mobile"],["Cr(III)","Reducing water; precipitates"]],
   what:"Groundwater chromium is mostly Cr(VI). In oxic aquifers it moves almost as fast as the water; Fe(II), sulfide and organic matter reduce it to immobile Cr(III).",
   risk:["med","Cr(VI) plumes below plating and chromate sites; natural Cr(VI) in Molasse aquifers."],
   trap:["Permeable reactive barrier with zero-valent iron","In-situ reduction with Fe(II), dithionite or sulfide","Pump-and-treat with reduction and precipitation"],
   swiss:"FOEN NAQUA 2018: Cr above the 2 µg/L indicator value at 23 of 524 sites, mainly Cr(VI); largely natural in the Molasse between Lausanne and Bern.",
   inputs:["Cr(VI) analysis","redox (O₂, Fe²⁺)","flow velocity"],
   sc:{reducing:[-2,"Reducing aquifers turn Cr(VI) into immobile Cr(III)."],acidic:[-1,"Chromate sorbs more strongly at lower pH."]}}
 }
};
const BASE_EXT = {
  air:{Cd:2,Cu:2,Zn:2,Ni:1,Cr:1}, glacier:{Cd:2,Cu:2,Zn:2,Ni:2,Cr:1}, bedrock:{Cd:1,Cu:1,Zn:1,Ni:2,Cr:2}, forest:{Cd:3,Cu:2,Zn:3,Ni:3,Cr:1},
  farm:{Cd:3,Cu:1,Zn:2,Ni:2,Cr:2}, town:{Cd:3,Cu:3,Zn:4,Ni:2,Cr:2}, site:{Cd:3,Cu:2,Zn:3,Ni:2,Cr:4}, people:{Cd:0,Cu:0,Zn:0,Ni:0,Cr:0},
  wwtp:{Cd:3,Cu:2,Zn:3,Ni:3,Cr:2}, river:{Cd:3,Cu:3,Zn:3,Ni:3,Cr:2}, lake:{Cd:3,Cu:3,Zn:3,Ni:2,Cr:2}, sediment:{Cd:1,Cu:1,Zn:1,Ni:1,Cr:1}, gw:{Cd:3,Cu:1,Zn:2,Ni:2,Cr:3}
};
for(const k in C_EXT){ Object.assign(C[k], C_EXT[k]); Object.assign(C[k].base, BASE_EXT[k]); }
Object.assign(W, {
 Cd:{stack_air:[.5,"p"],air_glacier:[.3,"p"],air_forest:[.3,"p"],air_farm:[.4,"p"],air_lake:[.2,"p"],air_people:[.1,"p"],
  glacier_river:[.3,"p"],river_lake:[.6,"d"],bedrock_gw:[.2,"d"],bedrock_river:[.2,"d"],forest_gw:[.3,"d"],forest_river:[.3,"d"],
  farm_gw:[.3,"d"],farm_river:[.4,"p"],site_gw:[.5,"d"],site_river:[.4,"d"],town_wwtp:[.4,"p"],wwtp_river:[.3,"d"],town_river:[.3,"d"],
  gw_people:[.2,"d"],gw_lake:[.2,"d"],lake_sediment:[.6,"p"],sediment_lake:[.1,"d"],lake_people:[.1,"d"],soil_air:[0,"g"],
  farm_people:[.8,"p"],glacier_air:[0,"g"],lake_air:[0,"g"]},
 Cu:{stack_air:[.3,"p"],air_glacier:[.2,"p"],air_forest:[.2,"p"],air_farm:[.3,"p"],air_lake:[.2,"p"],air_people:[.05,"p"],
  glacier_river:[.3,"p"],river_lake:[.6,"d"],bedrock_gw:[.05,"d"],bedrock_river:[.2,"p"],forest_gw:[.05,"d"],forest_river:[.3,"d"],
  farm_gw:[.05,"d"],farm_river:[.6,"p"],site_gw:[.1,"d"],site_river:[.6,"p"],town_wwtp:[.6,"d"],wwtp_river:[.3,"d"],town_river:[.7,"d"],
  gw_people:[.1,"d"],gw_lake:[.05,"d"],lake_sediment:[.7,"p"],sediment_lake:[.05,"d"],lake_people:[.1,"d"],soil_air:[0,"g"],
  farm_people:[.2,"p"],glacier_air:[0,"g"],lake_air:[0,"g"]},
 Zn:{stack_air:[.4,"p"],air_glacier:[.2,"p"],air_forest:[.3,"p"],air_farm:[.3,"p"],air_lake:[.2,"p"],air_people:[.05,"p"],
  glacier_river:[.3,"p"],river_lake:[.6,"d"],bedrock_gw:[.1,"d"],bedrock_river:[.2,"d"],forest_gw:[.2,"d"],forest_river:[.3,"d"],
  farm_gw:[.15,"d"],farm_river:[.5,"p"],site_gw:[.4,"d"],site_river:[.4,"p"],town_wwtp:[.7,"p"],wwtp_river:[.4,"d"],town_river:[.8,"d"],
  gw_people:[.1,"d"],gw_lake:[.15,"d"],lake_sediment:[.7,"p"],sediment_lake:[.05,"d"],lake_people:[.05,"d"],soil_air:[0,"g"],
  farm_people:[.3,"p"],glacier_air:[0,"g"],lake_air:[0,"g"]},
 Ni:{stack_air:[.3,"p"],air_glacier:[.2,"p"],air_forest:[.2,"p"],air_farm:[.2,"p"],air_lake:[.1,"p"],air_people:[.1,"p"],
  glacier_river:[.5,"p"],river_lake:[.6,"d"],bedrock_gw:[.5,"d"],bedrock_river:[.5,"d"],forest_gw:[.2,"d"],forest_river:[.3,"d"],
  farm_gw:[.15,"d"],farm_river:[.4,"p"],site_gw:[.3,"d"],site_river:[.5,"p"],town_wwtp:[.4,"d"],wwtp_river:[.4,"d"],town_river:[.2,"d"],
  gw_people:[.3,"d"],gw_lake:[.2,"d"],lake_sediment:[.4,"p"],sediment_lake:[.1,"d"],lake_people:[.1,"d"],soil_air:[0,"g"],
  farm_people:[.2,"p"],glacier_air:[0,"g"],lake_air:[0,"g"]},
 Cr:{stack_air:[.3,"p"],air_glacier:[.2,"p"],air_forest:[.2,"p"],air_farm:[.2,"p"],air_lake:[.1,"p"],air_people:[.1,"p"],
  glacier_river:[.5,"p"],river_lake:[.6,"p"],bedrock_gw:[.4,"d"],bedrock_river:[.4,"p"],forest_gw:[.05,"d"],forest_river:[.3,"p"],
  farm_gw:[.05,"d"],farm_river:[.4,"p"],site_gw:[.8,"d"],site_river:[.4,"d"],town_wwtp:[.4,"p"],wwtp_river:[.2,"d"],town_river:[.2,"p"],
  gw_people:[.6,"d"],gw_lake:[.3,"d"],lake_sediment:[.6,"p"],sediment_lake:[.02,"d"],lake_people:[.1,"d"],soil_air:[0,"g"],
  farm_people:[.1,"p"],glacier_air:[0,"g"],lake_air:[0,"g"]}
});
Object.assign(MODS.reducing, {
  Cd:{farm_gw:.5, site_gw:.5, gw_people:.6, sediment_lake:.5, lake_people:.7},
  Cu:{sediment_lake:.5, farm_gw:.7},
  Zn:{sediment_lake:.5, site_gw:.6, gw_people:.7},
  Ni:{sediment_lake:.6},
  Cr:{site_gw:.1, bedrock_gw:.2, gw_people:.15, gw_lake:.2, farm_gw:.3, forest_gw:.3, site_river:.4, wwtp_river:.5}
});
Object.assign(MODS.acid, {
  Cd:{farm_gw:3, forest_gw:3, site_gw:2.5, gw_people:2, farm_people:1.6, bedrock_gw:1.5},
  Cu:{farm_gw:2, forest_gw:2, site_gw:2, gw_people:1.5},
  Zn:{farm_gw:3, forest_gw:3, site_gw:2.5, gw_people:2, farm_people:1.3},
  Ni:{farm_gw:2.5, forest_gw:2.5, bedrock_gw:1.8, gw_people:1.8, site_gw:2},
  Cr:{site_gw:.8, bedrock_gw:.8}
});

/* ================= STATE ================= */
const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const S = {metal:"As", redox:"oxic", ph:"calc", water:"base", playing:!reduceMotion, pinned:null, hover:null};
try{ const m = localStorage.getItem("smp-metal"); if(m && METALS[m]) S.metal = m; }catch(e){}

const NS = "http://www.w3.org/2000/svg";
const $ = s => document.querySelector(s);
const root = document.documentElement;
const scene = $("#scene"), guidesG = $("#guides"), partsG = $("#particles"), panel = $("#panel");

/* trees */
(function(){
  const g = $("#trees"); const ys = x => 118 + (x - 290) * 0.926;
  let html = "";
  for(let x = 372, i = 0; x <= 560; x += 11, i++){
    const h = 16 + ((i * 7) % 9); const cls = i % 2 ? "s-tree2" : "s-tree";
    const yb = ys(x) + 2;
    html += `<path class="${cls}" d="M${x-6},${(ys(x-6)+2).toFixed(1)} L${x},${(yb-h).toFixed(1)} L${x+6},${(ys(x+6)+2).toFixed(1)} Z"/>`;
  }
  g.innerHTML = html;
})();

/* ================= FLOWS ================= */
let flow = []; // {id, el, len, w, phase, from, to, parts:[]}
const pathEls = {};
PATHS.forEach(([id,,,,d])=>{
  const p = document.createElementNS(NS,"path"); p.setAttribute("d", d); p.setAttribute("class","guide"); p.dataset.id = id;
  guidesG.appendChild(p); pathEls[id] = p;
});

function effWeight(id){
  const m = S.metal; let w = (W[m][id]||[0])[0];
  const apply = (o)=>{ if(o && o[id]) w *= o[id]; };
  if(S.redox === "reducing") apply(MODS.reducing[m]);
  if(S.ph === "acid") apply(MODS.acid[m]);
  apply(MODS[S.water].all);
  return Math.min(1.3, w);
}
function speedFor(id, phase){
  let v = phase === "g" ? 62 : phase === "p" ? 36 : 28;
  if(GWPATHS.has(id)) v *= .45;
  if(S.water === "storm" && !GWPATHS.has(id)) v *= 1.6;
  if(S.water === "melt" && (id === "glacier_river" || id === "river_lake")) v *= 1.35;
  return v;
}
function buildFlows(){
  partsG.innerHTML = ""; flow = [];
  PATHS.forEach(([id, from, to, proc])=>{
    const el = pathEls[id]; const len = el.getTotalLength();
    const w = effWeight(id); const phase = (W[S.metal][id]||[0,"d"])[1];
    el.style.strokeWidth = w < .03 ? 0 : (1 + w * 7).toFixed(2);      // wide range, so condition changes are easy to see
    el.style.display = w < .03 ? "none" : "";
    const f = {id, from, to, proc, el, len, w, phase, parts:[]};
    if(w >= .03){
      let n = Math.round(w * len / 30); n = Math.max(1, Math.min(18, n));
      for(let i = 0; i < n; i++){
        let node;
        if(phase === "p"){ node = document.createElementNS(NS,"rect"); node.setAttribute("width","6.5"); node.setAttribute("height","6.5"); node.setAttribute("class","pt pt-p"); }
        else { node = document.createElementNS(NS,"circle"); node.setAttribute("r", phase === "g" ? "3.9" : "3.6"); node.setAttribute("class","pt " + (phase === "g" ? "pt-g" : "pt-d")); }
        partsG.appendChild(node);
        f.parts.push({node, s:(i + Math.random() * .6) / n});
      }
    }
    flow.push(f);
  });
  placeAll(0);
  highlight();
}
function placeAll(dt){
  for(const f of flow){
    if(!f.parts.length) continue;
    const v = speedFor(f.id, f.phase) / f.len;
    for(const p of f.parts){
      p.s += v * dt; if(p.s > 1) p.s -= 1;
      const pt = f.el.getPointAtLength(p.s * f.len);
      const a = Math.min(1, p.s * 7, (1 - p.s) * 7);
      if(p.node.tagName === "rect"){ p.node.setAttribute("x", (pt.x - 3.25).toFixed(1)); p.node.setAttribute("y", (pt.y - 3.25).toFixed(1)); }
      else { p.node.setAttribute("cx", pt.x.toFixed(1)); p.node.setAttribute("cy", pt.y.toFixed(1)); }
      p.node.style.fillOpacity = p.node.style.strokeOpacity = a.toFixed(2);
    }
  }
}
let last = 0;
function tick(t){
  const dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
  if(S.playing) placeAll(dt);
  requestAnimationFrame(tick);
}

function activeId(){ return S.hover || S.pinned; }
function highlight(){
  const id = activeId();
  document.querySelectorAll(".hit").forEach(h => h.classList.toggle("active", h.dataset.c === id));
  partsG.classList.toggle("dimmed", !!id);
  for(const f of flow){
    const on = !id || f.from === id || f.to === id;
    f.el.classList.toggle("dim", !on);
    f.parts.forEach(p => p.node.classList.toggle("on", !!id && on));
  }
}

/* ================= PANEL ================= */
const esc = s => String(s).replace(/[&<>]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const SEV = {low:"Low", med:"Medium", high:"High"};
const PHASE = {d:"dissolved", p:"particle-bound", g:"gas"};
const SCN = {reducing:"Reducing", acidic:"Acidic", melt:"Snowmelt", storm:"Storm"};

function activeScen(){ const a = []; if(S.redox === "reducing") a.push("reducing"); if(S.ph === "acid") a.push("acidic"); if(S.water !== "base") a.push(S.water); return a; }
function scenText(){
  const p = [S.redox === "reducing" ? "reducing" : "oxic", S.ph === "acid" ? "acidic" : "calcareous", {base:"base flow", melt:"snowmelt", storm:"storm"}[S.water]];
  return p.join(" · ");
}

function renderOverview(){
  if(S.adv && RES) return renderAdvOverview();
  const M = METALS[S.metal];
  panel.innerHTML = `
    <div class="p-bar"><span class="p-zone">Metal profile · ${esc(scenText())}</span></div>
    <h2><span class="sym">${S.metal}</span> ${esc(M.name)}</h2>
    <p class="sig">${esc(M.sig)}</p>
    <section><h3>Forms in nature</h3><ul class="forms">${M.forms.map(f=>`<li><span class="f">${esc(f)}</span></li>`).join("")}</ul></section>
    <section><h3>Main sources in Switzerland</h3><ul class="plain">${M.sources.map(s=>`<li>${esc(s)}</li>`).join("")}</ul></section>
    <section><h3>Threat to people</h3><p class="risk"><span class="sev sev-${M.health[0]}">${SEV[M.health[0]]}</span>${esc(M.health[1])}</p></section>
    <section><h3>Best control lever</h3><p class="risk">${esc(M.lever)}</p></section>
    <section><h3>Explore a compartment</h3><div class="chips">${ORDER.map(id=>`<button class="chip" data-go="${id}">${esc(C[id].name)}</button>`).join("")}</div></section>`;
}

function renderComp(id){
  const c = C[id], d = c[S.metal], M = METALS[S.metal];
  const zone = d.zone || c.zone;
  const sc = activeScen().filter(k => d.sc && d.sc[k]);
  let mob = c.base[S.metal]; sc.forEach(k => mob += d.sc[k][0]); mob = Math.max(1, Math.min(5, mob));
  const mobTxt = ["", "Very low", "Low", "Moderate", "High", "Very high"][mob];
  const outs = flow.filter(f => f.from === id && f.w >= .03).sort((a,b)=>b.w - a.w);
  const ins = flow.filter(f => f.to === id && f.w >= .03).sort((a,b)=>b.w - a.w);
  const pinned = S.pinned === id;
  panel.innerHTML = `
    <div class="p-bar"><button class="p-back" data-back="1">← ${S.adv ? "Run summary" : esc(M.name) + " profile"}</button><span class="p-state">${pinned ? "Pinned" : "Preview · click to pin"}</span></div>
    <div><p class="p-zone">${esc(zone)}</p><h2>${esc(c.name)} <span class="sym">· ${S.metal}</span></h2></div>
    ${id === "people" ? "" : `<div class="mob">Mobility here <span class="bars" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i class="${i<=mob?"on":""}"></i>`).join("")}</span><b>${mobTxt}</b></div>`}
    ${S.adv ? advBlock(id) : ""}
    <section><h3>Forms you will find</h3><ul class="forms">${d.forms.map(([f,n])=>`<li><span class="f">${esc(f)}</span>${n?`<span class="fn">${esc(n)}</span>`:""}</li>`).join("")}</ul></section>
    <section><h3>What happens here</h3><p class="risk">${esc(d.what)}</p></section>
    ${sc.length ? `<div class="scen"><strong>In this scenario</strong>${sc.map(k=>`<span><b>${SCN[k]}:</b> ${esc(d.sc[k][1])}</span>`).join("")}</div>` : ""}
    ${outs.length ? `<section><h3>Moves on to</h3><div class="chips">${outs.map(f=>`<button class="chip" data-go="${f.to}">→ ${esc(C[f.to].name)}<small>${esc(f.proc)} · ${PHASE[f.phase]}</small></button>`).join("")}</div></section>` : ""}
    ${ins.length ? `<section><h3>Arrives from</h3><div class="chips">${ins.map(f=>`<button class="chip" data-go="${f.from}">${esc(C[f.from].name)}<small>${esc(f.proc)}</small></button>`).join("")}</div></section>` : ""}
    <section><h3>Threat to people</h3><p class="risk"><span class="sev sev-${d.risk[0]}">${SEV[d.risk[0]]}</span>${esc(d.risk[1])}</p></section>
    <section><h3>Where and how to trap it</h3><ul class="trap">${d.trap.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></section>
    ${d.swiss ? `<div class="swiss"><span class="flag" aria-label="Switzerland"></span><span>${esc(d.swiss)}</span></div>` : ""}
    <section><h3>Model inputs that matter here</h3><div class="tags">${d.inputs.map(t=>`<span>${esc(t)}</span>`).join("")}</div></section>`;
}

let shownId;
function render(){
  const id = activeId();
  if(id) renderComp(id); else renderOverview();
  if(id !== shownId){ panel.scrollTop = 0; shownId = id; }
}

/* ================= EVENTS ================= */
panel.addEventListener("click", e=>{
  const go = e.target.closest("[data-go]"); if(go){ S.pinned = go.dataset.go; S.hover = null; highlight(); render(); return; }
  if(e.target.closest("[data-back]")){ S.pinned = null; S.hover = null; highlight(); render(); }
});
/* Hover intent: the outline follows the pointer at once, but the panel text only
   changes after the pointer settles (90 ms), and leaving a compartment waits 160 ms,
   so crossing a boundary or a small gap does not flash the panel back and forth. */
let hoverT = 0;
function hoverTo(id){
  clearTimeout(hoverT);
  if(id){ S.hover = id; highlight(); hoverT = setTimeout(render, 90); }
  else hoverT = setTimeout(() => { S.hover = null; highlight(); render(); }, 160);
}
document.querySelectorAll(".hit").forEach(h=>{
  const id = h.dataset.c;
  h.setAttribute("tabindex","0"); h.setAttribute("role","button"); h.setAttribute("aria-label", C[id].name);
  h.addEventListener("pointerenter", e=>{ if(e.pointerType === "touch") return; hoverTo(id); });
  h.addEventListener("pointerleave", e=>{ if(e.pointerType === "touch") return; if(S.hover === id) hoverTo(null); });
  h.addEventListener("click", ()=>{ clearTimeout(hoverT); S.pinned = (S.pinned === id && !S.hover) ? null : id; S.hover = null; highlight(); render(); });
  h.addEventListener("focus", ()=>{ S.hover = id; highlight(); render(); });
  h.addEventListener("blur", ()=>{ if(S.hover === id){ S.hover = null; highlight(); render(); } });
  h.addEventListener("keydown", e=>{ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); S.pinned = id; S.hover = null; highlight(); render(); } });
});

const chgG = $("#chgLabels"); let chgTimer = 0;
function setMetal(m){
  clearChanges();
  S.metal = m; root.setAttribute("data-metal", m);
  $("#metalSel").value = m; $("#metalSym").textContent = m;
  $("#siteLbl").textContent = METALS[m].site;
  C.site.zone = C.site[m].zone;
  try{ localStorage.setItem("smp-metal", m); }catch(e){}
  if(S.adv){ advMetalChanged(); runAdv(); }
  buildFlows(); render(); drawScene();
}
$("#metalSel").addEventListener("change", e => setMetal(e.target.value));
/* after a condition switch, mark the flows that changed: red thicker, green thinner, with the factor */
const SCN_LBL = {redox:{oxic:"Oxic", reducing:"Reducing"}, ph:{calc:"Calcareous 7–8", acid:"Acidic 4–5"}, water:{base:"Base flow", melt:"Snowmelt", storm:"Storm"}};
function weightsNow(){ const o = {}; PATHS.forEach(([id]) => { o[id] = effWeight(id); }); return o; }
function clearChanges(){ clearTimeout(chgTimer); chgG.innerHTML = ""; chgG.classList.remove("fade"); flow.forEach(f => f.el.classList.remove("chg-up", "chg-down")); $("#chgLive").textContent = ""; }
function showChanges(prev, title){
  clearTimeout(chgTimer); chgG.classList.remove("fade"); chgG.innerHTML = "";
  flow.forEach(f => f.el.classList.remove("chg-up", "chg-down"));
  const ch = [];
  for(const f of flow){
    const a = prev[f.id] || 0, b = f.w;
    if(a < .03 && b < .03) continue;
    const r = a < .03 ? Infinity : b / a;
    if(r >= 1.2 || r <= 1 / 1.2) ch.push({f, a, b, r, up:b > a});
  }
  const fac = c => c.b < .03 ? "stops" : c.a < .03 ? "new" : c.up ? "×" + fmt(c.r) : "÷" + fmt(1 / c.r);
  ch.forEach(c => {
    if(c.b < .03) return;
    c.f.el.classList.add(c.up ? "chg-up" : "chg-down");
    const pt = c.f.el.getPointAtLength(c.f.len * 0.55), t = document.createElementNS(NS, "text");
    t.setAttribute("x", (pt.x + 8).toFixed(1)); t.setAttribute("y", (pt.y - 6).toFixed(1)); t.setAttribute("class", "chg-lbl" + (c.up ? "" : " down")); t.textContent = fac(c);
    chgG.appendChild(t);
  });
  ch.sort((x, y) => Math.abs(Math.log(Math.max(1e-3, y.r === Infinity ? 1e3 : y.r))) - Math.abs(Math.log(Math.max(1e-3, x.r === Infinity ? 1e3 : x.r))));
  const lines = ch.slice(0, 3).map(c => ({txt:`${C[c.f.from].name} → ${C[c.f.to].name} (${c.f.proc})`, fac:fac(c), up:c.up}));
  const head = ch.length ? `${title}: ${ch.length} flow${ch.length > 1 ? "s" : ""} of ${METALS[S.metal].name.toLowerCase()} changed` : `${title}: no visible change for ${METALS[S.metal].name.toLowerCase()}`;
  const g = document.createElementNS(NS, "g"); g.setAttribute("class", "chg-note"); g.setAttribute("transform", "translate(300,556)");
  const h = 30 + lines.length * 20;
  g.innerHTML = `<rect x="0" y="0" width="600" height="${h}" rx="4"/><text class="t" x="12" y="21">${esc(head)}</text>` + lines.map((l, i) => `<text x="12" y="${42 + i * 20}"><tspan class="${l.up ? "up" : "down"}">${esc(l.fac)}</tspan> ${esc(l.txt)}</text>`).join("");
  chgG.appendChild(g);
  $("#chgLive").textContent = head + (lines.length ? ". " + lines.map(l => `${l.txt} ${l.fac}`).join("; ") : "");
  chgTimer = setTimeout(() => { chgG.classList.add("fade"); flow.forEach(f => f.el.classList.remove("chg-up", "chg-down")); chgTimer = setTimeout(() => { chgG.innerHTML = ""; chgG.classList.remove("fade"); }, 700); }, 9000);
}
document.querySelectorAll(".seg[data-key]").forEach(seg=>{
  seg.addEventListener("click", e=>{
    const b = e.target.closest("button"); if(!b) return;
    if(S[seg.dataset.key] === b.dataset.v) return;
    const prev = S.adv ? null : weightsNow();
    S[seg.dataset.key] = b.dataset.v;
    seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-checked", String(x === b)));
    scene.classList.toggle("scene-storm", S.water === "storm");
    scene.classList.toggle("scene-melt", S.water === "melt");
    if(S.adv) runAdv();
    buildFlows(); render(); drawScene();
    if(prev) showChanges(prev, SCN_LBL[seg.dataset.key][b.dataset.v]);
  });
});

/* theme switch */
const themeSeg = $("#themeSeg");
function effTheme(){
  const t = root.getAttribute("data-theme");
  if(t === "dark" || t === "light") return t;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function paintTheme(){ const t = effTheme(); themeSeg.querySelectorAll("button").forEach(b => b.setAttribute("aria-checked", String(b.dataset.theme === t))); }
themeSeg.addEventListener("click", e=>{
  const b = e.target.closest("button"); if(!b) return;
  root.setAttribute("data-theme", b.dataset.theme);
  try{ localStorage.setItem("smp-theme", b.dataset.theme); }catch(_){}
  paintTheme();
});
try{ const t = localStorage.getItem("smp-theme"); if(t === "dark" || t === "light") root.setAttribute("data-theme", t); }catch(_){}
if(window.matchMedia){ try{ window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paintTheme); }catch(_){} }
new MutationObserver(paintTheme).observe(root, {attributes:true, attributeFilter:["data-theme"]});
paintTheme();
function setPlay(on){
  S.playing = on; $("#playBtn").setAttribute("aria-pressed", String(!on));
  $("#playIcon").textContent = on ? "❚❚" : "▶"; $("#playTxt").textContent = on ? "Pause" : "Play";
}
$("#playBtn").addEventListener("click", ()=> setPlay(!S.playing));

/* ================= REFERENCE CONTENT ================= */
const INPUTS = [
 ["Release (source term)", [
  ["Metal and chemical form","PbO vs metallic Pb, Hg⁰ vs HgCl₂, As₂O₃ vs arsenate: sets solubility, volatility and toxicity from the first step.","User, permits, SwissPRTR"],
  ["Physical state and particle size","Gas, PM2.5, PM10, coarse dust, dissolved, solid waste: controls travel distance and deposition.","User, emission measurements"],
  ["Mass or flux, and time pattern","Single pulse or continuous release, start and end: needed for the mass balance and for dynamic runs.","User"],
  ["Release point","Coordinates in LV95, height or depth, stack exit velocity and temperature.","swisstopo, user"],
  ["Co-released substances","Sb at shooting ranges, sulfate, chloride, DOC, phosphate: they change speciation and mobility.","User, site investigation"]]],
 ["Location and landscape", [
  ["Coordinates and elevation","EPSG:2056 (LV95); elevation drives temperature, snow cover and runoff.","swissALTI3D"],
  ["Catchment and flow network","Where water from the site ends up: river reach, lake, aquifer.","FOEN catchment subdivision, hydrological data"],
  ["Land use","Gardens, playgrounds, cropland, forest and wetland change both fate and exposure.","FSO land-use statistics"],
  ["Glaciers and reservoirs","Melt timing, sediment trapping, reservoir flushing.","GLAMOS, swissTLM3D"],
  ["Receptors","Drinking-water wells and protection zones, playgrounds, fisheries.","Cantonal geoportals"]]],
 ["Soil", [
  ["pH (CaCl₂)","Pb mobility rises below about pH 5; arsenate desorbs above about pH 8.","NABO, cantonal soil surveys"],
  ["Organic carbon and DOC","Binds Hg and Pb; mercury moves with DOC.","Soil surveys"],
  ["Fe, Mn and Al oxides","The main arsenic sink and an important Pb sink (oxalate or dithionite extraction).","Site sampling"],
  ["Texture, clay, CEC, carbonate","Sorption capacity and buffering.","Soil maps, sampling"],
  ["Water regime and drainage","Waterlogging releases As and enables Hg methylation.","Soil maps (hydromorphy)"],
  ["Phosphate status","Locks Pb as pyromorphite but displaces arsenate.","Agricultural soil tests"],
  ["Background concentrations","Separates the new release from what is already there.","NABO, cantonal data"]]],
 ["Water and aquifer", [
  ["Aquifer type and hydraulics","Gravel, karst or fractured rock; depth to water table, hydraulic conductivity, gradient.","Hydrogeological maps (swisstopo), cantonal data"],
  ["Redox indicators","O₂, NO₃⁻, Fe²⁺, Mn²⁺, SO₄²⁻ and H₂S decide between As(V) and As(III), and whether Hg can be methylated.","NAQUA"],
  ["Major chemistry","pH, alkalinity, Ca and Mg, DOC, Cl⁻, suspended sediment.","NAQUA, NADUF"],
  ["Lake properties","Depth, stratification, bottom-water O₂, residence time.","Cantonal lake monitoring"],
  ["River discharge and sediment load","Floods move most particle-bound Pb and Hg.","FOEN hydrological data"]]],
 ["Weather and climate", [
  ["Precipitation","Amount and intensity drive wet deposition, leaching and erosion.","MeteoSwiss open data"],
  ["Temperature, snow cover, melt timing","Controls snowmelt pulses and Hg re-emission.","MeteoSwiss open data"],
  ["Wind speed and direction","Plume direction and dispersion from stacks.","MeteoSwiss stations"],
  ["Future climate","Wetter winters, drier summers and glacier loss change pathways.","CH2025 climate scenarios"]]],
 ["Scenario and time", [
  ["Steady state or dynamic","Metals do not degrade: horizons of years to decades are normal.","User"],
  ["Event scenarios","Snowmelt peak, flood, drought, lake anoxia, liming or acidification, land-use change.","User"]]],
 ["Exposure and endpoints", [
  ["Pathways to include","Drinking water, fish, crops, soil and dust ingestion, inhalation.","User"],
  ["Population","Children, pregnant women, anglers, workers.","User, census"],
  ["Benchmarks","TBDV, AltlV, VBBo, LRV (see reference values).","fedlex.admin.ch"]]],
 ["Uncertainty and trapping options", [
  ["Parameter ranges","Distributions for Kd, rates and inputs; Monte Carlo runs and sensitivity.","Literature, site data"],
  ["Candidate measures","Where to trap, with which method, expected removal efficiency and cost.","User, case studies"]]]
];
$("#inputGroups").innerHTML = INPUTS.map(([g, rows], i)=>`
  <div class="group"><h3><span class="n">${String(i+1).padStart(2,"0")}</span>${esc(g)}</h3>
  <div class="rows">${rows.map(([b,s,em])=>`<div class="row"><b>${esc(b)}</b><span>${esc(s)}</span><em>${esc(em)}</em></div>`).join("")}</div></div>`).join("");

/* one group at a time */
(function(){
  const box = $("#inputGroups"), tabs = $("#carTabs"), n = INPUTS.length; let gi = 0;
  tabs.innerHTML = INPUTS.map(([g], j)=>`<button data-i="${j}">${esc(g)}</button>`).join("");
  function show(i){
    gi = (i + n) % n;
    box.querySelectorAll(".group").forEach((g, j) => { g.hidden = j !== gi; });
    tabs.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-current", String(j === gi)));
    $("#carCount").textContent = `${gi + 1} / ${n}`;
    $("#carNextName").textContent = INPUTS[(gi + 1) % n][0];
    $("#carSide").setAttribute("aria-label", "Next group: " + INPUTS[(gi + 1) % n][0]);
    const cur = tabs.children[gi]; if(cur && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = cur.offsetLeft - tabs.offsetLeft - 8;
  }
  tabs.addEventListener("click", e => { const b = e.target.closest("[data-i]"); if(b) show(+b.dataset.i); });
  $("#carPrev").addEventListener("click", () => show(gi - 1));
  $("#carNext").addEventListener("click", () => show(gi + 1));
  $("#carSide").addEventListener("click", () => show(gi + 1));
  $("#inputCar").addEventListener("keydown", e => { if(e.key === "ArrowRight"){ e.preventDefault(); show(gi + 1); } else if(e.key === "ArrowLeft"){ e.preventDefault(); show(gi - 1); } });
  let x0 = null;
  box.addEventListener("pointerdown", e => { x0 = e.clientX; });
  box.addEventListener("pointerup", e => { if(x0 == null) return; const dx = e.clientX - x0; x0 = null; if(Math.abs(dx) > 50) show(gi + (dx < 0 ? 1 : -1)); });
  show(0);
})();

const DATA = [
 ["MeteoSwiss open data","Station measurements, climate data, radar and forecasts, free since May 2025. Downloadable as files; an API for single queries is planned, not before end of 2026.","Weather inputs","https://opendatadocs.meteoswiss.ch"],
 ["CH2025 climate scenarios","Daily scenarios per station and on a grid.","Future-climate runs","https://opendata.swiss/en/dataset/klimaszenarien-ch2025-gitter-daily-gridded"],
 ["swisstopo geodata","swissALTI3D elevation, swissTLM3D (glaciers, waters, buildings), GeoCover geology, hydrogeological maps.","Landscape, geology","https://www.swisstopo.admin.ch"],
 ["FOEN hydrological data","Discharge, water levels and temperature of rivers and lakes.","Rivers and lakes","https://www.hydrodaten.admin.ch"],
 ["NAQUA groundwater monitoring","Groundwater quality including trace elements (2018 pilot: about 550 sites, 20+ elements).","Aquifer chemistry","https://www.bafu.admin.ch/de/spurenelemente-im-grundwasser"],
 ["NADUF river monitoring","Long-term river chemistry and loads, published by Eawag.","River chemistry","https://opendata.eawag.ch/group/about/naduf-national-long-term-surveillance-of-swiss-rivers"],
 ["NABO soil monitoring","Topsoil Cd, Zn, Cu, Hg, Pb, Ni, Cr, Co at over 100 sites, 1985–2019. No arsenic.","Soil background","https://www.bafu.admin.ch/de/visualisierung-der-schwermetallbelastung-des-bodens"],
 ["SwissPRTR","Facility releases of pollutants to air, water and soil above reporting thresholds.","Source terms","https://www.Bafu.admin.ch/dam/bafu/de/dokumente/chemikalien/fachinfo-daten/haeufige_fragen_zuswissprtr.pdf.download.pdf/haeufige_fragen_zuswissprtr.pdf"],
 ["Contaminated-site registers","Cantonal registers (Kataster der belasteten Standorte); federal ones for military, airports and public transport.","Known hotspots","https://www.bafu.admin.ch/de/schiessanlagen"],
 ["GLAMOS","Glacier mass balance, length and volume change.","Glacier melt","https://www.glamos.ch"],
 ["FSO land-use statistics","Land use and land cover in a 100 m grid.","Land use","https://www.bfs.admin.ch"],
 ["Soil maps","National soil mapping is patchy; start from cantonal soil maps and the Competence Centre for Soils (KOBO).","Soil properties","https://ccsols.ch"]
];
$("#dataGrid").innerHTML = DATA.map(([h,p,f,u])=>`<div class="ds"><span class="for">${esc(f)}</span><h3><a href="${u}" target="_blank" rel="noopener">${esc(h)}</a></h3><p>${esc(p)}</p></div>`).join("");

/* ================= ADVANCED MODE ================= */
const YEAR_S = 31557600;
const MLIST = ["As", "Hg", "Pb", "Cd", "Cu", "Zn", "Ni", "Cr"];
const GLACIER_M = new Set(["As", "Hg", "Pb"]);     // ice-core values exist only for these
// Kd on suspended matter, L/kg (Allison & Allison 2005 medians; Cr: Cr(III), chromate Cr(VI) below)
const KDSS = {As:Math.pow(10,4.0), Pb:Math.pow(10,5.7), Hg:Math.pow(10,5.3), Cd:Math.pow(10,5.0), Cu:Math.pow(10,4.7), Zn:Math.pow(10,5.1), Ni:Math.pow(10,4.3), Cr:Math.pow(10,5.1)};
const kdSSOf = (m, sp) => m === "Cr" && sp === "VI" ? Math.pow(10, 4.2) : KDSS[m];
const KDRANGE = {As:"2–20,000", Pb:"10–100,000", Hg:"160–630,000", Cd:"1–100,000", Cu:"1–4,000", Zn:"0.1–100,000", Ni:"10–6,300", Cr:"Cr(III) 10–50,000, Cr(VI) 0.2–2,000"};
// Swiss values. TBDV as amended on 19 June 2026 (Pb 5 µg/L to be met by 1 February 2036; Cr total 20 µg/L, Cr(VI) value deleted); AltlV as of 1 December 2025; VBBo Annex 1; GSchV Annex 2; LRV Annex 7
const LIM = {
  tbdv:{As:10, Hg:1, Pb:5, Cd:3, Cu:1000, Zn:5000, Ni:20, Cr:20},
  altl1:{As:10, Hg:1, Pb:50, Cd:5, Cu:1500, Zn:5000, Ni:700, Cr:20},          // Cr: value for Cr(VI); none for Cr(III)
  gschv:{Hg:0.01, Pb:1, Cd:0.05, Cu:2, Zn:5, Ni:5, Cr:2},
  guide:{Hg:0.5, Pb:50, Cd:0.8, Cu:40, Zn:150, Ni:50, Cr:50},
  trigger:{Pb:200, Cd:2, Cu:150},                                               // agriculture: food and fodder crops (Cu: fodder only)
  triggerFood:{Pb:200, Cd:2},                                                   // gardens: food crops
  remGarden:{As:50, Hg:2, Pb:300, Cd:20, Cu:1000, Zn:2000, Ni:1000, Cr:100},     // Cr: value for Cr(VI)
  remAgri:{Pb:2000, Cd:30, Cu:1000, Zn:2000},
  lrvDep:{Pb:100, Cd:2, Zn:400}
};
const trigOf = (m, land) => land === "agri" ? LIM.trigger[m] : land === "garden" ? LIM.triggerFood[m] : null;
const FORMS = {
  As:[
    {id:"asV", label:"Arsenate As(V), dissolved or salt", fr:100, sp:"V"},
    {id:"asIII", label:"Arsenite As(III)", fr:100, sp:"III"},
    {id:"as2o3", label:"As₂O₃ dust (oxidises to As(V) in soil)", fr:100, sp:"V"},
    {id:"aspy", label:"Arsenopyrite or sulfide tailings", fr:5, sp:"V", site:true},
    {id:"cca", label:"CCA-treated wood or its ash", fr:50, sp:"V"}],
  Hg:[
    {id:"hg2", label:"Hg(II) salt, e.g. HgCl₂", fr:100},
    {id:"hgsed", label:"Hg-rich canal or river sediment", fr:50},
    {id:"hg0", label:"Elemental Hg⁰ (liquid or vapour)", fr:20},
    {id:"hgs", label:"Cinnabar HgS", fr:1}],
  Pb:[
    {id:"pb2", label:"Pb²⁺ salt or dissolved Pb", fr:100},
    {id:"pbo", label:"PbO and other Pb dust", fr:60},
    {id:"pbm", label:"Metallic Pb (ammunition)", fr:10, site:true},
    {id:"pbash", label:"Pb in fly ash", fr:30},
    {id:"pbs", label:"Galena PbS", fr:2}],
  Cd:[
    {id:"cd2", label:"Cd²⁺ salt or dissolved Cd", fr:100},
    {id:"cdfert", label:"Cd in mineral phosphate fertiliser", fr:80},
    {id:"cdash", label:"Cd in incineration fly ash or filter ash", fr:50},
    {id:"cdsulf", label:"Cd in sphalerite or other sulfide ore", fr:5, site:true}],
  Cu:[
    {id:"cu2", label:"Cu²⁺ salt or dissolved Cu (roof runoff)", fr:100},
    {id:"cufung", label:"Copper fungicide (Bordeaux mixture, Cu hydroxide)", fr:80},
    {id:"cuman", label:"Cu in manure or slurry", fr:60},
    {id:"cuwear", label:"Brake or contact-wire wear dust", fr:30},
    {id:"cusulf", label:"Chalcopyrite or other Cu sulfide", fr:2, site:true}],
  Zn:[
    {id:"zn2", label:"Zn²⁺ salt or dissolved Zn (roof runoff)", fr:100},
    {id:"znman", label:"Zn in manure or slurry", fr:60},
    {id:"zntyre", label:"Tyre-wear particles", fr:20},
    {id:"znash", label:"Zn in incineration fly ash", fr:50},
    {id:"znsulf", label:"Sphalerite ZnS", fr:2, site:true}],
  Ni:[
    {id:"ni2", label:"Ni²⁺ salt or dissolved Ni (plating)", fr:100},
    {id:"niash", label:"Ni in fly ash or oil-combustion dust", fr:30},
    {id:"nimet", label:"Metallic Ni or stainless-steel dust", fr:5},
    {id:"nigeo", label:"Serpentinite soil or rock (natural)", fr:3, site:true}],
  Cr:[
    {id:"cr6", label:"Chromate Cr(VI), dissolved or salt", fr:100, sp:"VI"},
    {id:"crore", label:"Chromite ore processing residue (Cr(VI)-rich)", fr:30, sp:"VI", site:true},
    {id:"cr3", label:"Cr(III) salt, e.g. tannery waste", fr:100, sp:"III"},
    {id:"crslag", label:"Cr(III) in steel slag", fr:5, sp:"III"},
    {id:"crgeo", label:"Serpentinite or chromite (natural Cr(III))", fr:2, sp:"III", site:true}]
};
const PRESETS = {
  visp:{label:"Visp, Rhone valley (VS)", note:"Visp: dry inner-Alpine valley floor, calcareous Rhone alluvium over a shallow gravel aquifer.",
    v:{precip:600, infil:25, pH:7.5, oc:2, fe:3, pstat:"normal", drain:"well", rhob:1.35, theta:0.25, soilBase:80, bg:{As:10,Hg:0.1,Pb:25,Cd:0.2,Cu:25,Zn:60,Ni:30,Cr:35},
       aq:"porous", wt:2, K:1e-3, grad:0.002, thick:30, ne:0.2, gwpH:7.6, redox:"suboxic", aqFe:0.5, aqOC:0.1, bgGw:{As:1,Hg:0.01,Pb:0.5,Cd:0.01,Cu:0.5,Zn:1,Ni:0.5,Cr:0.3},
       Q:40, ssc:100, bgRiv:{As:1,Hg:0.002,Pb:0.1,Cd:0.01,Cu:1,Zn:2,Ni:0.5,Cr:0.3}, lakeO2:"oxic", doc:1.5, lpH:8, so4:"mod", wet:"none", lakeZ:153, lakeTau:11.4, troph:"meso", elev:650, pm10:11.6, pm25:6.7, terrain:"valley", valleyAz:75}},
  plateau:{label:"Swiss Plateau gravel plain", note:"Swiss Plateau: neutral to slightly acidic arable soils over a productive gravel aquifer; lakes with seasonal bottom-water anoxia.",
    v:{precip:1100, infil:40, pH:6.5, oc:2, fe:4, pstat:"normal", drain:"well", rhob:1.3, theta:0.3, soilBase:100, bg:{As:8,Hg:0.1,Pb:30,Cd:0.25,Cu:20,Zn:64,Ni:27,Cr:30},
       aq:"porous", wt:8, K:2e-3, grad:0.003, thick:15, ne:0.2, gwpH:7.4, redox:"oxic", aqFe:0.5, aqOC:0.1, bgGw:{As:0.5,Hg:0.005,Pb:0.3,Cd:0.01,Cu:0.5,Zn:1,Ni:0.5,Cr:0.3},
       Q:10, ssc:20, bgRiv:{As:0.8,Hg:0.002,Pb:0.2,Cd:0.01,Cu:1,Zn:2,Ni:0.5,Cr:0.2}, lakeO2:"seasonal", doc:3, lpH:8.2, so4:"mod", wet:"some", lakeZ:49, lakeTau:1.2, troph:"meso", elev:510, pm10:10.1, pm25:7.5, terrain:"open"}},
  jura:{label:"Jura karst", note:"Jura: clay- and humus-rich soils over karst limestone; thick unsaturated zone but fast conduit flow.",
    v:{precip:1450, infil:60, pH:6.8, oc:4, fe:6, pstat:"normal", drain:"well", rhob:1.1, theta:0.35, soilBase:50, bg:{As:12,Hg:0.15,Pb:40,Cd:0.6,Cu:20,Zn:90,Ni:40,Cr:45},
       aq:"karst", wt:30, K:5e-3, grad:0.01, thick:30, ne:0.02, gwpH:7.4, redox:"oxic", aqFe:0.2, aqOC:0.05, bgGw:{As:0.3,Hg:0.005,Pb:0.5,Cd:0.03,Cu:0.3,Zn:1,Ni:0.3,Cr:0.2},
       Q:5, ssc:10, bgRiv:{As:0.5,Hg:0.002,Pb:0.3,Cd:0.01,Cu:0.8,Zn:2,Ni:0.4,Cr:0.2}, lakeO2:"oxic", doc:3, lpH:8, so4:"low", wet:"some", lakeZ:64, lakeTau:8.2, troph:"oligo", elev:1030, pm10:11.9, pm25:7.5, terrain:"open"}},
  ticino:{label:"Ticino crystalline valley", note:"Ticino: acidic soils on gneiss with naturally high As, a fractured-rock aquifer and a deep lake with permanent bottom-water anoxia, as in the northern basin of Lake Lugano.",
    v:{precip:1560, infil:40, pH:5.0, oc:4, fe:6, pstat:"normal", drain:"well", rhob:1.1, theta:0.3, soilBase:80, bg:{As:25,Hg:0.1,Pb:35,Cd:0.2,Cu:25,Zn:70,Ni:20,Cr:30},
       aq:"fractured", wt:5, K:1e-6, grad:0.05, thick:20, ne:0.01, gwpH:6.8, redox:"oxic", aqFe:1, aqOC:0.05, bgGw:{As:3,Hg:0.005,Pb:0.2,Cd:0.02,Cu:0.5,Zn:3,Ni:0.5,Cr:0.2},
       Q:15, ssc:30, bgRiv:{As:2,Hg:0.002,Pb:0.1,Cd:0.01,Cu:1,Zn:2,Ni:0.5,Cr:0.2}, lakeO2:"perm", doc:2, lpH:7.8, so4:"low", wet:"none", lakeZ:171, lakeTau:11.9, troph:"eu", elev:650, pm10:9.7, pm25:7.6, terrain:"open"}}
};
const BASE = {preset:"plateau", medium:"soil", form:"", pattern:"continuous", amount:10, duration:20, horizon:100, reactive:100,
  area:1000, footprint:10, fdep:"", gwWidth:50, gwThick:5, wellDist:200, depthMix:20, bgReactive:20, loss:0,
  soilBase:100, pHsub:"", ocSub:"", kdSubM:"", thetaV:"", depTex:"", clayTh:0, aqTex:"", dispF:10, microbes:"off", docX:10, crK:0.03,
  sRed:3, collOn:"on", collC:"", collK:2, lakeZ:50, lakeSSC:2, vSet:2,
  spThick:3, spS:5, spCarb:5, spSulf:50, spOx:2, spRock:{As:30, Hg:0.1, Pb:30, Cd:0.3, Cu:40, Zn:80, Ni:50, Cr:60},
  wType:"ash", wThick:5, wConc:{As:20, Hg:0.5, Pb:1500, Cd:5, Cu:3000, Zn:4000, Ni:150, Cr:500}, wReact:30, wElu:{As:"", Hg:"", Pb:"", Cd:"", Cu:"", Zn:"", Ni:"", Cr:""}, wCarb:0.5, wAlk:"", wOC:"", wLiner:"none", clSeep:"",
  rgArea:9.4, rgYield:{Ni:85, Zn:230, Cu:30, As:0, Hg:0, Pb:0, Cd:0, Cr:0},
  kdSoil:"", kdAq:"", kdSS:"", land:"garden", drink:"yes", bw:10, ir:0.25, rba:100, fish:"none", siteName:"",
  eros:"", sdr:10, er:1.5, sbShare:3, sbMobile:12, kdSb:20,
  rivDist:500, fastShare:0, trapEff:90, floodEros:10, floodSdr:30, floodPlain:10, budT:1, flood:"none",
  srcE:"", srcN:"", gwDir:"", slope:"", mapLim:"tbdv", season:"year", hgEvas:10,
  rlOn:"off", satDays:"", o2In:8, no3In:15, so4In:30, docIn:1, orgType:"none", orgHc:0, orgCod:0, docSrc:0, aqMn:0.2,
  wcT:"", wcCa:"", wcMg:"", wcNa:"", wcK:"", wcCl:"", wcAlk:"", wcFe:"", wcMn:"", wcH2S:"", wcEh:"",
  stackH:30, windU:2.5, windFrom:"", windShare:40, stabMode:"clim", metClim:null, terrain:"open", valleyAz:75, valleyW:2000, valleyH:500, valleyUp:50, exitV:"", stackD:"", gasT:"", heatQ:"", pGas0:"", pRgm:"", pFine:"", pCoarse:"", pLarge:"", forestShare:"", sealedShare:"", drainSys:"urban", resusp:"",
  snowDays:"", snowReem:50, snowRun:30, hgSoilF:10, bgDep:{As:"", Hg:"", Pb:"", Cd:"", Cu:"", Zn:"", Ni:"", Cr:""}, bgAir:{As:"", Hg:"", Pb:"", Cd:"", Cu:"", Zn:"", Ni:"", Cr:""},
  roadL:1000, aadt:15000, hgv:6, roadEra:"today", efRoad:"", roadDir:"90", glArea:5, glLoss:1.4, glConc:{As:0.1, Hg:0.01, Pb:2}, glShare:20,
  meas:[], prio:{}, q347:"", impSrc:{}, rmx:null, samples:[], sampT:"", sampMed:"soil", sampN1:6, sampN2:4,
  swRoofM:0, swRateM:{As:"", Hg:"", Pb:"", Cd:"", Cu:"", Zn:"", Ni:"", Cr:""}, swRoof:20000, swRoad:10000, swCRoad:{As:"", Hg:"", Pb:"", Cd:"", Cu:"", Zn:"", Ni:"", Cr:""}, swCRoof:{As:"", Hg:"", Pb:"", Cd:"", Cu:"", Zn:"", Ni:"", Cr:""}, swRem:{As:"", Hg:"", Pb:"", Cd:"", Cu:"", Zn:"", Ni:"", Cr:""}, swSys:"comb", swCso:20, swInfRet:90,
  tlStart:"", tlDur:20, tlAhead:30, tlFut:"avg", tlDT:4.9, tlDW:10, tlDS:-15, tlDH:10, wx:null, wxQ:null};
const EXAMPLES = {
  As:{short:"mine-dump seepage", preset:"ticino", v:{medium:"gw", form:"asV", amount:0.01, horizon:100, gwWidth:50, gwThick:10, wellDist:200, land:"agri", drink:"yes", fish:"none"}},
  Hg:{short:"Visp garden", preset:"visp", v:{medium:"soil", form:"hgsed", pattern:"pulse", amount:0.5, horizon:100, area:200, depthMix:30, land:"garden", drink:"no", fish:"monthly", reactive:50}},
  Pb:{short:"shooting range", preset:"plateau", v:{medium:"soil", form:"pbm", pattern:"continuous", amount:400, duration:50, horizon:100, area:500, depthMix:50, land:"agri", drink:"yes", fish:"none", reactive:10}},
  Cd:{short:"fertilised field", preset:"jura", v:{medium:"soil", form:"cdfert", pattern:"continuous", amount:0.02, duration:100, horizon:100, area:100000, depthMix:20, land:"agri", drink:"yes", fish:"none"}},
  Cu:{short:"vineyard", preset:"visp", v:{medium:"soil", form:"cufung", pattern:"continuous", amount:2, duration:100, horizon:100, area:10000, depthMix:20, land:"agri", drink:"yes", fish:"none", slope:15}},
  Zn:{short:"infiltration swale", preset:"plateau", v:{medium:"soil", form:"zn2", pattern:"continuous", amount:2, duration:30, horizon:50, area:200, depthMix:30, land:"ind", drink:"yes", fish:"none"}},
  Ni:{short:"plating-shop spill", preset:"plateau", v:{medium:"soil", form:"ni2", pattern:"pulse", amount:20, horizon:50, area:100, depthMix:20, land:"ind", drink:"yes", fish:"none"}},
  Cr:{short:"chromate plume", preset:"plateau", v:{medium:"gw", form:"cr6", amount:1, horizon:50, gwWidth:30, gwThick:5, wellDist:300, land:"ind", drink:"yes", fish:"none"}}
};
/* 0.24.0: texture of the loose deposits and of the aquifer (course Environmental Geotechnics, ETH: effective porosity
   and hydraulic conductivity by texture after Lege et al. 1996; diffusion geometry factor 0.1–0.4 in fine-grained soils,
   0.5–0.7 in sand and gravel, below 0.1 in compact clay). Water content, density and the Kd factor are judgement. */
const D0_W = 1e-9 * YEAR_S;   // free-water diffusion coefficient, m²/yr (course: 0.5–2·10⁻⁹ m²/s)
const TEX = {
  gravel:{label:"Gravel", th:0.08, rho:1.9, G:0.6, kdF:1, ne:0.22, K:1.2e-3},
  sgravel:{label:"Sandy gravel", th:0.10, rho:1.9, G:0.6, kdF:1, ne:0.17, K:4.5e-4},
  sand:{label:"Sand", th:0.12, rho:1.7, G:0.6, kdF:1, ne:0.12, K:2e-4},
  ssilt:{label:"Silty sand", th:0.18, rho:1.7, G:0.4, kdF:1.5, ne:0.08, K:1.4e-5},
  silt:{label:"Silt", th:0.25, rho:1.5, G:0.25, kdF:2, ne:0.05, K:2e-7},
  till:{label:"Moraine (till)", th:0.20, rho:2.0, G:0.25, kdF:2, ne:0.05, K:1e-6},
  clay:{label:"Clay", th:0.35, rho:1.5, G:0.1, kdF:4, ne:0.03, K:1e-9}
};
const TEX_DEF = {label:"Sand and gravel (not set)", th:0.12, rho:1.8, G:0.6, kdF:1};   // as before 0.24.0
const texOf = I => TEX[I.depTex] || TEX_DEF;
const G_SUB = 0.3;            // subsoil (loamy soil): middle of the fine-grained range 0.1–0.4
const AQ_TEX = ["gravel", "sgravel", "sand", "ssilt", "silt"];
const TABS = [{id:"rel", label:"Release"},{id:"site", label:"Site & climate"},{id:"air", label:"Air & surface"},{id:"soil", label:"Soil"},{id:"gw", label:"Groundwater"},{id:"sw", label:"River & lake"},{id:"bud", label:"Budget & floods"},{id:"redox", label:"Redox (optional)"},{id:"mic", label:"Microbes"},{id:"water", label:"Water analysis (optional)"},{id:"exp", label:"Exposure"},{id:"imp", label:"Import data"}];
const soilLike = I => I.medium === "soil" || I.medium === "air" || I.medium === "road" || I.medium === "spoil" || I.medium === "waste";
// a single event is possible for releases to soil and air; the other releases are steady by construction
const isPulse = I => ((I.medium === "soil" || I.medium === "air") && I.pattern === "pulse") || I.medium === "waste";
const PATTERN_FIXED = {
  gw:"Continuous only: a release straight into groundwater is calculated as a steady inflow to the aquifer. For a one-off spill, choose Soil surface (single event), or spread the spilled mass over the years it keeps leaking.",
  river:"Continuous only: a river release is calculated as a steady load at average discharge. For a one-off spill, spread its mass over a year or enter it for the storm or snowmelt condition.",
  road:"Continuous only: calculated from the daily traffic.",
  sewer:"Continuous only: calculated from the yearly rain on roofs and roads.",
  glacier:"Continuous only: calculated from the yearly ice loss.",
  spoil:"Continuous only: the sulfides keep oxidising at the first-year rate until they are used up or the horizon is reached (cautious).",
  rockgl:"Continuous only: calculated from the yearly metal export of the catchment.",
  waste:"A single stock: the waste was placed once (the past release start on the Over time step), and its leachable metal leaves with the seepage."
};
const FIELDS = [
  {k:"medium", tab:"rel", label:"Released to", type:"select", structural:true, opts:m => [["soil","Soil surface"],["air","Air (stack or chimney)"]].concat(m === "Pb" ? [["road","Road traffic"]] : [], [["gw","Groundwater, directly"],["river","River"],["sewer","Urban runoff: roofs and roads, via drains and sewers"],["spoil","Excavated rock or tunnel spoil (reuse as fill)"],["waste","Landfill or deposited waste (ash, rubble)"]], GLACIER_M.has(m) ? [["glacier","Glacier melt (old deposition)"]] : [], ROCKGL_M.has(m) ? [["rockgl","Rock glacier drainage (thawing permafrost)"]] : []), help:m => "Where the metal first enters the environment. Road traffic, glacier melt, excavated rock, waste and rock-glacier drainage calculate the release from their own inputs." + (m === "Pb" ? "" : GLACIER_M.has(m) ? " Road traffic is available for lead only." : " Road traffic is available for lead only, glacier melt for arsenic, mercury and lead, where Alpine ice values exist.")},
  {k:"form", tab:"rel", label:"Chemical form", type:"select", structural:true, opts:m => FORMS[m].map(f => [f.id, f.label]), show:I => I.medium !== "glacier" && I.medium !== "rockgl" && I.medium !== "spoil" && I.medium !== "waste" && (I.medium !== "sewer" || S.metal === "Cr"), help:"Sets the default reactive fraction and, for air, the particle sizes."},
  {k:"pattern", tab:"rel", label:"Release pattern", type:"select", structural:true, opts:[["continuous","Continuous"],["pulse","Single event"]], fixed:I => PATTERN_FIXED[I.medium] || null,
    help:I => PATTERN_FIXED[I.medium] || (I.pattern === "pulse" ? "The whole mass arrives at once at year 0." : "A steady release every year for the duration below.")},
  {k:"amount", tab:"rel", label:I => isPulse(I) ? "Mass released" : "Release rate", unit:I => isPulse(I) ? "kg" : "kg/yr", gt:0, show:I => I.medium !== "road" && I.medium !== "glacier" && I.medium !== "sewer" && I.medium !== "spoil" && I.medium !== "rockgl" && I.medium !== "waste"},
  {k:"roadL", tab:"rel", label:"Road length", unit:"m", gt:0, max:1e6, show:I => I.medium === "road"},
  {k:"aadt", tab:"rel", label:"Traffic", unit:"vehicles/day", min:0, max:300000, show:I => I.medium === "road", help:"Average daily traffic. Swiss counts: ASTRA and cantonal traffic counting stations.", src:"ASTRA traffic counts"},
  {k:"hgv", tab:"rel", label:"Heavy vehicles", unit:"%", min:0, max:100, show:I => I.medium === "road", help:"Each heavy vehicle counts as four cars (assumption)."},
  {k:"roadEra", tab:"rel", label:"Traffic period", type:"select", opts:[["today","Today: brake, tyre and road wear"],["leaded","Leaded petrol era (until 2000)"]], show:I => I.medium === "road", help:"Leaded petrol was banned in Switzerland in 2000; roadside soils still hold its lead."},
  {k:"efRoad", tab:"rel", label:"Emission factor (optional)", unit:"mg/vehicle-km", min:0, max:1000, optional:true, show:I => I.medium === "road", help:"Empty: 0.076 mg Pb per car-km today (EMEP/EEA Guidebook 2023, brake and tyre wear) or 10 mg in the leaded-petrol era (assumption)."},
  {k:"roadDir", tab:"rel", label:"Road runs", type:"select", opts:[["0","North–south"],["45","Northeast–southwest"],["90","East–west"],["135","Northwest–southeast"]], show:I => I.medium === "road", help:"Draws the roadside strip on the spread map."},
  {k:"swRoofM", tab:"rel", label:() => S.metal === "Cu" ? "Copper roofs and façades" : S.metal === "Zn" ? "Zinc and titanium-zinc roofs, gutters and façades" : "Metal roofs (copper or zinc)", unit:"m²", min:0, max:1e7, show:I => I.medium === "sewer", help:() => S.metal === "Cu" || S.metal === "Zn" ? "Counted with the runoff rate below." : "Counted with the other roofs for this metal."},
  {k:"swRateM", tab:"rel", perMetal:true, ph:"default", label:() => `${S.metal} washed off the metal roofs (optional)`, unit:"g/m² per yr", min:0, max:50, optional:true, show:I => I.medium === "sewer" && (S.metal === "Cu" || S.metal === "Zn"), help:() => `Empty: ${SW_RATE[S.metal]} g/m² a year (${S.metal === "Cu" ? "bare and pre-patinated copper" : "pre-patinated titanium-zinc; bare zinc sheet about 2.6"}, Galster & Helmreich 2022). Steep façades release less than flat roofs.`},
  {k:"swRoof", tab:"rel", label:"Other roofs", unit:"m²", min:0, max:1e7, show:I => I.medium === "sewer"},
  {k:"swRoad", tab:"rel", label:"Roads and squares", unit:"m²", min:0, max:1e7, show:I => I.medium === "sewer", help:"Paved traffic area that drains to the system."},
  {k:"swCRoad", tab:"rel", perMetal:true, ph:"default", label:() => `${S.metal} in road runoff (optional)`, unit:"µg/L", min:0, max:1e5, optional:true, show:I => I.medium === "sewer", help:() => `Empty: ${fmt(SW_C.road[S.metal])} µg/L${S.metal === "Cu" || S.metal === "Zn" ? " (busy road in Burgdorf, Eawag road-runoff study)" : " (assumption: replace with measured runoff)"}.`},
  {k:"swCRoof", tab:"rel", perMetal:true, ph:"default", label:() => `${S.metal} in runoff from other roofs (optional)`, unit:"µg/L", min:0, max:1e5, optional:true, show:I => I.medium === "sewer", help:() => `Empty: ${fmt(SW_C.roof[S.metal])} µg/L (assumption).`},
  {k:"swSys", tab:"rel", label:"Drainage system", type:"select", opts:[["comb","Combined sewer to the treatment plant"],["sep","Separate: stormwater straight to the stream"],["inf","Separate with infiltration into the soil"]], show:I => I.medium === "sewer", help:"Your municipality's general drainage plan (GEP) tells which system applies; the sewer support layer on the map shows the pipes where the canton publishes them."},
  {k:"swCso", tab:"rel", label:"Stormwater overflowing untreated", unit:"%", min:0, max:100, show:I => I.medium === "sewer" && I.swSys === "comb", help:"Share of the stormwater in a combined system that leaves through overflows at heavy rain. Assumption: 20%; ask the plant or the canton for measured overflow volumes."},
  {k:"swRem", tab:"rel", perMetal:true, ph:"default", label:() => `${S.metal} held back in the treatment plant (optional)`, unit:"%", min:0, max:100, optional:true, show:I => I.medium === "sewer" && I.swSys === "comb", help:() => `Empty: ${SW_REM[S.metal]}% into the sludge (assumption from the range in the wastewater literature; replace with your plant's data). Swiss sludge is incinerated, so this part leaves the water path.`},
  {k:"swInfRet", tab:"rel", label:"Held back in the infiltration soil", unit:"%", min:0, max:100, show:I => I.medium === "sewer" && I.swSys === "inf", help:"Share retained in the topsoil of swales and basins (assumption 90%); the rest reaches groundwater. Use a soil release for the swale itself."},
  {k:"glArea", tab:"rel", label:"Glacier area", unit:"km²", gt:0, max:100, show:I => I.medium === "glacier", help:"Swiss glaciers covered 861 km² in 2023 (GLAMOS).", src:"GLAMOS glacier inventory"},
  {k:"glLoss", tab:"rel", label:"Ice loss", unit:"m water/yr", min:0, max:10, show:I => I.medium === "glacier", help:"Average thinning in metres of water. Swiss glaciers lost 1.1–1.7 m a year in 2017–2025 (GLAMOS)."},
  {k:"glConc", tab:"rel", perMetal:true, label:() => `${S.metal} in ice from 1950–1990`, unit:"ng/g", min:0, max:1000, show:I => I.medium === "glacier", help:() => ({Pb:"Colle Gnifetti ice core: 1.0–2.7 ng/g as decade means for 1960–1990, peak 5.6 in 1972 (Sigl et al. 2018).", Hg:"Assumption: total Hg in Alpine ice of that period is not well known.", As:"Assumption: arsenic in Alpine ice is not well known."})[S.metal]},
  {k:"glShare", tab:"rel", label:"Share of meltwater from that ice", unit:"%", min:0, max:100, show:I => I.medium === "glacier", help:"The ice of 1950–1990 is only part of what melts each year. Assumption: 20%."},
  {k:"duration", tab:"rel", label:"Duration of release", unit:"years", gt:0, max:2000, show:I => soilLike(I) && !isPulse(I) && I.medium !== "spoil" && I.medium !== "waste"},
  {k:"horizon", tab:"rel", label:"Assessment horizon", unit:"years", gt:0, max:100000},
  {k:"reactive", tab:"rel", label:"Reactive fraction", unit:"%", min:0, max:100, show:I => soilLike(I) && I.medium !== "waste", help:"Share that can dissolve and sorb: salts 100%, metallic Pb about 10%, sulfides 1–5%."},
  {k:"area", tab:"rel", label:I => I.medium === "spoil" ? "Area covered by the fill" : I.medium === "waste" ? "Area of the landfill or deposit" : "Affected area", unit:"m²", gt:0, show:I => I.medium === "soil" || I.medium === "spoil" || I.medium === "waste"},
  {k:"wType", tab:"rel", label:"Waste type", type:"select", opts:() => Object.entries(WASTE).map(([k, w]) => [k, w.label]), show:I => I.medium === "waste", help:"Sets how long lime keeps the waste alkaline, its organic carbon and its chloride. Bottom ash: years to decades at pH > 12; rubble and street sweepings: buffered by carbonate at pH 8 from the start (course Environmental Geotechnics)."},
  {k:"wThick", tab:"rel", label:"Waste thickness", unit:"m", gt:0, max:200, show:I => I.medium === "waste", help:"It becomes the source layer; the natural soil and the water table lie below it."},
  {k:"wConc", tab:"rel", perMetal:true, label:() => `${S.metal} in the waste`, unit:"mg/kg", min:0, max:1e6, show:I => I.medium === "waste", help:"Total content from your analysis. The defaults are illustrative values for treated bottom ash (developer's rounded literature ranges, not checked): replace them."},
  {k:"wReact", tab:"rel", label:"Leachable share of the metal", unit:"%", min:0, max:100, show:I => I.medium === "waste", help:"Share that can dissolve and sorb; the rest stays locked in glass, slag minerals or metal pieces. Default 30%. Why: a middle value, like fly ash on the chemical-form list; an eluate test below replaces the Kd."},
  {k:"wElu", tab:"rel", perMetal:true, ph:"not measured", label:() => `${S.metal} in an eluate test (optional)`, unit:"µg/L", min:0, max:1e7, optional:true, show:I => I.medium === "waste", help:"Leaching test at water:solid 10:1 (24 h). Gives the Kd of the waste: Kd = (leachable content − 10 L/kg × eluate) ÷ eluate, used for all pH phases."},
  {k:"wCarb", tab:"rel", label:"Carbonate in the waste (as CaCO₃)", unit:"mol/kg", min:0, max:10, show:I => I.medium === "waste", help:"Sets how long the waste stays at pH 8. Default 0.5 mol/kg, the value the course uses for aged incineration residues."},
  {k:"wAlk", tab:"rel", label:"Years at pH above 12 (optional)", unit:"years", min:0, max:2000, optional:true, ph:"from the waste type", show:I => I.medium === "waste", help:"Lime (Ca(OH)₂) dissolves or turns into carbonate within years to decades (course: n × 10 years). Empty: 20 years for bottom ash, 50 for cement-stabilised waste, 0 for rubble (judgement within that range)."},
  {k:"wOC", tab:"rel", label:"Organic carbon in the waste (optional)", unit:"%", min:0.01, max:60, optional:true, ph:"from the waste type", show:I => I.medium === "waste", help:"Used by the Kd relations. Empty: 2% for bottom ash (unburnt carbon), 1% for rubble, 0.5% for cement-stabilised waste (judgement)."},
  {k:"wLiner", tab:"rel", label:"Liner below the waste", type:"select", opts:() => Object.entries(LINER).map(([k, l]) => [k, l.label]), show:I => I.medium === "waste", help:"Landfills of types C–E need a mineral liner of 0.8 m at 10⁻⁹ m/s, or a plastic sheet on 0.5 m of it (VVEA, course). While the drainage works, only the leakage reaches the ground and the rest is collected; the liner is taken to fail after 50 years (cautious). Its clay also holds metal back."},
  {k:"spThick", tab:"rel", label:"Fill thickness", unit:"m", gt:0, max:100, show:I => I.medium === "spoil", help:"Thickness of the placed rock. It becomes the source layer; the natural soil and the water table lie below it."},
  {k:"spS", tab:"rel", label:"Sulfide sulfur in the rock", unit:"g/kg", min:0, max:300, show:I => I.medium === "spoil", help:"Mostly pyrite (FeS₂ is 53% S). 24 g/kg pyrite = 12.8 g/kg S. Gives the acid production potential AP = 2 × S / 32 mol H⁺/kg."},
  {k:"spCarb", tab:"rel", label:"Carbonate in the rock (as CaCO₃)", unit:"%", min:0, max:100, show:I => I.medium === "spoil", help:"Gives the neutralisation potential NP = 2 × CaCO₃ / 100 mol H⁺/kg. Molasse and limestone are rich in carbonate, granite and gneiss poor."},
  {k:"spRock", tab:"rel", perMetal:true, label:() => `${S.metal} in the rock`, unit:"mg/kg", min:0, max:1e6, show:I => I.medium === "spoil", help:"Total content of the excavated rock (from the geological survey or leaching tests). Arsenic sulfides occur in some Alpine rocks."},
  {k:"spSulf", tab:"rel", label:"Share of the metal held in sulfides", unit:"%", min:0, max:100, show:I => I.medium === "spoil", help:"Only this share is released as the sulfides oxidise. Default 50%. Why: a neutral start without sequential extraction or mineralogy; raise it for sulfide-rich rock, where arsenic is often mostly in sulfides."},
  {k:"spOx", tab:"rel", label:"Sulfide oxidation rate", unit:"%/yr", min:0, max:100, show:I => I.medium === "spoil", help:"Share of the sulfides that oxidises per year. Defaults: 2%/yr for an uncovered fill above the water table, 0.2%/yr covered and compacted, 0.01%/yr below the water table. Why: pyrite needs oxygen and water; no Swiss spoil measurement was found, so the three values span two orders of magnitude to show the effect of oxygen supply."},
  {k:"rgArea", tab:"rel", label:"Catchment draining rock glaciers", unit:"km²", gt:0, max:500, show:I => I.medium === "rockgl", help:"Area upstream of the stream point you assess. Val Costainas (Graubünden): 9.4 km²."},
  {k:"rgYield", tab:"rel", perMetal:true, label:() => `${S.metal} exported per km² and year`, unit:"kg/(km²·yr)", min:0, max:10000, show:I => I.medium === "rockgl", help:() => ({Ni:"Val Costainas: 940 kg (2021) and 650 kg (2022) of Ni in the May–October monitoring periods from 9.41 km², about 85 kg/km² (Moradi et al. 2024). Taken as yearly, a lower bound.", Zn:"Val Costainas: 2,570 kg (2021) and 1,830 kg (2022) of Zn in the May–October monitoring periods from 9.41 km², about 230 kg/km² (Moradi et al. 2024). Taken as yearly, a lower bound.", Cu:"No flux measured; 30 kg/km² assumes the highest spring value of 32 µg/L (Seelig et al. 2025) and 1,000 mm runoff."}[S.metal] || "")},
  {k:"footprint", tab:"rel", label:"Deposition footprint", unit:"km²", gt:0, show:I => I.medium === "air", help:"The area around the stack you assess: a circle of this size."},
  {k:"fdep", tab:"rel", label:"Share deposited in footprint (optional)", unit:"%", min:0, max:100, optional:true, show:I => I.medium === "air", help:"Empty: calculated from particle size, release height, wind and rain (Air & surface tab). Enter a measured or modelled value (e.g. AERMOD) to replace it."},
  {k:"gwWidth", tab:"rel", label:"Plume width", unit:"m", gt:0, show:I => I.medium === "gw"},
  {k:"gwThick", tab:"rel", label:"Mixing thickness", unit:"m", gt:0, show:I => I.medium === "gw", help:"Capped at the aquifer thickness."},
  {k:"wellDist", tab:"rel", label:"Distance to well or spring", unit:"m", min:0, show:I => I.medium === "gw"},
  {k:"sbShare", tab:"rel", label:"Antimony in bullets", unit:"% of Pb", min:0, max:20, show:I => I.medium === "soil" && I.form === "pbm", help:"2–5% in Swiss ammunition (FOEN)."},
  {k:"sbMobile", tab:"rel", label:"Mobile antimony fraction", unit:"%", min:0, max:100, show:I => I.medium === "soil" && I.form === "pbm", help:"8–15% measured (FOEN)."},
  {k:"kdSb", tab:"rel", label:"Antimony Kd", unit:"L/kg", gt:0, show:I => I.medium === "soil" && I.form === "pbm", help:"About 20 L/kg below pH 8 (FOEN)."},
  {k:"precip", tab:"site", label:"Precipitation", unit:"mm/yr", gt:0, max:6000, help:"Use the 1991–2020 normal of the nearest MeteoSwiss station.", src:"MeteoSwiss climate normals (opendata.swiss)"},
  {k:"infil", tab:"site", label:"Infiltration share", unit:"%", gt:0, max:100, help:"Share of precipitation that recharges groundwater."},
  {k:"elev", tab:"site", label:"Elevation", unit:"m a.s.l.", min:0, max:4800, help:"Sets how long snow covers the ground.", src:"swisstopo height service (filled from the map)"},
  {k:"pm10", tab:"site", label:"Fine dust PM10, annual mean", unit:"µg/m³", min:0, max:200, help:"Background air quality. LRV limit 20 µg/m³.", src:"FOEN annual maps 2023–2025 (filled from the map); NABEL or cantonal stations"},
  {k:"pm25", tab:"site", label:"Fine dust PM2.5, annual mean", unit:"µg/m³", min:0, max:200, help:"LRV limit 10 µg/m³.", src:"FOEN annual maps 2023–2025"},
  {k:"stackH", tab:"air", label:"Release height", unit:"m", min:0, max:500, show:I => I.medium === "air", help:"Stack height, or about 1 m for dust from the ground. Warm flue gas rises further: enter the exit velocity, diameter and gas temperature below. Without them plume rise is ignored, which is cautious near the source."},
  {k:"windU", tab:"air", label:"Mean wind speed", unit:"m/s", min:0.3, max:20, show:I => (I.medium === "air" || I.medium === "road") && !impOn(I), help:"At 10 m. Swiss Plateau 1.4–2.5 m/s, inner Alpine valleys 0.9–1.6 m/s (Graf et al. 2019). With stability classes, the wind of each class is scaled to this mean; at stack height the wind is stronger (logarithmic profile).", src:"MeteoSwiss station climatology"},
  {k:"windFrom", tab:"air", label:"Prevailing wind from", type:"select", structural:true, opts:[["","Not set: the same in all directions"],["0","North"],["45","Northeast (Bise)"],["90","East"],["135","Southeast"],["180","South"],["225","Southwest"],["270","West"],["315","Northwest"]], show:I => I.medium === "air" && I.terrain !== "valley" && !impOn(I), help:"Shapes the deposition footprint on the spread map. Swiss Plateau: southwest to west winds, and the Bise from the northeast; in a valley choose Terrain: valley below.", src:"MeteoSwiss wind roses"},
  {k:"windShare", tab:"air", label:"Share of time from that direction", unit:"%", min:0, max:100, show:I => I.medium === "air" && I.windFrom !== "" && I.terrain !== "valley" && !impOn(I), help:"Within ±45° of it; the rest of the time the wind is spread evenly."},
  {k:"stabMode", tab:"air", label:"Weather for dispersion", type:"select", structural:true, opts:() => [["clim", "Classes A–F, Zürich-Affoltern year (course)"], ["imp", INP && INP.metClim && INP.metClim.cls ? `Imported year: ${INP.metClim.src || "your file"}` : "Imported year (none yet: Import data tab)"], ["D", "Neutral only (class D, before 0.25.0)"]],
    show:I => I.medium === "air" || I.medium === "road", help:"A plume spreads fast in unstable air (sunny, light wind) and hardly at all in stable air (clear nights). An annual mean adds up all hours by stability class, as in the course Air Pollution Modeling and Chemistry (ETH/Empa). The default uses the share of each Pasquill class in one year at Zürich-Affoltern (course data: A 6%, B 15%, C 21%, D 9%, E 17%, F 32%). Import a year of hourly MeteoSwiss data for your site to replace it."},
  {k:"terrain", tab:"air", label:"Terrain around the source", type:"select", structural:true, opts:[["open", "Open, fairly flat land"], ["valley", "Valley: the wind follows the valley axis"]], show:I => I.medium === "air",
    help:"A Gaussian plume assumes flat, open terrain (course chapter 4). In an Alpine valley the wind blows along the axis and the valley sides stop the plume from spreading sideways, so concentrations fall more slowly with distance. Complex terrain needs a wind-field model such as GRAMM/GRAL or AUSTAL."},
  {k:"valleyAz", tab:"air", label:"Direction up the valley", unit:"° from north", min:0, max:359, show:I => I.medium === "air" && I.terrain === "valley", help:"Compass bearing of the valley axis, looking up the valley. Visp: about 75°, the Rhone valley runs from west-southwest to east-northeast between Sion and Brig."},
  {k:"valleyW", tab:"air", label:"Valley width", unit:"m", min:100, max:20000, show:I => I.medium === "air" && I.terrain === "valley", help:"Width of the valley at the height of the plume; measure it on the national map (map.geo.admin.ch). Default 2000 m (judgement for the Rhone valley at Visp)."},
  {k:"valleyH", tab:"air", label:"Mixing height in the valley", unit:"m", min:50, max:3000, show:I => I.medium === "air" && I.terrain === "valley", help:"Air below this height mixes; a temperature inversion caps it, above all in winter. Default 500 m (judgement: winter cold-air pools in Alpine valleys are a few hundred metres deep; surface inversions alone are 100–200 m, course chapter 2). On open land the model uses 700 m."},
  {k:"valleyUp", tab:"air", label:"Share of hours with up-valley wind", unit:"%", min:0, max:100, show:I => I.medium === "air" && I.terrain === "valley" && !impOn(I), help:"Valley winds blow up the valley by day and down it at night: about half each (judgement). With an imported station year the directions come from the data."},
  {k:"exitV", tab:"air", label:"Exit velocity of the flue gas (optional)", unit:"m/s", min:0, max:60, optional:true, show:I => I.medium === "air", help:"With the inner diameter and the gas temperature this adds plume rise (VDI 3782 Part 3 and Briggs, course chapter 4). Take the values from the emission declaration or a stack measurement report. Empty: no plume rise."},
  {k:"stackD", tab:"air", label:"Inner stack diameter at the top (optional)", unit:"m", min:0, max:20, optional:true, show:I => I.medium === "air"},
  {k:"gasT", tab:"air", label:"Flue-gas temperature at the exit (optional)", unit:"°C", min:-30, max:1200, optional:true, show:I => I.medium === "air", help:"Empty: the same as the air, so only the exit velocity lifts the plume."},
  {k:"heatQ", tab:"air", label:"Heat flux of the flue gas (optional)", unit:"MW", min:0, max:3000, optional:true, show:I => I.medium === "air", help:"Instead of computing it from the flow and temperature. From 1.4 MW a source counts as warm (Briggs), below as cold (Moses & Carson), as in VDI 3782 Part 3."},
  {k:"pGas0", tab:"air", label:"Hg⁰ gas", unit:"% of emission", min:0, max:100, optional:true, show:I => I.medium === "air" && S.metal === "Hg", help:"Waste incineration: about 20% Hg⁰, 60% Hg(II) gas, 20% on particles; coal plants about 50/40/10 (US EPA speciation factors)."},
  {k:"pRgm", tab:"air", label:"Hg(II) gas", unit:"% of emission", min:0, max:100, optional:true, show:I => I.medium === "air" && S.metal === "Hg"},
  {k:"pFine", tab:"air", label:"Fine particles (< 2.5 µm)", unit:"% of emission", min:0, max:100, optional:true, show:I => I.medium === "air", help:"Empty fields use the split for the chemical form. Fine particles travel tens of kilometres; filtered stacks emit mostly fine particles."},
  {k:"pCoarse", tab:"air", label:"Coarse particles (2.5–10 µm)", unit:"% of emission", min:0, max:100, optional:true, show:I => I.medium === "air"},
  {k:"pLarge", tab:"air", label:"Large dust (> 10 µm)", unit:"% of emission", min:0, max:100, optional:true, show:I => I.medium === "air", help:"Dust from heaps, tailings and handling lands within a few hundred metres."},
  {k:"forestShare", tab:"air", label:"Forest in the footprint", unit:"%", min:0, max:100, optional:true, show:I => I.medium === "air" || I.medium === "road", help:"Forest canopies catch about three times more fine dust than fields, and leaves take up Hg⁰. Empty: 100% if the land use is forest, otherwise 30% (Swiss average)."},
  {k:"sealedShare", tab:"air", label:"Sealed surfaces in the footprint", unit:"%", min:0, max:100, optional:true, show:I => I.medium === "air", help:"Roofs, roads and squares: rain washes what lands there into drains. Empty: from the land use."},
  {k:"drainSys", tab:"air", label:"Drainage of sealed surfaces", type:"select", opts:() => Object.entries(DRAIN).map(([k, d]) => [k, d.label]), show:I => I.medium === "air" || I.medium === "road", help:"Where runoff goes: straight to a stream, onto road shoulders, to an oil separator, a road-runoff treatment plant (SABA) or a sewage works (Steiner & Hermann 2023 for FOEN)."},
  {k:"resusp", tab:"air", label:"Dust blown up again (optional)", unit:"%/yr of topsoil metal", min:0, max:10, optional:true, show:soilLike, help:"Wind lifting dust from bare ground. Empty: 0.05% on industrial ground, 0.01% on fields, 0.005% in gardens, 0 in forest (assumption). About 30% of it leaves the area; the rest lands close by."},
  {k:"snowDays", tab:"air", label:"Snow-cover days (optional)", unit:"days/yr", min:0, max:365, optional:true, show:I => I.medium === "air", help:"Empty: from elevation (Hydrological Atlas of Switzerland, shortened for today's climate). Above about 3200 m snow stays all year and the metal is stored in firn."},
  {k:"snowReem", tab:"air", label:"Hg re-emitted from snow", unit:"%", min:0, max:100, show:I => I.medium === "air" && S.metal === "Hg", help:"Sunlight turns Hg in snow back into Hg⁰ gas before melt: about 50–60% at Swiss latitudes (model, Durnford et al. 2012)."},
  {k:"snowRun", tab:"air", label:"Snowmelt running off to streams", unit:"%", min:0, max:100, show:I => I.medium === "air", help:"Share of what was stored in the snowpack that leaves with surface runoff at melt; the rest enters the soil. Assumption: 30%."},
  {k:"hgSoilF", tab:"air", label:"Hg⁰ emission from soil", unit:"ng/(m²·h) per mg/kg", min:0, max:1000, show:I => soilLike(I) && S.metal === "Hg", help:"Background soils emit 1–2 ng/(m²·h); contaminated soils 20–800 (Zhu et al. 2016; Floreani et al. 2023). Default 10 per mg/kg; ×10 for elemental Hg, ×0.1 for cinnabar."},
  {k:"bgDep", tab:"air", perMetal:true, label:() => `Background ${S.metal} deposition (optional)`, unit:"µg/(m²·d)", min:0, max:1000, optional:true, show:I => I.medium === "air" || I.medium === "road", help:() => ({Pb:"Empty: the nearest suitable NABEL station (2024).", Hg:"Empty: about 5 µg/m²/yr wet deposition.", Cd:"Empty: 0.03 µg/(m²·d), the low end of the NABEL 2023 range (0.03–0.64).", Zn:"Empty: 10 µg/(m²·d), rural NABEL stations 2023 (cities up to 100)."})[S.metal] || `No Swiss background value is used for ${METALS[S.metal].name.toLowerCase()}: enter a measured one.`},
  {k:"bgAir", tab:"air", perMetal:true, label:() => `Background ${S.metal} in air (optional)`, unit:"ng/m³", min:0, max:10000, optional:true, show:I => I.medium === "air" || I.medium === "road", help:() => ({Pb:"Empty: Pb in PM10 at the nearest NABEL station (2024).", Hg:"Empty: gaseous Hg at the nearest NABEL site (Osterwalder et al. 2024).", Cd:"Empty: 0.05 ng/m³; NABEL measured less than that in PM10 in 2023."})[S.metal] || `No Swiss background value is used for ${METALS[S.metal].name.toLowerCase()}: enter a measured one.`},
  {k:"pH", tab:"soil", label:"Soil pH", unit:"–", min:2, max:13, src:"NABO, cantonal soil surveys", help:"Natural Swiss soils lie between about 3.5 and 8.3. Above 8.5 (concrete, cement, ash, over-limed soil) lead, zinc, copper and cadmium dissolve again as hydroxo complexes: the platform holds the Kd relations at pH 8.5 and lowers Kd for this."},
  {k:"oc", tab:"soil", label:"Organic carbon", unit:"%", min:0.01, max:60},
  {k:"fe", tab:"soil", label:"Oxalate-extractable Fe", unit:"g/kg", min:0, max:200, help:"Main sink for arsenic."},
  {k:"pstat", tab:"soil", label:"Phosphate status", type:"select", opts:[["normal","Normal"],["high","High (heavily fertilised)"]]},
  {k:"drain", tab:"soil", label:"Water regime", type:"select", opts:[["well","Well drained"],["periodic","Periodically waterlogged"],["perm","Permanently waterlogged"]]},
  {k:"depthMix", tab:"soil", label:"Topsoil mixing depth", unit:"cm", gt:0, max:500, help:"Depth the released metal mixes into: 20 cm for arable or garden topsoil; 50 cm or more for berms. The subsoil and the deposits below it, down to the water table, are set further down."},
  {k:"rhob", tab:"soil", label:"Bulk density", unit:"kg/L", min:0.1, max:2.5},
  {k:"theta", tab:"soil", label:"Water content", unit:"m³/m³", gt:0, max:0.7},
  {k:"bg", tab:"soil", perMetal:true, label:() => `Background ${S.metal} in soil`, unit:"mg/kg", min:0, src:"NABO, cantonal data"},
  {k:"bgReactive", tab:"soil", label:"Reactive share of background", unit:"%", min:0, max:100},
  {k:"loss", tab:"soil", label:"Other losses", unit:"%/yr", min:0, max:100, help:"For example crop offtake or mixing into deeper soil. Erosion, Hg⁰ emission and blown dust are set separately."},
  {k:"slope", tab:"soil", label:"Slope at the source (optional)", unit:"%", min:0, max:300, optional:true, help:"Filled from swisstopo terrain when the spread map loads. Scales the default erosion with the RUSLE slope factor relative to a 5% slope (assumption)."},
  {k:"eros", tab:"soil", label:"Erosion rate (optional)", unit:"t/ha/yr", min:0, max:200, optional:true, help:"Empty uses the default for the land use: 0.7 t/ha/yr on arable land (measured, Frienisberg BE)."},
  {k:"sdr", tab:"soil", label:"Sediment delivery to river", unit:"%", min:0, max:100, help:"Share of eroded soil that reaches a stream. Assumed 10%."},
  {k:"er", tab:"soil", label:"Metal enrichment in eroded soil", unit:"×", min:0.5, max:5, help:"Fine particles carry more metal. Assumed 1.5."},
  {k:"kdSoil", tab:"soil", label:"Measured Kd (optional)", unit:"L/kg", gt:0, optional:true, help:"Leave empty to use the screening relation."},
  {k:"clSeep", tab:"soil", label:"Chloride in the soil water (optional)", unit:"mg/L", min:0, max:100000, optional:true, ph:I => I.medium === "road" ? "250 (salted road)" : I.medium === "waste" ? "from the waste type" : "10 (no salt)", show:soilLike, help:"De-icing salt and landfill leachate bring chloride. Cadmium, and less so lead, zinc and copper, form chloride complexes that do not sorb, so Kd falls: Cd Kd drops by about 40% at 250 mg/L and 75% at 1,000 mg/L (course Toolbox Chemistry constants). Empty: 10 mg/L (inside the Kd relations), 250 mg/L beside a salted road (judgement: a yearly mean within a few metres of the road; winter and spring are higher; measure it in suction-cup water). Mercury chloride complexes are not counted: in soil Hg stays bound to organic matter."},
  {k:"soilBase", tab:"soil", label:"Depth of the soil (base of the subsoil)", unit:"cm", gt:0, max:2000, show:I => soilLike(I), help:"Where the soil ends and the loose deposits or rock begin. Most Swiss soils are 50–120 cm deep; shallow on limestone and in the Alps. Seepage crosses this subsoil, then the deposits down to the water table (Groundwater tab)."},
  {k:"pHsub", tab:"soil", label:"Subsoil pH (optional)", unit:"–", min:2, max:13, optional:true, ph:"= topsoil pH", show:I => soilLike(I), help:"Empty uses the topsoil pH. Enter it when the subsoil is calcareous (often pH 7.5–8.2 on moraine, Molasse and limestone) or more acidic than the topsoil: it sets the subsoil Kd and the lead and Cr(III) solubility."},
  {k:"ocSub", tab:"soil", label:"Subsoil organic carbon (optional)", unit:"%", min:0.01, max:60, optional:true, ph:"30% of topsoil", show:I => soilLike(I), help:"Empty uses 30% of the topsoil value. Why: subsoil holds less organic matter than topsoil; 30% is a rounded middle value, not a measurement, and keeps the subsoil less sorptive (cautious)."},
  {k:"kdSubM", tab:"soil", label:"Measured subsoil Kd (optional)", unit:"L/kg", gt:0, optional:true, show:I => soilLike(I), help:"Empty uses the relation at the subsoil pH and organic carbon, times your measured-to-relation ratio in the topsoil if you measured that."},
  {k:"aq", tab:"gw", label:"Aquifer type", type:"select", opts:[["porous","Gravel or sand"],["karst","Karst"],["fractured","Fractured crystalline rock"]]},
  {k:"wt", tab:"gw", label:"Depth to water table", unit:"m", min:0},
  {k:"depTex", tab:"gw", label:"Loose deposits above the water table", type:"select", opts:[["","Not set: sand and gravel"]].concat(Object.entries(TEX).map(([k, t]) => [k, t.label])), show:I => soilLike(I), help:"Sets the water content, bulk density, diffusion and sorption of the deposits between the soil base and the water table. Silt and clay hold more water and metal, so seepage takes longer. Values: course Environmental Geotechnics (ETH) and the assumptions page."},
  {k:"clayTh", tab:"gw", label:"Clay layer within the deposits", unit:"m", min:0, max:100, show:I => soilLike(I), help:"Thickness of a clay or lake-clay layer above the water table (0 = none). It holds metal strongly and water moves through it slowly; the seepage still passes it (cautious). Clay conducts water at about 10⁻⁹ m/s, 3 cm a year, less than the usual recharge: water may perch and flow sideways instead."},
  {k:"thetaV", tab:"gw", label:"Water content above the water table", unit:"m³/m³", gt:0, max:0.6, optional:true, ph:"from texture", show:I => soilLike(I), help:"In the loose deposits between the soil base and the water table. Empty: from the texture above (sand and gravel 0.12 when not set; silt 0.25, clay 0.35). Why: water content at field capacity under steady seepage; rounded judgement within the usual ranges."},
  {k:"microbes", tab:"mic", label:"Microbial processes in soil and subsoil", type:"select", opts:[["off","Off: chemistry only"],["on","On: include microbial processes"]], help:"On adds Cr(VI) bioreduction, methylmercury and methyl arsines, metal sulfides from sulfate-reducing bacteria in waterlogged soil, and extra dissolved organic carbon from decomposition. The results then show the effect of each."},
  {k:"docX", tab:"mic", label:"Extra dissolved organic carbon from decomposition", unit:"mg/L", min:0, max:300, show:I => mbOn(I), help:"Above the 15 mg/L already inside the Kd relations. More after manure, compost, sludge or in wet, warm soils; 0 switches this process off. Raises dissolved Cu and Pb most. Why 10: a moderate increase on the 12–14 mg/L measured in column solutions of sandy topsoils (Fest 2007); the binding shares (Cu, Pb 0.9 … Cd 0.2) are rounded judgement."},
  {k:"crK", tab:"mic", label:"Cr(VI) bioreduction rate without oxygen", unit:"1/day", min:0, max:2, show:I => mbOn(I) && S.metal === "Cr", help:"First-order rate in soil without oxygen: 0.011–0.11 per day in seven soils, faster with more organic matter, Fe(II) and bacterial diversity (Xiao et al. 2012). Default 0.03, in the lower half because field soils hold less Fe(II) than the incubations. Scaled ×0.1 in well-drained and ×0.3 in periodically waterlogged soil (oxygen competes with chromate; judgement), by organic carbon relative to 2% and by temperature (halving per 10 °C colder than 25 °C)."},
  {k:"sRed", tab:"mic", label:"Reducible sulfate in the soil", unit:"mmol/kg", min:0, max:1000, show:I => mbOn(I), help:"Sulfate that sulfate-reducing bacteria can turn into sulfide when the soil is permanently waterlogged. The metals take it in order Hg, Cu, Cd, Pb, Zn, Ni; with little sulfate nickel gets none. Default 3. Why: a contaminated floodplain soil in the course held 2.8 mmol/kg; acid sulfate soils hold far more. At most 90% of a metal is counted as held, because the reaction is slow and some sulfide stays as mobile colloids."},
  {k:"dispF", tab:"gw", label:"Dispersivity above the water table", unit:"% of depth", min:1, max:100, show:I => soilLike(I), help:"Spreads the travel times, which lowers short peaks. 10% of the travel distance. Why: the value used in the ALTEX-1D case studies, so results can be compared with that tool; 1–5% is a cautious check."},
  {k:"collOn", tab:"gw", label:"Colloid-facilitated transport", type:"select", opts:[["on","On: metal on mobile colloids"],["off","Off: dissolved metal only"]], show:I => soilLike(I), help:"Soil colloids carry strongly bound metal (Pb, Cu, Hg, Cr(III)) with the water, without retardation, along cracks and pores; most are filtered out on the way."},
  {k:"collC", tab:"gw", label:"Mobile colloids in seepage (optional)", unit:"mg/L", min:0, max:1000, optional:true, ph:"from soil pH", show:I => soilLike(I) && collOn(I), help:"Empty: 20 mg/L below pH 5.5, 10 below 6.5, 3 below 7.3 and 1 in calcareous soil. Why: no Swiss field values were found; colloids disperse where calcium is washed out and clump in calcium-rich water, so the value falls with pH; 20 mg/L is a third of the course example (60 mg/L)."},
  {k:"collK", tab:"gw", label:"Colloid filtration rate", unit:"1/m", gt:0, max:50, show:I => soilLike(I) && collOn(I), help:"Share of colloids left after a path of L metres: e^(−k·L). Default 2. Why: the middle of the course exercise range (0.5–3.5 per metre); four times less along fast paths, because wide pores filter less."},
  {k:"aqTex", tab:"gw", label:"Aquifer texture (fills K and porosity)", type:"select", structural:true, opts:[["","Not set: enter K and porosity below"]].concat(AQ_TEX.map(k => [k, TEX[k].label])), show:I => I.aq === "porous", help:"Choosing a texture fills the hydraulic conductivity and the effective porosity below with typical values (course Environmental Geotechnics, after Lege et al. 1996): gravel 0.20–0.25 and 5·10⁻⁴–3·10⁻³ m/s, sand 0.10–0.15 and 1–4·10⁻⁴ m/s, silt 0.03–0.08 and 10⁻⁸–5·10⁻⁶ m/s. You can still edit both."},
  {k:"K", tab:"gw", label:"Hydraulic conductivity", unit:"m/s", gt:0, max:1, help:"Gravel 5·10⁻⁴ to 3·10⁻³; sand 1–4·10⁻⁴; silt 10⁻⁸ to 5·10⁻⁶; fractured rock 10⁻⁷ to 10⁻⁵."},
  {k:"grad", tab:"gw", label:"Hydraulic gradient", unit:"m/m", gt:0, max:1},
  {k:"thick", tab:"gw", label:"Aquifer thickness", unit:"m", gt:0},
  {k:"ne", tab:"gw", label:"Effective porosity", unit:"–", gt:0, max:0.6, help:"The connected pores that carry the flow, smaller than the total porosity: gravel 0.20–0.25, sand 0.10–0.15, silt 0.03–0.08, clay 0.02–0.05 (course Environmental Geotechnics, after Lege et al. 1996)."},
  {k:"gwpH", tab:"gw", label:"Groundwater pH", unit:"–", min:3, max:11, src:"NAQUA"},
  {k:"redox", tab:"gw", label:"Redox state", type:"select", opts:[["oxic","Oxic"],["suboxic","Suboxic (NO₃⁻ or Mn reducing)"],["anoxic","Anoxic (Fe reducing)"],["sulfidic","Sulfidic"]], src:"O₂, NO₃⁻, Fe²⁺, H₂S from NAQUA or site wells"},
  {k:"aqFe", tab:"gw", label:"Aquifer Fe oxides", unit:"g/kg", min:0},
  {k:"aqOC", tab:"gw", label:"Aquifer organic carbon", unit:"%", min:0.01, max:20},
  {k:"bgGw", tab:"gw", perMetal:true, label:() => `Background ${S.metal} in groundwater`, unit:"µg/L", min:0, src:"NAQUA"},
  {k:"kdAq", tab:"gw", label:"Aquifer Kd (optional)", unit:"L/kg", gt:0, optional:true},
  {k:"gwDir", tab:"gw", label:"Groundwater flow direction", unit:"° from north", min:0, max:360, optional:true, help:"Recommended: read it from the cantonal groundwater map or your own wells, or click Set direction on the spread map. Empty: the terrain direction stands in, as support only.", src:"Cantonal groundwater maps; FOEN hydrogeological map 1:100,000"},
  {k:"Q", tab:"sw", label:"River discharge", unit:"m³/s", gt:0, src:"FOEN hydrological data"},
  {k:"ssc", tab:"sw", label:"Suspended sediment", unit:"mg/L", min:0},
  {k:"bgRiv", tab:"sw", perMetal:true, label:() => `Background dissolved ${S.metal} in river`, unit:"µg/L", min:0, src:"NADUF"},
  {k:"kdSS", tab:"sw", label:"Kd on suspended matter (optional)", unit:"L/kg", gt:0, optional:true, help:"Default: median from Allison & Allison (2005)."},
  {k:"troph", tab:"sw", label:"Lake trophic state", type:"select", opts:[["oligo","Nutrient-poor (oligotrophic)"],["meso","Moderate (mesotrophic)"],["eu","Nutrient-rich (eutrophic)"]], help:"More nutrients mean more algae; their decay uses up oxygen at the lake bottom and feeds methylating bacteria.", src:"Cantonal lake monitoring (phosphorus, chlorophyll)"},
  {k:"season", tab:"sw", label:"Lake season", type:"select", opts:[["year","Year average"],["summer","Summer: stratified, sunny"],["winter","Winter: mixed, little light"]], help:"Which moment the lake results describe: methylation and the forms in lake water. Summer: stratified, seasonal anoxia at the bottom, strong sunlight at the surface. Winter: mixed and oxic. The multi-year budget always runs the seasonal cycle."},
  {k:"hgEvas", tab:"sw", label:"Hg⁰ escape from lake water", unit:"%/yr", min:0, max:500, show:() => S.metal === "Hg", help:"Sunlight reduces dissolved Hg(II) to Hg⁰ gas, which escapes to air. Year average; the budget runs it twice as fast from May to September and slower in winter. Assumption: 10% of the lake-water Hg per year for deep lakes. Shallow lakes can lose much more."},
  {k:"lakeO2", tab:"sw", label:"Lake bottom-water oxygen", type:"select", opts:[["auto","Estimate from trophic state"],["oxic","Oxic all year"],["seasonal","Seasonal anoxia"],["perm","Permanent anoxia"]], src:"Cantonal lake monitoring"},
  {k:"doc", tab:"sw", label:"Dissolved organic carbon", unit:"mg/L", min:0},
  {k:"lpH", tab:"sw", label:"Lake pH", unit:"–", min:3, max:11},
  {k:"so4", tab:"sw", label:"Sulfate", type:"select", opts:[["low","Low (below 10 mg/L)"],["mod","Moderate (10–50 mg/L)"],["high","High (above 50 mg/L)"]]},
  {k:"wet", tab:"sw", label:"Wetlands in the catchment", type:"select", opts:[["none","None"],["some","Some"],["many","Many"]]},
  {k:"srcE", tab:"rel", label:"Source location E (LV95)", unit:"m", min:2480000, max:2840000, optional:true, help:"Set it on the spread map with Move source. Empty: the preset's place, or the site you filled from the map."},
  {k:"srcN", tab:"rel", label:"Source location N (LV95)", unit:"m", min:1070000, max:1300000, optional:true},
  {k:"rivDist", tab:"bud", label:"Groundwater path to river or lake", unit:"m", gt:0, help:"How far groundwater flows from the source before it seeps into surface water."},
  {k:"fastShare", tab:"bud", label:"Seepage taking fast paths", unit:"%", min:0, max:100, show:I => soilLike(I) && I.aq === "porous", help:"Cracks, root channels and fine particles can carry seepage straight to the water table. 0 = slow matrix flow only. Karst and fractured rock are always treated as fast. Why 0 by default: no generic share exists, and setting one to fit the shooting-range data would tune the model to its own test."},
  {k:"lakeTau", tab:"bud", label:"Lake water residence time", unit:"years", min:0, max:100, help:"Lake Zurich 1.2, Lake Neuchâtel 8.2, Lake Geneva 11.4, Lake Lugano north basin 11.9. Enter 0 if no lake lies downstream.", src:"Canton of Schwyz (Lake Zurich); lake data summaries"},
  {k:"trapEff", tab:"bud", label:"River particles settling in the lake", unit:"%", min:0, max:100, help:"Bulk sediment retention measured at 97–98% in Lake Geneva and Lake Brienz. Metals ride on the finest particles, which settle least, so 90% is a cautious default."},
  {k:"lakeZ", tab:"bud", label:"Lake mean depth", unit:"m", gt:0, max:400, show:I => num(I.lakeTau) > 0, help:"Lake Zurich 49 m and Lake Neuchâtel 64 m (Wikipedia); Lake Geneva 153 m and Lake Lugano north basin 171 m from the developer's memory, not yet checked. Deeper lakes lose dissolved metal more slowly to settling particles."},
  {k:"lakeSSC", tab:"bud", label:"Suspended matter in the lake", unit:"mg/L", gt:0, max:500, show:I => num(I.lakeTau) > 0, help:"Particles in the open lake water that take up dissolved metal and settle. Default 2 mg/L. Why: typical of clear lakes; a rounded judgement, not a Swiss measurement."},
  {k:"vSet", tab:"bud", label:"Settling velocity of lake particles", unit:"m/day", gt:0, max:100, show:I => num(I.lakeTau) > 0, help:"Default 2 m/day. Why: a typical settling velocity of lake particles; a rounded judgement. Removal of dissolved metal by settling = particle-bound share × velocity ÷ depth."},
  {k:"floodEros", tab:"bud", label:"Soil loss in one extreme flood", unit:"t/ha", min:0, max:500, help:"Assumption: 10 t/ha in one event, about 14 years of average arable erosion."},
  {k:"floodSdr", tab:"bud", label:"Flood-eroded soil reaching the river", unit:"%", min:0, max:100, help:"Assumption: 30%. Heavy runoff connects fields to streams."},
  {k:"rlOn", tab:"redox", label:"Redox ladder", type:"select", structural:true, opts:[["off","Off: use the choices on the Soil and Groundwater tabs"],["on","On: calculate them from the data below"]], help:"For users with water-chemistry data. Microbes oxidise organic matter with oxygen first, then nitrate, manganese and iron oxides, then sulfate. From an electron balance the ladder finds the predominant terminal electron-accepting process below the source. It shows the dominant process only; it does not calculate species. Oxygen, nitrate and sulfate come from the Water analysis tab."},
  {k:"satDays", tab:"redox", label:"Days per year the topsoil is water-saturated", unit:"days", min:0, max:366, optional:true, show:I => I.rlOn === "on", help:"Empty keeps the water regime on the Soil tab. Fewer than 14 days: well drained; up to 180: periodically waterlogged; more: permanently. Low organic carbon (under 1%) moves it one step towards oxic.", src:"Site observation; BLW soil suitability map (waterlogging)"},
  {k:"docIn", tab:"redox", label:"Natural biodegradable organic carbon reaching the aquifer", unit:"mg C/L", min:0, max:5000, show:I => I.rlOn === "on", help:"Usually 0.5–2 mg/L under fields and forests; more under wetlands or peat."},
  {k:"orgType", tab:"redox", label:"Organic contamination (electron donor only)", type:"select", structural:true, opts:[["none","None"],["fuel","Fuel or oil spill (petroleum hydrocarbons)"],["leachate","Landfill leachate"],["sewage","Sewage or manure"],["doc","Other organic carbon"]], show:I => I.rlOn === "on", help:"Organic contaminants enter only as electron donors: they use up oxygen, nitrate and the oxides and push the aquifer towards reducing conditions. Their own fate and transformation products are not calculated."},
  {k:"orgHc", tab:"redox", label:"Dissolved hydrocarbons reaching the aquifer", unit:"mg/L", min:0, max:2000, show:I => I.rlOn === "on" && I.orgType === "fuel", help:"From site wells (TPH or BTEX analysis). Fully oxidised, 1 mg gives about 0.42 mmol of electrons (benzene 0.38, toluene 0.39, alkanes 0.44).", src:"Site wells: TPH or BTEX"},
  {k:"orgCod", tab:"redox", label:I => I.orgType === "sewage" ? "Biodegradable COD of the sewage or manure liquid reaching the aquifer" : "Biodegradable COD of the leachate reaching the aquifer", unit:"mg O₂/L", min:0, max:100000, show:I => I.rlOn === "on" && (I.orgType === "leachate" || I.orgType === "sewage"), help:I => "COD counts electrons directly: 1 mg O₂ = 0.125 mmol e⁻. Use BOD, or COD × the biodegradable share" + (I.orgType === "leachate" ? ": about 0.6 in young leachate, below 0.1 in old, methanogenic leachate (Kjeldsen et al. 2002)." : "."), src:"Leachate or effluent analysis (COD, BOD)"},
  {k:"docSrc", tab:"redox", label:"Organic carbon from the contamination reaching the aquifer", unit:"mg C/L", min:0, max:50000, show:I => I.rlOn === "on" && I.orgType === "doc", help:"Biodegradable organic carbon, counted like natural organic carbon (4 electrons per C)."},
  {k:"aqMn", tab:"redox", label:"Reactive manganese oxides in the aquifer", unit:"g/kg", min:0, max:100, show:I => I.rlOn === "on", help:"Reactive iron oxides come from the Groundwater tab."},
  {k:"wcT", tab:"water", label:"Water temperature", unit:"°C", min:0, max:40, optional:true, ph:"10 assumed", help:"Used in the PHREEQC file and to convert a measured Eh to pe."},
  {k:"o2In", tab:"water", label:"Dissolved oxygen", unit:"mg/L", min:0, max:20, src:"Recharge or upstream groundwater (NAQUA, site wells)", help:"Also used by the redox ladder. The default 8 mg/L is a placeholder."},
  {k:"no3In", tab:"water", label:"Nitrate", unit:"mg/L as NO₃", min:0, max:500, help:"Also used by the redox ladder. Default 15 mg/L."},
  {k:"so4In", tab:"water", label:"Sulfate", unit:"mg/L", min:0, max:3000, help:"Also used by the redox ladder. Default 30 mg/L."},
  {k:"wcCa", tab:"water", label:"Calcium", unit:"mg/L", min:0, max:2000, optional:true, ph:"not measured"},
  {k:"wcMg", tab:"water", label:"Magnesium", unit:"mg/L", min:0, max:2000, optional:true, ph:"not measured"},
  {k:"wcNa", tab:"water", label:"Sodium", unit:"mg/L", min:0, max:20000, optional:true, ph:"not measured"},
  {k:"wcK", tab:"water", label:"Potassium", unit:"mg/L", min:0, max:2000, optional:true, ph:"not measured"},
  {k:"wcCl", tab:"water", label:"Chloride", unit:"mg/L", min:0, max:30000, optional:true, ph:"not measured"},
  {k:"wcAlk", tab:"water", label:"Alkalinity", unit:"mg/L as HCO₃⁻", min:0, max:5000, optional:true, ph:"not measured", help:"Empty: the PHREEQC file sets dissolved carbonate from an assumed CO₂ pressure instead."},
  {k:"wcFe", tab:"water", label:"Dissolved iron (Fe²⁺)", unit:"mg/L", min:0, max:500, optional:true, ph:"not measured", help:"Filtered and acidified in the field."},
  {k:"wcMn", tab:"water", label:"Dissolved manganese (Mn²⁺)", unit:"mg/L", min:0, max:100, optional:true, ph:"not measured"},
  {k:"wcH2S", tab:"water", label:"Dissolved sulfide", unit:"mg/L as H₂S", min:0, max:500, optional:true, ph:"not measured"},
  {k:"wcEh", tab:"water", label:"Measured redox potential Eh (vs. SHE)", unit:"mV", min:-500, max:900, optional:true, ph:"not measured", help:"If given, the PHREEQC file holds pe at this value instead of the redox class. Electrode Eh is often not at equilibrium; measured O₂, Fe²⁺ and sulfide are more reliable."},
  {k:"floodPlain", tab:"bud", label:"Flood particles left on floodplains", unit:"%", min:0, max:100, help:"Assumption: 10% of the flood's particle load settles on flooded land."},
  {k:"land", tab:"exp", label:"Land use at the source", type:"select", opts:[["garden","Garden or playground"],["agri","Agriculture"],["forest","Forest"],["ind","Industrial or commercial"]]},
  {k:"drink", tab:"exp", label:"Groundwater used for drinking", type:"select", opts:[["yes","Yes"],["no","No"]]},
  {k:"bw", tab:"exp", label:"Child body weight", unit:"kg", gt:0},
  {k:"ir", tab:"exp", label:"Soil and dust ingestion", unit:"g/d", min:0, max:10, help:"0.25 g/d is the 95th percentile used for the Swiss Hg value."},
  {k:"rba", tab:"exp", label:"Relative bioavailability", unit:"%", min:0, max:100},
  {k:"fish", tab:"exp", label:"Local fish eaten", type:"select", opts:[["none","None"],["monthly","About monthly"],["weekly","Weekly or more"]]}
];
const TABNOTES = {
  rel: () => "",
  site: I => I.preset === "custom" ? (I.siteName ? `Values filled from the map at ${I.siteName}. Edit any of them if you have site data.` : "Custom site values.") : PRESETS[I.preset].note + " Illustrative defaults: replace with MeteoSwiss station normals and site data.",
  air: I => I.medium === "air" ? "How the emission spreads and lands: particle size, release height, wind and rain decide how much falls in the footprint; forests, snow and sealed surfaces decide where it goes next." : I.medium === "road" ? "Wind, forest and drainage values used for the road release." : soilLike(I) ? "Hg⁰ emission and blown dust from the topsoil. The other values apply to releases to air." : "These values apply to releases to air, roads and soils.",
  soil: I => "Kd is estimated from pH, organic carbon and Fe oxides unless you enter a measured value." + (soilLike(I) ? " The topsoil mixing depth sets the topsoil concentration; below it the seepage crosses the subsoil down to the depth of the soil, then the deposits down to the water table (Groundwater tab)." : "") + (I.rlOn === "on" && I.satDays !== "" ? " Water regime: set by the redox ladder." : ""),
  gw: I => (I.medium === "gw" ? "The release enters the aquifer directly." : "Used for leaching from soil and the long-term groundwater estimate.") + (I.rlOn === "on" ? " Redox condition: set by the redox ladder (predominant electron-accepting process)." : ""),
  sw: I => (riverLike(I) ? "River values drive the river calculation. " : "River values apply when the release goes to a river. ") + (S.metal === "Hg" ? "Lake values drive the methylation index." : "Lake oxygen also sets the redox state shown on the profile."),
  bud: () => "These settings drive the mass budget below the results. Flood values are assumptions: replace them with event data if you have it.",
  mic: I => mbOn(I) ? "Microbial processes are on for the topsoil and subsoil. The loose deposits above the water table are taken as too poor in organic carbon for them. As(V) reduction in waterlogged soil and Hg⁰ escape from soil are already in the defaults." : "Off: results use the chemistry of the screening model only. Switch on to see how soil microbes change mobility, form and toxicity.",
  redox: I => I.rlOn === "on" ? "The ladder finds the predominant terminal electron-accepting process below the source. CHemTrace uses it as the aquifer redox condition (and as the soil water regime if you give saturation days); its electron balance appears among the results. It is a first indication only: species distributions need thermodynamics with measured pH and concentrations (PHREEQC export). Switching it off keeps the last calculated values." : "Off. Switch on if you have oxygen, nitrate, sulfate and organic-carbon data for the water reaching the aquifer.",
  water: () => "Optional. Enter your water analysis (filtered samples). The PHREEQC export uses these values in place of its assumed ones, which is what a thermodynamic species calculation needs; oxygen, nitrate and sulfate also feed the redox ladder. pH comes from the Soil, Groundwater or River & lake tab.",
  exp: () => "The child soil-ingestion dose is calculated for gardens and playgrounds.",
  imp: () => ""
};
const MEDIUM_LBL = {soil:"soil", air:"air", road:"a road (traffic)", gw:"groundwater", river:"a river", glacier:"a glacier-fed river (melt)", sewer:"urban drains and sewers", spoil:"excavated rock (fill or tunnel spoil)", waste:"deposited waste (landfill)", rockgl:"a stream draining rock glaciers"};
const BPOS = {air:[1046,58], forest:[470,300], farm:[692,350], site:[740,354], people:[854,330], gw:[790,500], river:[712,432], lake:[1010,436], sediment:[1100,549]};
const RPOS = {stack:[892,298], farm:[640,392], site:[740,392], forest:[500,322], gw:[700,500], river:[780,410], town:[812,378]};
const METHODS_HTML = () => `<ol>
<li><b>Soil Kd.</b> Pb uses the published regression log Kd = 1.99 + 0.42·pH (Carlon et al. 2004, Environmental Pollution 127). Hg(II) is treated as bound to organic matter, Kd = Koc·f<sub>oc</sub> with log Koc 5.5, which reproduces the median soil Kd compiled by Allison &amp; Allison (2005) at 2% organic carbon. For As no robust generic regression exists and US EPA (2004) recommends site-measured values, so the page uses a semi-empirical relation anchored to the Allison &amp; Allison median: log Kd = 2.77 + 0.9·log Fe<sub>ox</sub> − 0.25·max(0, pH−7) + 0.1·max(0, 7−pH), minus 0.3 for high phosphate, 0.7 for As(III) and 0.5 or 1.2 for periodic or permanent waterlogging. All values are clamped to the soil ranges of Allison &amp; Allison (2005). A measured Kd always replaces the default.</li>
<li><b>Topsoil mass balance.</b> dS/dt = J − (k<sub>leach</sub> + k<sub>erosion</sub> + k<sub>other</sub>)·S, with k<sub>leach</sub> = f<sub>r</sub>·q / (d·(θ + ρ<sub>b</sub>·Kd)) and k<sub>erosion</sub> = E·ER / (d·ρ<sub>b</sub>); q = precipitation × infiltration share, d = mixing depth, f<sub>r</sub> = reactive fraction, E = erosion rate, ER = enrichment ratio.</li>
<li><b>Seepage water.</b> C<sub>w</sub> = (f<sub>r</sub>·ΔC + f<sub>bg</sub>·C<sub>bg</sub>) / (Kd + θ/ρ<sub>b</sub>), compared with the AltlV Annex 1 value. For Pb it is capped at the solubility of lead carbonate, about 300 µg/L at pH 7–9, rising to about 10 mg/L in acidic soil (sulfate control), as reported in the FOEN shooting-range study.</li>
<li><b>Erosion to rivers.</b> Load = C<sub>soil</sub>·E·ER·A·SDR. Defaults: 0.7 t/ha/yr on arable land (mean measured at Frienisberg BE, 1997–2007, Prasuhn); 0.3 gardens, 0.05 forest, 1 industrial and 2 t/ha/yr on bare berms and dumps (assumptions). ER 1.5 and sediment delivery ratio 10% are assumptions. River concentration = load ÷ Q, dissolved share 1/(1 + Kd<sub>ss</sub>·SSC).</li>
<li><b>Antimony at shooting ranges.</b> For metallic Pb, Sb is added at 3% of the Pb mass (2–5% in bullets), Kd 20 L/kg below pH 8 and a mobile fraction of 12% (8–15%), with seepage capped at about 5 mg/L (Ca-antimonate solubility). All values from the FOEN shooting-range study.</li>
<li><b>Unsaturated zone below the topsoil.</b> Seepage leaving the topsoil mixing layer crosses two more layers: the subsoil down to the soil base (default 1 m; Kd at the subsoil pH, or the topsoil pH, and 30% of the topsoil organic carbon unless entered) and the loose deposits down to the water table (Kd of the aquifer material under oxic conditions, ρ<sub>b</sub> 1.8 kg/L, water content 0.12). Travel time per layer t<sub>i</sub> = L<sub>i</sub>·(θ<sub>i</sub> + ρ<sub>i</sub>·Kd<sub>i</sub>)/q, summed. Transport follows the 1D advection–dispersion equation with linear sorption, as in ALTEX-1D (LABO): its travel times are inverse-Gaussian with variance Σ 2α·t<sub>i</sub>²/L<sub>i</sub>, dispersivity α = 10% of the depth. The seepage leaving the topsoil (a release of the given duration building up as 1 − e<sup>−kt</sup>, then draining as e<sup>−kt</sup>) is convolved with that distribution; the highest value at the water table and its time are reported. Lead and Cr(III) are capped at their solubility at the pH of each layer. Preferential flow (the fast-path share), colloids and DOC-facilitated transport bypass this.</li>
<li><b>Colloid-facilitated transport (0.23.0).</b> Metal sorbed on mobile soil colloids: C<sub>coll</sub> = S<sub>sorbed</sub> × c<sub>coll</sub>, with c<sub>coll</sub> 20, 10, 3 or 1 mg/L below pH 5.5, 6.5, 7.3 and above (calcium makes colloids coagulate). It travels with the water without retardation, in t = Σ L·θ/q, and the share e<sup>−k<sub>d</sub>·L</sup> passes (k<sub>d</sub> = 2 per m; four times less along fast paths; course exercise 0.5–3.5 per m). It is added to the seepage (filtered samples &lt; 0.45 µm include it) and, after filtration and dilution, to groundwater.</li>
<li><b>Groundwater under the source.</b> C<sub>gw</sub> = C<sub>bg</sub> + [f·C<sub>w</sub> + (1 − f)·C<sub>wt</sub> + C<sub>coll,wt</sub>]/DAF, with C<sub>w</sub> the added seepage leaving the topsoil, C<sub>wt</sub> its highest value at the water table and f the fast-path share (1 in karst and fractured rock), with DAF = 1 + K·i·d<sub>m</sub>/(I·L) and d<sub>m</sub> = √(0.0112·L²) + d<sub>a</sub>·(1 − exp(−L·I/(K·i·d<sub>a</sub>))) ≤ d<sub>a</sub>; L = √area (US EPA Soil Screening Guidance).</li>
<li><b>Direct release to groundwater.</b> C = E / (K·i·W·b). Travel time t = X·R/(K·i/n<sub>e</sub>) with R = 1 + 1.8·Kd<sub>aq</sub>/n<sub>e</sub> in gravel and sand, and R = 1 in karst and fractured rock.</li>
<li><b>Lake scavenging (0.23.0).</b> Dissolved metal leaves the lake with the water, escapes as Hg⁰ and is taken up by settling particles: 1/τ<sub>element</sub> = 1/τ<sub>water</sub> + k<sub>Hg⁰</sub> + f<sub>p</sub>·v<sub>s</sub>/z, with f<sub>p</sub> = Kd<sub>ss</sub>·SSC<sub>lake</sub>/(1 + Kd<sub>ss</sub>·SSC<sub>lake</sub>), lake SSC 2 mg/L, settling velocity 2 m/day and the mean depth z. Recovery after a release stops: C<sub>t</sub> − C<sub>in</sub> = (C<sub>0</sub> − C<sub>in</sub>)·e<sup>−t/τ</sup>.</li>
<li><b>Labile metal (0.23.0).</b> Share bound to dissolved organic carbon = K·DOC/(1 + K·DOC), with K from the bound share at 15 mg/L (Cu, Pb 0.9; Hg 0.95; Ni 0.5; Zn 0.3; Cd 0.2). The rest is free or weakly bound: what DGT samplers measure and organisms take up.</li>
<li><b>Excavated rock (0.23.0).</b> AP = 2 × sulfide-S/32 and NP = 2 × CaCO₃/100 (mol H⁺/kg); NNP = NP − AP. Release = area × thickness × 1.8 t/m³ × metal content × share in sulfides × oxidation rate, held for 100/rate years or until the horizon. The fill is the source layer, at pH 7.8 if NNP ≥ 0 and pH 4 if NNP &lt; 0; its metal outside sulfides is its background.</li>
<li><b>Rock-glacier drainage (0.23.0).</b> Release = catchment area × metal export per km² (Val Costainas 2021–2022: Ni about 85, Zn about 230 kg/km²/yr, Moradi et al. 2024), into the river.</li>
<li><b>River releases.</b> C<sub>tot</sub> = E/Q; default log Kd<sub>ss</sub>: As 4.0, Pb 5.7, Hg 5.3 (medians, Allison &amp; Allison 2005). Snowmelt multiplies Q by 2 and SSC by 3; storm by 5 and 10. The particle-bound load settles in the lake at the trapping efficiency (default 90%).</li>
<li><b>Air releases: deposition by size and weather.</b> The emission is split by chemical form into Hg⁰ gas, Hg(II) gas, fine (&lt; 2.5 µm), coarse (2.5–10 µm) and large (&gt; 10 µm) particles. Each class follows a long-term plume averaged over wind sectors: the ground-level share g(x) = √(2/π)·exp(−H<sub>e</sub>²/2σ<sub>z</sub>²)/σ<sub>z</sub>, capped by a mixing height of ${AIR_HMIX} m (in a valley, your input); large particles sink at their settling velocity (H<sub>e</sub> = H + Δh − v<sub>s</sub>x/u). <b>0.25.0:</b> the annual mean is the frequency-weighted sum over the six Pasquill stability classes (course Air Pollution Modeling and Chemistry, ETH/Empa): σ<sub>z</sub> after Briggs (1973, open country), from 0.20x (A) to 0.016x/(1 + 0.0003x) (F), with σ<sub>z</sub> = 0.06x(1 + 0.0015x)<sup>−½</sup> for neutral D as before; class shares of one year at Zürich-Affoltern (A 6%, B 15%, C 21%, D 9%, E 17%, F 32%), or of an imported station year; class winds from the course's Pasquill table scaled to your mean wind and to stack height with the logarithmic profile. Plume rise Δh after VDI 3782 Part 3 (cold sources below 1.4 MW, Moses &amp; Carson) and Briggs (1975; warm sources; 2.6·(F/(u·s))<sup>⅓</sup> in stable air), growing as 1.6·F<sup>⅓</sup>x<sup>⅔</sup>/u to its final height. In a valley the wind keeps within ±22.5° of the axis and the plume width stops at the valley width. Along the way the plume loses mass by dry deposition, v<sub>d</sub>·g(x)/u per metre, and by rain, W·P/8766/u per metre (W washout coefficient, P precipitation in mm/yr), so no mass is counted twice. Dry deposition velocities over open land and forest (cm/s): Hg(II) gas 1.0 and 1.7, fine 0.1 and 0.3, coarse 0.5 and 1.5, large 3.5 and 4.0; Hg⁰ 0 and 0.06 (leaf uptake). Washout coefficients from US EPA (HHRAP). What lands within the footprint (a circle of the area you set) enters the topsoil mass balance; what lands within 50 km counts as regional deposition; the rest is carried further. The wind direction you set sends a share of the time into a 90° sector and spreads the rest evenly (an imported station year gives 16 sectors per class; a valley, the two directions of its axis); it changes the map and the most exposed point (beyond 100 m), not the totals.</li>
<li><b>Forests, snow and sealed surfaces.</b> Dry deposition is shared between open land, forest and sealed surfaces in proportion to area × deposition velocity; rain deposits by area. Hg⁰ taken up by leaves from April to October reaches the soil with the litter in October and November. Snow cover lasts D = 0.114·h − 32 days at elevation h (Hydrological Atlas of Switzerland plate 3.6, shortened for today's climate), centred on early February at 1000 m; above about 3200 m snow lies all year and the metal is stored. What lands on snow waits in the snowpack; for Hg a share (default 50%, model value 57% at Swiss latitudes, Durnford et al. 2012) returns to air; the rest leaves at melt, with the share you set running off to streams. Rain on sealed surfaces drains as set: direct to water, road shoulders, oil separators, road-runoff treatment plants (SABA) or sewage works, which retain 15%, 100%, 30%, 90% and 70% (Steiner &amp; Hermann 2023 for FOEN).</li>
<li><b>Back to air.</b> Topsoil emits Hg⁰ at F = f·C<sub>soil</sub> (default f = 10 ng/m²/h per mg/kg; ×10 for elemental Hg, ×0.1 for cinnabar), a loss rate k = f·8766·10⁻⁶/(ρ<sub>b</sub>·1000·d) per year. Wind lifts dust from bare ground at a rate set by land use (0.05%/yr industrial, 0.01% fields, 0.005% gardens; assumptions); 30% of it leaves the area.</li>
<li><b>Road traffic.</b> Release = traffic × length × emission factor, with heavy vehicles counted four times. Pb today 0.076 mg per car-km from brake and tyre wear (EMEP/EEA Guidebook 2023); 10 mg per car-km in the leaded-petrol era (assumption). Today 40% lands on the road surface, 50% beside the road and 10% is carried by air; for leaded petrol 20/30/50. Of the road-surface dust, 30% is blown back to the roadside before rain washes the rest into the drains. Of all roadside deposition, 75% stays within 5 m of the road (Sieber, Kawecki &amp; Nowack 2019); that strip is the assessed soil.</li>
<li><b>Urban runoff.</b> Washed off = metal roof area × runoff rate (Cu 1.3, Zn 3.2 g/m² a year; Galster &amp; Helmreich 2022) + other roof and road area × precipitation × runoff coefficient (0.9, 0.8) × runoff concentration (road Cu 65, Zn 440 µg/L from a busy road in Burgdorf, Eawag; other values are assumptions). Combined sewer: overflow share untreated, the rest to the treatment plant, which keeps a metal-specific share in the sludge; separate system: all to the stream; infiltration: a share held in the swale soil, the rest to groundwater. What reaches the river then follows the river calculation, and the effluent is also checked at Q347.</li>
<li><b>Glacier melt.</b> Release = glacier area × ice loss × metal in ice from 1950–1990 × the share of meltwater from that ice. It then follows the river calculation. Pb in that ice: 1.0–2.7 ng/g as decade means (Colle Gnifetti, Sigl et al. 2018); the Hg and As values and the meltwater share are assumptions.</li>
<li><b>Background air.</b> PM10 and PM2.5 are FOEN annual maps (mean of 2023–2025, averaged to 1 km). Background Pb in PM10 and in deposition is the nearest NABEL station of a similar kind (2024); gaseous Hg from the 2022–23 Swiss survey (Osterwalder et al. 2024). They are added to the release for the comparison with the LRV, not to the mass budget.</li>
<li><b>Child soil ingestion.</b> Dose = C<sub>soil</sub>·IR·RBA/BW, with 0.25 g/d and 10 kg as in the Agroscope derivation of the Swiss Hg value. Reference points: As BMDL<sub>05</sub> 0.06 µg/kg bw per day (EFSA 2024); Pb BMDL<sub>01</sub> 0.50 µg/kg bw per day (EFSA 2010); inorganic Hg TWI 4 µg/kg bw per week (EFSA 2012).</li>
<li><b>Hg methylation index (0–10).</b> Bottom-water oxygen (0, 3, 4) + trophic state (0, 0.5, 1) + methylation on settling particles in an oxic water column (0.5, 1, 1.5 by trophic state; Lake Geneva, where sulfate-reducing microbes in settling particles methylate mercury) + wetlands (0, 1, 2) + DOC (0, 1, 1.5) + pH (0, 0.5, 1.5) + sulfate (0, 1, 0.5), capped at 10. A qualitative ranking of known drivers, not a concentration.</li>
<li><b>Lake state and season.</b> With bottom-water oxygen on "estimate", a nutrient-poor lake is taken as oxic and a moderately or very nutrient-rich lake as seasonally anoxic (algae sink and are decomposed in the deep water; many Swiss Plateau lakes behave like this). A seasonally anoxic lake counts as anoxic in summer and oxic in winter; the year setting uses the mean. In lake water, sunlight and algae drive two Hg losses: Hg(II) is reduced to dissolved gaseous Hg⁰ that escapes to air (default 10% of the lake-water Hg per year on average, run in the budget at ×2 from May to September and ×2/7 in the other months; an assumption for deep lakes, scaled from inland-lake evasion of about 1 ng/m²/h, Denkenberger et al. 2012), and methylmercury is broken down by light (Sellers et al. 1996), which lowers its share in summer surface water. The lake box loses mass at the rate 1/τ + k<sub>Hg⁰</sub>. The season setting changes the snapshot results (methylation index, forms in lake water), not the multi-year budget. Methylated arsenic shares in lake water rise with trophic state and in summer (algae methylate As).</li>
<li><b>Redox ladder (optional).</b> An electron balance per litre of water reaching the aquifer, in mmol e⁻/L, that gives the predominant terminal electron-accepting process. Electron donors are natural organic carbon (4·DOC/12) plus any organic contamination, which counts only as an electron donor: dissolved hydrocarbons 0.42 mmol e⁻ per mg (stoichiometry of benzene, toluene and alkanes), biodegradable COD 4/32 per mg O₂, organic carbon 4/12 per mg C. They are set against O₂ (4·O₂/32), then NO₃⁻ (5·NO₃/62). Any surplus reduces the Mn and then the Fe oxides held by the sediment (2 and 1 e⁻ per atom, a stock of a·1000/M·ρ<sub>b</sub>/n<sub>e</sub> per litre of pore water, ρ<sub>b</sub> 1.8 kg/L) in the first ${LAD_ZONE} m (t = stock/surplus·${LAD_ZONE} m/v); once they are used up, sulfate is reduced (8 e⁻), and methanogenesis follows if donors remain. The process reached by the budget year sets the aquifer redox class used for Kd and the indicative forms; days of topsoil saturation set the soil water regime (&lt;14 well drained, ≤180 periodic, more permanent; below 1% organic carbon one step drier). The ladder names the dominant process only; species distributions need thermodynamics with measured pH and concentrations (PHREEQC export, Water analysis tab). It ignores kinetics, pH buffering and mixing.</li>
<li><b>Mass budget.</b> Monthly steps up to the chosen year. Topsoil follows the mass balance above. Leached metal crosses the subsoil and deposits with the travel-time distribution of the unsaturated zone, or arrives at once along fast paths (the fast-path share in gravel; always in karst and fractured rock). It then crosses the aquifer to surface water in t = X·R/v, with R as in the groundwater item and v = K·i/n<sub>e</sub>; while in the aquifer, 1/R of it is dissolved and the rest sorbed. Eroded soil reaches the river at the delivery ratio; the rest stays downslope. In the river the particle-bound share settles in the lake at the trapping efficiency (default 90%; 97–98% measured for bulk sediment in Lake Geneva and Lake Brienz) and the rest passes downstream; the dissolved share mixes into the lake and leaves with first-order flushing over the water residence time, or is scavenged by settling particles (lake scavenging item). For air releases the share not deposited leaves the footprint. A flood removes E<sub>flood</sub>·ER/(d·ρ<sub>b</sub>) of the topsoil metal; part reaches the river with SSC ×10, and part of its particles settles on floodplains. The best estimate spreads return-period floods as expected values; Monte Carlo runs draw random flood years. Mass is conserved: the rows add up to the released mass.</li>
<li><b>Spread map.</b> Terrain comes from the swisstopo profile service on a 50 m grid over a 2.4 km window. Slope uses central differences. The runoff path follows the steepest descent until it meets a stream of the swisstopo VECTOR25 river network, a hollow or the window edge. The terrain direction is a plane fitted within 1 km and is only a stand-in for the groundwater direction you set. Groundwater spread uses the Domenico (1987) continuous plane source without decay: C = C<sub>0</sub>/4 · erfc((x − vt/R)/(2√(α<sub>x</sub>vt/R))) · [erf((y + Y/2)/(2√(α<sub>y</sub>x))) − erf((y − Y/2)/(2√(α<sub>y</sub>x)))] · erf(Z/(2√(α<sub>z</sub>x))), with α<sub>x</sub> = 0.83·(log<sub>10</sub>x)<sup>2.414</sup> m (Xu &amp; Eckstein 1995, as in US EPA BIOSCREEN), α<sub>y</sub> = α<sub>x</sub>/10 and α<sub>z</sub> = α<sub>x</sub>/100. For soil and air releases C<sub>0</sub> is the seepage concentration divided by the DAF, over the source width √A and the DAF mixing depth; it starts at the matrix travel time, and at once for the fast-path share. For direct releases C<sub>0</sub> is the plume concentration over the plume width and mixing thickness. The source is held at its peak, which is cautious. Red marks cells where background plus plume exceeds the chosen standard at the best estimate; amber marks cells where at least 10% of 100 Monte Carlo runs exceed it. Karst is not drawn as a plume. The default erosion is multiplied by S(slope)/S(5%), with the RUSLE slope factor S of McCool et al. (1987), only at a location you set.</li>
<li><b>Forms by phase.</b> Five scenarios change the conditions on top of your inputs (waterlogged: permanently waterlogged soil and an anoxic aquifer; acidified: soil pH −1.5; floods: 1-in-10-year floods; anoxic lake: permanent bottom-water anoxia and many wetlands). The mass budget is rerun for each at the budget year. Topsoil, downslope and floodplain soil keep the non-reactive share in the original form; of the reactive share, θ/(θ + ρ<sub>b</sub>·Kd) is in pore water and the rest on solids. Forms then follow indicative rules from general geochemistry, not fitted to Swiss data: arsenic is mainly As(V) on iron oxides when oxic and As(III) when reducing (As(III) share of solids 5%, 30%, 70% for well drained, periodically and permanently waterlogged soil; of pore water 10%, 50%, 85%), with arsenic sulfides in anoxic sediment; mercury is mainly Hg(II) bound to reduced-sulfur groups of organic matter, with methylmercury at 0.2–3% of soil Hg, 0.4–2% of lake-sediment Hg (Lake Geneva about 0.4%, Lake Maggiore below 2%) and 3–40% of lake-water Hg depending on oxygen and wetlands, and HgS forming in reducing soil and anoxic sediment; lead is mainly bound to organic matter and oxides, with carbonates at pH ≥ 6.5 (20%) or ≥ 7.5 (40%), sulfides under reducing conditions and pyromorphite where phosphate is high. River water passing downstream is split into dissolved and particle-bound with the suspended-matter Kd. Treat the shares as orders of magnitude. These are indicative classes, not a speciation calculation: species distributions need thermodynamics with measured pH and concentrations, for example the PHREEQC export with your analysis on the Water analysis tab.</li>
<li><b>Sensitivity.</b> Spearman rank correlation between each sampled input multiplier and the result across the Monte Carlo runs. A value near ±1 means that input alone sets the order of the results; below 0.1 is noise. It ranks inputs within the stated spreads, so entering a measured value narrows that input and shrinks its bar.</li>
<li><b>Uncertainty.</b> ${MC_N} Monte Carlo runs with a fixed seed. Kd varies log-normally with σ = 0.7 log units for Pb and Hg and 0.8 for As (0.3 when you enter a measured Kd); suspended-matter Kd σ 0.5; erosion σ 0.4 log units; hydraulic conductivity σ 0.3 log units; infiltration ±30%; reactive fraction ×0.5–1.5; deposition share ×0.5–2; background ±30%. The bar shows the 5–95% range, the dot the median and the red tick the limit. These spreads are judgement-based and wider than many site studies would find.</li>
</ol>`;

const clone = o => JSON.parse(JSON.stringify(o));
const num = v => (v === "" || v == null) ? 0 : Number(v);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const SUPS = {"-":"⁻","0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹"};
// results are screening estimates, often uncertain by a factor of 10: show two significant figures, not more
const NF = new Intl.NumberFormat("en-US", {maximumSignificantDigits:2});
const APP_VERSION = "0.26.0", APP_DATE = "2026-12-14";
function fmt(v){
  if(v == null || isNaN(v)) return "–";
  if(!isFinite(v)) return "∞";
  const a = Math.abs(v);
  if(a === 0) return "0";
  if(a >= 1e7 || a < 1e-3){ const p = v.toExponential(1).split("e"); return p[0] + " × 10" + String(Number(p[1])).split("").map(c => SUPS[c] || c).join(""); }
  return NF.format(v);
}
const fmtYr = t => (!isFinite(t) || t > 1e6) ? "> 1 million" : fmt(t);
function fmtPct(p){
  if(!(p > 0)) return "0%";
  const v = p * 100;
  if(v < 0.01) return "<0.01%";
  if(v >= 99) return v >= 99.9999 ? "100%" : ">99%";
  return fmt(v) + "%";
}
const RANK = {info:0, ok:1, check:2, warn:3, crit:4};
const worse = (a, b) => (a == null || RANK[b] > RANK[a]) ? b : a;

let INP = null, RES = null;
S.adv = false; S.tab = "rel";
const SITE_KEYS = new Set(Object.keys(PRESETS.plateau.v));

function freshInputs(pid){ return Object.assign(clone(BASE), clone(PRESETS[pid].v), {preset:pid}); }
function formOf(){ return FORMS[S.metal].find(f => f.id === INP.form) || FORMS[S.metal][0]; }
function loadExample(refresh){
  const ex = EXAMPLES[S.metal];
  INP = Object.assign(freshInputs(ex.preset), clone(ex.v));
  const f = formOf(); INP.form = f.id; if(ex.v.reactive == null) INP.reactive = f.fr;
  if(refresh !== false){ advMetalChanged(); refreshAll(); saveAdv(); }
}
const KD_SIG = {As:0.8, Pb:0.7, Hg:0.7, Cd:0.8, Cu:0.7, Zn:0.8, Ni:0.7, Cr:0.8};
// wetland and organic soils (0.20.1): outside the range where the Kd relations hold. In the out-of-region test all
// poor soil cases after correcting the test inputs were fen, peat or gyttja soils, off in both directions, so the
// best estimate is kept and the uncertainty is widened instead of shifting the relation
const KD_WET = 0.5;
const wetSoil = I => I.drain === "periodic" || I.drain === "perm" || num(I.oc) > 10;
const kdSigOf = (I, m) => num(I.kdSoil) ? 0.3 : KD_SIG[m] + (wetSoil(I) ? KD_WET : 0);
function kdFn0(m, p){
  let lg;
  if(m === "As"){
    // semi-empirical, anchored to the Allison & Allison (2005) soil median (log 3.4) at 5 g/kg Fe-ox and pH 7
    lg = 2.77 + 0.9 * Math.log10(Math.max(p.fe, 0.05)) - 0.25 * Math.max(0, p.pH - 7) + 0.1 * Math.max(0, 7 - p.pH) - (p.pHigh ? 0.3 : 0);
    if(p.sp === "III") lg -= 0.7;
    if(p.drain === "periodic") lg -= 0.5; else if(p.drain === "perm") lg -= 1.2;
    if(p.redox === "suboxic") lg -= 0.3; else if(p.redox === "anoxic") lg -= 1.2; else if(p.redox === "sulfidic") lg -= 0.7;
    lg = clamp(lg, 0.3, 4.3);
  } else if(m === "Pb"){
    // published regression: log Kd = 1.99 + 0.42 pH (Carlon et al. 2004)
    lg = 1.99 + 0.42 * p.pH;
    if(p.redox === "sulfidic") lg += 0.5;
    lg = clamp(lg, 0.7, 5.0);
  } else if(SAUVE[m]){
    // published regressions on pH and organic carbon (Sauvé et al. 2000), kept inside the Allison & Allison (2005) soil range
    const [a, b, c, lo, hi] = SAUVE[m];
    lg = a * p.pH + b * Math.log10(Math.max(p.oc, 0.05)) + c;
    if(p.redox === "sulfidic") lg += 0.5;
    lg = clamp(lg, lo, hi);
  } else if(m === "Cr"){
    // chromate Cr(VI) sorbs weakly (more on iron oxides and at low pH); Cr(III) sorbs and precipitates strongly.
    // Effective Kd of the mix: dissolved = f6/Kd6 + (1 − f6)/Kd3 per unit of total Cr
    const f6 = crF6(p);
    return 1 / (f6 / crKd6(p) + (1 - f6) / CR_KD3);
  } else {
    // Hg(II) bound to organic matter: Kd = Koc x foc with log Koc 5.5 (gives the Allison & Allison median, log 3.8, at 2% OC)
    lg = 5.5 + Math.log10(Math.max(p.oc, 0.02) / 100);
    if(p.redox === "sulfidic") lg += 0.5;
    lg = clamp(lg, 2.2, 5.8);
  }
  return Math.pow(10, lg);
}
/* 0.24.0 (course Environmental Geotechnics, Toolbox Chemistry): (1) the cation Kd relations were fitted on soils up to
   about pH 8 (natural soils stay below about 8.3, calcite); above pH 8.5 they are held at their pH 8.5 value, and the
   cations lose sorption as they form negatively charged hydroxo complexes (Pb(OH)₃⁻, Zn(OH)₃⁻, Zn(OH)₄²⁻, Cu(OH)₃⁻ …),
   which the surfaces repel at high pH: they dissolve again in cement, ash and over-limed soil. (2) Chloride complexes
   (CdCl⁺ …) are treated as not sorbing; 10 mg/L chloride is taken as already inside the relations. Constants: log *β
   (hydrolysis) and log β (chloride) at zero ionic strength from the course table; activity corrections are ignored,
   which slightly overstates complexation (cautious). Ni and Hg are not in the table: Ni is only held at pH 8.5. */
const PH_KD_MAX = 8.5, PH_HOLD = new Set(["Pb", "Cd", "Cu", "Zn", "Ni"]);
const HYD = {Zn:[-8.96, -17.82, -28.05, -40.41], Cu:[-7.95, -16.2, -26.60, -39.74], Pb:[-7.46, -16.94, -28.03, null], Cd:[-9.80, -20.19, -33.5, -47.28]};
function anionShare(m, pH){
  const b = HYD[m]; if(!b) return 0;
  let tot = 1, an = 0;
  b.forEach((lg, i) => { if(lg == null) return; const x = Math.pow(10, lg + (i + 1) * pH); tot += x; if(i >= 2) an += x; });
  return an / tot;
}
const hydF = (m, pH) => pH <= PH_KD_MAX || !HYD[m] ? 1 : Math.max(1e-3, (1 - anionShare(m, pH)) / (1 - anionShare(m, PH_KD_MAX)));
const CLB = {Cd:[1.98, 2.64, 2.3, 1.7], Pb:[1.50, 2.10, 2.00, 1.46], Zn:[0.40, 0.69, 0.48, -2.0], Cu:[0.83, 0.6, -1.87, -3.9]};
const CL0 = 10;     // mg/L chloride taken as already inside the Kd relations (assumption: rain-fed soil water)
const clSum = (m, cl) => { const b = CLB[m]; if(!b) return 1; const L = Math.max(0, cl) / 35453; return 1 + b.reduce((a, lg, i) => a + Math.pow(10, lg) * Math.pow(L, i + 1), 0); };
const clF = (m, cl) => cl > CL0 && CLB[m] ? clSum(m, CL0) / clSum(m, cl) : 1;
function kdFn(m, p){
  const hold = PH_HOLD.has(m) && p.pH > PH_KD_MAX;
  return kdFn0(m, hold ? Object.assign({}, p, {pH:PH_KD_MAX}) : p) * (hold ? hydF(m, p.pH) : 1) * clF(m, p.cl || 0);
}
// chloride in the soil water (0.24.0): your value, else 250 mg/L beside a salted road, else what the waste brings
const clOf = I => I.clSeep !== "" && I.clSeep != null && isFinite(Number(I.clSeep)) ? Math.max(0, Number(I.clSeep)) : I.medium === "road" ? 250 : I.medium === "waste" ? ((WASTE[I.wType] || {}).cl || CL0) : CL0;
// Sauvé et al. (2000): log Kd = a·pH + b·log(OC %) + c; clamp to the Allison & Allison (2005) soil min–max
const SAUVE = {Cd:[0.48, 0.82, -0.65, 0.1, 5.0], Cu:[0.21, 0.51, 1.75, 0.1, 3.6], Zn:[0.62, 0, -0.97, -1.0, 5.0], Ni:[0.72, 0, -1.75, 1.0, 3.8]};
// chromium: Cr(III) Kd = Allison & Allison soil median (log 3.9); Cr(VI) Kd from iron oxides and pH (developer assumption,
// anchored to the Allison & Allison median, log 1.1, at 5 g/kg Fe oxides and pH 7)
const CR_KD3 = Math.pow(10, 3.9);
const crKd6 = p => Math.pow(10, clamp(1.1 + 0.5 * Math.log10(Math.max(p.fe == null ? 5 : p.fe, 0.05) / 5) - 0.2 * ((p.pH == null ? 7 : p.pH) - 7), -0.7, 3.3));
// share of Cr present as Cr(VI): Fe(II), sulfide and organic matter reduce chromate; Mn oxides oxidise a little Cr(III)
const CR_F6_REDOX = {oxic:1, suboxic:0.5, anoxic:0.05, sulfidic:0.01}, CR_F6_DRAIN = {well:0.8, periodic:0.3, perm:0.05};
function crF6(p){
  const v = p.redox ? CR_F6_REDOX[p.redox] : CR_F6_DRAIN[p.drain || "well"];
  const f = p.f6m == null ? 1 : p.f6m;      // microbial reduction (0.22.0): Cr(VI) left after bioreduction
  return (p.sp === "III" ? (v == null ? 1 : v) * 0.01 : (v == null ? 1 : v)) * f;      // released as Cr(III): about 1% oxidised in oxic conditions (assumption)
}
// Cr(OH)3 keeps dissolved Cr(III) below about 50 µg/L at pH 5–12 (Palmer & Puls 1994); far more soluble in acidic water
const crCap = pH => pH >= 5 ? 50 : Math.min(1e5, 50 * Math.pow(10, 1.5 * (5 - pH)));
const cr6Of = (I, m, added, f6m) => m === "Cr" ? Math.max(0, added) * crF6({sp:(FORMS.Cr.find(f => f.id === I.form) || {}).sp, drain:I.drain, f6m}) : 0;
// Pb solubility in soil solution: about 0.3 mg/L (carbonate control) at pH 7-9, about 10 mg/L (sulfate control) in acidic soil
function pbCap(pH){
  if(pH > 9.5) return 1e5;
  const lg = pH <= 5 ? 4.0 : pH >= 7 ? 2.48 : 4.0 - (pH - 5) / 2 * 1.52;
  return Math.pow(10, lg);
}
const SB_CAP = 5000; // Ca-antimonate solubility, about 4-6 mg/L
// 0.24.0: above pH 8.5 the oxide or hydroxide limits dissolved Zn, Cu, Pb and Cd (course Toolbox Chemistry, Table 1:
// zincite, tenorite, litharge, Cd(OH)₂), counting the hydroxo complexes, which make them soluble again at high pH
const HYD_SOL = {Zn:11.12, Cu:7.64, Pb:12.62, Cd:13.72};   // log *Ks for MeO(s) or Me(OH)₂(s) + 2H⁺ ⇌ Me²⁺ + H₂O
function hydCap(m, pH){
  const b = HYD[m]; if(!b || HYD_SOL[m] == null) return Infinity;
  const free = Math.pow(10, HYD_SOL[m] - 2 * pH);
  return free * (1 + b.reduce((a, lg, i) => a + (lg == null ? 0 : Math.pow(10, lg + (i + 1) * pH)), 0)) * MW[m] * 1e6;   // µg/L
}
// solubility limit of dissolved metal at a given pH, or null where none applies
function capFnOf(m, sp){
  if(m === "Pb") return pH => Math.min(pbCap(pH), pH > PH_KD_MAX ? hydCap(m, pH) : Infinity);
  if(m === "Cr") return sp === "III" ? crCap : null;
  if(HYD_SOL[m] != null) return pH => pH > PH_KD_MAX ? hydCap(m, pH) : Infinity;
  return null;
}
// RUSLE slope steepness factor (McCool et al. 1987); default erosion is scaled relative to an assumed 5% slope
function slopeS(pct){ const t = Math.atan(Math.max(0, pct) / 100), s = Math.sin(t); return pct < 9 ? 10.8 * s + 0.03 : 16.8 * s - 0.5; }
const dispOf = I => clamp((I.dispF === "" || I.dispF == null ? 10 : num(I.dispF)) / 100, 0.01, 1);   // dispersivity, share of the distance
const fastOf = I => I.aq === "porous" ? clamp(num(I.fastShare) / 100, 0, 1) : 1;                           // share of seepage on fast paths
const slopeFactor = I => num(I.slope) > 0 ? slopeS(Number(I.slope)) / slopeS(5) : 1;
function erosDefault(I){
  const f = formOf();
  const base = f.site ? 2 : {agri:0.7, garden:0.3, forest:0.05, ind:1}[I.land];
  return base * slopeFactor(I);
}
const erosRate = I => num(I.eros) || erosDefault(I);
const resuspOf = I => I.resusp !== "" && I.resusp != null ? num(I.resusp) : I.medium === "road" ? 0.01 : ({ind:0.05, agri:0.01, garden:0.005, forest:0}[I.land] || 0);
function dafFn(Kmy, i, da, I, L){
  const Ki = Kmy * i;
  const d = Math.min(da, Math.sqrt(0.0112 * L * L) + da * (1 - Math.exp(-(L * I) / (Ki * da))));
  return {d, daf: 1 + Ki * d / (I * L)};
}
// lake bottom-water oxygen: 0 oxic, 1 seasonal anoxia, 2 permanent anoxia (or seasonal anoxia during summer)
const lakeO2Of = I => I.lakeO2 === "auto" ? ({oligo:"oxic", meso:"seasonal", eu:"seasonal"}[I.troph] || "oxic") : I.lakeO2;
function lakeLevel(I, ignoreSeason){
  const b = {oxic:0, seasonal:1, perm:2}[lakeO2Of(I)] || 0;
  if(ignoreSeason || b !== 1 || !I.season || I.season === "year") return b;
  return I.season === "summer" ? 2 : 0;
}
const lakeLabel = I => { const l = lakeLevel(I), base = lakeO2Of(I); return (l === 2 ? (base === "seasonal" ? "anoxic in summer" : "permanently anoxic") : l === 1 ? "seasonally anoxic" : (base === "seasonal" ? "oxic in winter" : "oxic")) + (I.lakeO2 === "auto" ? " (from trophic state)" : ""); };
const SEASON_EVAS = {year:1, summer:2, winter:2 / 7};   // 5 summer months ×2 and 7 winter months ×2/7 average to 1
function methylIndex(I){
  // 0.23.0: even in an oxic water column, settling particles host methylating (sulfate-reducing) microbes (Lake Geneva)
  let s = [0, 3, 4][lakeLevel(I)] + ({oligo:0, meso:0.5, eu:1}[I.troph] || 0) + (lakeLevel(I) === 0 ? ({oligo:0.5, meso:1, eu:1.5}[I.troph] || 0) : 0);
  s += {none:0, some:1, many:2}[I.wet];
  s += I.doc > 5 ? 1.5 : I.doc >= 2 ? 1 : 0;
  s += I.lpH < 6 ? 1.5 : I.lpH < 7.5 ? 0.5 : 0;
  s += {low:0, mod:1, high:0.5}[I.so4];
  return Math.min(10, s);
}
function soilStatus(m, Cs, land, cr6){
  let rem = land === "garden" ? LIM.remGarden[m] : land === "agri" ? LIM.remAgri[m] : null;
  const trig = trigOf(m, land);
  const guide = LIM.guide[m];
  const useTxt = land === "garden" ? "gardens and playgrounds" : "agriculture";
  if(m === "Cr" && rem){
    if(cr6 > rem) return ["crit","Exceeds remediation value", `AltlV Annex 3 remediation value for Cr(VI) in ${useTxt}: ${rem} mg/kg; Cr(VI) here about ${fmt(cr6)} mg/kg`];
    rem = null;
  }
  if(rem && Cs > rem) return ["crit","Exceeds remediation value", `AltlV Annex 3 remediation value for ${useTxt}: ${rem} mg/kg`];
  if(trig && Cs > trig) return ["warn","Above trigger value", `VBBo trigger value for ${m === "Cu" ? "fodder crops" : land === "garden" ? "food crops" : "food and fodder crops"}: ${trig} mg/kg`];
  if(guide && Cs > guide) return ["warn","Above guide value", `VBBo guide value: ${guide} mg/kg`];
  const refs = [guide ? `guide ${guide}` : null, trig ? `trigger ${trig}` : null, rem ? `remediation ${rem}` : null].filter(Boolean);
  if(!refs.length) return ["info","No Swiss value", m === "As" ? "No VBBo value for As; the AltlV value (50 mg/kg) covers only gardens and playgrounds" : "No Swiss soil value for this land use"];
  return ["ok","Below Swiss values", "Swiss values (mg/kg): " + refs.join(", ")];
}

/* ================= UNSATURATED ZONE BELOW THE TOPSOIL (0.21.0) =================
   The topsoil mixing layer (20–50 cm) is only the top of the path to groundwater. Below it the seepage crosses
   the rest of the soil (subsoil, to the soil base) and the loose deposits above the water table. Each layer
   holds metal with its own Kd; the travel time adds up layer by layer and spreads by dispersion. As in the
   German leachate-prognosis tool ALTEX-1D (LABO): 1D advection–dispersion with linear sorption, a finite
   source that stops or declines, and the concentration judged where the seepage reaches the water table.
   The travel time of the advection–dispersion equation is inverse-Gaussian; layers in series are combined
   with the same mean and variance. Dispersivity = a share of the travel distance (10% by default). */
const VZ_RHO = 1.8;     // bulk density of the loose deposits, kg/L (as in the aquifer retardation)
const VZ_NB = 32;       // bins of the travel-time distribution
// complementary error function with small relative error (Numerical Recipes erfcc, < 1.2e-7), as ln for x ≥ 0
function lnErfc(x){
  const t = 1 / (1 + 0.5 * x);
  return Math.log(t) - x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))));
}
const PhiN = z => z >= 0 ? 1 - 0.5 * Math.exp(lnErfc(z / Math.SQRT2)) : 0.5 * Math.exp(lnErfc(-z / Math.SQRT2));
// inverse-Gaussian CDF with mean mu and coefficient of variation cv (shape λ = mu / cv²)
function igCdf(t, mu, cv){
  if(!(t > 0)) return 0;
  const lam = mu / (cv * cv), r = Math.sqrt(lam / t), a = r * (t / mu - 1), b = r * (t / mu + 1);
  return Math.min(1, PhiN(a) + 0.5 * Math.exp(2 * lam / mu + lnErfc(b / Math.SQRT2)));
}
// travel-time distribution as VZ_NB boxes of equal log width: edges e[0..NB] (years), masses w[j], and w[j]/width
function vzKernel(mu, cv){
  const e = new Float64Array(VZ_NB + 1), w = new Float64Array(VZ_NB), iw = new Float64Array(VZ_NB);
  if(!(mu > 0) || !isFinite(mu)) return {e, w, iw, a:e, none:!(mu > 0), inf:!isFinite(mu)};
  const s = Math.sqrt(Math.log(1 + cv * cv)), lo = Math.log(mu) - 3.5 * s, hi = Math.log(mu) + 6.5 * s;
  for(let j = 0; j <= VZ_NB; j++) e[j] = Math.exp(lo + (hi - lo) * j / VZ_NB);
  let Fp = igCdf(e[0], mu, cv); const F0 = Fp;
  for(let j = 0; j < VZ_NB; j++){ const F1 = igCdf(e[j + 1], mu, cv); w[j] = Math.max(0, F1 - Fp); Fp = F1; }
  w[0] += F0; w[VZ_NB - 1] += Math.max(0, 1 - Fp);     // the thin tails join the end boxes, so the masses sum to 1
  for(let j = 0; j < VZ_NB; j++) iw[j] = w[j] / (e[j + 1] - e[j]);
  return {e, w, iw, a:e, mu};
}
// the layers below the topsoil for a given Kd of the subsoil and of the deposits
function vzLayers(I, d, q, kdS, kdD, kdC){
  const wt = Math.max(0, num(I.wt)), base = Math.max(d, (num(I.soilBase) || 100) / 100);
  const L2 = Math.max(0, Math.min(base, wt) - d), L3a = Math.max(0, wt - Math.max(base, d));
  // 0.24.0: deposits with their texture, and an optional clay layer at their base (water still passes: unit gradient)
  const tx = texOf(I), thV = num(I.thetaV) || tx.th, C = TEX.clay;
  const Lc = Math.min(L3a, Math.max(0, num(I.clayTh))), L3 = L3a - Lc, kc = kdC == null ? kdD : kdC;
  const t2 = L2 * (I.theta + I.rhob * kdS) / q, t3 = L3 * (thV + tx.rho * kdD) / q, tc = Lc * (C.th + C.rho * kc) / q;
  return [{id:"sub", L:L2, top:d, bot:d + L2, Kd:kdS, theta:I.theta, rho:I.rhob, t:t2, G:G_SUB},
          {id:"dep", L:L3, top:d + L2, bot:d + L2 + L3, Kd:kdD, theta:thV, rho:tx.rho, t:t3, G:tx.G},
          {id:"clay", L:Lc, top:d + L2 + L3, bot:d + L2 + L3 + Lc, Kd:kc, theta:C.th, rho:C.rho, t:tc, G:C.G}];
}
function vzMoments(lay, fd){
  const Lz = lay.reduce((s, x) => s + x.L, 0), mu = lay.reduce((s, x) => s + x.t, 0);
  if(!(Lz > 0) || !(mu > 0)) return {Lz, mu:0, cv:0, dShare:0};
  // spreading D = α·v + Dp (course toolbox: dispersion plus pore diffusion). For a layer with travel time t, length L
  // and retardation R the variance of the arrival time is 2·α·t²/L from dispersion and 2·Dp·t³/(L²·R) from diffusion,
  // Dp = G·D0 (0.24.0); diffusion matters only when the seepage nearly stops (under a seal or in clay)
  let vA = 0, vD = 0;
  const al = fd * Lz;
  lay.forEach(x => { if(!(x.L > 0) || !(x.t > 0) || !isFinite(x.t)) return; vA += 2 * al * x.t * x.t / x.L;
    vD += 2 * (x.G || 0) * D0_W * x.t * x.t * x.t / (x.L * x.L * (1 + x.rho * x.Kd / x.theta)); });
  const v = vA + vD;
  return {Lz, mu, cv:Math.max(0.05, Math.sqrt(v) / mu), dShare:v > 0 ? vD / v : 0};
}
/* Source shape at the base of the topsoil, scaled to 1 at its peak: a continuous release of Te years builds up
   as 1 − e^(−kt) and then declines as e^(−k(t−Te)); a single event declines from the start. Γ is its integral
   from 0 to t; clipping at level s (a solubility cap in the topsoil) is integrated exactly. */
function vzShape(k, Te, pulse, s){
  k = Math.max(k, 1e-12);
  const em = x => -Math.expm1(-x);                     // 1 − e^(−x)
  const ik = t => { if(t <= 0) return 0; const x = k * t; return x < 1e-6 ? k * t * t / 2 * (1 - x / 3) : t - em(x) / k; };   // ∫0^t (1 − e^(−kτ)) dτ
  const ip = t => t <= 0 ? 0 : (k * t < 1e-9 ? t : em(k * t) / k);                                                           // ∫0^t e^(−kτ) dτ
  const nC = pulse ? 1 : em(k * Te) || 1e-300;
  const G = pulse ? ip : t => (ik(t) - ik(t - Te)) / nC;
  const val = pulse ? t => (t < 0 ? 0 : Math.exp(-k * t)) : t => (t <= 0 ? 0 : (t <= Te ? em(k * t) : em(k * Te) * Math.exp(-k * (t - Te))) / nC);
  if(!(s < 1)) return {G, val, peakT:pulse ? 0 : Te};
  const t1 = pulse ? 0 : (k > 0 ? -Math.log1p(-s * nC) / k : s * Te), t2 = (pulse ? 0 : Te) + (k > 0 ? Math.log(1 / s) / k : Infinity);
  const Gc = t => { const g = G(t); if(t <= t1) return g; const tt = Math.min(t, t2); return g - (G(tt) - G(t1) - s * (tt - t1)); };
  return {G:Gc, val:t => Math.min(s, val(t)), peakT:pulse ? 0 : Te};
}
// concentration at the water table (as a share of the unclipped peak at the base of the topsoil) at time t
function vzAt(K, sh, t){
  let c = 0, gp = sh.G(t - K.e[0]);
  if(gp === 0) return 0;
  for(let j = 0; j < VZ_NB; j++){ const g = sh.G(t - K.e[j + 1]); c += K.iw[j] * (gp - g); if(g === 0) break; gp = g; }
  return c;
}
// highest value at the water table and when it occurs: a coarse grid with points near the expected peak, then golden section
function vzPeak(K, sh, Te){
  if(K.none) return {v:sh.val(sh.peakT), t:sh.peakT};
  if(K.inf) return {v:0, t:Infinity};
  const t0 = K.e[0], t1 = Te + K.e[Math.round(VZ_NB * 0.6)], ts = [];
  for(let i = 0; i <= 16; i++) ts.push(t0 + (t1 - t0) * i / 16);
  [0.6, 0.8, 1, 1.25, 1.6].forEach(f => { ts.push(K.mu * f); ts.push(Te + K.mu * f); });
  ts.sort((x, y) => x - y);
  let best = -1, bi = 0;
  const cs = ts.map(t => vzAt(K, sh, t));
  cs.forEach((c, i) => { if(c > best){ best = c; bi = i; } });
  let x0 = ts[Math.max(0, bi - 1)], x1 = ts[Math.min(ts.length - 1, bi + 1)];
  const g = (Math.sqrt(5) - 1) / 2;
  let xa = x1 - g * (x1 - x0), xb = x0 + g * (x1 - x0), fa = vzAt(K, sh, xa), fb = vzAt(K, sh, xb);
  for(let it = 0; it < 16; it++){
    if(fa > fb){ x1 = xb; xb = xa; fb = fa; xa = x1 - g * (x1 - x0); fa = vzAt(K, sh, xa); }
    else { x0 = xa; xa = xb; fa = fb; xb = x0 + g * (x1 - x0); fb = vzAt(K, sh, xb); }
  }
  const tm = (x0 + x1) / 2, cm = vzAt(K, sh, tm);
  return cm >= best ? {v:cm, t:tm} : {v:best, t:ts[bi]};
}
// spread a mass released in month i over the months it arrives at the water table (difference array D, length n + 1)
function vzSpread(D, i, x, K, dt, n){
  if(K.none){ D[i] += x; if(i + 1 <= n) D[i + 1] -= x; return; }
  if(K.inf) return;
  for(let j = 0; j < VZ_NB; j++){
    if(!(K.w[j] > 0)) continue;
    const s = i + Math.round(K.e[j] / dt); if(s >= n) break;
    const e = Math.max(s + 1, i + Math.round(K.e[j + 1] / dt)), v = x * K.w[j] / (e - s);
    D[s] += v; if(e <= n) D[e] -= v;
  }
}
// the same for a monthly series of concentrations (prefix sums P of length n + 1): value at month i
function vzConvAt(P, i, K, dt){
  if(K.none) return P[i + 1] - P[i];
  if(K.inf) return 0;
  let c = 0;
  for(let j = 0; j < VZ_NB; j++){
    if(!(K.w[j] > 0)) continue;
    const s = Math.round(K.e[j] / dt); if(s > i) break;
    const e = Math.max(s + 1, Math.round(K.e[j + 1] / dt)), hiI = i - s + 1, loI = Math.max(0, i - e + 1);
    c += K.w[j] * (P[hiI] - P[loI]) / (e - s);
  }
  return c;
}
// 0.24.0: the same on a stretched time axis τ (years of normal seepage), for months whose seepage is cut by a seal:
// travel through the unsaturated zone advances with the cumulative seepage. c = monthly values, tau = τ at month
// boundaries, CI = cumulative ∫c dτ at the same boundaries
function vzConvTau(c, tau, CI, i, K){
  if(K.none) return c[i];
  if(K.inf) return 0;
  const n = c.length, T = tau[i + 1];
  const cum = x => { if(x <= 0) return 0; if(x >= tau[n]) return CI[n]; let lo = 0, hi = n; while(hi - lo > 1){ const mid = (lo + hi) >> 1; if(tau[mid] <= x) lo = mid; else hi = mid; } return CI[lo] + c[lo] * (x - tau[lo]); };
  let out = 0;
  for(let j = 0; j < VZ_NB; j++){
    if(!(K.w[j] > 0)) continue;
    const hi = T - K.e[j]; if(hi <= 0) break;
    out += K.w[j] * (cum(hi) - cum(T - K.e[j + 1])) / (K.e[j + 1] - K.e[j]);
  }
  return out;
}
/* ================= MICROBIAL PROCESSES IN SOIL AND SUBSOIL (0.22.0, optional) =================
   Off (default): the chemistry of the screening model. On: four groups of processes that soil microbes drive,
   applied to the topsoil and the subsoil (the loose deposits are taken as too poor in organic carbon):
   redox (Cr(VI) bioreduction), methylation (methylmercury, volatile methyl arsines), sulfide precipitation by
   sulfate-reducing bacteria, and dissolved organic carbon (DOC) from decomposition that keeps Cu, Pb and others in
   solution. As(V) reduction in waterlogged soil and Hg(II) reduction to Hg⁰ are already in the defaults (the water-regime
   Kd change and the measured soil Hg⁰ emission include the microbes' work) and are not added again. */
const MB_O2 = {well:0.1, periodic:0.3, perm:1};          // Cr(VI) bioreduction: share of the anaerobic rate by water regime (developer assumption)
const MB_FDOC = {Cu:0.9, Pb:0.9, Hg:0.95, Ni:0.5, Zn:0.3, Cd:0.2};   // share of dissolved metal bound to DOC in topsoil solution (developer assumption)
const MB_DOC0 = 15;                                      // mg/L DOC already inside the Kd relations (Fest 2007: 12–14 mg/L in column solutions of dried Dutch sandy topsoils)
const MB_MEHG = {well:0.005, periodic:0.01, perm:0.03};  // methylmercury share of soil Hg (Grigal 2003: below 1% in soils; wetlands produce MeHg)
const MB_MEHG_W = {well:0.02, periodic:0.1, perm:0.3};   // methylmercury share of dissolved Hg in soil water (as in the forms by phase)
const MB_ASVOL = {well:1e-6, periodic:5e-6, perm:1e-5};  // per year: As methylated and volatilised (Mestrot et al. 2011, field: up to 240 mg/ha/yr at 11 mg/kg)
const mbOn = I => I.microbes === "on";
const drainOf = I => MB_O2[I.drain] != null ? I.drain : "well";
// Kd factor from sulfides and extra DOC; applied to the calculated Kd of topsoil and subsoil, not to a measured one
// 0.23.0: sulfides from a budget of reducible sulfate (permanently waterlogged soil only; periodically waterlogged soil
// forms sulfides when wet and oxidises them when dry, so no net retention); cM = content of this metal, mg/kg
function mbKdFactor(I, m, cM){
  if(!mbOn(I)) return 1;
  const fS = drainOf(I) === "perm" ? sulfShare(I, m, cM) : 0;
  const doc = 1 + (MB_FDOC[m] || 0) * Math.max(0, num(I.docX)) / MB_DOC0;
  return 1 / (1 - fS) / doc;
}
// Cr(VI) bioreduction rate in the topsoil, per year: the anaerobic rate scaled by water regime and organic carbon
const mbCrK = I => mbOn(I) ? Math.max(0, num(I.crK)) * 365 * MB_O2[drainOf(I)] * clamp(num(I.oc) / 2, 0.25, 4) * mbTemp(I) : 0;
/* ================= 0.23.0: SULFIDE BUDGET, COLLOIDS, LAKE SCAVENGING, LABILE METAL, TEMPERATURE, NEW SOURCES =================
   Changes suggested by the course Biogeochemistry of Trace Elements (ETH/Eawag). */
const MW = {As:74.92, Hg:200.59, Pb:207.2, Cd:112.41, Cu:63.55, Zn:65.38, Ni:58.69, Cr:52.0};   // g/mol
// metals take the sulfide in order of their sulfide insolubility (Rickard & Luther 2006): HgS 3e-41, CuS 5e-19,
// CdS 1e-18, PbS 4e-17, ZnS 1e-13, NiS 3e-10 mol/L; nickel comes last and loses out when sulfide is scarce
const SULF_ORDER = ["Hg", "Cu", "Cd", "Pb", "Zn", "Ni"];
// share of the metal bound as sulfide when sRed mmol/kg of sulfate is reduced; cM = content of this metal (mg/kg),
// the other metals compete with their background contents
function sulfShare(I, m, cM){
  if(!SULF_ORDER.includes(m)) return 0;
  let left = Math.max(0, num(I.sRed));
  for(const x of SULF_ORDER){
    const n = (x === m ? Math.max(0, cM) : Math.max(0, num(I.bg && I.bg[x]))) / MW[x];   // mmol/kg
    if(x === m) return n > 0 ? clamp(left / n, 0, 0.9) : 0;   // at most 90%: part forms mobile sulfide colloids, the reaction is incomplete
    left = Math.max(0, left - n);
  }
  return 0;
}
// microbial rates follow temperature: ×2 per 10 °C (common rule for soil respiration), relative to 25 °C incubations
const MB_Q10 = 2, mbTemp = I => Math.pow(MB_Q10, (tlT0(I) - 25) / 10);
// colloid-facilitated transport: mobile colloids in seepage (mg/L) are many in decalcified acidic soils with rainwater and
// few in calcareous soils, where Ca²⁺ makes them coagulate (Schulze–Hardy rule); filtration k_d per metre (course exercise: 0.5–3.5)
const collOn = I => I.collOn !== "off";
const collConc = I => I.collC !== "" && I.collC != null && isFinite(Number(I.collC)) ? Math.max(0, Number(I.collC)) : (I.pH < 5.5 ? 20 : I.pH < 6.5 ? 10 : I.pH < 7.3 ? 3 : 1);
const collKd = I => num(I.collK) > 0 ? num(I.collK) : 2;
// share of dissolved metal bound to DOC at a given DOC (mg/L), from the binding share at 15 mg/L; the rest is labile
const docBound = (m, doc) => { const f0 = MB_FDOC[m] || 0; if(!(f0 > 0) || !(doc > 0)) return 0; const K = f0 / (1 - f0) / MB_DOC0; return K * doc / (1 + K * doc); };
// excavated rock or tunnel spoil: acid–base accounting and sulfide oxidation (course: AP from pyrite S, NP from carbonate C)
const SPOIL_RHO = 1800;   // kg/m³ placed rock (assumption)
function spoilABA(I){
  const AP = 2 * num(I.spS) / 32, NP = 2 * num(I.spCarb) * 10 / 100;    // mol H⁺/kg: 1 mol pyrite-S → 2 mol H⁺; 1 mol CaCO3 buffers 2 mol H⁺
  const kox = num(I.spOx) / 100, NNP = NP - AP;
  return {AP, NP, NNP, kox, tAcid: AP > 0 && kox > 0 ? NP / (AP * kox) : Infinity, pH: NNP >= 0 ? 7.8 : 4.0};
}
const spoilRate = (I, m) => num(I.area) * num(I.spThick) * SPOIL_RHO * num(I.spRock && I.spRock[m]) * num(I.spSulf) / 100 * num(I.spOx) / 100 * 1e-6;   // kg/yr
// the fill becomes the source layer: its pH from the acid–base balance, its thickness as mixing depth, all metal reactive;
// the natural soil and the water table lie below the fill
// acid-generating rock is first buffered (pH 7.8, while the carbonate lasts) and then acidic (pH 4): each metal takes the
// phase where it is more mobile (0.23.1): cations at pH 4, arsenate (sorbs more at low pH) at pH 7.8
const spoilPH = (a, m) => a.NNP >= 0 ? 7.8 : (m === "As" ? 7.8 : 4.0);
function spoilEff(I, m){
  if(I.medium !== "spoil") return I;
  const a = spoilABA(I), th = Math.max(0.1, num(I.spThick));
  const bg = {}; MLIST.forEach(x => { bg[x] = num(I.spRock && I.spRock[x]) * (1 - clamp(num(I.spSulf) / 100, 0, 1)); });   // the metal not in sulfides
  return Object.assign({}, I, {pH:spoilPH(a, m || S.metal), depthMix:th * 100, reactive:100, land:"ind", rhob:SPOIL_RHO / 1000, theta:0.15, wt:num(I.wt) + th, soilBase:th * 100 + (num(I.soilBase) || 100), bg});
}
// acid drainage from degrading rock glaciers (pyrite oxidation in permafrost; Val Costainas, Graubünden)
const ROCKGL_M = new Set(["Ni", "Zn", "Cu"]);
const RG_YIELD = {Ni:85, Zn:230, Cu:30, As:0, Hg:0, Pb:0, Cd:0, Cr:0};   // kg per km² of catchment and year
const rockglRate = (I, m) => num(I.rgArea) * num(I.rgYield && I.rgYield[m]);
/* ================= 0.24.0: LANDFILL OR DEPOSITED WASTE (course Environmental Geotechnics, ETH) =================
   The waste body is the source layer (like the excavated-rock fill). Its pH follows the acid neutralisation capacity:
   lime (portlandite) keeps it near pH 12.4 for years to decades, carbonate at pH 8 for centuries, then it turns acidic
   (course figure: pH 12 → 8 → 4). Each metal is judged in the phase within the horizon where it is most mobile. */
const WASTE = {
  ash:{label:"Incineration bottom ash (slag), metals recovered", alk:20, oc:2, cl:500},
  cdw:{label:"Construction rubble or street sweepings", alk:0, oc:1, cl:10},
  cem:{label:"Cement-stabilised waste or concrete rubble", alk:50, oc:0.5, cl:10}
};
const WASTE_RHO = 1.7, WASTE_TH = 0.27;            // course: bulk density 1.7 g/cm³, water content about 27%
const WASTE_PH = [12.4, 8, 4];                     // saturated portlandite (toolbox), calcite, buffers used up (course figure)
const WASTE_ACID = 0.005;                          // eq/L: seepage with soil CO₂ dissolves about 2.5 mmol/L of calcite (judgement)
const LINER_LIFE = 50, LINER_HEAD = 0.3;           // course: technical barriers designed for 50 years; leachate head on the liner 0.3 m (judgement)
const LINER = {
  none:{label:"None (old landfill or deposit)", th:0, q:null},
  min:{label:"Mineral liner 0.8 m, k ≤ 10⁻⁹ m/s (types C–E)", th:0.8, q:1e-9 * YEAR_S * (LINER_HEAD + 0.8) / 0.8},
  comp:{label:"Plastic sheet on a 0.5 m mineral liner", th:0.5, q:0.0005}       // leakage through defects, about 0.5 mm a year (judgement)
};
const wTypeOf = I => WASTE[I.wType] || WASTE.ash;
const wAlkOf = I => I.wAlk !== "" && I.wAlk != null && isFinite(Number(I.wAlk)) ? Math.max(0, Number(I.wAlk)) : wTypeOf(I).alk;
const wOcOf = I => num(I.wOC) || wTypeOf(I).oc;
function wastePhases(I){
  const H = Math.max(0.1, num(I.wThick)), q = Math.max(1e-6, num(I.precip) / 1000 * num(I.infil) / 100);
  const t1 = wAlkOf(I), cap = 2 * Math.max(0, num(I.wCarb)) * WASTE_RHO * 1000 * H, rate = q * 1000 * WASTE_ACID;   // eq/m², eq/(m²·yr)
  return {H, q, t1, carbYr:cap / rate, t2:t1 + cap / rate};
}
const wPhaseAt = (ph, tau) => tau < ph.t1 ? 0 : tau < ph.t2 ? 1 : 2;
const wLeakOf = (I, q) => { const L = LINER[I.wLiner] || LINER.none; return L.q == null ? 1 : Math.min(1, L.q / Math.max(1e-9, q)); };
const wStock = (I, m) => num(I.area) * Math.max(0.1, num(I.wThick)) * WASTE_RHO * 1000 * num(I.wConc && I.wConc[m]) * clamp(num(I.wReact), 0, 100) / 100 * 1e-6;   // kg
// Kd from an eluate test at water:solid 10:1: sorbed = leachable content − 10 L/kg × eluate
function wEluKd(I, m){
  const e = num(I.wElu && I.wElu[m]); if(!(e > 0)) return null;
  const c = num(I.wConc && I.wConc[m]) * clamp(num(I.wReact), 0, 100) / 100 * 1000;      // µg/kg
  return Math.max(0.05, (c - 10 * e) / e);
}
function wasteEff(I, m){
  if(I.medium !== "waste") return I;
  m = m || S.metal;
  const ph = wastePhases(I), H = ph.H, lin = LINER[I.wLiner] || LINER.none, oc = wOcOf(I), hz = num(I.horizon), cl = clOf(I);
  const sp = (FORMS[m].find(f => f.id === I.form) || {}).sp || "V";
  const reach = [ph.t1 > 0, ph.t1 < hz, ph.t2 < hz];
  let best = reach.findIndex(Boolean), kMin = Infinity;
  [0, 1, 2].forEach(i => { if(!reach[i]) return; const k = kdFn(m, {pH:WASTE_PH[i], oc, fe:I.fe, sp, drain:"well", cl}); if(k < kMin){ kMin = k; best = i; } });
  if(best < 0) best = 1;
  const kE = wEluKd(I, m), bg = {}; MLIST.forEach(x => { bg[x] = 0; });
  return Object.assign({}, I, {pH:WASTE_PH[best], oc, pHsub:num(I.pHsub) || I.pH, ocSub:num(I.ocSub) || I.oc * 0.3, depthMix:H * 100, reactive:100,     // the stock is already the leachable part
    land:"ind", rhob:WASTE_RHO, theta:WASTE_TH, wt:num(I.wt) + H, soilBase:H * 100 + (num(I.soilBase) || 100), clayTh:num(I.clayTh) + lin.th, bg, bgReactive:0, eros:1e-9,
    pattern:"pulse", amount:Math.max(1e-9, wStock(I, m)), kdSoil:kE || I.kdSoil, _w:{ph, best, kE, lin, leak:wLeakOf(I, ph.q)}});
}
// the source layer for releases with their own body: excavated-rock fill (0.23.0) and waste (0.24.0)
const srcEff = (I, m) => wasteEff(spoilEff(I, m), m);
/* VVEA classes for excavated material and waste (mg/kg total content; values as in the course slides, VVEA 2016:
   Annex 3 no. 1 unpolluted, no. 2 weakly polluted; Annex 5 no. 2 type B, no. 5 type E; type D has the type E values) */
const VVEA = {
  u:{As:15, Pb:50, Cd:1, Cr:50, Cu:40, Ni:50, Hg:0.5, Zn:150},
  t:{As:15, Pb:250, Cd:5, Cr:250, Cu:250, Ni:250, Hg:1, Zn:500},
  b:{As:30, Pb:500, Cd:10, Cr:500, Cu:500, Ni:500, Hg:2, Zn:1000},
  e:{As:50, Pb:2000, Cd:10, Cr:1000, Cu:5000, Ni:1000, Hg:5, Zn:5000}
};
function vveaClass(m, c){
  if(VVEA.u[m] == null || !isFinite(c)) return null;
  const lim = k => VVEA[k][m];
  if(c <= lim("u")) return {k:"u", pill:"ok", tag:"Unpolluted", txt:`unpolluted excavated material (A-material, at most ${lim("u")} mg/kg): free reuse or landfill type A`};
  if(c <= lim("t")) return {k:"t", pill:"warn", tag:"Weakly polluted", txt:`weakly polluted excavated material (T-material, ${lim("u")}–${lim("t")} mg/kg): reuse only under conditions, such as in bound building materials, otherwise landfill type B`};
  if(c <= lim("b")) return {k:"b", pill:"warn", tag:"Landfill type B", txt:`within the type B landfill limit (${lim("b")} mg/kg)`};
  if(c <= lim("e")) return {k:"e", pill:"crit", tag:"Landfill type E", txt:`within the type D and E landfill limits (${lim("e")} mg/kg)`};
  return {k:"x", pill:"crit", tag:"Above type E", txt:`above the type E landfill limit (${lim("e")} mg/kg): treat before landfilling`};
}
const ONES = {kd:1, kdAq:1, kdSS:1, infil:1, react:1, eros:1, K:1, fdep:1, bg:1, evas:1};
const MC_N = 400;
const PH_SD = 0.3;   // uncertainty of the soil pH, pH units (developer assumption: spatial spread and measurement)
function core(I, m, u){
  I = srcEff(I, m);   // excavated rock (0.23.0) and waste (0.24.0): the body is the source layer
  const form = formOf(), sp = form.sp || "V", o = {};
  const q = I.precip / 1000 * I.infil / 100 * u.infil;
  const Kmy = I.K * YEAR_S * u.K, qAq = Kmy * I.grad, H = I.horizon;
  const pHigh = I.pstat === "high";
  const kdUser = num(I.kdSoil);
  const pHs = I.pH + (u.dpH || 0);   // soil pH of this run (0.19.0): Kd and solubility follow it together
  // microbes (0.22.0): Cr(VI) left after bioreduction in the topsoil (steady state of reduction against leaching), sulfides and DOC
  // metal content for the sulfide budget: background + everything released, without losses (cautious: more metal, less sulfide each)
  const aEst = I.medium === "air" ? num(I.footprint) * 1e6 : I.medium === "road" ? Math.max(1, num(I.roadL)) * 2 * ROAD_STRIP : num(I.area);
  const cEst = num(I.bg && I.bg[m]) + (soilLike(I) ? num(I.amount) * (isPulse(I) ? 1 : Math.min(num(I.duration), num(I.horizon))) * 1e6 / Math.max(1, aEst) / (num(I.depthMix) / 100 * num(I.rhob) * 1000) : 0);
  o.mbF = mbKdFactor(I, m, cEst); o.mbFsub = mbKdFactor(I, m, num(I.bg && I.bg[m]));
  o.fS = mbOn(I) && drainOf(I) === "perm" ? sulfShare(I, m, cEst) : 0; o.fSpot = mbOn(I) ? sulfShare(I, m, cEst) : 0; o.cEst = cEst;
  o.crK = m === "Cr" ? mbCrK(I) : 0; o.f6m = 1;
  if(o.crK > 0){
    const kd6 = crKd6({fe:I.fe, pH:pHs}), k6 = Math.min(1, I.reactive / 100) * q / (I.depthMix / 100 * (I.theta + I.rhob * kd6)) + I.loss / 100;
    o.f6m = k6 / (k6 + o.crK);
  }
  const clW = clOf(I); o.cl = clW;
  o.kdCalc = kdFn(m, {pH:pHs, oc:I.oc, fe:I.fe, pHigh, sp, drain:I.drain, f6m:o.f6m, cl:clW}) * o.mbF;
  // topsoil Kd at another pH (liming, waste phases) with the same corrections and your measured-to-relation ratio
  o.kdOfPH = pH => (kdUser ? kdUser / o.kdCalc : 1) * kdFn(m, {pH, oc:I.oc, fe:I.fe, pHigh, sp, drain:I.drain, f6m:o.f6m, cl:clW}) * o.mbF * u.kd;
  const Kd = (kdUser || o.kdCalc) * u.kd;
  // subsoil (0.21.0): its own pH and organic carbon if entered, else the topsoil pH and 30% of its organic carbon;
  // phosphate stays in the topsoil; a measured topsoil Kd carries its ratio to the relation into the subsoil
  const pHsub = (num(I.pHsub) || I.pH) + (u.dpH || 0), ocSub = num(I.ocSub) || I.oc * 0.3;
  o.kdSubCalc = kdFn(m, {pH:pHsub, oc:ocSub, fe:I.fe, sp, drain:I.drain, cl:clW}) * o.mbFsub;
  const kdSub = (num(I.kdSubM) || o.kdSubCalc * (kdUser ? kdUser / o.kdCalc : 1)) * u.kd;
  // loose deposits above the water table: the aquifer material, oxic (air in the pores)
  o.kdDepCalc = kdFn(m, {pH:I.gwpH, oc:I.aqOC, fe:I.aqFe, sp, redox:"oxic", cl:clW});
  const kdDep = (num(I.kdAq) || o.kdDepCalc * texOf(I).kdF) * u.kdAq, kdClay = o.kdDepCalc * TEX.clay.kdF * u.kdAq;
  o.kdAqCalc = kdFn(m, {pH:I.gwpH, oc:I.aqOC, fe:I.aqFe, sp, redox:I.redox});
  const kdAq = (num(I.kdAq) || o.kdAqCalc) * u.kdAq;
  const kdSS = (num(I.kdSS) || kdSSOf(m, sp)) * u.kdSS;
  let Q = I.Q, ssc = I.ssc;
  if(S.water === "melt"){ Q *= 2; ssc *= 3; } else if(S.water === "storm"){ Q *= 5; ssc *= 10; }
  const fd = 1 / (1 + kdSS * ssc * 1e-6);
  Object.assign(o, {q, Kmy, qAq, H, Kd, kdSub, kdDep, pHsub, ocSub, kdAq, kdSS, Q, ssc, fd});
  // lake (0.23.0): dissolved metal leaves with the water, escapes as Hg⁰ and is scavenged by settling particles, so each
  // element has its own residence time: 1/τ = 1/τ_water + k_evasion + f_p·v_s/z
  if(num(I.lakeTau) > 0){
    const sscL = num(I.lakeSSC) > 0 ? num(I.lakeSSC) : 2, fpL = kdSS * sscL * 1e-6 / (1 + kdSS * sscL * 1e-6);
    const kSc = fpL * (num(I.vSet) > 0 ? num(I.vSet) : 2) * 365 / Math.max(1, num(I.lakeZ) || 50), kEvL = m === "Hg" ? num(I.hgEvas) / 100 : 0;
    o.lake = {fp:fpL, kSc, kEv:kEvL, tauEl:1 / (1 / num(I.lakeTau) + kEvL + kSc), tauW:num(I.lakeTau)};
  }

  if(soilLike(I)){
    const air = I.medium === "air", road = I.medium === "road";
    const A = air ? I.footprint * 1e6 : road ? Math.max(1, num(I.roadL)) * 2 * ROAD_STRIP : I.area;
    let share = 1;
    if(air){
      // calculated deposition, or your share in the footprint with the calculated split between land surfaces
      const ac = airCalc(I, m, u.fdep), sh = ac.sh, pk = ac.pk, own = I.fdep !== "" && I.fdep != null;
      o.airScale = own && sh.loc > 0 ? Math.min(1, num(I.fdep) / 100 * u.fdep) / sh.loc : 1;
      share = Math.min(1, sh.sAs * o.airScale); o.air = sh; o.airOwn = own;
      o.depMaxF = pk.dep.dep * o.airScale; o.depX = pk.dep.x; o.depAz = pk.dep.az; o.airPM = pk.air.cPM; o.airGasC = pk.air.cGas; o.airX = pk.air.x; o.airAz = pk.air.az;
    } else if(road){ o.road = roadShares(I, u.fdep); share = o.road.strip; }
    const d = I.depthMix / 100, Ms = d * I.rhob * 1000, fr = Math.min(1, I.reactive / 100 * u.react);
    const E = erosRate(I) * u.eros * 0.1;                       // kg/(m2 yr)
    const kE = E * I.er / Ms;
    // Hg⁰ emission from the topsoil, proportional to its Hg content; dust blown off bare ground (the part leaving the area)
    const kEv = (m === "Hg" ? num(I.hgSoilF) * 8766e-6 / (I.rhob * 1000 * d) * ({hg0:10, hgs:0.1}[I.form] || 1) * (u.evas || 1) : 0)
      + (m === "As" && mbOn(I) ? MB_ASVOL[drainOf(I)] : 0);     // microbes: methyl arsines escape to air
    const kRs = resuspOf(I) / 100 * RESUSP_EXPORT;
    const kL = fr * q / (d * (I.theta + I.rhob * Kd)), kO = I.loss / 100, k = kL + kO + kE + kEv + kRs;
    o.kEv = kEv; o.kRs = kRs;
    let J = 0, Speak, SH, tPeak;
    const acc = (J0, kk, t) => kk > 0 ? J0 / kk * (1 - Math.exp(-kk * t)) : J0 * t;
    if(isPulse(I)){
      const S0 = I.amount * 1e6 * share / A; Speak = S0; tPeak = 0; SH = S0 * Math.exp(-k * H);
    } else {
      J = I.amount * 1e6 * share / A; tPeak = Math.min(I.duration, H); Speak = acc(J, k, tPeak);
      SH = I.duration >= H ? acc(J, k, H) : acc(J, k, I.duration) * Math.exp(-k * (H - I.duration));
    }
    const bg = I.bg[m] * u.bg, dC = Speak / Ms, dCH = SH / Ms, Ctot = bg + dC;
    const den = Kd + I.theta / I.rhob;
    // background chromium is Cr(III) in minerals and on organic matter, whatever form is released
    const denBg = m === "Cr" ? CR_KD3 * u.kd + I.theta / I.rhob : den;
    let cwAdd = fr * dC / den * 1000, cwBg = I.bgReactive / 100 * bg / denBg * 1000, capped = false, cap = null, sCap = 1;
    const capF = capFnOf(m, sp);
    if(capF){ cap = capF(pHs); if(!isFinite(cap)) cap = null; }
    if(cap != null && cwAdd + cwBg > cap){ const s = cap / (cwAdd + cwBg); cwAdd *= s; cwBg *= s; capped = true; sCap = s; }
    o.cr6 = cr6Of(I, m, dC, o.f6m);
    const cw = cwAdd + cwBg;
    const leachKg = q * cwAdd * A / 1e6;
    // unsaturated zone (0.21.0): subsoil to the soil base, then loose deposits to the water table
    const fdisp = dispOf(I), lay = vzLayers(I, d, q, kdSub, kdDep, kdClay), mom = vzMoments(lay, fdisp);
    const Lz = mom.Lz, tArr = mom.mu, Rv = 1 + I.rhob * kdSub / I.theta;
    const pulse = isPulse(I), Te = pulse ? 0 : tPeak, K = vzKernel(mom.mu, mom.cv);
    const sh = vzShape(k, Te, pulse, sCap), pk = vzPeak(K, sh, Te);
    // solubility at the pH of each layer: lead carbonates and Cr(OH)3 precipitate where the seepage meets a higher pH
    let capWt = null;
    if(cap != null){ const cf = capF; capWt = cap; if(lay[0].L > 0) capWt = Math.min(capWt, cf(pHsub)); if(lay[1].L > 0 || lay[2].L > 0) capWt = Math.min(capWt, cf(I.gwpH)); }
    // microbes: Cr(VI) is reduced further while it crosses the subsoil (rate scaled by the subsoil organic carbon)
    const lamSub = o.crK > 0 ? o.crK * clamp(ocSub / Math.max(0.01, I.oc), 0, 1) : 0, dec = Math.exp(-lamSub * lay[0].t);
    let cwt = cwAdd / sCap * pk.v * dec, cwtCapped = false;
    if(capWt != null && cwt > capWt){ cwt = capWt; cwtCapped = true; }
    const fFast = fastOf(I);
    // colloid-facilitated transport (0.23.0): metal on mobile soil colloids travels with the water, without retardation,
    // and is filtered out on the way (k_d per metre; four times less along fast paths)
    let coll = null;
    if(collOn(I)){
      const cc = collConc(I) * 1e-3, kdc = collKd(I);                       // µg/L per mg/kg of sorbed metal
      const filt = (1 - fFast) * Math.exp(-kdc * Lz) + fFast * Math.exp(-kdc / 4 * Lz);
      const cAdd = fr * dC * cc, cBg = I.bgReactive / 100 * bg * cc;
      coll = {conc:collConc(I), kd:kdc, cAdd, cBg, c0:cAdd + cBg, filt, cWt:cAdd * filt, tC:lay.reduce((t, x) => t + x.L * x.theta, 0) / q};
    }
    o.coll = coll;
    const D = dafFn(Kmy, I.grad, I.thick, q, Math.sqrt(A));
    // waste (0.24.0): while the liner works only its leakage reaches the ground; with a horizon beyond its 50-year life, all (cautious)
    o.w = I._w || null; o.wLeak = o.w && num(I.horizon) <= LINER_LIFE ? o.w.leak : 1;
    const cgw = I.bgGw[m] * u.bg + (fFast * cwAdd + (1 - fFast) * cwt + (coll ? coll.cWt : 0)) * o.wLeak / D.daf;
    o.vz = {lay, mu:mom.mu, cv:mom.cv, dShare:mom.dShare, fd:fdisp, K, tPk:pk.t, att:cwAdd > 0 ? cwt / cwAdd : 1, cwt, capWt, cwtCapped, fast:fFast, Te, dec, lamSub};
    if(m === "Hg" && mbOn(I)) o.mehg = {soil:MB_MEHG[drainOf(I)] * Ctot * 1000, seep:MB_MEHG_W[drainOf(I)] * cw};
    const erosKg = Ctot * E * I.er * A * (I.sdr / 100) * 1e-6;
    const rivTot = erosKg * 1e9 / (Q * YEAR_S * 1000);
    const rivD = I.bgRiv[m] * u.bg + rivTot * fd;
    // child soil ingestion, µg/kg bw per day; for chromium released as Cr(VI), the Cr(VI) part of the added metal
    const dose = I.land === "garden" ? (m === "Cr" && sp === "VI" ? o.cr6 : Ctot) * I.ir * I.rba / 100 / I.bw : NaN;
    if(air){ o.depMax = (isPulse(I) ? I.amount * 1e6 : I.amount * 1e9 / 365) * o.depMaxF; o.airAdd = (o.airPM + o.airGasC) * I.amount; }
    Object.assign(o, {A, share, d, Ms, fr, E, kE, kL, kO, k, J, Speak, SH, tPeak, bg, dC, dCH, Ctot, cwAdd, cwBg, cw, cap, capped, sCap,
      leachKg, Lz, Rv, tArr, D, cgw, erosKg, rivTot, rivD, dose, half: k > 0 ? Math.LN2 / k : Infinity, dep: J * 1000 / 365});
    if(m === "Pb" && I.form === "pbm" && I.medium === "soil"){
      const kdSb = I.kdSb * u.kd, frSb = Math.min(1, I.sbMobile / 100 * u.react), rel = I.sbShare / 100;
      const kLs = frSb * q / (d * (I.theta + I.rhob * kdSb)), ks = kLs + kO + kE;
      const Ss = isPulse(I) ? I.amount * 1e6 * share * rel / A : acc(J * rel, ks, Math.min(I.duration, H));
      const sbC = Ss / Ms;
      let sbCw = frSb * sbC / (kdSb + I.theta / I.rhob) * 1000, sbCapped = false;
      if(sbCw > SB_CAP){ sbCw = SB_CAP; sbCapped = true; }
      const sbU = frSb * sbC / (kdSb + I.theta / I.rhob) * 1000, laySb = vzLayers(I, d, q, kdSb, kdSb), mSb = vzMoments(laySb, fdisp);
      const pSb = vzPeak(vzKernel(mSb.mu, mSb.cv), vzShape(ks, Te, pulse, sbU > 0 ? sbCw / sbU : 1), Te), tSb = mSb.mu, sbWt = sbU * pSb.v;
      o.sb = {sbC, sbCw, sbCapped, tSb, sbWt, sbGw:(fFast * sbCw + (1 - fFast) * sbWt) / D.daf, half: ks > 0 ? Math.LN2 / ks : Infinity};
    }
  } else if(I.medium === "gw"){
    const b = Math.min(I.gwThick, I.thick), flowL = qAq * I.gwWidth * b * 1000;
    const cAdd = I.amount * 1e9 / flowL, cgw = I.bgGw[m] * u.bg + cAdd;
    const porous = I.aq === "porous", Raq = porous ? 1 + 1.8 * kdAq / I.ne : 1, v = qAq / I.ne, tW = I.wellDist * Raq / v;
    Object.assign(o, {b, flowL, cAdd, cgw, porous, Raq, v, tW});
  } else {
    // rock-glacier drainage (0.23.1): the stream is acidic (pH 4.5–6.9), so Ni, Zn and Cu stay dissolved (cautious)
    const fdS = I.medium === "rockgl" ? 1 : fd;
    const cTot = I.amount * 1e9 / (Q * YEAR_S * 1000), cD = I.bgRiv[m] * u.bg + cTot * fdS;
    Object.assign(o, {cTot, cD, fd:fdS, sedKg: I.amount * (1 - fdS) * (I.lakeTau > 0 ? I.trapEff / 100 : 0)});
  }
  return o;
}
function rng(seed){
  return function(){ seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function gauss(r){ let a = 0; while(a === 0) a = r(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * r()); }
function monteCarlo(m){
  const r = rng(20261026), r2 = rng(20261028), out = [];
  const sKd = kdSigOf(INP, m), sAq = num(INP.kdAq) ? 0.3 : KD_SIG[m], sSS = num(INP.kdSS) ? 0.3 : 0.5;
  for(let i = 0; i < MC_N; i++){
    const u = {
      kd: Math.pow(10, sKd * gauss(r)), kdAq: Math.pow(10, sAq * gauss(r)), kdSS: Math.pow(10, sSS * gauss(r)),
      infil: 0.7 + 0.6 * r(), react: 0.5 + r(), eros: Math.pow(10, 0.4 * gauss(r)), K: Math.pow(10, 0.3 * gauss(r)),
      fdep: Math.pow(2, 2 * r() - 1), bg: 0.7 + 0.6 * r()
    };
    u.evas = Math.pow(10, 0.5 * gauss(r2));
    u.dpH = PH_SD * gauss(r2);   // drawn from the second stream, so the other inputs keep their values
    const o = core(INP, m, u); o.u = u; out.push(o);
  }
  return out;
}
/* ================= GLOBAL SENSITIVITY: MORRIS SCREENING (0.19.0) =================
   Elementary effects (Morris 1991) over the same input ranges as the Monte Carlo runs: each input is stepped
   on a 4-level grid between its 2.5% and 97.5% quantile, one at a time along random trajectories. mu* = mean
   absolute effect (overall importance), sigma = spread of the effects (non-linearity or interaction). */
const MORRIS_R = 20;
function invNorm(p){   // inverse standard normal CDF (Acklam), relative error below 1.2e-9
  const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.383577518672690e2, -3.066479806614716e1, 2.506628277459239],
    b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1],
    c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783],
    d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416], pl = 0.02425;
  if(p <= 0) return -Infinity; if(p >= 1) return Infinity;
  if(p < pl){ const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  if(p > 1 - pl){ const q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  const q = p - 0.5, r = q * q;
  return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}
// the Monte Carlo distributions as quantile functions (q in 0..1), so both methods sample the same ranges
function mcDist(m){
  const sKd = kdSigOf(INP, m), sAq = num(INP.kdAq) ? 0.3 : KD_SIG[m], sSS = num(INP.kdSS) ? 0.3 : 0.5;
  const ln = sd => q => Math.pow(10, sd * invNorm(q));
  return {kd:ln(sKd), kdAq:ln(sAq), kdSS:ln(sSS), infil:q => 0.7 + 0.6 * q, react:q => 0.5 + q, eros:ln(0.4), K:ln(0.3),
    fdep:q => Math.pow(2, 2 * q - 1), bg:q => 0.7 + 0.6 * q, evas:ln(0.5), dpH:q => PH_SD * invNorm(q)};
}
// generic elementary effects for fn on the unit cube: k inputs, r trajectories, 4 levels, step 2/3
function morrisEE(k, fn, r, rnd){
  const D = 2 / 3, ee = Array.from({length:k}, () => []);
  for(let t = 0; t < r; t++){
    const x = Array.from({length:k}, () => (rnd() < 0.5 ? 0 : 1 / 3)), order = Array.from({length:k}, (_, i) => i);
    for(let i = k - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); const tmp = order[i]; order[i] = order[j]; order[j] = tmp; }
    let y0 = fn(x);
    for(const i of order){ x[i] += D; const y1 = fn(x); if(isFinite(y0) && isFinite(y1)) ee[i].push((y1 - y0) / D); y0 = y1; }
  }
  return ee.map(e => {
    const n = e.length; if(!n) return {mu:NaN, muStar:NaN, sigma:NaN, n:0};
    const mu = e.reduce((a, b) => a + b, 0) / n, muStar = e.reduce((a, b) => a + Math.abs(b), 0) / n;
    return {mu, muStar, sigma:Math.sqrt(e.reduce((a, b) => a + (b - mu) * (b - mu), 0) / Math.max(1, n - 1)), n};
  });
}
// Morris screening for one result row of the current scenario
function morrisFor(rowId, R){
  const row = R.rows.find(r => r.id === rowId); if(!row || !row.mc || !row.mc.f) return null;
  const m = S.metal, dist = mcDist(m), fac = FACT.filter(f => f.k !== "floods" && f.use(INP) && dist[f.k]);
  const fn = x => { const u = Object.assign({}, ONES); fac.forEach((f, i) => { u[f.k] = dist[f.k](0.025 + 0.95 * x[i]); }); const o = core(INP, m, u); o.u = u; return row.mc.f(o); };
  const res = morrisEE(fac.length, fn, MORRIS_R, rng(20261209)), top = Math.max(...res.map(x => isFinite(x.muStar) ? x.muStar : 0));
  return fac.map((f, i) => ({f, muStar:res[i].muStar, rel:top > 0 ? res[i].muStar / top : 0, sigma:res[i].sigma, ratio:res[i].muStar > 0 ? res[i].sigma / res[i].muStar : 0}))
    .filter(x => isFinite(x.muStar)).sort((a, b) => b.muStar - a.muStar);
}
function stat(arr, f, lim){
  const v = arr.map(f).filter(x => typeof x === "number" && isFinite(x)).sort((a, b) => a - b);
  if(!v.length) return null;
  const qq = p => v[Math.min(v.length - 1, Math.round(p * (v.length - 1)))];
  return {p5:qq(0.05), p50:qq(0.5), p95:qq(0.95), pex: lim != null ? v.filter(x => x > lim).length / v.length : null, lim};
}
function soilLimFor(m, land){
  const rem = m === "Cr" ? null : land === "garden" ? LIM.remGarden[m] : land === "agri" ? LIM.remAgri[m] : null;   // Cr: the AltlV value is for Cr(VI) only
  return rem || trigOf(m, land) || LIM.guide[m] || null;
}

/* ================= AIR AND LAND SURFACE =================
   Screening rules between a release to air (or a road) and soil, water and air: deposition by size class and weather,
   wind direction, forests, snow, sealed surfaces, re-emission. All are documented in the methods and the assumptions page. */
// size and phase classes: dry deposition velocity over open land (vd) and forest (vdF) in cm/s, settling velocity vs in cm/s,
// below-cloud washout W in 1/s per mm/h of rain (US EPA HHRAP example values)
const AIR_CLS = [
  {k:"gas0", label:"Hg⁰ gas", vd:0, vdF:0.06, vs:0, W:0},
  {k:"rgm", label:"Hg(II) gas", vd:1.0, vdF:1.7, vs:0, W:3e-4},
  {k:"fine", label:"Fine particles (< 2.5 µm)", vd:0.1, vdF:0.3, vs:0, W:6e-5},
  {k:"coarse", label:"Coarse particles (2.5–10 µm)", vd:0.5, vdF:1.5, vs:0.18, W:3e-4},
  {k:"large", label:"Large dust (> 10 µm)", vd:3.5, vdF:4.0, vs:3.2, W:6.7e-4}
];
// default mass split of an emission by chemical form, % of [Hg⁰ gas, Hg(II) gas, fine, coarse, large]
const AIR_SPLIT = {asV:[0, 0, 70, 25, 5], asIII:[0, 0, 70, 25, 5], as2o3:[0, 0, 80, 15, 5], aspy:[0, 0, 10, 40, 50], cca:[0, 0, 70, 25, 5],
  hg2:[20, 60, 20, 0, 0], hgsed:[0, 0, 10, 40, 50], hg0:[100, 0, 0, 0, 0], hgs:[0, 0, 10, 40, 50],
  pb2:[0, 0, 70, 25, 5], pbo:[0, 0, 60, 30, 10], pbm:[0, 0, 5, 25, 70], pbash:[0, 0, 90, 10, 0], pbs:[0, 0, 10, 40, 50],
  cd2:[0, 0, 70, 25, 5], cdfert:[0, 0, 10, 40, 50], cdash:[0, 0, 90, 10, 0], cdsulf:[0, 0, 10, 40, 50],
  cu2:[0, 0, 70, 25, 5], cufung:[0, 0, 30, 50, 20], cuman:[0, 0, 10, 40, 50], cuwear:[0, 0, 20, 60, 20], cusulf:[0, 0, 10, 40, 50],
  zn2:[0, 0, 70, 25, 5], znman:[0, 0, 10, 40, 50], zntyre:[0, 0, 10, 40, 50], znash:[0, 0, 90, 10, 0], znsulf:[0, 0, 10, 40, 50],
  ni2:[0, 0, 70, 25, 5], niash:[0, 0, 90, 10, 0], nimet:[0, 0, 30, 50, 20], nigeo:[0, 0, 10, 40, 50],
  cr6:[0, 0, 80, 15, 5], crore:[0, 0, 10, 40, 50], cr3:[0, 0, 70, 25, 5], crslag:[0, 0, 10, 40, 50], crgeo:[0, 0, 10, 40, 50]};
const SPLIT_KEYS = ["pGas0", "pRgm", "pFine", "pCoarse", "pLarge"];
const AIR_HMIX = 700, R_FAR = 50000, RESUSP_EXPORT = 0.3, ROAD_STRIP = 5, ROAD_NEAR = 0.75, ROAD_RESUSP = 0.3;
const airSplitDef = I => AIR_SPLIT[I.form] || [0, 0, 60, 30, 10];
function airSplit(I){
  const def = airSplitDef(I), own = SPLIT_KEYS.some(k => I[k] !== "" && I[k] != null);
  const v = own ? SPLIT_KEYS.map(k => Math.max(0, num(I[k]))) : def.slice();
  if(S.metal !== "Hg"){ v[0] = 0; v[1] = 0; }
  const s = v.reduce((a, b) => a + b, 0) || 1;
  return v.map(x => x / s);
}
/* 0.25.0: stability classes, dispersion climatology, plume rise and valleys, after the course Air Pollution Modeling and
   Chemistry (ETH/Empa, chapter 4): an annual mean is the frequency-weighted sum over dispersion situations (stability
   class, wind speed, wind direction); the plume rises above a warm stack (VDI 3782 Part 3, Briggs); a Gaussian model
   assumes flat, open terrain, so valleys are treated as channels.
   Plume widths: Briggs (1973) open country, σz = az·x/√(1+bz·x) for A–D and az·x/(1+bz·x) for E–F (x in m).
   The course table (slide 11) lists bz = 0.00015 for D; Briggs' original 0.0015 is kept, as before 0.25.0.
   n: hours of each class in one year at Zürich-Affoltern (course slide 19, 8770 h); v: typical 10 m wind where the
   class occurs in the course's Pasquill table (slide 13, Blackadar 1997), in m/s. */
const STAB = {
  A:{label:"A, very unstable", az:0.20, bz:0, st:false, n:514, v:1.5},
  B:{label:"B, unstable", az:0.12, bz:0, st:false, n:1345, v:2.5},
  C:{label:"C, slightly unstable", az:0.08, bz:0.0002, st:false, n:1854, v:3.5},
  D:{label:"D, neutral", az:0.06, bz:0.0015, st:false, n:787, v:5.5},
  E:{label:"E, slightly stable", az:0.03, bz:0.0003, st:true, n:1487, v:3.0},
  F:{label:"F, stable", az:0.016, bz:0.0003, st:true, n:2783, v:1.5}
};
const STAB_K = ["A", "B", "C", "D", "E", "F"];
const STAB_DTH = {E:0.020, F:0.035};          // potential-temperature gradient for stable plume rise, K/m (US EPA ISC3 defaults)
const CALM_U = 0.5;                           // imported winds below 0.5 m/s are set to it: a Gaussian model needs wind (assumption)
const IMP_SECT = 16;                          // wind-direction sectors of an imported station year (22.5°, a 16-point wind rose)
const VALLEY_SECT = Math.PI / 4;              // in a valley the wind keeps within ±22.5° of the axis: one sector of a 16-point rose
const Z0_LAND = {agri:0.1, garden:0.5, ind:0.5, forest:1.0};   // roughness length (m) for the wind profile (assumption by land use)
const sigZk = (k, x) => { const c = STAB[k] || STAB.D; return c.st ? c.az * x / (1 + c.bz * x) : c.az * x / Math.sqrt(1 + c.bz * x); };
const sigZ = x => sigZk("D", x);                                       // Briggs (1973), open country, neutral (class D)
// wind at stack height from the 10 m wind: logarithmic profile of the surface layer (course chapter 3), neutral, 10–200 m
const uAtH = (I, u10, H) => { const z0 = Z0_LAND[I.land] || 0.1, z = clamp(H, 10, 200); return u10 * Math.log(z / z0) / Math.log(10 / z0); };
// stack data for plume rise; null when the exit velocity and diameter (or the heat flux) are not given
function stackInfo(I){
  const v = num(I.exitV), d = num(I.stackD), tg = I.gasT === "" || I.gasT == null ? NaN : Number(I.gasT), Ta = tlT0(I) + 273.15;
  const Qown = I.heatQ !== "" && I.heatQ != null && isFinite(Number(I.heatQ)) && Number(I.heatQ) > 0 ? Number(I.heatQ) : null;
  const vd = v > 0 && d > 0;
  if(!vd && Qown == null) return null;
  const Ts = isFinite(tg) ? tg + 273.15 : Ta;
  const Vn = vd ? Math.PI * d * d / 4 * v * 273.15 / Ts : 0;                       // flue-gas flow, m³/s at 0 °C
  const Q = Qown != null ? Qown : 1.36e-3 * Vn * Math.max(0, Ts - 283.15);        // heat flux, MW (VDI 3782 Part 3)
  const F = Qown != null ? 8.8 * Q : (Ts > Ta ? 9.81 * v * d * d / 4 * (Ts - Ta) / Ts : 0);   // buoyancy flux, m⁴/s³ (Briggs: 8.8 per MW)
  const Fm = vd ? v * v * d * d / 4 * Ta / Ts : 0;                                 // momentum flux, m⁴/s²
  return {v:vd ? v : 0, d:vd ? d : 0, Ts, Ta, Q, F, Fm, Vn, hot:Q >= 1.4};
}
// final plume rise (m) for stability class k and wind u at stack height: cold sources (< 1.4 MW) after Moses & Carson as in
// VDI 3782 Part 3 (course slide 16); warm sources after Briggs (1975): neutral and unstable 21.4·F^¾/u (F < 55) or 38.7·F^⅗/u,
// stable 2.6·(F/(u·s))^⅓ with s = g/T·dθ/dz; momentum rise 3·d·v/u
function riseFinal(si, k, u){
  if(!si) return 0;
  const st = STAB[k] && STAB[k].st, s = st ? 9.81 / si.Ta * STAB_DTH[k] : 0;
  const b = !si.hot ? (0.35 * si.d * si.v + 84 * Math.sqrt(si.Q)) / u
    : !st ? (si.F < 55 ? 21.425 * Math.pow(si.F, 0.75) : 38.71 * Math.pow(si.F, 0.6)) / u
    : 2.6 * Math.pow(si.F / (u * s), 1 / 3);
  const mo = si.Fm > 0 ? (st ? Math.min(3 * si.d * si.v / u, 1.5 * Math.pow(si.Fm / (u * Math.sqrt(s)), 1 / 3)) : 3 * si.d * si.v / u) : 0;
  return Math.max(b, mo);
}
// rise at distance x: momentum rise at once, buoyant rise growing as 1.6·F^⅓·x^⅔/u until the final rise (Briggs)
const riseAt = (si, fin, u, x) => !si || !(fin > 0) ? 0 : Math.min(fin, Math.max(si.Fm > 0 ? 3 * si.d * si.v / u : 0, 1.6 * Math.cbrt(Math.max(si.F, 0)) * Math.pow(x, 2 / 3) / u));
// dispersion situations: stability class, share of the hours, 10 m wind, wind-direction shares (16 sectors) or null
function metSits(I){
  const uM = Math.max(0.3, num(I.windU) || 2.5);
  if(I.stabMode === "D") return {mode:"D", sits:[{k:"D", f:1, u:uM, dir:null}]};
  if(I.stabMode === "imp" && I.metClim && Array.isArray(I.metClim.cls) && I.metClim.cls.some(c => c.f > 0))
    return {mode:"imp", sits:I.metClim.cls.filter(c => c.f > 0 && STAB[c.k]).map(c => ({k:c.k, f:c.f, u:Math.max(CALM_U, num(c.u)), dir:Array.isArray(c.dir) && c.dir.length === IMP_SECT ? c.dir : null}))};
  const nT = STAB_K.reduce((a, k) => a + STAB[k].n, 0), vbar = STAB_K.reduce((a, k) => a + STAB[k].n * STAB[k].v, 0) / nT;
  return {mode:"clim", sits:STAB_K.map(k => ({k, f:STAB[k].n / nT, u:Math.max(0.3, uM * STAB[k].v / vbar), dir:null}))};
}
function valleyOf(I){
  if(I.terrain !== "valley") return null;
  return {az:((num(I.valleyAz) % 360) + 360) % 360, W:Math.max(100, num(I.valleyW) || 2000), h:Math.max(50, num(I.valleyH) || 500), up:clamp(num(I.valleyUp) / 100, 0, 1)};
}
const angDiff = (a, b) => Math.abs((((a - b) % 360) + 540) % 360 - 180);
const secDens = (dir, az) => dir[((Math.round(az / (360 / IMP_SECT)) % IMP_SECT) + IMP_SECT) % IMP_SECT] * IMP_SECT / (2 * Math.PI);
// share of the hours of a situation with wind blowing up the valley (imported: from the directions; else your input)
function upShare(s, vl){
  if(!vl) return null;
  if(!s.dir) return vl.up;
  let t = 0, n = 0; s.dir.forEach((f, i) => { const d = angDiff(i * 360 / IMP_SECT, vl.az); t += d < 90 ? f : d === 90 ? f / 2 : 0; n += f; });
  return n > 0 ? t / n : vl.up;
}
const valleyW = (vl, r) => Math.min(vl.W, VALLEY_SECT * r);
const impOn = I => I.stabMode === "imp" && !!(I.metClim && Array.isArray(I.metClim.cls) && I.metClim.cls.some(c => c.f > 0));
function metClimSanitize(c){
  if(!c || typeof c !== "object" || !Array.isArray(c.cls)) return null;
  const cls = c.cls.filter(x => x && STAB[x.k] && isFinite(Number(x.f)) && Number(x.f) > 0).slice(0, 6).map(x => {
    const dir = Array.isArray(x.dir) && x.dir.length === IMP_SECT && x.dir.every(v => isFinite(Number(v)) && Number(v) >= 0) ? x.dir.map(Number) : null, sd = dir ? dir.reduce((a, b) => a + b, 0) : 0;
    return {k:x.k, f:Number(x.f), u:clamp(Number(x.u) || 2, CALM_U, 30), dir:sd > 0 ? dir.map(v => v / sd) : null};
  });
  const sf = cls.reduce((a, x) => a + x.f, 0); if(!(sf > 0)) return null;
  cls.forEach(x => { x.f /= sf; });
  return {src:String(c.src || "").slice(0, 80), n:Math.max(0, Math.round(Number(c.n) || 0)), y0:Number(c.y0) || null, y1:Number(c.y1) || null, how:c.how === "rad" ? "rad" : "stab", uMean:Number(c.uMean) || null, cls};
}
// the weather and plume rise behind an air result, in words
function airMetTxt(I, sh){
  const P = sh.prof, sits = P.sits, dS = sits.find(x => x.k === "D") || sits[0];
  const shares = sits.map(x => `${x.k} ${fmtPct(x.f)}`).join(", ");
  const w = P.met === "D" ? `neutral class D only, ${fmt(num(I.windU))} m/s at 10 m` : P.met === "imp" ? `station year ${I.metClim.src || ""} (${shares})` : P.met === "test" ? "test situations" : `stability classes of one year at Zürich-Affoltern (${shares}), winds scaled to ${fmt(num(I.windU))} m/s at 10 m`;
  const rise = P.si ? `, plume rise ${fmt(dS.fin)} m in class D (${P.si.hot ? "warm" : "cold"} source, ${fmt(P.si.Q)} MW)` : ", no plume rise";
  const terr = P.vl ? `; valley ${fmt(P.vl.W)} m wide, mixing height ${fmt(P.vl.h)} m, ${fmtPct(dS.up)} of hours up the valley` : "";
  return `stack ${fmt(P.H)} m${rise}; ${w}${terr}`;
}
function airMainDir(I){
  if(I.stabMode === "imp" && I.metClim && Array.isArray(I.metClim.cls)){
    const t = new Array(IMP_SECT).fill(0); I.metClim.cls.forEach(c => (c.dir || []).forEach((f, i) => { t[i] += c.f * f; }));
    const mx = Math.max(...t); if(mx > 0 && mx > 1.2 / IMP_SECT) return t.indexOf(mx) * 360 / IMP_SECT;
    return null;
  }
  return I.windFrom === "" || I.windFrom == null ? null : (Number(I.windFrom) + 180) % 360;
}
const AIR_R = (() => { const r = [0]; for(let i = 0; i <= 160; i++) r.push(5 * Math.pow(R_FAR / 5, i / 160)); return r; })();   // ring edges: 0, 5 m … 50 km
const landShares = I => {
  const fF = I.forestShare === "" || I.forestShare == null ? (I.land === "forest" ? 1 : 0.3) : clamp(num(I.forestShare) / 100, 0, 1);
  const fS = I.sealedShare === "" || I.sealedShare == null ? (I.land === "ind" ? 0.5 : I.land === "garden" ? 0.3 : 0.05) : clamp(num(I.sealedShare) / 100, 0, 1);
  return {fF, fS:Math.min(fS, 1 - fF), fO:Math.max(0, 1 - fF - Math.min(fS, 1 - fF))};
};
// deposition profile: for each class, the fraction of the release deposited dry and wet in each ring, and what is left airborne,
// for each dispersion situation (S) and frequency-weighted over all of them (dry, wet, M: the annual mean)
function airProfile(I, uf, opt){
  const H0 = opt && opt.H != null ? opt.H : Math.max(0, num(I.stackH)), x0 = opt && opt.x0 || 0, n = AIR_R.length;
  const rain = Math.max(0, num(I.precip)) / 8766, {fF} = landShares(I), split = opt && opt.split || airSplit(I);
  const met = opt && opt.sits ? {mode:"test", sits:opt.sits} : metSits(I), vl = valleyOf(I), lid = vl ? vl.h : AIR_HMIX;
  const si = opt && opt.H != null ? null : stackInfo(I), above = H0 >= lid;
  const sits = met.sits.map(s => { const uH = Math.max(0.3, uAtH(I, s.u, H0)); return Object.assign({}, s, {uH, fin:riseFinal(si, s.k, uH), up:upShare(s, vl)}); });
  const prof = AIR_CLS.map((c, ci) => {
    const w = split[ci], vdm = ((1 - fF) * c.vd + fF * c.vdF) / 100 * uf;
    const dry = new Float64Array(n), wet = new Float64Array(n), M = new Float64Array(n), S = [];
    sits.forEach(st => {
      const u = st.uH, kw = c.W * rain * uf / u;
      const d = new Float64Array(n), e = new Float64Array(n), Ms = new Float64Array(n), G = new Float64Array(n);
      let m = 1; Ms[0] = 1;
      for(let j = 1; j < n; j++){
        const a = Math.max(AIR_R[j - 1], x0), b = AIR_R[j];
        if(b <= x0 || !(w > 0)){ Ms[j] = m; continue; }
        const x = a > 0 ? Math.sqrt(a * b) : b / 2, sz = sigZk(st.k, x), Hr = H0 + riseAt(si, st.fin, u, x);
        // a plume rising above the lid stays at the lid (course slide 8); a stack above it leaves the ground free of gas and fine dust
        const He = Math.max(0, (above ? Hr : Math.min(Hr, lid)) - c.vs / 100 * x / u);
        const g = above ? (c.vs > 0 ? Math.sqrt(2 / Math.PI) * Math.exp(-He * He / (2 * sz * sz)) / sz : 0)
          : sz >= 0.8 * lid ? 1 / lid : Math.sqrt(2 / Math.PI) * Math.exp(-He * He / (2 * sz * sz)) / sz;
        const kd = vdm * g / u, k = kd + kw, loss = k > 0 ? m * (1 - Math.exp(-k * (b - a))) : 0;
        if(loss > 0){ d[j] = loss * kd / k; e[j] = loss * kw / k; }
        m -= loss; Ms[j] = m; G[j] = g;
      }
      for(let j = 0; j < n; j++){ dry[j] += st.f * d[j]; wet[j] += st.f * e[j]; M[j] += st.f * Ms[j]; }
      S.push({k:st.k, f:st.f, u, fin:st.fin, dir:st.dir, up:st.up, dry:d, wet:e, M:Ms, G});
    });
    return {c, w, dry, wet, M, S, vdm};
  });
  prof.sits = sits; prof.met = met.mode; prof.vl = vl; prof.si = si; prof.lid = lid; prof.H = H0;
  return prof;
}
// part of ring sums out to radius R (linear within the ring that contains R)
function ringSum(arr, R){
  let s = 0;
  for(let j = 1; j < AIR_R.length; j++){
    const a = AIR_R[j - 1], b = AIR_R[j];
    if(b <= R) s += arr[j]; else { if(R > a) s += arr[j] * (R - a) / (b - a); break; }
  }
  return s;
}
// angular density of wind directions (per radian) towards bearing az (deg), with a share p from the prevailing direction (±45°)
function windDens(I, az){
  if(I.windFrom === "" || I.windFrom == null) return 1 / (2 * Math.PI);
  const p = clamp(num(I.windShare) / 100, 0, 1), down = (Number(I.windFrom) + 180) % 360;
  const d = Math.abs(((az - down) % 360 + 540) % 360 - 180);
  return (1 - p) / (2 * Math.PI) + (d <= 45 ? p / (Math.PI / 2) : 0);
}
const windMax = I => windDens(I, I.windFrom === "" || I.windFrom == null ? 0 : (Number(I.windFrom) + 180) % 360);
/* snow cover from elevation: Hydrological Atlas of Switzerland plate 3.6 regressions, shortened for the current climate (Klein et al. 2016) */
function snowSeason(I){
  const h = Math.max(0, num(I.elev));
  const D = I.snowDays === "" || I.snowDays == null ? clamp(0.1138 * h - 32, 0, 365) : clamp(num(I.snowDays), 0, 365);
  const perennial = D >= 335, frac = new Array(12).fill(0), mdays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let meltMo = -1;
  if(D > 0){
    const c = (243 + 0.0183 * h + 134.9) % 365, s = c - D / 2, e = c + D / 2;
    let d0 = 0;
    for(let mo = 0; mo < 12; mo++){
      const d1 = d0 + mdays[mo];
      let ov = 0; for(const sh of [-365, 0, 365]) ov += Math.max(0, Math.min(d1, e + sh) - Math.max(d0, s + sh));
      frac[mo] = perennial ? 1 : Math.min(1, ov / mdays[mo]); d0 = d1;
    }
    const ed = ((e % 365) + 365) % 365; let acc = 0; for(let mo = 0; mo < 12; mo++){ acc += mdays[mo]; if(ed < acc){ meltMo = mo; break; } }
  }
  return {D, frac, meltMo: perennial ? -1 : meltMo, perennial, f:D / 365};
}
const snowReemOf = (I, m) => m === "Hg" ? clamp(num(I.snowReem) / 100, 0, 1) : 0;
/* drainage of sealed surfaces and road runoff (Steiner & Hermann 2023 for FOEN) and the share each route retains */
const DRAIN = {
  motorway:{label:"Motorway outside towns", r:{direct:37, shoulder:2.8, oil:41, saba:19, wwtp:0}},
  rural:{label:"Road outside towns", r:{direct:60, shoulder:17, oil:0, saba:13, wwtp:10}},
  urban:{label:"In towns: streets, squares and roofs", r:{direct:40, shoulder:1, oil:0, saba:4, wwtp:55}}
};
const RETAIN = {direct:0.15, shoulder:1, oil:0.3, saba:0.9, wwtp:0.7};
function drainSplit(I){
  const r = (DRAIN[I.drainSys] || DRAIN.urban).r, tot = Object.values(r).reduce((a, b) => a + b, 0) || 1;
  let soil = r.shoulder / tot, treat = 0, water = 0;
  for(const k of ["direct", "oil", "saba", "wwtp"]){ treat += r[k] / tot * RETAIN[k]; water += r[k] / tot * (1 - RETAIN[k]); }
  return {soil, treat, water};
}
/* road traffic as a line source: emission factor × traffic, then road surface, roadside strip and air */
const ROAD_EF = {today:{Pb:0.076}, leaded:{Pb:10}};          // mg per car-kilometre; heavy vehicles count ×4 (assumption)
const ROAD_SPLIT = {today:{road:0.4, side:0.5, air:0.1}, leaded:{road:0.2, side:0.3, air:0.5}};
const roadEF = (I, m) => I.efRoad !== "" && I.efRoad != null ? num(I.efRoad) : ((ROAD_EF[I.roadEra] || ROAD_EF.today)[m] || 0);
const roadRate = (I, m) => num(I.aadt) * 365 * num(I.roadL) / 1000 * roadEF(I, m) * (1 + 3 * clamp(num(I.hgv), 0, 100) / 100) * 1e-6;
function roadShares(I, uf){
  const sp = ROAD_SPLIT[I.roadEra] || ROAD_SPLIT.today, dr = drainSplit(I);
  const wash = sp.road * (1 - ROAD_RESUSP);
  const toStrip = (sp.side + sp.road * ROAD_RESUSP) * ROAD_NEAR + wash * dr.soil;
  const nearOut = (sp.side + sp.road * ROAD_RESUSP) * (1 - ROAD_NEAR);
  const prof = airProfile(I, uf, {H:1, x0:25, split:[0, 0, 1, 0, 0]})[2];
  const airDep = sp.air * (1 - prof.M[prof.M.length - 1]);
  return {strip:toStrip, regDep:nearOut + airDep, treat:wash * dr.treat, water:wash * dr.water, far:sp.air - airDep, sp, dr};
}
/* glacier melt releasing metal deposited in the 1950s–1980s */
const glacierRate = (I, m) => num(I.glArea) * num(I.glLoss) * num(I.glConc[m]) * clamp(num(I.glShare), 0, 100) / 100;
const riverLike = I => I.medium === "river" || I.medium === "glacier" || I.medium === "sewer" || I.medium === "rockgl";
/* urban runoff through drains and sewers (0.17.0): rain on roofs and roads × runoff coefficient × concentration,
   routed through the drainage system to the river; values marked as assumptions are editable inputs */
const SW_RATE = {Cu:1.3, Zn:3.2};   // metal roofs, g/m² per yr washed off (Galster & Helmreich 2022, Water 14:291: Cu bare and pre-patinated 1.3; pre-patinated Ti-Zn 3.2)
const SW_C = {   // runoff concentration, µg/L
  road:{As:1, Hg:0.05, Pb:10, Cd:0.5, Cu:65, Zn:440, Ni:8, Cr:8},             // Cu, Zn: busy road in Burgdorf (Eawag); others: assumptions
  roof:{As:0.5, Hg:0.02, Pb:5, Cd:0.2, Cu:20, Zn:100, Ni:2, Cr:2}             // tile and flat roofs with some metal parts: assumptions
};
const SW_RC = {roof:0.9, road:0.8};                                            // runoff coefficients (assumption)
const SW_REM = {As:40, Hg:85, Pb:85, Cd:70, Cu:85, Zn:75, Ni:40, Cr:75};       // share held back in a treatment plant, % (assumption)
function sewerFlows(I, m){
  const P = num(I.precip) / 1000, own = (o, k) => o && o[m] !== "" && o[m] != null && isFinite(Number(o[m])) ? Number(o[m]) : k;
  const vRoofM = num(I.swRoofM) * P * SW_RC.roof, vRoof = num(I.swRoof) * P * SW_RC.roof, vRoad = num(I.swRoad) * P * SW_RC.road;   // m³/yr
  const cR = own(I.swCRoof, SW_C.roof[m]), cD = own(I.swCRoad, SW_C.road[m]);
  const kg = (v, c) => v * 1000 * c * 1e-9;
  const fromM = SW_RATE[m] != null ? num(I.swRoofM) * own(I.swRateM, SW_RATE[m]) / 1000 : kg(vRoofM, cR), fromRoof = kg(vRoof, cR), fromRoad = kg(vRoad, cD), wash = fromM + fromRoof + fromRoad, vol = vRoofM + vRoof + vRoad;
  const f = {wash, fromM, fromRoof, fromRoad, vol, cso:0, wwtp:0, sludge:0, eff:0, direct:0, soil:0, gw:0, rem:0};
  if(I.swSys === "sep") f.direct = wash;
  else if(I.swSys === "inf"){ const r = clamp(num(I.swInfRet) / 100, 0, 1); f.soil = wash * r; f.gw = wash - f.soil; }
  else { const c = clamp(num(I.swCso) / 100, 0, 1), rem = clamp(own(I.swRem, SW_REM[m]) / 100, 0, 1); f.rem = rem; f.cso = wash * c; f.wwtp = wash - f.cso; f.sludge = f.wwtp * rem; f.eff = f.wwtp - f.sludge; }
  f.toRiver = f.cso + f.eff + f.direct;
  return f;
}
// release rate for releases that are calculated from other inputs
function applyDerived(I){
  if(!I) return;
  if(I.medium === "road"){ I.amount = Number(roadRate(I, S.metal).toPrecision(4)); I.pattern = "continuous"; }
  else if(I.medium === "glacier") I.amount = Number(glacierRate(I, S.metal).toPrecision(4));
  else if(I.medium === "spoil"){ I.amount = Math.max(1e-9, Number(spoilRate(I, S.metal).toPrecision(4))); I.pattern = "continuous";
    I.duration = num(I.spOx) > 0 ? Math.min(num(I.horizon), 100 / num(I.spOx)) : num(I.horizon);   // until the sulfides are used up at the first-year rate
    if(S.metal === "As") I.form = "aspy"; else if(S.metal === "Cr") I.form = "crgeo"; }
  else if(I.medium === "rockgl"){ I.amount = Math.max(1e-9, Number(rockglRate(I, S.metal).toPrecision(4))); I.pattern = "continuous"; }
  else if(I.medium === "waste"){ I.amount = Math.max(1e-9, Number(wStock(I, S.metal).toPrecision(4))); I.pattern = "pulse";
    I.form = ({As:"asV", Hg:"hg2", Pb:"pbash", Cd:"cdash", Cu:"cu2", Zn:"znash", Ni:"niash", Cr:"cr6"})[S.metal]; }
  else if(I.medium === "sewer"){ I.amount = Math.max(1e-9, Number(sewerFlows(I, S.metal).toRiver.toPrecision(4))); I.pattern = "continuous"; }
}
/* where an air release goes: shares of the emission, by surface and process */
function airShares(I, m, uf){
  const prof = airProfile(I, uf), R = Math.sqrt(Math.max(1e-6, num(I.footprint)) * 1e6 / Math.PI), ls = landShares(I), sn = snowSeason(I), re = snowReemOf(I, m);
  const out = {R, loc:0, dryLoc:0, wetLoc:0, reg:0, far:0, open:0, forest:0, foliar:0, sealed:0, gasFar:0, cls:[], sn, ls, prof};
  let dens = 0;                                     // deposition per m² of the assessed land use, relative to release ÷ footprint area
  const forestLand = I.land === "forest";
  prof.forEach(p => {
    const ld = ringSum(p.dry, R) * p.w, lw = ringSum(p.wet, R) * p.w, tot = (1 - p.M[p.M.length - 1]) * p.w;
    const vdm = (1 - ls.fF) * p.c.vd + ls.fF * p.c.vdF;
    const fOpen = vdm > 0 ? (1 - ls.fF) * p.c.vd / vdm : 0, fFor = vdm > 0 ? ls.fF * p.c.vdF / vdm : 0;
    const dOpen = ld * fOpen, dFor = ld * fFor;
    out.loc += ld + lw; out.dryLoc += ld; out.wetLoc += lw; out.reg += tot - ld - lw; out.far += p.M[p.M.length - 1] * p.w;
    if(p.c.k === "gas0"){ out.foliar += dFor; out.gasFar += p.M[p.M.length - 1] * p.w; }
    else { out.forest += dFor + lw * ls.fF; out.open += dOpen * (ls.fO / Math.max(1e-12, ls.fO + ls.fS)) + lw * ls.fO; out.sealed += dOpen * (ls.fS / Math.max(1e-12, ls.fO + ls.fS)) + lw * ls.fS; }
    const dSurf = forestLand ? (vdm > 0 ? ld * p.c.vdF / vdm : 0) : (vdm > 0 ? ld * p.c.vd / vdm : 0);
    const snowLoss = p.c.k === "gas0" ? 0 : (sn.perennial ? 1 : sn.f * (re + (1 - re) * num(I.snowRun) / 100));
    dens += dSurf * (1 - snowLoss) + lw * (1 - snowLoss);
    out.cls.push({k:p.c.k, label:p.c.label, w:p.w, loc:ld + lw, dry:ld, wet:lw, far:p.M[p.M.length - 1] * p.w});
  });
  out.sAs = dens;
  out.sits = prof.sits; out.vl = prof.vl; out.met = prof.met; out.si = prof.si; out.lid = prof.lid;
  return out;
}
// directions to search for the most exposed point: along the valley; the 16 sectors of an imported year; else downwind
function airDirs(I, sh){
  const vl = sh.prof.vl;
  if(vl) return [vl.az, (vl.az + 180) % 360];
  if(sh.prof.sits.some(s => s.dir)) return Array.from({length:IMP_SECT}, (_, i) => i * 360 / IMP_SECT);
  return [I.windFrom === "" || I.windFrom == null ? 0 : (Number(I.windFrom) + 180) % 360];
}
// per metre across the plume, for each situation: share of the direction per radian ÷ r (open land) or share ÷ width (valley)
function airLat(I, sh, az, r){
  const vl = sh.prof.vl;
  return sh.prof.sits.map(s => {
    if(vl){ const d = angDiff(az, vl.az), sh2 = d < 1 ? s.up : d > 179 ? 1 - s.up : 0; return sh2 / valleyW(vl, r); }
    return (s.dir ? secDens(s.dir, az) : windDens(I, az)) / r;
  });
}
// deposition per m² in ring j towards az, and the added air concentration there (per kg/yr released)
function airPointJ(I, sh, j, open, az){
  const a = AIR_R[j - 1], b = AIR_R[j], rm = a > 0 ? Math.sqrt(a * b) : b / 2, L = airLat(I, sh, az, rm);
  let dep = 0, cPM = 0, cGas = 0;
  sh.prof.forEach(p => {
    const vmix = (1 - sh.ls.fF) * p.c.vd + sh.ls.fF * p.c.vdF, ratio = p.vdm > 0 && vmix > 0 ? (open ? p.c.vd : p.c.vdF) / vmix : 0;
    let c = 0;
    p.S.forEach((s, i) => { if(!(L[i] > 0)) return; dep += s.f * p.w * (s.dry[j] * ratio + s.wet[j]) * L[i] / (b - a); c += s.f * p.w * s.M[j] * s.G[j] * L[i] / s.u; });
    if(p.c.k === "fine" || p.c.k === "coarse") cPM += c; else if(p.c.k !== "large") cGas += c;     // per (kg/s) released, kg/m³
  });
  const perKgYr = 1 / YEAR_S;
  return {dep, cPM:cPM * perKgYr * 1e12, cGas:cGas * perKgYr * 1e12};     // dep: fraction per m² per yr; air in ng/m³ per kg/yr
}
function airPoint(I, sh, x, open, az){
  let j = 1; while(j < AIR_R.length - 1 && AIR_R[j] < x) j++;
  return airPointJ(I, sh, j, open, az == null ? (sh.pk ? sh.pk.dep.az : airDirs(I, sh)[0]) : az);
}
// most exposed point beyond 100 m (outside the plant site): highest deposition on open land and highest air concentration
function airPeak(I, sh){
  const dirs = airDirs(I, sh);
  let best = {x:0, dep:0, az:dirs[0]}, bestC = {x:0, cPM:0, cGas:0, az:dirs[0]};
  for(const az of dirs) for(let j = 1; j < AIR_R.length; j++){
    const x = Math.sqrt(Math.max(AIR_R[j - 1], 1) * AIR_R[j]); if(x < 100) continue;     // outside the plant site
    const p = airPointJ(I, sh, j, true, az);
    if(p.dep > best.dep) best = {x, dep:p.dep, az};
    if(p.cPM + p.cGas > bestC.cPM + bestC.cGas) bestC = {x, cPM:p.cPM, cGas:p.cGas, az};
  }
  return {dep:best, air:bestC};
}
// shares and most exposed point, remembered for the same air inputs (remedial targets and stack heights rerun them often)
const AIR_KEYS = ["medium", "form", "stackH", "windU", "windFrom", "windShare", "pGas0", "pRgm", "pFine", "pCoarse", "pLarge", "forestShare", "sealedShare", "land",
  "precip", "footprint", "elev", "snowDays", "snowReem", "snowRun", "stabMode", "metClim", "terrain", "valleyAz", "valleyW", "valleyH", "valleyUp", "exitV", "stackD", "gasT", "heatQ"];
const AIR_MEMO = new Map();
function airCalc(I, m, uf){
  const key = m + "|" + uf + "|" + JSON.stringify(AIR_KEYS.map(k => I[k]));
  let r = AIR_MEMO.get(key);
  if(!r){ const sh = airShares(I, m, uf); const pk = airPeak(I, sh); sh.pk = pk; r = {sh, pk}; if(AIR_MEMO.size > 400) AIR_MEMO.clear(); AIR_MEMO.set(key, r); }
  return r;
}
// direction label of the most exposed point, or "" when the wind is the same in all directions
function airDirTxt(I, sh, az){
  const vl = sh.prof.vl;
  if(vl) return ` ${angDiff(az, vl.az) < 1 ? "up" : "down"} the valley (${compass(az)} of the source)`;
  if(sh.prof.sits.some(s => s.dir) || (I.windFrom !== "" && I.windFrom != null)) return ` ${compass(az)} of the source`;
  return "";
}
/* NABEL background (BAFU/Empa, annual means 2024): Pb in PM10 (ng/m³) and in dust deposition (µg/m²/d); Hg⁰ (ng/m³, Osterwalder et al. 2024) */
const NABEL = [
  {c:"BER", n:"Bern-Bollwerk", t:"urban, traffic", E:2600170, N:1199990, h:536, pbPM:1.5, pbDep:4.5, hg:1.27},
  {c:"LAU", n:"Lausanne-César-Roux", t:"urban, traffic", E:2538690, N:1152615, h:530, pbPM:1.0, pbDep:8.9, hg:1.38},
  {c:"LUG", n:"Lugano-Università", t:"urban", E:2717610, N:1096645, h:280, pbPM:1.9, pbDep:null, hg:1.30},
  {c:"ZUE", n:"Zürich-Kaserne", t:"urban", E:2682450, N:1247990, h:409, pbPM:1.5, pbDep:2.7, hg:1.51},
  {c:"BAS", n:"Basel-Binningen", t:"suburban", E:2610890, N:1265605, h:316, pbPM:2.0, pbDep:2.8, hg:1.40},
  {c:"DUE", n:"Dübendorf-Empa", t:"suburban", E:2688675, N:1250900, h:432, pbPM:1.3, pbDep:null, hg:1.35},
  {c:"HAE", n:"Härkingen-A1", t:"rural, motorway", E:2628875, N:1240180, h:431, pbPM:1.9, pbDep:2.4, hg:1.47},
  {c:"SIO", n:"Sion-Aéroport-A9", t:"rural, motorway", E:2592545, N:1118745, h:483, pbPM:2.5, pbDep:null, hg:1.42},
  {c:"MAG", n:"Magadino-Cadenazzo", t:"rural", E:2715500, N:1113195, h:203, pbPM:1.5, pbDep:3.4, hg:1.25},
  {c:"PAY", n:"Payerne", t:"rural", E:2562285, N:1184775, h:489, pbPM:0.9, pbDep:1.2, hg:1.27},
  {c:"TAE", n:"Tänikon", t:"rural", E:2710500, N:1259810, h:538, pbPM:1.2, pbDep:null, hg:1.30},
  {c:"BRM", n:"Beromünster", t:"rural", E:2655840, N:1226780, h:797, pbPM:1.6, pbDep:null, hg:1.29},
  {c:"CHA", n:"Chaumont", t:"rural, above 1000 m", E:2565085, N:1211040, h:1136, pbPM:0.6, pbDep:null, hg:1.34},
  {c:"RIG", n:"Rigi-Seebodenalp", t:"rural, above 1000 m", E:2677835, N:1213440, h:1031, pbPM:1.2, pbDep:1.6, hg:1.21},
  {c:"DAV", n:"Davos-Seehornwald", t:"rural, above 1000 m", E:2784455, N:1187735, h:1637, pbPM:null, pbDep:null, hg:1.16},
  {c:"JUN", n:"Jungfraujoch", t:"high Alpine", E:2641910, N:1155280, h:3580, pbPM:0.1, pbDep:null, hg:1.35}
];
const HG_WETDEP = 5 / 365;                       // µg/m²/d: about 5 µg/m²/yr (Schauinsland near Basel 8.1 in 2024; German background 3–8)
function nabelFor(I, key){
  const s = srcOf(), urban = I.land === "ind" || I.land === "garden";
  const pool = NABEL.filter(st => st[key] != null && (urban ? true : !/traffic/.test(st.t)) && (num(I.elev) > 900 || st.h < 1500));
  let best = null, bd = Infinity;
  pool.forEach(st => { const d = Math.hypot(st.E - s.E, st.N - s.N) + (num(I.elev) > 900 && st.h < 900 ? 3e4 : 0); if(d < bd){ bd = d; best = st; } });
  return best ? {st:best, km:bd / 1000} : null;
}
// background deposition (µg/m²/d) and air (ng/m³) for the metal, with where it comes from
function bgAirOf(I, m){
  const own = v => v !== "" && v != null && isFinite(Number(v));
  const dep = own(I.bgDep[m]) ? {v:num(I.bgDep[m]), src:"your value"} : m === "Pb" ? (n => n ? {v:n.st.pbDep, src:`NABEL ${n.st.n} (${n.st.t}), 2024`} : null)(nabelFor(I, "pbDep")) : m === "Hg" ? {v:HG_WETDEP, src:"wet deposition about 5 µg/m²/yr (Schauinsland and German background stations)"} : BG_DEP[m] || null;
  const air = own(I.bgAir[m]) ? {v:num(I.bgAir[m]), src:"your value"} : m === "Pb" ? (n => n ? {v:n.st.pbPM, src:`NABEL ${n.st.n}, Pb in PM10, 2024`} : null)(nabelFor(I, "pbPM")) : m === "Hg" ? (n => n ? {v:n.st.hg, src:`gaseous Hg at NABEL ${n.st.n} (Osterwalder et al. 2024)`} : null)(nabelFor(I, "hg")) : BG_AIR[m] || null;
  return {dep, air};
}
// air limits for comparison: LRV Pb in PM10; EU target value for As in PM10; WHO guideline for inorganic Hg vapour
// Swiss background without station data: NABEL 2023 ranges (Cd deposition 0.03–0.64, Zn 10–100 µg/(m²·d); Cd in PM10 below 0.05 ng/m³)
const BG_DEP = {Cd:{v:0.03, src:"NABEL 2023, low end of the station range 0.03–0.64"}, Zn:{v:10, src:"NABEL 2023, rural stations (cities up to 100)"}};
const BG_AIR = {Cd:{v:0.05, src:"NABEL 2023: below 0.05 ng/m³ at the stations"}};
const AIR_LIM = {Pb:{v:500, txt:"LRV limit for Pb in PM10: 500 ng/m³, annual mean"}, As:{v:6, txt:"EU target value for As in PM10: 6 ng/m³ (no Swiss limit)"},
  Cd:{v:1.5, txt:"LRV limit for Cd in PM10: 1.5 ng/m³, annual mean"}, Ni:{v:20, txt:"EU target value for Ni in PM10: 20 ng/m³ (no Swiss limit)"}, Hg:{v:1000, txt:"WHO guideline for inorganic Hg vapour: 1 µg/m³, annual mean (no Swiss limit)"}};

/* ---------- mass budget: where the released kilograms are after T years ---------- */
const BUD = [
  {k:"top", label:"Topsoil at the source"},
  {k:"snow", label:"In snowpack, firn or glacier ice"},
  {k:"litter", label:"In tree leaves (Hg⁰ uptake), falling with the litter"},
  {k:"down", label:"Washed downslope, still in soil"},
  {k:"fp", label:"Floodplain soil (flood deposits)"},
  {k:"regDep", label:"Deposited outside the footprint or roadside strip"},
  {k:"sub", label:"Below the root zone, not yet in groundwater"},
  {k:"gwD", label:"Groundwater, dissolved"},
  {k:"gwS", label:"Groundwater, held on aquifer sediment"},
  {k:"lakeW", label:"Lake water"},
  {k:"sed", label:"Lake sediment"},
  {k:"out", label:"Carried downstream past the lake"},
  {k:"treat", label:"Caught in road-runoff treatment, drains or sewage sludge"},
  {k:"air", label:"Carried further than 50 km in air"},
  {k:"evas", label:"Escaped from lake water as Hg⁰ gas"},
  {k:"reEm", label:"Re-emitted to air from soil and snow (Hg⁰, methyl arsines)"},
  {k:"rem", label:"Other losses you set (e.g. crop offtake)"}
];
const BUD_T = [1, 5, 10, 25, 50, 100];
const FLOODS = {
  none:{label:"No floods", rp:0},
  once:{label:"One extreme flood in year 1", rp:0},
  rp30:{label:"Extreme floods about every 30 years", rp:30},
  rp10:{label:"Extreme floods about every 10 years (more extremes)", rp:10}
};
// Flood events as {t, w}: best estimate spreads each return-period flood over its years (w = 1/RP);
// with a random generator r, each year floods with probability 1/RP (w = 1).
function floodPlan(kind, T, r){
  const ev = [], f = FLOODS[kind];
  if(kind === "once"){ if(T >= 0.5) ev.push({t:0.5, w:1}); }
  else if(f && f.rp){ const p = 1 / f.rp; for(let y = 0; y + 0.5 <= T; y++){ if(r){ if(r() < p) ev.push({t:y + 0.5, w:1}); } else ev.push({t:y + 0.5, w:p}); } }
  return ev;
}
function budget(I, m, u, T, ev, snapT){
  I = srcEff(I, m);
  const o = core(I, m, u), dt = 1 / 12, n = Math.max(1, Math.round(T / dt));
  const series = [], snaps = (snapT || []).slice().sort((a, b) => a - b); let si = 0;
  const B = {}; BUD.forEach(b => { B[b.k] = 0; });
  const porous = I.aq === "porous", soil = soilLike(I), air = I.medium === "air";
  const Raq = porous ? 1 + 1.8 * o.kdAq / I.ne : 1, vel = o.qAq / I.ne;
  const tGR = vel > 0 ? I.rivDist * Raq / vel : Infinity;
  const acidS = I.medium === "rockgl";   // acidic rock-glacier stream: all dissolved (0.23.1)
  const fdB = acidS ? 1 : 1 / (1 + o.kdSS * I.ssc * 1e-6), fdF = acidS ? 1 : 1 / (1 + o.kdSS * I.ssc * 10 * 1e-6);
  const lake = I.lakeTau > 0, trap = lake ? I.trapEff / 100 : 0, tau = I.lakeTau;
  // sunlight turns Hg(II) into Hg⁰ gas that escapes: summer rate May–September, winter rate otherwise (annual mean = the input)
  const kEv0 = lake && m === "Hg" ? (I.hgEvas || 0) / 100 : 0;
  const kSc0 = lake && o.lake ? o.lake.kSc : 0;   // 0.23.0: dissolved metal scavenged by settling particles
  const road = I.medium === "road", sh = air ? o.air : null, rs = road ? o.road : null, sn = air ? sh.sn : null, reS = snowReemOf(I, m), dsp = drainSplit(I);
  // with your own footprint share, the difference is taken from (or given to) the regional and far shares
  const sc = air ? o.airScale : 1, locA = air ? sh.loc * sc : 0, dLoc = air ? sh.loc - locA : 0;
  const regA = air ? Math.max(0, sh.reg + dLoc) : 0, farA = air ? Math.max(0, sh.far + Math.min(0, sh.reg + dLoc)) : 0;
  const gasFarA = air && sh.far > 0 ? sh.gasFar * farA / sh.far : 0;
  let Wsn = 0, Cl = 0, airGas = 0;
  const fast = soil ? (porous ? I.fastShare / 100 : 1) : 0;
  const tArr = soil ? o.tArr : 0, k = soil ? o.k : 0;
  const dR = Math.round(tGR / dt), VZD = new Float64Array(n + 1), VZK = soil ? o.vz.K : null;   // seepage on its way through the unsaturated zone
  let vzRun = 0;
  const pulse = soil && isPulse(I);
  const gwIn = new Float64Array(n), evAt = new Map();
  ev.forEach(e => { const i = Math.min(n - 1, Math.floor(e.t / dt)); evAt.set(i, (evAt.get(i) || 0) + e.w); });
  const route = (load, flood) => {               // particles settle or pass on; returns the dissolved part
    if(!(load > 0)) return 0;
    const fd = flood ? fdF : fdB; let p = load * (1 - fd);
    if(flood){ const f = p * I.floodPlain / 100; B.fp += f; p -= f; }
    B.sed += p * trap; B.out += p * (1 - trap);
    return load * fd;
  };
  let S = 0, W = 0, rel = 0, cumLeach = 0, cumIn = 0, cumOut = 0, nEv = 0;
  for(let i = 0; i < n; i++){
    const t0 = i * dt;
    let relStep, rIn = 0, rFlood = 0;
    if(soil) relStep = pulse ? (i === 0 ? I.amount : 0) : (t0 < I.duration ? I.amount * Math.min(dt, I.duration - t0) : 0);
    else relStep = I.amount * dt;
    rel += relStep;
    if(soil){
      let toSoil = relStep;
      if(air){
        const mo = i % 12, fs = sn.frac[mo], grow = mo >= 3 && mo <= 9;
        const onLand = relStep * (sh.open + sh.forest) * sc, toSnow = onLand * fs, reem = toSnow * reS;
        B.reEm += reem; Wsn += toSnow - reem; toSoil = onLand - toSnow;
        // Hg⁰ taken up by leaves in the growing season (April–October) falls with the litter in October and November
        const fol = relStep * sh.foliar * sc, up = grow ? Math.min(fol * 12 / 7, fol + relStep * gasFarA) : 0;
        Cl += up;
        if(mo === 9){ const x = Cl * 0.5; Cl -= x; toSoil += x; } else if(mo === 10){ toSoil += Cl; Cl = 0; }
        if(mo === sn.meltMo && Wsn > 0){ rIn += Wsn * num(I.snowRun) / 100; toSoil += Wsn * (1 - num(I.snowRun) / 100); Wsn = 0; }
        const seal = relStep * sh.sealed * sc;
        toSoil += seal * dsp.soil; B.treat += seal * dsp.treat; rIn += seal * dsp.water;
        B.regDep += relStep * regA;
        const far = relStep * farA + fol - up; B.air += far; airGas += relStep * gasFarA + fol - up;
      } else if(road){
        toSoil = relStep * rs.strip; B.regDep += relStep * rs.regDep; B.treat += relStep * rs.treat; rIn += relStep * rs.water; B.air += relStep * rs.far;
      }
      const S0 = S + (pulse ? toSoil : 0), e = Math.exp(-k * dt);   // for a pulse, toSoil is the whole input of this step
      const S1 = k > 0 ? (pulse ? S0 * e : S0 * e + toSoil / dt / k * (1 - e)) : S0 + (pulse ? 0 : toSoil);
      const loss = S0 + (pulse ? 0 : toSoil) - S1; S = S1;
      let leach = 0;
      if(k > 0 && loss > 0){
        leach = loss * o.kL / k; const lE = loss * o.kE / k;
        B.rem += loss * o.kO / k; B.down += lE * (1 - I.sdr / 100); rIn += lE * I.sdr / 100;
        B.reEm += loss * o.kEv / k; B.regDep += loss * o.kRs / k;
      }
      const w = evAt.get(i);
      if(w){ const fe = Math.min(0.95, I.floodEros * 0.1 * u.eros * I.er / o.Ms) * w, m2 = S * fe; S -= m2; rFlood += m2 * I.floodSdr / 100; B.down += m2 * (1 - I.floodSdr / 100); nEv += w; }
      cumLeach += leach;
      gwIn[i] += leach * fast;
      if(leach > 0 && fast < 1) vzSpread(VZD, i, leach * (1 - fast) * o.vz.dec, VZK, dt, n);   // Cr reduced by microbes stays in the subsoil
      vzRun += VZD[i]; gwIn[i] += vzRun;
    } else if(I.medium === "gw") gwIn[i] += relStep;
    else rIn += relStep;
    cumIn += gwIn[i];
    if(i - dR >= 0){ const g = gwIn[i - dR]; cumOut += g; rIn += g; }
    const diss = route(rIn, false) + route(rFlood, true);
    if(lake){
      const mo = i % 12, kEv = kEv0 * (mo >= 4 && mo <= 8 ? SEASON_EVAS.summer : SEASON_EVAS.winter), lam = 1 / tau + kEv + kSc0;
      const e = Math.exp(-lam * dt), W1 = W * e + diss / dt * (1 - e) / lam, gone = W + diss - W1; B.out += gone / tau / lam; B.evas += gone * kEv / lam; B.sed += gone * kSc0 / lam; W = W1;
    }
    else B.out += diss;
    B.snow = Wsn; B.litter = Cl;
    while(si < snaps.length && snaps[si] <= (i + 1) * dt + 1e-9){
      const c = Object.assign({}, B), g = cumIn - cumOut;
      c.top = S; c.lakeW = W; c.sub = soil ? cumLeach - cumIn : 0; c.gwD = g / Raq; c.gwS = g - c.gwD;
      series.push({t:snaps[si], B:c, rel}); si++;
    }
  }
  B.top = S; B.lakeW = W; B.sub = soil ? cumLeach - cumIn : 0;
  const g = cumIn - cumOut; B.gwD = g / Raq; B.gwS = g - B.gwD;
  return {B, rel, tArr, tGR, Raq, fdB, fdF, nEv, lake, series, o, airGas, sn};
}
function budgetRun(I, m, MC){
  const T = I.budT, fk = I.flood;
  const c = budget(I, m, ONES, T, floodPlan(fk, T, null));
  const rF = rng(20261027);
  const runs = MC.map(x => budget(I, m, x.u, T, floodPlan(fk, T, FLOODS[fk].rp ? rF : null)));
  const share = {};
  BUD.forEach(b => { share[b.k] = stat(runs, x => x.rel > 0 ? x.B[b.k] / x.rel : NaN); });
  const anyFlood = FLOODS[fk].rp ? runs.filter(x => x.nEv > 0).length / runs.length : (fk === "once" ? 1 : 0);
  return {T, fk, c, runs, share, anyFlood};
}

/* ---------- sensitivity: which uncertain input drives each result ---------- */
const FACT = [
  {k:"kd", label:"Soil Kd", meas:"Measure Kd, or run a leaching (eluate) test, on site soil.", use:I => soilLike(I)},
  {k:"react", label:"Reactive fraction", meas:"Measure the reactive fraction with a selective extraction (for example EDTA or sequential extraction).", use:I => soilLike(I)},
  {k:"eros", label:"Erosion rate", meas:"Survey erosion on the site or install sediment traps at the field edge.", use:I => soilLike(I)},
  {k:"infil", label:"Infiltration", meas:"Estimate groundwater recharge from a water balance or a lysimeter.", use:I => soilLike(I)},
  {k:"fdep", label:"Deposition velocity and washout", meas:"Measure bulk deposition around the stack (Bergerhoff samplers), or run a dispersion model.", use:I => I.medium === "air"},
  {k:"evas", label:"Hg⁰ emission from soil", meas:"Measure the Hg⁰ flux from the soil with a flux chamber.", use:I => soilLike(I) && S.metal === "Hg"},
  {k:"K", label:"Hydraulic conductivity", meas:"Run a pumping test or slug test in the aquifer.", use:I => !riverLike(I)},
  {k:"kdAq", label:"Aquifer Kd", meas:"Run batch sorption tests on aquifer material.", use:I => !riverLike(I)},
  {k:"kdSS", label:"Kd on suspended matter", meas:"Measure dissolved and total metal in the river together with suspended sediment.", use:() => true},
  {k:"bg", label:"Background level", meas:"Sample reference soil and water away from the source.", use:() => true},
  {k:"dpH", label:"Soil pH", meas:"Measure soil pH (in CaCl₂) at several points of the source area.", use:I => soilLike(I)},
  {k:"floods", label:"Number of floods", meas:"Not measurable in advance: plan for it with erosion control and flood-safe storage.", use:() => false}
];
function ranks(a){
  const idx = a.map((v, i) => [v, i]).sort((x, y) => x[0] - y[0]), r = new Array(a.length);
  for(let i = 0; i < idx.length;){ let j = i; while(j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++; for(let q = i; q <= j; q++) r[idx[q][1]] = (i + j) / 2; i = j + 1; }
  return r;
}
function spearman(a, b){
  const keep = a.map((v, i) => isFinite(v) && isFinite(b[i]));
  const x = ranks(a.filter((v, i) => keep[i])), y = ranks(b.filter((v, i) => keep[i])), n = x.length;
  if(n < 20) return NaN;
  let mx = 0, my = 0; for(let i = 0; i < n; i++){ mx += x[i]; my += y[i]; } mx /= n; my /= n;
  let sxy = 0, sxx = 0, syy = 0; for(let i = 0; i < n; i++){ const p = x[i] - mx, q = y[i] - my; sxy += p * q; sxx += p * p; syy += q * q; }
  return sxx > 0 && syy > 0 ? sxy / Math.sqrt(sxx * syy) : NaN;
}
function sensitivity(item, R){
  const fac = FACT.filter(f => f.k === "floods" ? item.bud && FLOODS[R.bud.fk].rp : f.use(INP));
  return fac.map(f => {
    const xs = f.k === "floods" ? R.bud.runs.map(b => b.nEv) : R.MC.map(x => x.u[f.k]);
    return {f, rho: spearman(xs, item.vals)};
  }).filter(d => isFinite(d.rho)).sort((a, b) => Math.abs(b.rho) - Math.abs(a.rho));
}

// out-of-region test of the soil Kd (validation harness, 0.20.0): six Swedish field soils, native metals, pore water (SKB R-09-27)
const VAL_KD = {
  Cd:"Six Swedish field soils, pH 4.0–6.5 (SKB 2009): model Kd within a factor of 3 of the measured one in 3 of 6 soils and within 10 in all; median 1.4 times the measured value",
  Cu:"Six Swedish field soils, pH 4.0–6.5 (SKB 2009): within a factor of 3 in 4 of 6 and within 10 in all; median 1.5 times the measured value",
  Pb:"Six Swedish field soils, pH 4.0–6.5 (SKB 2009): within a factor of 3 in 2 of 6 and within 10 in all; median 0.9 times the measured value",
  Ni:"Six Swedish field soils, pH 4.0–6.5 (SKB 2009): the model Kd is about 7 times lower than measured (median), so nickel seepage errs on the high, cautious side",
  Zn:"Five Swedish field soils, pH 4.0–6.5 (SKB 2009): the model Kd is about 7 times higher than measured (median), so zinc seepage may be underestimated in acidic soils: measure Kd or run an eluate test",
  As:"Six Swedish field soils, pH 4.0–6.5, iron oxides not measured (SKB 2009): the model Kd is about 14 times higher than measured (median), so arsenic seepage may be underestimated: measure Kd and oxalate iron",
  Cr:"Six Swedish field soils, pH 4.0–6.5 (SKB 2009): native chromium Kd was about 14 times lower than the model's Cr(III) value, so chromium seepage may be underestimated: measure it"
};
// drinking-water limit text: lead 5 µg/L from the 2026 amendment, to be met by 1 February 2036 (10 µg/L until then)
const tbdvTxt = m => `Drinking-water limit (TBDV) ${LIM.tbdv[m]} µg/L${m === "Pb" ? "; 10 µg/L still accepted until 31 January 2036" : m === "Cr" ? " total Cr" : ""}`;
// reference text for the result rows (new metals in 0.14.0)
const SOIL_BENCH = {
  Cd:"Geochemical soil atlas: 80% of Swiss topsoils hold 0.10–0.62 mg/kg (median 0.24); soils on Jura limestone 0.3–2, locally about 20 mg/kg",
  Cu:"Geochemical soil atlas: 80% of Swiss topsoils hold 7.7–35 mg/kg (median 18); vineyard soils up to 391 mg/kg (NABO), Ticino vineyards 35–900",
  Zn:"Geochemical soil atlas: 80% of Swiss topsoils hold 35–106 mg/kg (median 64)",
  Ni:"Geochemical soil atlas: 80% of Swiss topsoils hold 10–50 mg/kg (median 27); up to 928 mg/kg on serpentinite near Davos",
  Cr:"Geochemical soil atlas: 80% of Swiss topsoils hold 14–52 mg/kg total Cr (median 30), nearly all Cr(III); up to 809 mg/kg on serpentinite near Davos"
};
const GW_BENCH = {
  Cd:"NAQUA 2018: Cd above 0.05 µg/L at 29 of 524 stations",
  Cu:"NAQUA 2018: Cu above 2 µg/L at 94 of 524 stations",
  Zn:"NAQUA 2018: Zn above 5 µg/L at 145 of 524 stations; galvanised well fittings can add zinc to samples",
  Ni:"NAQUA 2018: Ni above 5 µg/L at 5 of 524 stations and above 20 µg/L at one; elevated values are mostly natural",
  Cr:"NAQUA 2018: Cr above 2 µg/L at 23 of 524 stations, mostly as Cr(VI) and largely natural in the Molasse between Lausanne and Bern"
};
// tolerable intakes for the child soil-ingestion dose, µg/kg bw per day
const TDI_REF = {
  Cd:() => ({v:2.5 / 7, k:"TWI", txt:"Cadmium TWI 2.5 µg/kg bw per week (EFSA 2009), here per day"}),
  Cu:() => ({v:70, k:"ADI", txt:"Copper ADI 0.07 mg/kg bw per day from all sources (EFSA 2023)"}),
  Zn:() => ({v:300, k:"RfD", txt:"Zinc oral reference dose 0.3 mg/kg bw per day (US EPA IRIS)"}),
  Ni:() => ({v:13, k:"TDI", txt:"Nickel TDI 13 µg/kg bw per day (EFSA 2020)"}),
  Cr:f => f.sp === "VI" ? {v:1.1, k:"TDI", txt:"Cr(VI) TDI 1.1 µg/kg bw per day (Food Safety Commission of Japan 2019: BMDL10 0.11 mg/kg bw per day for duodenal hyperplasia in mice ÷ 100). EFSA (2014) uses the same effect with a margin-of-exposure approach"}
    : {v:300, k:"TDI", txt:"Cr(III) TDI 0.3 mg/kg bw per day (EFSA 2014)"}
};
function kdRefTxt(m, o, I, form){
  const lg = Math.log10(o.Kd).toFixed(2);
  if(SAUVE[m]){ const [a, b, c] = SAUVE[m]; return `log Kd = ${a}·pH${b ? ` + ${b}·log OC` : ""} ${c < 0 ? "−" : "+"} ${Math.abs(c)} (Sauvé et al. 2000), kept within ${KDRANGE[m]} L/kg → log Kd ${lg}`; }
  if(m === "Cr"){ const f6 = crF6({sp:form.sp, drain:I.drain}); return `${fmtPct(f6)} as chromate Cr(VI) (Kd ${fmt(crKd6({fe:I.fe, pH:I.pH}))} L/kg from Fe oxides and pH), the rest Cr(III) (Kd ${fmt(CR_KD3)} L/kg) → log Kd ${lg}`; }
  return ({Pb:`log Kd = 1.99 + 0.42·pH (Carlon et al. 2004) = ${lg}`, Hg:`Kd = Koc·foc, log Koc 5.5 → log Kd ${lg}`, As:`Semi-empirical (Fe oxides, pH, redox) → log Kd ${lg}; US EPA advises site-measured Kd for As`})[m];
}
// what the microbial processes change in this run (0.22.0): one line per process and the effect on the key results
function mbSummary(I, m, o){
  const on = mbOn(I), dr = drainOf(I), drTxt = {well:"well-drained", periodic:"periodically waterlogged", perm:"permanently waterlogged"}[dr];
  const off = on ? core(Object.assign({}, I, {microbes:"off"}), m, ONES) : o;
  const L = [];
  // redox
  if(m === "Cr") L.push({p:"Redox", what: on && o.crK > 0 ? `Bacteria reduce chromate Cr(VI) to Cr(III) with a half-life of about ${fmt(Math.LN2 / o.crK * 365)} days in this ${drTxt} topsoil at a mean ${fmt(tlT0(I))} °C (rate halves for every 10 °C colder), and of ${o.vz && o.vz.lamSub > 0 ? fmt(Math.LN2 / o.vz.lamSub * 365) + " days" : "–"} in the subsoil. Cr(VI) share of the added chromium: ${fmt(crF6({sp:(formOf().sp), drain:I.drain}) * 100)}% without microbes, ${fmt(crF6({sp:formOf().sp, drain:I.drain, f6m:o.f6m}) * 100)}% with them` : "Bacteria reduce chromate Cr(VI) to Cr(III), which sorbs and precipitates (Xiao et al. 2012: half-lives of about 6–60 days in soil without oxygen)"});
  else if(m === "As") L.push({p:"Redox", what:"Reduction of As(V) to the more mobile As(III) in waterlogged soil is already in the water-regime setting (Kd −0.5 or −1.2 log units; Masscheleyn et al. 1991 found 13 times more dissolved As at −200 mV), so it is not added again"});
  else if(m === "Hg") L.push({p:"Redox", what:"Reduction of Hg(II) to Hg⁰ gas is already in the soil Hg⁰ emission, which is measured in the field and includes microbial reduction"});
  else L.push({p:"Redox", what:`${METALS[m].name} has one oxidation state in soil; microbes change it only indirectly (sulfides, organic carbon)`});
  // methylation
  if(m === "Hg") L.push({p:"Methylation", what: on && o.mehg ? `About ${fmt(MB_MEHG[dr] * 100)}% of the soil mercury is methylmercury (${fmt(o.mehg.soil)} µg/kg) and about ${fmt(MB_MEHG_W[dr] * 100)}% of the dissolved mercury in seepage (${fmt(o.mehg.seep)} µg/L). Methylmercury is the form that builds up in fish and people` : "Sulfate- and iron-reducing bacteria turn part of the mercury into methylmercury, most in wet soils (Grigal 2003: below 1% of soil Hg; more in wetlands)"});
  else if(m === "As") L.push({p:"Methylation", what: on ? `Microbes methylate arsenic and a little escapes as methyl arsines: about ${fmt(MB_ASVOL[dr] * 100)}% of the topsoil As per year here (field fluxes up to 240 mg/ha/yr, Mestrot et al. 2011). Negligible for the mass budget` : "Microbes methylate arsenic and a little escapes as methyl arsines (field fluxes up to 240 mg/ha/yr, Mestrot et al. 2011)"});
  else L.push({p:"Methylation", what:`Not relevant for ${METALS[m].name.toLowerCase()} in soil`});
  // sulfides
  if(SULF_ORDER.includes(m)){
    const share = fmtPct(o.fSpot || 0), ord = SULF_ORDER.join(", ");
    L.push({p:"Sulfides", what: dr === "perm" ? `Sulfate-reducing bacteria turn the ${fmt(num(I.sRed))} mmol/kg of reducible sulfate into sulfide, which the metals take in the order ${ord}. ${METALS[m].name} gets enough for ${share} of its ${fmt(o.cEst || 0)} mg/kg${on ? `: Kd × ${fmt(1 / (1 - (o.fS || 0)))}` : " when switched on"}`
      : dr === "periodic" ? `When wet, sulfate-reducing bacteria would bind about ${share} of the ${METALS[m].name.toLowerCase()} as sulfide, partly as mobile colloids; when the soil dries the sulfide oxidises and releases it again with acid. No net retention is counted; seepage can peak after drying`
      : "No effect in well-drained soil: sulfides form only where the soil is waterlogged"});
  } else L.push({p:"Sulfides", what:`${METALS[m].name} does not compete for sulfide in soil at screening level`});
  // DOC
  if(MB_FDOC[m]) L.push({p:"Dissolved organic carbon", what:`About ${fmt(MB_FDOC[m] * 100)}% of dissolved ${METALS[m].name.toLowerCase()} is bound to organic carbon. ${on ? `${fmt(num(I.docX))} mg/L more DOC from decomposition divides the Kd by ${fmt(1 + MB_FDOC[m] * Math.max(0, num(I.docX)) / MB_DOC0)}` : "Extra DOC from decomposition would keep more of it in solution"}`});
  else L.push({p:"Dissolved organic carbon", what:`Weak binding of ${METALS[m].name.toLowerCase()} to dissolved organic carbon at screening level`});
  const eff = [["Kd in topsoil", off.Kd, o.Kd, "L/kg"], ["Seepage leaving the topsoil", off.cw, o.cw, "µg/L"], ["Added metal at the water table", off.vz ? off.vz.cwt : null, o.vz ? o.vz.cwt : null, "µg/L"], ["Groundwater under the source", off.cgw, o.cgw, "µg/L"]].filter(x => x[1] != null && isFinite(x[1]));
  return {on, rows:L, eff};
}
function compute(){
  const m = S.metal, I = srcEff(INP, S.metal), rows = [], sugg = [];
  const form = formOf(), o = core(I, m, ONES), MC = monteCarlo(m);
  const st = (f, lim) => { const s = stat(MC, f, lim); if(s) s.f = f; return s; };
  const drinkC = c => I.drink === "yes" ? [c, "people"] : [c];
  const soilComp = form.site ? "site" : ({garden:"farm", agri:"farm", forest:"forest", ind:"site"}[I.land]);
  const tbdv = LIM.tbdv[m];
  const drinkTxt = I.drink === "yes" ? "aquifer used for drinking" : "aquifer not used for drinking";
  const range = num(I.kdSoil) ? "" : ` (typical soil range ${KDRANGE[m]} L/kg)`;
  let relPos;
  const add = r => {
    if(!r.vtxt) r.vtxt = fmt(r.v);
    if(r.mc && r.mc.lim != null && r.status === "ok" && r.mc.pex >= 0.1 && !r.noUpgrade){ r.status = "check"; r.tag = "Possible exceedance"; }
    rows.push(r); return r;
  };

  if(soilLike(I)){
    const air = I.medium === "air", road = I.medium === "road";
    relPos = air ? RPOS.stack : road ? RPOS.site : RPOS[soilComp];
    if(I.medium === "spoil"){
      const a = spoilABA(INP);
      add({id:"aba", key:true, comp:["site", "gw"], label:"Acid–base balance of the rock", v:a.NNP, vtxt:fmt(a.NNP), unit:"mol H⁺/kg", status:a.NNP < 0 ? "crit" : "ok", tag:a.NNP < 0 ? "Acid-generating" : "Buffered",
        ref:`Net neutralisation potential NNP = NP − AP = ${fmt(a.NP)} − ${fmt(a.AP)}. ${a.NNP < 0 ? `The carbonate buffers the seepage for about ${fmtYr(a.tAcid)} years, then it turns acidic. ${m === "As" ? "Arsenate is more mobile in the buffered phase, so pH 7.8 is used (cautious)" : "Metal cations are more mobile in the acidic phase, so pH 4 is used (cautious)"}` : "The carbonate buffers the acid from pyrite: seepage taken as pH 7.8. Arsenate stays mobile at this pH"}`,
        how:"AP = 2 × sulfide-S ÷ 32 g/mol; NP = 2 × CaCO₃ ÷ 100 g/mol (course: Biogeochemistry of Trace Elements, acid drainage)"});
      add({id:"spRel", comp:["site"], label:"Release from sulfide oxidation", v:INP.amount, unit:"kg/yr", status:"info", tag:"Info",
        ref:`${fmt(INP.area)} m² × ${fmt(INP.spThick)} m × ${fmt(SPOIL_RHO / 1000)} t/m³ × ${fmt(INP.spRock[m])} mg/kg × ${fmt(INP.spSulf)}% in sulfides × ${fmt(INP.spOx)}%/yr oxidised`,
        how:`Held at the first-year rate for ${fmt(INP.duration)} years, until the sulfides are used up or the horizon is reached (cautious); the fill is the source layer, its metal outside sulfides is its background`});
    }
    if(I.medium === "waste" && o.w){
      const w = o.w, ph = w.ph, nm = ["alkaline phase (lime, pH 12.4)", "carbonate phase (pH 8)", "acidic phase after the buffers (pH 4)"];
      add({id:"wPh", key:true, comp:["site", "gw"], label:"pH phases of the waste", v:WASTE_PH[w.best], vtxt:fmt(WASTE_PH[w.best]), unit:"pH", status:w.best === 1 ? "info" : "check", tag:["Alkaline phase", "Carbonate phase", "Acidic phase"][w.best],
        ref:`Alkaline for about ${fmtYr(ph.t1)} years, then buffered by carbonate for about ${fmtYr(ph.carbYr)} years (${fmt(INP.wCarb)} mol/kg CaCO₃ in ${fmt(ph.H)} m against ${fmt(ph.q * 1000)} mm of seepage a year), then acidic. ${m} is most mobile in the ${nm[w.best]} within the ${fmt(INP.horizon)}-year horizon, so that phase is used (cautious)${w.kE ? `; your eluate sets Kd = ${fmt(w.kE)} L/kg for all phases` : ""}`,
        how:"Course Environmental Geotechnics: lime (Ca(OH)₂) buffers above pH 12 for decades, CaCO₃ at pH 8 for centuries; seepage that took up soil CO₂ dissolves about 2.5 mmol/L of calcite (judgement)"});
      add({id:"wStock", comp:["site"], label:"Leachable metal in the waste", v:INP.amount, unit:"kg", status:"info", tag:"Info",
        ref:`${fmt(INP.area)} m² × ${fmt(ph.H)} m × ${fmt(WASTE_RHO)} t/m³ × ${fmt(INP.wConc[m])} mg/kg × ${fmt(INP.wReact)}% leachable. ${o.capped ? `Solubility holds the seepage at about ${fmt(o.cap)} µg/L, so half of it has left only after about ${fmtYr(0.5 * o.Speak * o.fr / Math.max(1e-12, o.q * o.cap))} years` : `At this Kd half of it has left after about ${fmtYr(o.half)} years`}`,
        how:"Leaching rate = seepage ÷ (thickness × (water content + density × Kd))", bench:"Course (Johnson 2014): chloride and sulfate wash out within decades, molybdate within centuries, cadmium over millennia, copper at high contents over about 100,000 years"});
      const lin = w.lin, dis = {As:100, Zn:2000}[m];
      add({id:"wLeach", comp:["site"], label:lin.q == null ? "Leachate seeping into the ground" : "Leachate collected by the drainage", v:o.cw, unit:"µg/L", status:dis ? (o.cw > dis ? "crit" : "ok") : "info", tag:dis ? (o.cw > dis ? "Above discharge value" : "Below discharge value") : "Info",
        ref:(lin.q == null ? "No liner: all seepage reaches the ground below. " : `${esc(lin.label)}: about ${fmt(lin.q * 1000)} mm a year pass it (${fmtPct(w.leak)} of the ${fmt(ph.q * 1000)} mm of seepage) while the drainage works; ${fmtPct(1 - w.leak)} is collected, about ${fmt(o.cw * ph.q * (1 - w.leak) * INP.area / 1e6)} kg a year. The liner is taken to fail after ${LINER_LIFE} years${num(INP.horizon) > LINER_LIFE ? `, so beyond that, within your ${fmt(INP.horizon)}-year horizon, all seepage reaches the ground (cautious)` : ""}. `) + (dis ? `GSchV requirement for discharging it into water: ${dis} µg/L (as cited in the course)` : "GSchV Annex 3.2 sets the requirement for discharging it into water or a sewer"),
        how:"Seepage leaving the waste body; treated leachate must meet the GSchV discharge requirements"});
    }
    if(I.medium === "spoil" || I.medium === "waste" || I.medium === "soil"){
      const cV = I.medium === "spoil" ? num(INP.spRock && INP.spRock[m]) : I.medium === "waste" ? num(INP.wConc && INP.wConc[m]) : o.Ctot, cls = vveaClass(m, cV);
      if(cls) add({id:"vvea", comp:["site"], label:I.medium === "soil" ? "If this soil were dug up: VVEA class" : I.medium === "waste" ? "VVEA landfill limits for this waste" : "VVEA class of the excavated rock", v:cV, unit:"mg/kg", status:cls.pill === "crit" ? "warn" : cls.pill === "warn" ? "check" : "ok", tag:cls.tag,
        ref:`${fmt(cV)} mg/kg ${m}: ${cls.txt}. ${I.medium === "soil" ? "Dug-up topsoil and subsoil are reused by the VBBo values (Art. 18 VVEA); this class applies to the excavated material below the soil. " : ""}The class depends on every substance, not on ${m} alone; a natural (geogenic) excess counts as unpolluted`,
        how:"VVEA Annex 3 no. 1 and 2, Annex 5 no. 2 and 5 (limits as shown in the course Environmental Geotechnics, VVEA 2016; check the current text)"});
    }
    if(air){
      const sh = o.air, lv = LIM.lrvDep[m], bgA = bgAirOf(I, m), dirTxt = airDirTxt(I, sh, o.depAz), dirTxtA = airDirTxt(I, sh, o.airAz);
      const pct = x => fmtPct(x), within = `${pct(sh.loc * o.airScale)} of the release lands within the footprint (${pct(sh.dryLoc / Math.max(1e-12, sh.loc))} of it dry, ${pct(sh.wetLoc / Math.max(1e-12, sh.loc))} with rain)`;
      if(isPulse(I)){
        add({id:"dep", comp:["air"], label:"Deposited at the most exposed point", v:o.depMax, unit:"mg/m²", mc:st(x => x.depMax), status:"info", tag:"Info", ref:`${fmt(o.depX)} m${dirTxt}; footprint average ${fmt(o.Speak)} mg/m²`, how:`Single event; the LRV limit applies to annual means. ${within}`});
      } else {
        const bg = bgA.dep ? bgA.dep.v : 0, tot = o.depMax + bg;
        add({id:"dep", key:true, comp:["air"], label:"Deposition at the most exposed point", v:tot, unit:"µg/(m²·d)", mc:st(x => x.depMax + bg, lv || null), status: lv ? (tot > lv ? "crit" : "ok") : "info", tag: lv ? (tot > lv ? "Exceeds LRV" : "Below LRV") : "No LRV value",
          ref:`Added ${fmt(o.depMax)} at ${fmt(o.depX)} m${dirTxt}${bgA.dep ? ` + background ${fmt(bg)} (${bgA.dep.src})` : ""}. ${lv ? `LRV limit ${lv} µg/(m²·d), annual mean` : `The LRV sets no deposition limit for ${METALS[m].name.toLowerCase()}`}`,
          how:`Footprint average on this land use: ${fmt(o.dep)} µg/(m²·d). ${within}`,
          bench: m === "Pb" ? "NABEL 2024: 1.2 µg/(m²·d) at rural Payerne to 8.9 at Lausanne city centre; 92 next to the Gerlafingen steel works in 2010" : ""});
        const al = AIR_LIM[m], cAdd = (o.airPM + o.airGasC) * I.amount, bgc = bgA.air ? bgA.air.v : 0, ctot = cAdd + bgc;
        const lrv = m === "Pb" || m === "Cd";
        add({id:"airC", comp:["air", "people"], label:m === "Hg" ? "Mercury in air at the most exposed point" : `${m} in fine dust at the most exposed point`, v:ctot, unit:"ng/m³", mc:st(x => x.airAdd + bgc, al ? al.v : null),
          status: !al ? "info" : ctot > al.v ? "crit" : "ok", tag: !al ? "No air limit" : ctot > al.v ? (lrv ? "Exceeds LRV" : "Above guideline") : (lrv ? "Below LRV" : "Below guideline"),
          ref:`Added ${fmt(cAdd)} at ${fmt(o.airX)} m${dirTxtA}${bgA.air ? ` + background ${fmt(bgc)} (${bgA.air.src})` : " (no Swiss background value)"}. ${al ? al.txt : `Neither Switzerland nor the EU sets an air limit for ${METALS[m].name.toLowerCase()}`}`,
          how:`Annual mean at ground level, ${m === "Hg" ? "gas and particles" : "PM10 particles"}; ${airMetTxt(I, sh)}`});
        const big = sh.cls.filter(c => c.w > 0).map(c => `${c.label.toLowerCase()} ${pct(c.w)}: ${pct(c.loc / c.w)} lands in the footprint`).join("; ");
        add({id:"airSplit", comp:["air"], label:"Where the emission goes", v:sh.loc * o.airScale * 100, unit:"% in the footprint", status:"info", tag:"Info",
          ref:`${pct(Math.max(0, sh.reg + sh.loc * (1 - o.airScale)))} lands within 50 km, ${pct(sh.far)} travels further${m === "Hg" && sh.gasFar > 0.01 ? " (mostly Hg⁰, which stays in air for about 6 months)" : ""}`, how:big});
      }
    }
    if(air){
      const P = o.air.prof, dS = P.sits.find(x => x.k === "D") || P.sits[0];
      add({id:"airMet", comp:["air"], label:"Weather and plume rise used", v:P.H + dS.fin, unit:"m effective height (class D)", status:"info", tag:"Info", ref:airMetTxt(I, o.air),
        how:P.sits.map(x => `${x.k}: ${fmtPct(x.f)} of hours, ${fmt(x.uH)} m/s at stack height${P.si ? `, rise ${fmt(x.fin)} m` : ""}`).join("; ") + `. Mixing height ${fmt(P.lid)} m. After the course Air Pollution Modeling and Chemistry (ETH/Empa), chapter 4: Pasquill classes with Briggs plume widths, plume rise after VDI 3782 Part 3 and Briggs`});
    }
    if(road){
      const rs = o.road;
      add({id:"roadRel", comp:["site"], label:"Release from the road", v:I.amount, unit:"kg/yr", status:"info", tag:"Info",
        ref:`${fmt(I.aadt)} vehicles/day × ${fmt(I.roadL / 1000)} km × ${fmt(roadEF(I, m))} mg per car-km (heavy vehicles ×4)`,
        how:`Roadside strip (0–${ROAD_STRIP} m on both sides): ${fmtPct(rs.strip)}; further from the road: ${fmtPct(rs.regDep)}; drains to water: ${fmtPct(rs.water)}; caught in treatment or drains: ${fmtPct(rs.treat)}; carried far in air: ${fmtPct(rs.far)}`,
        bench:"Swiss tyre-wear budget: almost three quarters stays within 5 m of the road, about 20% reaches surface waters (Sieber, Kawecki & Nowack 2019, Empa)"});
    }
    if((air || road) && num(I.pm10) > 0){
      const over = num(I.pm10) > 20 || num(I.pm25) > 10;
      add({id:"pm", comp:["air", "people"], label:"Background fine dust at the site", v:num(I.pm10), unit:"µg/m³ PM10", status: over ? "warn" : "ok", tag: over ? "Above LRV (background)" : "Below LRV",
        ref:`PM2.5 ${fmt(num(I.pm25))} µg/m³. LRV annual limits: PM10 20, PM2.5 10 µg/m³`, how:"Annual mean 2023–2025 from the FOEN maps (map sites) before this release; it shows how much dust people here already breathe"});
    }
    if(m === "Hg" && o.kEv > 0){
      const fx = num(I.hgSoilF) * o.Ctot * ({hg0:10, hgs:0.1}[I.form] || 1);
      add({id:"hgEv", comp:[soilComp, "air"], label:"Hg⁰ emission from the topsoil", v:fx, unit:"ng/(m²·h)", status:"info", tag:"Info", ref:`At the peak topsoil Hg; the topsoil loses ${fmt(o.kEv * 100)}%/yr of the added Hg to air this way`,
        how:"Proportional to soil Hg; summer fluxes are higher, winter fluxes lower", bench:"Background soils 1–2 ng/(m²·h); contaminated soils of 2–25 mg/kg 15–800 ng/(m²·h), highest in summer (Zhu et al. 2016; Floreani et al. 2023)"});
    }
    const ss = soilStatus(m, o.Ctot, I.land, o.cr6);
    add({id:"soilC", key:true, comp:[soilComp], label:"Peak topsoil concentration", v:o.Ctot, unit:"mg/kg", mc:st(x => x.Ctot, soilLimFor(m, I.land)), status:ss[0], tag:ss[1], ref:ss[2], how:`Background ${fmt(o.bg)} + added ${fmt(o.dC)} mg/kg at year ${fmt(o.tPeak)}, mixed into ${fmt(I.depthMix)} cm`,
      bench: m === "Hg" ? "NABO background in Swiss topsoils: 0.03–0.29 mg/kg" : SOIL_BENCH[m] ? SOIL_BENCH[m] : (I.form === "pbm" && !air ? "Bullet-trap soils (< 0.5 mm fraction) at 7 Swiss ranges: about 1,400 to 516,000 mg/kg (GEOTEST 2007 for FOEN)" : "")});
    add({id:"soilH", comp:[soilComp], label:`Topsoil after ${fmt(o.H)} years`, v:o.bg + o.dCH, unit:"mg/kg", status:"info", tag:"Info", ref:`Topsoil half-life ${fmtYr(o.half)} years`, how:`Loss rates per year: leaching ${fmt(o.kL)}, erosion ${fmt(o.kE)}, other ${fmt(o.kO)}`,
      bench: m === "Pb" ? "NABO 1985–2009: topsoil Pb unchanged at 70 of 100 sites and lower at 29, as a long half-life predicts; part of the decline is mixing into deeper soil, which this model does not include (Gubler et al. 2015)" : m === "Hg" ? "NABO 1985–2009: topsoil Hg fell at 63 sites, 27 unchanged, 3 rose (Gubler et al. 2015). That is faster than leaching and erosion explain: re-emission and mixing into deeper soil are missing by default, so set Other losses to test them" : ""});
    add({id:"kd", comp:[soilComp], label:"Kd in topsoil", v:o.Kd, unit:"L/kg", status:"info", bench:num(I.kdSoil) ? "" : (VAL_KD[m] || ""), tag: num(I.kdSoil) ? "Your value" : (m === "Pb" || SAUVE[m] ? "Published fit" : "Estimated"), ref: (num(I.kdSoil) ? `Your value; the default relation gives ${fmt(o.kdCalc)} L/kg` : kdRefTxt(m, o, I, form)) + (!num(I.kdSoil) && wetSoil(I) ? " · Wetland or organic soil: outside the range where the Kd relations were tested to hold, so the uncertainty is widened; measure Kd or run an eluate test" : ""), how:`Uncertainty σ ${fmt(kdSigOf(I, m))} log units${range}`});
    if(I.pH > PH_KD_MAX && !num(I.kdSoil)) add({id:"alk", comp:[soilComp], label:"Alkaline material", v:I.pH, vtxt:fmt(I.pH), unit:"pH", status:"check", tag:"Outside natural soils",
      ref:`Above pH ${PH_KD_MAX}, as in concrete, cement, ash or over-limed soil. ${HYD[m] ? `${m} forms negatively charged hydroxo complexes that do not sorb: Kd is ${fmtPct(hydF(m, I.pH))} of its pH ${PH_KD_MAX} value` : PH_HOLD.has(m) ? `The Kd relation is held at its pH ${PH_KD_MAX} value` : m === "As" || m === "Cr" ? "Arsenate and chromate sorb even less at high pH" : "Kd unchanged"}. Measure Kd or run an eluate test`,
      how:"Course Environmental Geotechnics, Toolbox Chemistry: hydrolysis constants; cations are soluble at both low and high pH"});
    if(clF(m, o.cl) < 0.99 && !num(I.kdSoil)) add({id:"clx", comp:[soilComp], label:"Chloride complexes", v:o.cl, unit:"mg/L Cl", status:"info", tag:"Info",
      ref:`${fmt(o.cl)} mg/L chloride in the soil water binds part of the dissolved ${m} as chloride complexes, which do not sorb: Kd ×${fmt(clF(m, o.cl))} in topsoil, subsoil and deposits`,
      how:"Free share = (1 + Σβₙ[Cl⁻]ⁿ) at 10 mg/L ÷ the same at your chloride (course Toolbox Chemistry constants; activity corrections ignored)"});
    const al = LIM.altl1[m];
    const cwT = o.cw + (o.coll ? o.coll.c0 : 0);   // dissolved (< 0.45 µm) = truly dissolved + colloid-bound
    add({id:"pore", key:true, comp:[soilComp], label:I.medium === "spoil" ? "Seepage water leaving the fill" : I.medium === "waste" ? "Seepage water leaving the waste" : "Seepage water leaving the topsoil", v:cwT, unit:"µg/L", mc:st(x => x.cw + (x.coll ? x.coll.c0 : 0), al), status: cwT > al ? "crit" : "ok", tag: cwT > al ? "Exceeds AltlV" : "Below AltlV",
      ref:`AltlV Annex 1 concentration value: ${al} µg/L` + (m === "Cr" ? " for Cr(VI); there is none for Cr(III), so total dissolved Cr is compared (cautious)" : "") + (o.capped ? `. Capped at ${m === "Cr" ? "Cr(OH)₃" : m === "Pb" && I.pH <= PH_KD_MAX ? "Pb" : m + " oxide or hydroxide"} solubility, about ${fmt(o.cap)} µg/L at pH ${fmt(I.pH)}` : ""),
      how:`Truly dissolved: added ${fmt(o.cwAdd)} + background ${fmt(o.cwBg)} µg/L${o.coll ? `; on colloids ${fmt(o.coll.c0)} µg/L (filtered samples < 0.45 µm include them)` : ""}; reactive fraction ${fmt(I.reactive)}%`,
      bench: I.form === "pbm" && !air ? "Bullet-trap eluates (lab test, water:solid 10:1, < 0.5 mm): 40–700 µg/L at 5 of 7 Swiss ranges (GEOTEST 2007 for FOEN). Pore water and eluate are nearly equal when Kd is far above 10 L/kg" : ""});
    add({id:"leach", comp:[soilComp, "gw"], label:"Leaching below the topsoil", v:o.leachKg, unit:"kg/yr", status:"info", tag:"Info", ref:`Net infiltration ${fmt(o.q * 1000)} mm/yr`, how:`Flux ${fmt(o.q * o.cwAdd)} mg/(m²·yr) over ${fmt(o.A)} m²`});
    if(o.coll) add({id:"coll", comp:[soilComp, "gw"], label:"Metal on mobile colloids reaching the water table", v:o.coll.cWt, unit:"µg/L", mc:st(x => x.coll && x.coll.cWt), status:"info", tag:"Info",
      ref:`${fmt(o.coll.cAdd)} µg/L of the added metal rides on ${fmt(o.coll.conc)} mg/L of soil colloids; ${fmtPct(o.coll.filt)} pass ${fmt(o.Lz)} m (filtration ${fmt(o.coll.kd)} per m${o.vz.fast > 0 ? ", less along fast paths" : ""}) in about ${fmtYr(o.coll.tC)} years, without retardation`,
      how:"Colloidal metal = sorbed content × colloid concentration; × e^(−k·L). Matters for strongly bound metal; dilution as for groundwater",
      bench: m === "Pb" ? "Lead in soil follows the preferential flow paths stained by dye, where colloids move fast (Knechtenhofer, ETH Zurich 2003; course on environmental colloids)" : ""});
    add({id:"eros", comp:[soilComp, "river"], label:"Eroded to surface water", v:o.erosKg, unit:"kg/yr", status:"info", tag: o.kE > 5 * o.kL ? "Main loss path" : "Info", ref:`Erosion ${fmt(o.E * 10)} t/ha/yr${num(I.eros) ? "" : (num(I.slope) > 0 ? ` (land-use default × ${fmt(slopeFactor(I))} for a ${fmt(I.slope)}% slope)` : " (default for this land use)")} × enrichment ${fmt(I.er)} × delivery ${fmt(I.sdr)}%`, how:`At peak topsoil concentration, over ${fmt(o.A)} m²`,
      bench: I.land === "agri" && !form.site ? "Measured mean on arable land, Frienisberg (BE), 1997–2007: 0.7 t/ha/yr (Prasuhn)" : ""});
    const g = LIM.gschv[m];
    add({id:"rivE", comp:["river"], label:"River, dissolved, from erosion", v:o.rivD, unit:"µg/L", mc:st(x => x.rivD, g || null), status: g ? (o.rivD > g ? "crit" : "ok") : "info", tag: g ? (o.rivD > g ? "Exceeds GSchV" : "Below GSchV") : "No GSchV value", ref: g ? `GSchV Annex 2: ${g} µg/L dissolved${m === "Cr" ? " (Cr(III) and Cr(VI))" : ""}` : "No GSchV value for As", how:`Background ${fmt(I.bgRiv[m])} + ${fmt(o.rivTot)} µg/L × ${fmt(o.fd * 100)}% dissolved; Q ${fmt(o.Q)} m³/s`});
    if(MB_FDOC[m]){ const fb = docBound(m, num(I.doc)); add({id:"rivLab", comp:["river"], label:"River, labile metal (DGT-type estimate)", v:o.rivD * (1 - fb), unit:"µg/L", status:"info", tag:"Info",
      ref:`${fmtPct(1 - fb)} of the dissolved metal is free or weakly bound at ${fmt(I.doc)} mg/L DOC (${fmtPct(fb)} bound to organic carbon). Uptake and toxicity follow this fraction (free-ion model); the Swiss value applies to all dissolved metal`,
      how:"Bound share = K·DOC/(1 + K·DOC), K from the binding share at 15 mg/L; measure with DGT samplers", bench:"The EU sets its river standards for nickel and lead as bioavailable concentrations"}); }
    const fast = I.aq !== "porous";
    const vz = o.vz, lyTxt = vz.lay.filter(x => x.L > 0).map(x => `${x.id === "sub" ? "subsoil" : x.id === "clay" ? "clay layer" : "deposits"} ${fmt(x.top)}–${fmt(x.bot)} m: Kd ${fmt(x.Kd)} L/kg, ${fmtYr(x.t)} years`).join("; ") || "No unsaturated zone below the topsoil";
    add({id:"tarr", comp:["gw"], label:"Travel time to the water table", v:o.tArr, vtxt:fmtYr(o.tArr), unit:"years", mc:st(x => x.tArr), status: fast ? "check" : (o.tArr <= o.H ? "warn" : "check"), tag: fast ? "Fast paths likely" : (o.tArr <= o.H ? "Within horizon" : "Matrix flow only"), ref: fast ? "Karst or fractured rock: preferential flow can arrive within days to months" : `${lyTxt}. Fast paths can be much quicker: test them with the fast-path share (Budget & floods tab)`, how:`Mean travel time; spread ±${fmt(vz.cv * 100)}% with a dispersivity of ${fmt(vz.fd * 100)}% of ${fmt(o.Lz)} m plus pore diffusion (${vz.dShare >= 0.005 ? fmtPct(vz.dShare) : "under 1%"} of the spread); matrix flow only${vz.lay[2] && vz.lay[2].L > 0 && TEX.clay.K * YEAR_S < o.q ? `. The clay layer conducts about ${fmt(TEX.clay.K * YEAR_S * 1000)} mm a year, less than the ${fmt(o.q * 1000)} mm of seepage: part of the water may perch and flow sideways, which the model ignores (cautious for groundwater)` : ""}`,
      bench: m === "Pb" || I.form === "pbm" ? "Shooting ranges: Pb 0.5–3 µg/L and Sb 2–50 µg/L already found directly downgradient after decades of use (GEOTEST 2007 for FOEN), far sooner than matrix flow predicts. The report names preferential flow paths as a key factor" : ""});
    if(!fast) add({id:"wtC", comp:["gw"], label:"Seepage at the water table, added metal", v:vz.cwt, unit:"µg/L", mc:st(x => x.vz && x.vz.cwt), status:"info", tag:"Info",
      ref:`${!isFinite(vz.tPk) ? "Does not arrive" : vz.tPk > 1e6 ? "Highest after more than a million years" : `Highest after about ${fmtYr(vz.tPk)} years`}: ${fmt(vz.att * 100)}% of the added seepage leaving the topsoil (${fmt(o.cwAdd)} µg/L) at its highest: the subsoil and deposits hold the metal back and spread it out${vz.cwtCapped ? `, and ${m === "Pb" ? "lead carbonate" : m === "Cr" ? "Cr(OH)₃" : "the oxide or hydroxide"} limits it to about ${fmt(vz.capWt)} µg/L at the higher pH below` : ""}`,
      how:`1D advection–dispersion with linear sorption through ${fmt(o.Lz)} m, as in ALTEX-1D; ${isPulse(I) ? "single event" : `release of ${fmt(vz.Te)} years`}, then the topsoil drains with a half-life of ${fmtYr(o.half)} years`});
    const arrived = fast || o.tArr <= o.H;
    const gs = o.cgw > tbdv ? (arrived ? ["crit","Exceeds TBDV"] : ["check","Exceeds if it arrives"]) : ["ok","Below TBDV"];
    add({id:"gwPot", key:true, noUpgrade:!arrived, comp:drinkC("gw"), label:"Groundwater under the source, long term", v:o.cgw, unit:"µg/L", mc:st(x => x.cgw, tbdv), status:gs[0], tag:gs[1], ref:`${tbdvTxt(m)} · ${drinkTxt}`, how:`Background ${fmt(I.bgGw[m])} + ${o.vz.fast >= 1 ? fmt(o.cwAdd) : o.vz.fast > 0 ? `(${fmt(o.vz.fast * 100)}% fast at ${fmt(o.cwAdd)} + ${fmt((1 - o.vz.fast) * 100)}% at ${fmt(o.vz.cwt)})` : fmt(o.vz.cwt)} / DAF ${fmt(o.D.daf)} (mixing depth ${fmt(o.D.d)} m)`,
      bench: I.form === "pbm" && !air ? "Directly downgradient of bullet traps: 0.5–3 µg/L at 4 Swiss ranges, about 30 µg/L at an acidic one (GEOTEST 2007 for FOEN)" : (m === "As" ? "NAQUA 2018: As above 10 µg/L at 2 of 524 stations and above 5 µg/L at 7; mostly below 1 µg/L on the Plateau. Higher values come from crystalline rock, not soil: enter them as background" : GW_BENCH[m] || "")});
    if(o.sb){
      const sb = o.sb;
      add({id:"sbPore", key:true, comp:[soilComp], label:"Antimony in seepage water", v:sb.sbCw, unit:"µg/L", mc:st(x => x.sb && x.sb.sbCw, 10), status: sb.sbCw > 10 ? "crit" : "ok", tag: sb.sbCw > 10 ? "Exceeds AltlV" : "Below AltlV", ref:"AltlV concentration value for Sb in eluate: 10 µg/L" + (sb.sbCapped ? ". Capped at Ca-antimonate solubility, about 5,000 µg/L" : ""), how:`${fmt(I.sbShare)}% Sb in bullets, ${fmt(sb.sbC)} mg/kg in topsoil, Kd ${fmt(I.kdSb)} L/kg, mobile ${fmt(I.sbMobile)}%`, bench:"Batch eluates (water:solid 10:1): 200–5,000 µg/L (GEOTEST 2007 for FOEN). Field lysimeter seepage from a calcareous range soil is far lower: 40–110 µg/L drained, 2–5 µg/L waterlogged (Hockmann et al. 2015)"});
      add({id:"sbGw", comp:["gw"], label:"Antimony in groundwater, long term", v:sb.sbGw, unit:"µg/L", mc:st(x => x.sb && x.sb.sbGw), status:"info", tag: sb.tSb <= o.H ? "Arrives within horizon" : "Info", ref:`Reaches the water table after about ${fmtYr(sb.tSb)} years by matrix flow`, how:`${o.vz.fast >= 1 ? `Seepage ${fmt(sb.sbCw)}` : `Seepage at the water table ${fmt(sb.sbWt)}`} µg/L ÷ DAF ${fmt(o.D.daf)}`, bench:"Directly downgradient of bullet traps: 2–50 µg/L (GEOTEST 2007 for FOEN). The model is at or just above the highest value because seepage sits at the batch-eluate solubility; field seepage is lower (see above)"});
    }
    if(I.land === "garden"){
      let s, tag, ref, lim;
      const tv = TDI_REF[m] && TDI_REF[m](form);
      if(m === "Hg"){ const sh = o.dose / 0.571; s = sh > 1 ? "crit" : sh > 0.1 ? "warn" : "ok"; tag = `${fmt(sh * 100)}% of TWI`; lim = 0.571; ref = "Inorganic Hg TWI 4 µg/kg bw per week (EFSA 2012). The Swiss Hg value allots 10% of it to soil."; }
      else if(tv){ const sh = o.dose / tv.v; s = sh > 1 ? "crit" : sh > 0.1 ? "warn" : "ok"; tag = `${fmt(sh * 100)}% of ${tv.k}`; lim = tv.v; ref = tv.txt; }
      else { const bm = m === "As" ? 0.06 : 0.5, moe = bm / o.dose; s = moe < 1 ? "crit" : moe < 10 ? "warn" : "ok"; tag = `MOE ${fmt(moe)}`; lim = bm; ref = m === "As" ? "EFSA 2024 BMDL05 0.06 µg/kg bw per day (skin cancer); no safe intake identified" : "EFSA 2010 BMDL01 0.50 µg/kg bw per day (children's IQ); no threshold"; }
      add({id:"dose", key:true, comp:["people"], label:"Child soil-ingestion dose", v:o.dose, unit:"µg/kg bw per day", mc:st(x => x.dose, lim), status:s, tag, ref, how:`${fmt(m === "Cr" && form.sp === "VI" ? o.cr6 : o.Ctot)} mg/kg${m === "Cr" && form.sp === "VI" ? " Cr(VI)" : ""} × ${fmt(I.ir)} g/d × ${fmt(I.rba)}% ÷ ${fmt(I.bw)} kg`});
    }
  } else if(I.medium === "gw"){
    const gs = o.cgw > tbdv ? (o.tW <= o.H ? ["crit","Exceeds TBDV"] : ["check","Exceeds if it arrives"]) : ["ok","Below TBDV"];
    add({id:"gwC", key:true, comp:drinkC("gw"), label:"Groundwater in the plume", v:o.cgw, unit:"µg/L", mc:st(x => x.cgw, tbdv), status:gs[0], tag:gs[1], ref:`${tbdvTxt(m)} · ${drinkTxt}`, how:`Background ${fmt(I.bgGw[m])} + ${fmt(I.amount)} kg/yr in ${fmt(o.flowL / 1000)} m³/yr of groundwater`,
      bench: m === "As" ? "NAQUA 2018: As above 10 µg/L at 2 of 524 stations and above 5 µg/L at 7; mostly below 1 µg/L on the Plateau, higher locally in crystalline fractured-rock aquifers" : GW_BENCH[m] || ""});
    add({id:"tW", key:true, comp:["gw"], label:"Travel time to the well", v:o.tW, vtxt:fmtYr(o.tW), unit:"years", mc:st(x => x.tW), status:"info", tag: o.tW <= o.H ? "Within horizon" : "Beyond horizon", ref: o.porous ? `Retardation R = ${fmt(o.Raq)} (aquifer Kd ${fmt(o.kdAq)} L/kg)` : "No retardation assumed: karst and fractured rock have fast paths", how:`${fmt(I.wellDist)} m at ${fmt(o.v)} m/yr seepage velocity`});
    add({id:"darcy", comp:["gw"], label:"Groundwater flux (Darcy)", v:o.qAq, unit:"m/yr", status:"info", tag:"Info", ref:`K ${I.K} m/s × gradient ${I.grad}`, how:`Plume ${fmt(I.gwWidth)} m wide × ${fmt(o.b)} m thick`});
    relPos = RPOS.gw;
  } else {
    const g = LIM.gschv[m];
    const s = g ? (o.cD > g ? ["crit","Exceeds GSchV"] : ["ok","Below GSchV"]) : (o.cD > 10 ? ["warn","Above 10 µg/L"] : ["info","No GSchV value"]);
    const ev = S.water === "base" ? "base flow" : S.water === "melt" ? "snowmelt (Q×2, SSC×3)" : "storm (Q×5, SSC×10)";
    add({id:"rivD", key:true, comp:["river"], label:"Dissolved in the river", v:o.cD, unit:"µg/L", mc:st(x => x.cD, g || null), status:s[0], tag:s[1], ref: g ? `GSchV Annex 2: ${g} µg/L dissolved` : "No GSchV value for As; the drinking-water limit is 10 µg/L", how:`Background ${fmt(I.bgRiv[m])} + ${fmt(o.cTot)} µg/L × ${fmt(o.fd * 100)}% dissolved; ${ev}`});
    if(MB_FDOC[m]){ const fb = docBound(m, num(I.doc)); add({id:"rivLab", comp:["river"], label:"River, labile metal (DGT-type estimate)", v:o.cD * (1 - fb), unit:"µg/L", status:"info", tag:"Info",
      ref:`${fmtPct(1 - fb)} of the dissolved metal is free or weakly bound at ${fmt(I.doc)} mg/L DOC (${fmtPct(fb)} bound to organic carbon). Uptake and toxicity follow this fraction (free-ion model); the Swiss value applies to all dissolved metal`,
      how:"Bound share = K·DOC/(1 + K·DOC), K from the binding share at 15 mg/L; measure with DGT samplers", bench:"The EU sets its river standards for nickel and lead as bioavailable concentrations"}); }
    add({id:"rivT", comp:["river"], label:"Added total concentration", v:o.cTot, unit:"µg/L", status:"info", tag:"Info", ref:`Discharge ${fmt(o.Q)} m³/s, ${ev}`, how:`${fmt(I.amount)} kg/yr ÷ discharge`});
    add({id:"fd", comp:["river"], label:"Dissolved share", v:o.fd * 100, unit:"%", mc:st(x => x.fd * 100), status:"info", tag:"Info", ref:`Kd on suspended matter ${fmt(o.kdSS)} L/kg, SSC ${fmt(o.ssc)} mg/L`, how:"1 / (1 + Kd × SSC)",
      bench: m === "As" ? "Rhine at Weil am Rhein 2015, suspended solids median 5.6 mg/L: dissolved As median 0.74 µg/L vs total 0.81 µg/L, about 90% dissolved (model at 5.6 mg/L: 95%)" : m === "Pb" ? "Rhine at Weil am Rhein 2015: dissolved Pb below detection in 12 of 13 samples while total Pb had a median of 0.18 µg/L, so mostly particle-bound (model at 5.6 mg/L: 26% dissolved)" : ""});
    add({id:"sed", comp:["sediment","lake"], label:"Particle-bound load settling in the lake", v:o.sedKg, unit:"kg/yr", status:"info", tag:"Info", ref: I.lakeTau > 0 ? `${fmt(I.trapEff)}% of the particles settle in the lake (Budget & floods tab)` : "No lake downstream (Budget & floods tab)", how:"Becomes part of the sediment archive",
      bench:"Bulk sediment retained: about 97% in Lake Brienz (Müller et al. 2007) and 98% in Lake Geneva (Loizeau et al. 2012). Metals ride on the finest particles, so the default 90% is cautious"});
    relPos = I.medium === "sewer" ? RPOS.town : RPOS.river;
    if(I.medium === "sewer"){
      const f = sewerFlows(I, m), sh = x => f.wash > 0 ? fmtPct(x / f.wash) : "0%";
      add({id:"swWash", comp:["town"], label:"Washed off roofs and roads", v:f.wash, unit:"kg/yr", status:"info", tag:"Info",
        ref:`${fmt(f.vol)} m³ runoff a year from ${fmt(I.precip)} mm of rain: metal roofs ${fmt(f.fromM)}, other roofs ${fmt(f.fromRoof)}, roads ${fmt(f.fromRoad)} kg/yr`, how:`Area × precipitation × runoff coefficient (roofs 0.9, roads 0.8) × concentration${SW_RATE[m] != null ? "; metal roofs: area × runoff rate" : ""}`,
        bench: m === "Zn" ? "Treated wastewater supplies about 24% of the zinc in Swiss rivers (Vriens et al. 2017, Eawag)" : ""});
      if(I.swSys === "comb"){
        add({id:"swSplit", comp:["wwtp", "river"], label:"Where it goes", v:f.toRiver, unit:"kg/yr to the river", status:"info", tag:"Info",
          ref:`Overflows untreated ${fmt(f.cso)} (${sh(f.cso)}); treatment plant ${fmt(f.wwtp)} kg/yr, of which ${fmtPct(f.rem)} into the sludge (${fmt(f.sludge)}) and ${fmt(f.eff)} with the effluent`, how:`Overflow share ${fmt(I.swCso)}% of the stormwater; sludge is incinerated`});
        const q347 = num(I.q347) > 0 ? num(I.q347) : I.Q / 3, cEff = f.eff * 1e9 / (q347 * YEAR_S * 1000) * o.fd + I.bgRiv[m], g = LIM.gschv[m];
        add({id:"swQ347", key:true, comp:["wwtp", "river"], label:"River below the plant at low flow", v:cEff, unit:"µg/L", status:g ? (cEff > g ? "crit" : "ok") : "info", tag:g ? (cEff > g ? "Exceeds GSchV" : "Below GSchV") : "No GSchV value",
          ref:g ? `GSchV ${g} µg/L dissolved; the effluent flows every day, so low flow is the critical case` : "No GSchV value for As", how:`Background ${fmt(I.bgRiv[m])} + effluent ${fmt(f.eff)} kg/yr at ${num(I.q347) > 0 ? "your Q347" : "a third of the mean discharge (no Q347 imported)"} of ${fmt(q347)} m³/s × ${fmt(o.fd * 100)}% dissolved`});
        const ovC = f.cso > 0 ? f.cso * 1e9 / Math.max(1, f.vol * num(I.swCso) / 100 * 1000) : 0;
        add({id:"swCsoC", comp:["town", "river"], label:"Stormwater in the overflows at heavy rain", v:ovC, unit:"µg/L", status:"info", tag:"Info", ref:"Before dilution in the stream; the wastewater mixed into the overflow brings more metal on top", how:"Overflow load ÷ overflowing stormwater volume"});
      } else if(I.swSys === "sep") add({id:"swSplit", comp:["river"], label:"Where it goes", v:f.direct, unit:"kg/yr to the river", status:"info", tag:"Info", ref:"Separate system: all stormwater reaches the stream untreated unless it passes a retention or treatment basin", how:"Treatment basins (e.g. retention soil filters) can hold back much of it"});
      else add({id:"swSplit", comp:["town", "gw"], label:"Where it goes", v:f.gw, unit:"kg/yr to groundwater", status:"info", tag:"Info", ref:`${fmt(f.soil)} kg/yr stays in the infiltration soil (${fmt(I.swInfRet)}%), which accumulates metal: model the swale as a soil release`, how:"Nothing reaches the river through the system"});
    }
    if(I.medium === "rockgl") add({id:"rgRel", comp:["river"], label:"Release from rock-glacier drainage", v:I.amount, unit:"kg/yr", status:"info", tag:"Info",
      ref:`${fmt(I.rgArea)} km² × ${fmt(I.rgYield[m])} kg/(km²·yr). Thawing permafrost lets air reach pyrite in the rock-glacier core; the acid drainage (pH 4.5–6.9) also carries aluminium, manganese and fluoride above drinking-water limits, which CHemTrace does not model`,
      how:"Metal export per km² of catchment from the May–October totals measured at Val Costainas (GR), taken as yearly (a lower bound: winter flow adds some). The acidic stream keeps the metal dissolved; it partitions onto particles only in the lake",
      bench: m === "Ni" ? "Rock-glacier springs: Ni 0.08–0.84 mg/L at six stream origins in the Central Eastern Alps (Wanner et al. 2023), up to 3.3 mg/L at Val Costainas and 0.24 mg/L 5 km downstream (Moradi et al. 2024); Swiss limit 20 µg/L" : m === "Zn" ? "Rock-glacier springs in Austria and Italy: up to 162 µg/L Zn (Seelig et al. 2025)" : "Rock-glacier springs in Austria and Italy: up to 32 µg/L Cu (Seelig et al. 2025)"});
    if(I.medium === "glacier") add({id:"glRel", comp:["river"], label:"Release from glacier melt", v:I.amount, unit:"kg/yr", status:"info", tag:"Info",
      ref:`${fmt(I.glArea)} km² × ${fmt(I.glLoss)} m water/yr × ${fmt(I.glConc[m])} ng/g × ${fmt(I.glShare)}% from 1950–1990 ice`, how:"Metal deposited from air decades ago, released as the ice melts",
      bench:"Hg accumulation doubled in recent decades in a glacier-fed lake in the French Alps, while a rain-fed lake followed the decline in emissions (Mattio et al. 2026)"});
  }
  if(o.lake && (soilLike(I) || riverLike(I))){
    const L = o.lake, inflow = soilLike(I) ? o.rivTot * o.fd : o.cTot * o.fd, cL = inflow * (1 / L.tauW) * L.tauEl, cb = num(I.bgRiv[m]);
    const t10 = cL > 0.1 * cb && cb > 0 ? L.tauEl * Math.log(cL / (0.1 * cb)) : cb > 0 ? 0 : NaN;
    add({id:"lakeRes", comp:["lake", "sediment"], label:`Lake: residence time of dissolved ${m}`, v:L.tauEl, vtxt:fmtYr(L.tauEl), unit:"years", status:"info", tag:L.tauEl < 0.5 * L.tauW ? "Scavenged" : "Info",
      ref:`Water stays ${fmt(L.tauW)} years; dissolved ${METALS[m].name.toLowerCase()} ${fmt(L.tauEl)} years, because ${fmtPct(L.fp)} sits on settling particles${L.kEv > 0 ? " and Hg⁰ escapes" : ""}. Added in the lake about ${fmt(cL)} µg/L; ${isFinite(t10) ? (t10 > 0 ? `back within 10% of background (${fmt(cb)} µg/L) about ${fmtYr(t10)} years after the release stops` : "already within 10% of background") : ""}`,
      how:`1/τ = 1/τ_water${L.kEv > 0 ? " + k_Hg⁰" : ""} + f_p·v_s/z; recovery Cₜ − C_in = (C₀ − C_in)·e^(−t/τ) (course: systems approach and residence time)`});
  }
  if(m === "Hg"){
    const mi = methylIndex(I);
    const s = mi > 6 ? ["crit","High"] : mi >= 3 ? ["warn","Moderate"] : ["ok","Low"];
    add({id:"methyl", key:true, comp:["lake","sediment"], label:"Methylation potential downstream", v:mi, unit:"/ 10", status:s[0], tag:s[1], ref:`Bottom water ${lakeLabel(I)}, ${({oligo:"nutrient-poor", meso:"moderately nutrient-rich", eu:"nutrient-rich"})[I.troph] || ""} lake, wetlands ${I.wet}, DOC ${fmt(I.doc)} mg/L, pH ${fmt(I.lpH)}`, how:"Qualitative index of known drivers, not a concentration", bench:"Methylmercury is a small share of total Hg in Swiss lake sediment: about 0.4% in Lake Geneva surface sediment (Gascón Díez et al. 2018) and below 2% in Lake Maggiore (CIPAIS 2017). In fish it is 70–80% of the Hg (CIPAIS 2017)"});
  }
  if(I.rlOn === "on"){
    const L = redoxLadder(I), t = ladderText(L);
    add({id:"ladder", comp:["gw"], label:"Predominant terminal electron-accepting process below the source", v:L.pe, vtxt:TEAP_LBL[L.teap], unit:"", status:"info", tag:"Redox ladder", ref:t.how + ` CHemTrace uses this as the screening redox condition (${LAD_LBL[L.cls]}).` + (L.drain ? ` Topsoil: ${({well:"well drained", periodic:"periodically waterlogged", perm:"permanently waterlogged"})[L.drain]} from ${fmt(num(I.satDays))} saturated days${num(I.oc) < 1 ? " and low organic carbon" : ""}.` : "") + " A first indication of the dominant process, not a species calculation: species distributions need thermodynamics with measured pH and concentrations (PHREEQC export).", how:t.bal});
    if(L.e.org > 0 && L.cls !== "oxic") sugg.push(`The organic contamination (${ORG_LBL[L.e.orgType]}) acts as an electron donor and drives the aquifer towards reducing conditions. That dissolves the Fe and Mn oxides that hold As and Pb, and can also release arsenic naturally present in the sediment, which CHemTrace does not calculate: remove or contain the organic source before relying on sorption.`);
  }

  const R = id => rows.find(r => r.id === id) || {};
  const stOf = id => R(id).status;
  if(stOf("soilC") === "crit") sugg.push("Excavate and dispose of soil above the AltlV remediation value, or restrict its use for gardens, playgrounds and crops.");
  else if(stOf("soilC") === "warn") sugg.push("Stop further input and check use restrictions: the soil is above a VBBo guide or trigger value.");
  if(stOf("pore") === "crit") sugg.push({As:"Cut oxygen and water inflow with a cover or cap, and fix arsenic with iron: Fe-oxide amendments or a zero-valent-iron barrier in the seepage path.", Pb:"Immobilise lead with phosphate (not on As-rich soils) or by liming acidic soil to pH 6.5–7 (not higher); at active ranges install artificial bullet traps.", Hg:"Remove mercury hotspots or contain them with a sealing wall; keep the soil aerated to avoid methylation.",
    Cd:"Lime the soil to near-neutral pH, which binds cadmium strongly, and stop Cd-rich inputs (phosphate fertiliser, ash).", Cu:"Lime acidic soil, add organic matter, and cut copper inputs (fungicides, feed additives); keep the soil covered against erosion.",
    Zn:"Lime acidic soil or filter material, and replace saturated swale or filter soil before zinc breaks through.", Ni:"Lime acidic soil and remove the source; nickel binds less than lead or copper, so monitor seepage.",
    Cr:"Reduce Cr(VI) to Cr(III) in place (Fe(II), zero-valent iron or organic amendments) and keep the soil away from manganese-oxide-rich material."}[m]);
  if(stOf("sbPore") === "crit") sugg.push("Antimony leaches much faster than lead and phosphate does not hold it: collect or treat seepage with iron-based sorbents and monitor Sb in groundwater.");
  if(soilLike(I) && o.kE > 5 * o.kL) sugg.push("Erosion, not leaching, is the main way the metal leaves this soil: keep vegetation cover, add buffer strips or sediment traps, and avoid bare ground.");
  if(stOf("gwPot") === "check" || stOf("gwC") === "check") sugg.push("Groundwater could exceed the limit in part of the uncertainty range or if fast paths exist: monitor seepage and groundwater below the source.");
  if(stOf("gwPot") === "crit" || stOf("gwC") === "crit") sugg.push({As:"Protect the water supply: iron-hydroxide (GFH) adsorbers, oxidation with Fe(III) coagulation, or blending with low-arsenic water.", Pb:"Contain the plume hydraulically, or treat the water by coagulation-filtration or ion exchange.", Hg:"Contain the plume with sealing walls; treat the water with activated carbon or thiol resins.",
    Cd:"Contain the plume hydraulically, or treat the water by precipitation at raised pH or ion exchange.", Cu:"Treat the water by coagulation-filtration or ion exchange, and check copper pipes and fittings as a source.",
    Zn:"Treat the water by precipitation or ion exchange, and check galvanised pipes and well fittings as a source.", Ni:"Blend with low-nickel water or treat by ion exchange; check whether serpentinite is the natural source.",
    Cr:"Install a permeable reactive barrier with zero-valent iron, or reduce Cr(VI) in place with Fe(II) or dithionite; for drinking water, reduce and filter or use ion exchange."}[m]);
  if(I.aq !== "porous" && !riverLike(I)) sugg.push("Karst or fractured rock: fast paths bypass soil retention. Protect recharge areas and sample springs after heavy rain.");
  if(stOf("rivD") === "crit" || stOf("rivE") === "crit") sugg.push("Retain particles before they reach the river: settling basins, runoff treatment and sediment traps below the source.");
  if(stOf("dep") === "crit") sugg.push("Upgrade flue-gas cleaning (fabric filters or electrostatic precipitators) and monitor dust deposition around the stack.");
  if(m === "Hg" && stOf("methyl") !== "ok") sugg.push("Limit methylation: keep lake bottom water oxic (aeration) and avoid flooding Hg-rich soils and wetlands.");
  if(m === "Hg" && I.fish !== "none" && stOf("methyl") !== "ok") sugg.push("Advise pregnant women and children on fish consumption and measure methylmercury in predatory fish.");
  if(m === "Hg" && soilLike(I) && !(I.loss > 0)) sugg.push("Mercury leaves Swiss topsoils faster than leaching, erosion and Hg⁰ emission explain (NABO trend data), probably by mixing into deeper soil: set Other losses on the Soil tab to test it.");
  if(m === "Hg" && I.form === "hg0") sugg.push("Elemental mercury re-emits to air: measure soil-gas Hg, ventilate buildings and set Other losses to include re-emission.");
  if(m === "As" && I.drain !== "well") sugg.push("Waterlogging releases As(III): improve drainage or add iron, and avoid phosphate fertiliser on this soil.");
  if(m === "Pb" && I.pH < 5.5) sugg.push("Lime the soil: lead mobility rises sharply below pH 5 to 5.5.");
  if((m === "Cd" || m === "Zn" || m === "Ni") && soilLike(I) && I.pH < 6) sugg.push(`Lime the soil: ${METALS[m].name.toLowerCase()} becomes markedly more mobile and more available to crops below about pH 6.`);
  if(m === "Cd" && soilLike(I) && (I.land === "agri" || I.land === "garden")) sugg.push("Grow low-uptake crops on this soil: leafy vegetables, celery, spinach and tobacco take up most cadmium; fruit crops and legumes less.");
  if(m === "Cu" && soilLike(I)) sugg.push("Copper harms earthworms and soil microbes long before it reaches water: compare the topsoil with the VBBo guide value and limit further sprays.");
  if(m === "Cr" && formOf().sp === "VI") sugg.push("Measure Cr(VI) separately from total Cr (e.g. EN 15192 for soil, ion chromatography for water): the Swiss values for contaminated sites refer to Cr(VI).");
  if(m === "Cr" && formOf().sp === "III" && (I.aqMn > 0.5 || I.redox === "oxic")) sugg.push("Cr(III) is stable, but manganese oxides in oxic soil and aquifers can turn part of it into Cr(VI): check Cr(VI) in springs and wells downgradient.");
  if(["crit","warn"].includes(stOf("dose"))) sugg.push("Reduce direct contact: clean topsoil cover or raised beds in gardens, and keep children off bare contaminated soil.");
  if(soilLike(I) && !num(I.kdSoil)) sugg.push("Measure Kd (or a leaching test) on site samples: it is the largest source of uncertainty in these results.");
  if(I.medium === "road") sugg.push("Most traffic metal stays within 5 m of the road: keep the shoulders vegetated, don't grow food there, and send road runoff over shoulders, retention soil filters or a road-runoff treatment plant (SABA) rather than straight into streams.");
  if(I.medium === "sewer"){
    sugg.push("Cut the source on the surface: coat or replace bare copper and zinc roofs and façades, and sweep busy roads; it helps all three drainage systems.");
    if(I.swSys === "comb") sugg.push("Reduce overflows: retention basins, more infiltration of clean roof water upstream (sponge city), and real-time control of the network; check the overflow points against the stream's low flow.");
    if(I.swSys === "sep") sugg.push("Treat stormwater before the stream: retention soil filters or a stormwater treatment basin hold back most particle-bound metal.");
    if(I.swSys === "inf") sugg.push("Infiltration soils fill up with metal: test the topsoil of swales every few years and replace it before it passes the AltlV values.");
  }
  if(I.medium === "spoil") sugg.push(spoilABA(INP).NNP < 0 ? "The rock can turn acidic: keep it below the water table, cover and compact it, or mix in limestone until NP exceeds AP; test leaching before reuse." : "The rock is buffered, but arsenic and other oxyanions can still leach at neutral pH: run a leaching test before reuse and avoid placing it near drinking-water wells.");
  if(I.medium === "rockgl") sugg.push("Rock-glacier drainage cannot be stopped at the source: sample springs and the stream (pH, Al, Ni, Zn, F) after snowmelt and storms, check drinking-water intakes downstream, and watch for white basaluminite on the stream bed.");
  if(I.medium === "glacier") sugg.push("Glacier melt releases metal deposited decades ago and cannot be stopped at the source: sample sediment and fish in glacier-fed lakes after hot summers, and site drinking-water intakes with this in mind.");
  if(stOf("airC") === "crit") sugg.push("Air above the limit at the most exposed point: improve dust filters on the stack, and check which homes and schools lie in the main wind direction.");
  if(!sugg.length) sugg.push("No exceedance at screening level. Confirm with measured soil, seepage and groundwater data before deciding.");

  const bud = budgetRun(I, m, MC);
  const ser = budget(I, m, ONES, 100, floodPlan(I.flood, 100, null), SERIES_T).series;
  const forms = formsRun(I, m);
  const sens = rows.filter(r => r.mc && r.mc.f).map(r => ({id:r.id, label:r.label, unit:r.unit, vals:MC.map(r.mc.f)}));
  BUD.forEach(b => { const s = bud.share[b.k]; if(s && s.p95 > 1e-6) sens.push({id:"bud-" + b.k, bud:true, label:`Budget: ${b.label.charAt(0).toLowerCase() + b.label.slice(1)}, year ${bud.T}`, unit:"share", vals:bud.runs.map(x => x.rel > 0 ? x.B[b.k] / x.rel : NaN)}); });
  if(bud.c.rel > 0){
    const top = BUD.map(b => [b.k, bud.c.B[b.k] / bud.c.rel]).sort((x, y) => y[1] - x[1])[0], pc = fmtPct(top[1]), yr = `${bud.T} year${bud.T > 1 ? "s" : ""}`;
    const adv = {
      top:`After ${yr}, ${pc} of the released metal is still in the topsoil at the source. If measurements confirm this, trapping works best here: excavation, cover or immobilisation before erosion and leaching spread it.`,
      down:`After ${yr}, the largest share (${pc}) has washed downslope. Sample field margins and the foot of the slope, and add buffer strips.`,
      fp:`After ${yr}, the largest share (${pc}) sits in floodplain soil. Sample flooded land and restrict its use where limits are exceeded.`,
      sub:`After ${yr}, the largest share (${pc}) is below the root zone on its way to groundwater. Monitor seepage and the water table below the source.`,
      gwD:`After ${yr}, the largest share (${pc}) is dissolved in groundwater. Protect wells and consider a reactive barrier or hydraulic containment.`,
      gwS:`After ${yr}, the largest share (${pc}) is held on aquifer sediment. It stays a slow-release source: monitor wells downgradient.`,
      lakeW:`After ${yr}, the largest share (${pc}) is dissolved in lake water. Cut the input; the lake flushes it out over about ${fmt(I.lakeTau)} years.`,
      sed:`After ${yr}, the largest share (${pc}) is in lake sediment. Leave it buried, keep bottom water oxic, and contain any dredging.`,
      out:`After ${yr}, the largest share (${pc}) has passed downstream. Intercept it at the source or in a retention basin before the river.`,
      air:`After ${yr}, the largest share (${pc}) has left in air. Flue-gas cleaning at the stack is the only place to trap it.`,
      rem:`After ${yr}, the largest share (${pc}) went to the other losses you set. Check crops and soil gas.`,
      snow:`After ${yr}, the largest share (${pc}) is held in snow or firn. It leaves in a pulse at snowmelt: sample meltwater streams in spring.`,
      litter:`After ${yr}, the largest share (${pc}) is in tree leaves and reaches the forest floor with the autumn litter.`,
      regDep:`After ${yr}, the largest share (${pc}) has landed outside the assessed area. Widen the sampling area, mainly downwind, before deciding where to act.`,
      treat:`After ${yr}, the largest share (${pc}) is caught in road-runoff treatment, drains or sewage sludge. Keep these maintained and dispose of the sludge safely.`,
      reEm:`After ${yr}, the largest share (${pc}) has returned to air as Hg⁰ from soil and snow. It is deposited again over a wide region.`,
      evas:`After ${yr}, the largest share (${pc}) escaped from lake water as Hg⁰ gas. It returns with rain over a wide region, so cutting the input upstream of the lake is the lever.`
    }[top[0]];
    if(adv) sugg.unshift(adv);
  }

  const compStatus = {};
  rows.forEach(r => r.comp.forEach(c => { compStatus[c] = worse(compStatus[c], r.status); }));
  const nC = rows.filter(r => r.status === "crit").length, nW = rows.filter(r => r.status === "warn" || r.status === "check").length;
  const summary = (nC ? `${nC} result${nC > 1 ? "s exceed" : " exceeds"} a Swiss limit or health reference point.` : nW ? `No limit exceeded at the best estimate; ${nW} result${nW > 1 ? "s need" : " needs"} checking.` : "All screened results are below Swiss limits.") + ` Ranges come from ${MC_N} Monte Carlo runs. Screening only: confirm with site data.`;
  const prio = prioLinks(I, m, {rows, MC}, o), plan = planOf(I, m, {rows, MC, sens, bud}, prio);
  const mb = soilLike(I) ? mbSummary(I, m, o) : null;
  return {rows, sugg:[...new Set(sugg)], compStatus, relPos, summary, bud, sens, MC, ser, forms, o0:o, mb, prio, plan, title:`Release to ${MEDIUM_LBL[I.medium]}`, form, kdCalc:o.kdCalc, kdAqCalc:o.kdAqCalc, kdSSdef:kdSSOf(m, form.sp)};
}

function deriveConditions(){
  const I = INP, why = [];
  if(I.drain !== "well") why.push("waterlogged soil, Soil tab");
  if(I.redox === "anoxic" || I.redox === "sulfidic") why.push("anoxic aquifer, Groundwater tab");
  if(lakeLevel(I) > 0) why.push("lake bottom-water anoxia, River & lake tab");
  S.redox = why.length ? "reducing" : "oxic";
  S.ph = I.pH < 5.5 ? "acid" : "calc";
  $("#derivedTxt").textContent = `${why.length ? "Reducing (" + why.join("; ") + ")" : "Oxic"} · ${S.ph === "acid" ? "Acidic" : "Near-neutral"} (soil pH ${fmt(I.pH)}, Soil tab)`;
  $("#derivedTxt").title = "Read from your inputs, not set here. Soil pH below 5.5 counts as acidic. Redox turns reducing when the soil is waterlogged, the aquifer is anoxic or sulfidic, or the lake has bottom-water anoxia. These switch the profile's flows and scenario notes.";
}
function rangeHTML(r){
  if(!r.mc) return "";
  const {p5, p50, p95, pex, lim} = r.mc;
  const txt = `90% range ${fmt(p5)}–${fmt(p95)} ${esc(r.unit)}` + (pex != null ? ` · ${fmt(pex * 100)}% of runs above ${fmt(lim)}` : "");
  const lo = Math.min(p5, lim != null ? lim : p5), hi = Math.max(p95, lim != null ? lim : p95);
  if(!(lo > 0) || !(hi > 0) || !isFinite(hi)) return `<div class="rng"><span>${txt}</span></div>`;
  const L0 = Math.log10(lo) - 0.3, L1 = Math.log10(hi) + 0.3, pos = v => (Math.log10(v) - L0) / (L1 - L0) * 100;
  return `<div class="rng"><div class="rbar" aria-hidden="true"><span class="rspan" style="left:${pos(p5).toFixed(1)}%;width:${Math.max(0.8, pos(p95) - pos(p5)).toFixed(1)}%"></span><span class="rmed" style="left:${pos(p50).toFixed(1)}%"></span>${lim != null ? `<span class="rlim" style="left:${pos(lim).toFixed(1)}%"></span>` : ""}</div><span>${txt}</span></div>`;
}
function renderResults(){
  const R = RES, I = INP;
  const amt = isPulse(I) ? `${fmt(I.amount)} kg once` : `${fmt(I.amount)} kg/yr` + (soilLike(I) ? ` for ${fmt(I.duration)} years` : "");
  $("#resIntro").textContent = `${METALS[S.metal].name} · ${R.form.label} · released to ${MEDIUM_LBL[I.medium]} · ${amt} · ${I.preset === "custom" ? "custom site" : PRESETS[I.preset].label}. ${R.summary}`;
  $("#resGrid").innerHTML = R.rows.map(r => `<div class="res" data-s="${r.status}"><div class="rl"><span>${esc(r.label)}</span><span class="pill ${r.status}">${esc(r.tag)}</span></div><div class="rv">${esc(r.vtxt)}<small>${esc(r.unit)}</small></div>${rangeHTML(r)}<div class="rr">${esc(r.ref)}</div><div class="rh">${esc(r.how)}</div>${r.bench ? `<div class="bench"><b>Measured</b>${esc(r.bench)}</div>` : ""}</div>`).join("");
  $("#suggList").innerHTML = R.sugg.map(s => `<li>${esc(s)}</li>`).join("");
  renderProfile(); renderMicrobes();
  renderBudget(); renderSens(); renderSeries(); renderForms(); renderSpread(); renderFurther(); renderPrio(); renderPlan(); renderTimeline(); cmpBind(); renderCmp(); remReset();
  if(S.tab === "imp") renderImport();
  const ph = (id, v) => { const el = document.getElementById(id); if(el) el.placeholder = "default: " + fmt(v); };
  ph("f-kdSoil", R.kdCalc); ph("f-kdAq", R.kdAqCalc); ph("f-kdSS", R.kdSSdef); ph("f-eros", erosDefault(INP));
  const m = S.metal, o0 = R.o0 || {};
  if(o0.air) ph("f-fdep", o0.air.loc * 100);
  const dv = airSplitDef(I); SPLIT_KEYS.forEach((k, i) => ph("f-" + k, dv[i]));
  const ls = landShares(Object.assign({}, I, {forestShare:"", sealedShare:""})); ph("f-forestShare", ls.fF * 100); ph("f-sealedShare", ls.fS * 100);
  ph("f-snowDays", snowSeason(Object.assign({}, I, {snowDays:""})).D); ph("f-resusp", resuspOf(Object.assign({}, I, {resusp:""})));
  ph("f-efRoad", (ROAD_EF[I.roadEra] || ROAD_EF.today)[m] || 0);
  const bga = bgAirOf(Object.assign({}, I, {bgDep:{[m]:""}, bgAir:{[m]:""}}), m);
  if(bga.dep) ph("f-bgDep", bga.dep.v); if(bga.air) ph("f-bgAir", bga.air.v);
}
// the soil profile from the surface to the water table with the values of each layer (0.22.0)
function renderProfile(){
  const box = $("#profileBox"); if(!box) return;
  const R = RES, I = INP, o = R.o0, m = S.metal;
  if(!soilLike(I) || !o.vz){ box.innerHTML = `<p class="mini">No soil path in this scenario: the release enters ${I.medium === "gw" ? "groundwater" : "surface water"} directly.</p>`; return; }
  const vz = o.vz, sub = vz.lay[0], dep = vz.lay[1], cly = vz.lay[2] || {L:0};
  const L = [{n:"Topsoil (mixing layer)", top:0, bot:o.d, pH:I.pH, oc:I.oc, kd:o.Kd, th:I.theta, t:o.half, tl:"half-life", c:o.cw, cl:"seepage leaving it", cls:"pf-top"}];
  if(sub.L > 0) L.push({n:"Subsoil", top:sub.top, bot:sub.bot, pH:o.pHsub, oc:o.ocSub, kd:sub.Kd, th:sub.theta, t:sub.t, tl:"travel time", cls:"pf-sub"});
  if(dep.L > 0) L.push({n:"Loose deposits" + (TEX[I.depTex] ? ": " + TEX[I.depTex].label.toLowerCase() : ""), top:dep.top, bot:dep.bot, pH:I.gwpH, oc:I.aqOC, kd:dep.Kd, th:dep.theta, t:dep.t, tl:"travel time", cls:"pf-dep"});
  if(cly.L > 0) L.push({n:"Clay layer", top:cly.top, bot:cly.bot, pH:I.gwpH, oc:I.aqOC, kd:cly.Kd, th:cly.theta, t:cly.t, tl:"travel time", cls:"pf-clay"});
  const hOf = x => Math.max(34, 30 * Math.sqrt(Math.max(0.01, x.bot - x.top) / 0.2));
  let y = 8; const W = 120, rows = [];
  const svg = L.map(x => { const h = hOf(x), g = `<rect class="${x.cls}" x="8" y="${y}" width="${W}" height="${h}" rx="3"/><text class="pf-d" x="${W + 14}" y="${y + 12}">${fmt(x.top)} m</text>`; x.y = y; x.h = h; y += h; return g; }).join("");
  const wt = `<line class="pf-wt" x1="4" x2="${W + 12}" y1="${y}" y2="${y}"/><text class="pf-d" x="${W + 14}" y="${y + 4}">${fmt(Math.max(o.d, num(I.wt)))} m · water table</text><rect class="pf-aq" x="8" y="${y + 3}" width="${W}" height="26" rx="3"/>`;
  const H = y + 34;
  L.forEach(x => rows.push(`<tr><td><span class="pf-key ${x.cls}"></span>${esc(x.n)}</td><td>${fmt(x.top)}–${fmt(x.bot)} m</td><td>${fmt(x.pH)}</td><td>${fmt(x.oc)}%</td><td>${fmt(x.kd)}</td><td>${fmt(x.th)}</td><td>${fmtYr(x.t)} yr <small>${x.tl}</small></td></tr>`));
  rows.push(`<tr><td><span class="pf-key pf-aq"></span>Aquifer</td><td>below ${fmt(Math.max(o.d, num(I.wt)))} m</td><td>${fmt(I.gwpH)}</td><td>${fmt(I.aqOC)}%</td><td>${fmt(o.kdAq)}</td><td>${fmt(I.ne)} <small>porosity</small></td><td>–</td></tr>`);
  const f = vz.fast > 0 && vz.fast < 1 ? ` (${fmt(vz.fast * 100)}% of the seepage takes fast paths and skips the layers)` : vz.fast >= 1 ? " (karst or fractured rock: treated as fast paths that skip the layers)" : "";
  box.innerHTML = `<div class="pf-wrap"><svg class="pf-svg" viewBox="0 0 330 ${H}" width="330" height="${H}" role="img" aria-label="Soil profile from the surface to the water table">${svg}${wt}</svg>
  <div class="pf-side"><div class="tbl-wrap"><table class="pf-tbl"><thead><tr><th>Layer</th><th>Depth</th><th>pH</th><th>Organic C</th><th>Kd, L/kg</th><th>Water content</th><th>Time</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>
  <ul class="pf-flow"><li>Seepage leaving the topsoil: <b>${fmt(o.cw)} µg/L</b> (${fmt(o.cwAdd)} added)</li><li>Added metal reaching the water table, highest: <b>${fmt(vz.cwt)} µg/L</b> after ${vz.tPk > 1e6 ? "more than a million" : "about " + fmtYr(vz.tPk)} years${vz.cwtCapped ? `, limited by solubility at pH ${fmt(I.gwpH)}` : ""}${f}</li><li>Groundwater under the source: <b>${fmt(o.cgw)} µg/L</b> after dilution ×${fmt(o.D.daf)}</li></ul>
  <p class="mini">Change the depth of the soil and the subsoil values on the Soil tab, the water table and the deposits on the Groundwater tab (step 2). <a href="manual.html#unsat">How the layers are calculated</a></p></div></div>`;
}
function renderMicrobes(){
  const box = $("#mbBox"); if(!box) return;
  const R = RES, mb = R.mb;
  if(!mb){ box.innerHTML = `<p class="mini">Microbial processes act in the soil; this scenario has no soil path.</p>`; return; }
  const eff = mb.on ? `<div class="tbl-wrap"><table class="mb-eff"><thead><tr><th>Result</th><th>Without microbes</th><th>With microbes</th><th>Change</th></tr></thead><tbody>${mb.eff.map(([l, a, b, u]) => `<tr><td>${esc(l)}</td><td>${fmt(a)} ${u}</td><td>${fmt(b)} ${u}</td><td>${a > 0 ? "×" + fmt(b / a) : "–"}</td></tr>`).join("")}</tbody></table></div>` : "";
  box.innerHTML = `<div class="mb-head"><span class="pill ${mb.on ? "ok" : "info"}">${mb.on ? "On" : "Off"}</span><button type="button" class="btn ghost sm" id="mbToggle">${mb.on ? "Switch off" : "Switch on"}</button></div>
  <ul class="mb-list">${mb.rows.map(r => `<li><b>${esc(r.p)}.</b> ${esc(r.what)}.</li>`).join("")}</ul>${eff}
  <p class="mini">${mb.on ? "Applied to the topsoil and subsoil, not to a measured Kd. " : ""}Rates and shares are on the Microbes tab (step 2) and the <a href="assumptions.html#mic">assumptions page</a>; see <a href="manual.html#microbes">the manual</a>.</p>`;
  $("#mbToggle").addEventListener("click", () => { INP.microbes = mb.on ? "off" : "on"; renderForm(); refreshAll(); saveAdv(); });
}
function renderBudget(){
  const R = RES, bd = R.bud, c = bd.c, I = INP;
  $("#budTSeg").querySelectorAll("button").forEach(b => b.setAttribute("aria-checked", String(Number(b.dataset.t) === bd.T)));
  $("#floodSel").value = bd.fk;
  $("#budTitle").textContent = `Where is the metal after ${bd.T} year${bd.T > 1 ? "s" : ""}?`;
  const shown = BUD.filter(b => c.B[b.k] > 0 || (bd.share[b.k] && bd.share[b.k].p95 > 0));
  const soilR = soilLike(I), rel = {top:soilR, down:soilR, fp:soilR && bd.fk !== "none", sub:soilR, gwD:!riverLike(I), gwS:!riverLike(I) && I.aq === "porous", lakeW:I.lakeTau > 0, sed:I.lakeTau > 0, out:true, air:I.medium === "air" || I.medium === "road", evas:S.metal === "Hg" && I.lakeTau > 0 && I.hgEvas > 0, rem:soilR && I.loss > 0,
    snow:I.medium === "air" && bd.c.o.air && bd.c.o.air.sn.D > 0, litter:I.medium === "air" && S.metal === "Hg" && landShares(I).fF > 0, regDep:I.medium === "air" || I.medium === "road", treat:I.medium === "road" || (I.medium === "air" && landShares(I).fS > 0), reEm:S.metal === "Hg" && soilR};
  const hidden = BUD.filter(b => !shown.includes(b) && rel[b.k]);
  const row = b => {
    const p = c.rel > 0 ? c.B[b.k] / c.rel : 0, s = bd.share[b.k];
    const w = p > 0 ? Math.max(0.6, p * 100) : 0;
    const wh = s ? `<span class="bwhisk" style="left:${(s.p5 * 100).toFixed(2)}%;width:${Math.max(0.4, (s.p95 - s.p5) * 100).toFixed(2)}%"></span>` : "";
    return `<div class="bud-row" role="row"><span class="bl" role="cell">${esc(b.label)}</span><span class="bbar" role="cell" aria-hidden="true"><span class="bfill" style="width:${w.toFixed(2)}%"></span>${wh}</span><span class="bp" role="cell">${fmtPct(p)}</span><span class="bk" role="cell">${fmt(c.B[b.k])} kg</span><span class="br" role="cell">${s ? `${fmtPct(s.p5)} – ${fmtPct(s.p95)}` : ""}</span></div>`;
  };
  $("#budRows").innerHTML = `<div class="bud-row bud-hd" role="row"><span role="columnheader">Where it is</span><span role="columnheader" class="bbar-h">Share of the released mass</span><span role="columnheader">Share</span><span role="columnheader">Mass</span><span role="columnheader">90% range</span></div>` + shown.map(row).join("");
  const sum = BUD.reduce((a, b) => a + c.B[b.k], 0), N = [];
  N.push(`Released by year ${bd.T}: ${fmt(c.rel)} kg. The rows add up to ${c.rel > 0 && Math.abs(sum / c.rel - 1) < 1e-6 ? "100%" : fmtPct(c.rel > 0 ? sum / c.rel : 0)} of it (mass check). Bars show the best estimate; the thin line marks the 90% range of ${MC_N} runs.`);
  if(soilLike(I)) N.push(`Seepage reaches the water table after about ${fmtYr(c.tArr)} years by slow matrix flow${I.aq === "porous" ? (I.fastShare > 0 ? `; ${fmt(I.fastShare)}% of it takes fast paths and arrives within the month` : "; set a fast-path share on the Budget & floods tab to test cracks and colloids") : "; in karst and fractured rock it is treated as arriving at once"}.`);
  if(!riverLike(I)) N.push(`Groundwater reaches the river or lake after about ${fmtYr(c.tGR)} years (${fmt(I.rivDist)} m${c.Raq > 1 ? `, metal ${fmt(c.Raq)} times slower than the water` : ""}).`);
  if(bd.fk === "once") N.push(`One extreme flood in mid-year 1: ${fmt(I.floodEros)} t/ha soil loss, ${fmt(I.floodSdr)}% of it reaching the river, ${fmt(I.floodPlain)}% of the river particles left on floodplains.`);
  else if(bd.fk !== "none") N.push(`Best estimate spreads each 1-in-${FLOODS[bd.fk].rp}-year flood over its return period; the ranges come from runs with random flood years. ${fmtPct(bd.anyFlood)} of runs had at least one flood by year ${bd.T}.`);
  if(bd.fk !== "none" && !soilLike(I)) N.push("Floods act on eroding soil in this budget, so they change little for river and groundwater releases.");
  if(I.medium === "air" && c.o.air){
    const sn = c.o.air.sn, mon = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    if(sn.D > 0) N.push(sn.perennial ? `Snow lies all year at ${fmt(I.elev)} m: what lands here is stored in firn and glacier ice.` : `Snow covers the ground about ${fmt(sn.D)} days a year at ${fmt(I.elev)} m. What lands on snow waits in the snowpack${S.metal === "Hg" ? `; ${fmt(I.snowReem)}% of its mercury returns to air before melt` : ""}, and leaves at melt in ${mon[sn.meltMo] || "spring"}: ${fmt(I.snowRun)}% runs off to streams, the rest soaks into the soil.`);
    if(S.metal === "Hg" && landShares(I).fF > 0) N.push("Forest leaves take up Hg⁰ from April to October; it reaches the forest floor with the litter in October and November.");
  }
  if(hidden.length) N.push(`Nothing has reached these yet: ${hidden.map(b => b.label.charAt(0).toLowerCase() + b.label.slice(1)).join("; ")}.`);
  if(S.metal === "Hg" && I.lakeTau > 0 && I.hgEvas > 0) N.push(`Lake water loses its dissolved Hg as Hg⁰ gas at ${fmt(I.hgEvas)}% per year on average: ${fmt(I.hgEvas * SEASON_EVAS.summer)}%/yr from May to September, when sunlight reduces Hg(II), and ${fmt(I.hgEvas * SEASON_EVAS.winter)}%/yr the rest of the year. The season setting changes the forms, not the budget.`);
  N.push("Not included: dissolved metal scavenged into lake sediment, remobilised river and lake sediment, waterlogging after floods (arsenic release, Hg methylation), pumping by wells, and mixing into deeper soil unless you set Other losses.");
  $("#budNote").innerHTML = N.map(t => `<li>${esc(t)}</li>`).join("");
}
function renderSens(){
  const R = RES, items = R.sens, sel = $("#sensSel");
  if(!items.some(it => it.id === S.sensSel)) S.sensSel = (items.find(it => R.rows.some(r => r.id === it.id && r.key)) || items[0] || {}).id;
  sel.innerHTML = items.map(it => `<option value="${it.id}"${it.id === S.sensSel ? " selected" : ""}>${esc(it.label)}</option>`).join("");
  const it = items.find(x => x.id === S.sensSel), out = $("#sensRows"), note = $("#sensNote");
  if(!it){ out.innerHTML = ""; note.textContent = "No uncertain result to analyse in this scenario."; return; }
  const d = sensitivity(it, R);
  if(!d.length){ out.innerHTML = ""; note.textContent = "This result does not vary across the runs (it is capped or fixed), so no input can be ranked."; return; }
  out.innerHTML = `<div class="sens-row sens-hd"><span>Uncertain input</span><span>Strength of the link</span><span>A higher value…</span></div>` + d.map(x => {
    const a = Math.abs(x.rho), minor = a < 0.1;
    return `<div class="sens-row${minor ? " minor" : ""}"><span class="sl">${esc(x.f.label)}</span><span class="sbar" aria-hidden="true"><span class="sfill" style="width:${(a * 100).toFixed(1)}%"></span></span><span class="sv">${minor ? "barely matters" : (x.rho > 0 ? "raises the result" : "lowers the result")} <b>${x.rho >= 0 ? "+" : "−"}${a.toFixed(2)}</b></span></div>`;
  }).join("");
  const top = d[0];
  note.innerHTML = Math.abs(top.rho) >= 0.3 ? `<b>Measure first:</b> ${esc(top.f.meas)} ${esc(top.f.label)} explains the most spread in this result.` : "No single input dominates this result; the spread comes from several inputs together.";
  const mb = $("#morrisBtn"), mo = $("#morrisOut");
  if(mb){ mb.disabled = !!it.bud; mb.dataset.for = it.id; mo.innerHTML = it.bud ? `<p class="sens-note">The global check works on single results, not on budget shares.</p>` : ""; }
}
function renderMorris(){
  const it = RES && RES.sens.find(x => x.id === S.sensSel), mo = $("#morrisOut"); if(!it || it.bud || !mo) return;
  const d = morrisFor(it.id, RES);
  if(!d || !d.length || !(d[0].muStar > 0)){ mo.innerHTML = `<p class="sens-note">This result does not respond to the uncertain inputs (it is capped or fixed).</p>`; return; }
  const kind = x => x.rel < 0.1 ? "barely matters" : x.ratio < 0.5 ? "acts on its own, nearly linear" : x.ratio < 1 ? "some non-linearity or interaction" : "strongly non-linear or interacts with other inputs";
  const rc = sensitivity(it, RES), same = rc.length && rc[0].f.k === d[0].f.k;
  mo.innerHTML = `<h4>Global check: Morris screening</h4><div class="sens-row sens-hd"><span>Uncertain input</span><span>Overall effect (μ*)</span><span>How it acts</span></div>` + d.map(x =>
    `<div class="sens-row${x.rel < 0.1 ? " minor" : ""}"><span class="sl">${esc(x.f.label)}</span><span class="sbar" aria-hidden="true"><span class="sfill" style="width:${(x.rel * 100).toFixed(1)}%"></span></span><span class="sv">${kind(x)}${x.rel >= 0.1 ? ` <small>(σ/μ* ${fmt(x.ratio)})</small>` : ""}</span></div>`).join("") +
    `<p class="sens-note">${same ? `<b>Both methods agree:</b> ${esc(d[0].f.label)} matters most.` : `<b>The methods disagree:</b> rank correlation puts ${esc(rc.length ? rc[0].f.label : "–")} first, Morris ${esc(d[0].f.label)}. The inputs interact or act non-linearly, so measure both.`} ${MORRIS_R} trajectories, ${MORRIS_R * (d.length + 1)} model runs over the same ranges as the Monte Carlo runs (2.5–97.5% of each input).</p>`;
}
const runRow = r => `<div class="runrow"><span>${esc(r.label)}<b>${esc(r.vtxt)} ${esc(r.unit)}</b>${r.mc ? `<small class="rr90">90% range ${fmt(r.mc.p5)}–${fmt(r.mc.p95)}</small>` : ""}</span><span class="pill ${r.status}">${esc(r.tag)}</span></div>`;
function reportText(){
  const R = RES, I = INP, M = METALS[S.metal];
  const L = [];
  L.push(`CHemTrace – screening report · version ${APP_VERSION} (${APP_DATE})`);
  L.push(`${new Date().toISOString().slice(0, 10)}`);
  L.push("");
  L.push(`Metal: ${M.name} (${S.metal}) · form: ${R.form.label}`);
  L.push(`Release: to ${MEDIUM_LBL[I.medium]}, ${isPulse(I) ? fmt(I.amount) + " kg once" : fmt(I.amount) + " kg/yr" + (soilLike(I) ? " for " + fmt(I.duration) + " years" : "")}, horizon ${fmt(I.horizon)} years`);
  L.push(`Site: ${I.preset === "custom" ? (I.siteName ? "map location LV95 " + I.siteName : "custom values") : PRESETS[I.preset].label} · soil pH ${fmt(I.pH)}, OC ${fmt(I.oc)}%, Fe-ox ${fmt(I.fe)} g/kg · aquifer ${I.aq}, redox ${I.redox} · land use ${I.land}`);
  if(I.medium === "air") L.push(`Air: release height ${fmt(I.stackH)} m, wind ${fmt(I.windU)} m/s${I.windFrom !== "" ? ` mostly from ${compass(Number(I.windFrom))} (${fmt(I.windShare)}% of the time)` : ", direction not set"}, particle split ${airSplit(I).map((v, i) => AIR_CLS[i].label + " " + fmtPct(v)).filter(x => !/ 0%$/.test(x)).join(", ")}, forest ${fmtPct(landShares(I).fF)}, sealed ${fmtPct(landShares(I).fS)}, elevation ${fmt(I.elev)} m, background PM10 ${fmt(I.pm10)} µg/m³`);
  if(I.medium === "road") L.push(`Road: ${fmt(I.roadL)} m, ${fmt(I.aadt)} vehicles/day, ${fmt(I.hgv)}% heavy, ${I.roadEra === "leaded" ? "leaded-petrol era" : "today's traffic"}, emission factor ${fmt(roadEF(I, S.metal))} mg per car-km, drainage: ${(DRAIN[I.drainSys] || DRAIN.urban).label}`);
  if(I.medium === "sewer"){ const f = sewerFlows(I, S.metal); L.push(`Urban runoff: metal roofs ${fmt(I.swRoofM)} m², other roofs ${fmt(I.swRoof)} m², roads ${fmt(I.swRoad)} m², ${({comb:"combined sewer", sep:"separate system to the stream", inf:"separate system with infiltration"})[I.swSys]}; washed off ${fmt(f.wash)} kg/yr, to the river ${fmt(f.toRiver)} kg/yr${I.swSys === "comb" ? ` (overflows ${fmt(f.cso)}, effluent ${fmt(f.eff)}, sludge ${fmt(f.sludge)})` : ""}`); }
  if(I.medium === "glacier") L.push(`Glacier: ${fmt(I.glArea)} km², ice loss ${fmt(I.glLoss)} m water/yr, ${fmt(I.glConc[S.metal])} ng/g in 1950–1990 ice, ${fmt(I.glShare)}% of the melt from that ice`);
  L.push(`Conditions: ${$("#derivedTxt").textContent} · water regime ${S.water}`);
  L.push("");
  L.push(R.summary);
  L.push("");
  L.push("Results");
  R.rows.forEach(r => L.push(`- ${r.label}: ${r.vtxt} ${r.unit} [${r.tag}]` + (r.mc ? ` (90% range ${fmt(r.mc.p5)}–${fmt(r.mc.p95)}${r.mc.pex != null ? `, ${fmt(r.mc.pex * 100)}% of runs above ${fmt(r.mc.lim)}` : ""})` : "") + ` — ${r.ref}`));
  L.push("");
  const bd = R.bud;
  L.push(`Mass budget after ${bd.T} years (${FLOODS[bd.fk].label.toLowerCase()}), share of the ${fmt(bd.c.rel)} kg released`);
  BUD.forEach(b => { const v = bd.c.B[b.k]; if(v > 0) L.push(`- ${b.label}: ${fmtPct(v / bd.c.rel)} (${fmt(v)} kg; 90% range ${fmtPct(bd.share[b.k].p5)}–${fmtPct(bd.share[b.k].p95)})`); });
  L.push("");
  if(R.forms){
    L.push(`Forms by phase after ${R.forms[0].T} year${R.forms[0].T > 1 ? "s" : ""} (share of all released; main forms)`);
    R.forms.forEach((r, i) => {
      const parts = PHASES.map(p => { const tot = r.tot[p.k]; if(!(tot > 0)) return `${p.label} 0%`; const top = Object.entries(r.F[p.k]).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k, v]) => `${formLabel(S.metal, k, r.origLabel)} ${fmtPct(v / tot)}`).join(", "); return `${p.label} ${fmtPct(tot / r.rel)} (${top})`; });
      L.push(`- ${i + 1}. ${r.sc.label}: ${parts.join("; ")}`);
    });
    L.push("");
  }
  if(SP.act && SP.act.length){
    const s = srcOf(), d = gwDirection();
    L.push(`Where to act (spread map, year ${FRAMES[SP.frame]}; source E ${Math.round(s.E)}, N ${Math.round(s.N)}; groundwater direction ${d ? Math.round(d.az) + "° " + (d.src === "user" ? "set by user" : "from terrain, not set by user") : "not set"})`);
    SP.act.forEach(x => L.push(`- ${x}`));
    L.push("");
  }
  prioReport(L);
  if(RES.tl){ const rows = tlSummary(RES.tl, INP, S.metal); if(rows.length){ L.push(`Over time (best estimate; past release from ${RES.tl.opt.start}, future release ${RES.tl.opt.dur} years, future weather: ${TL_FUT[RES.tl.opt.fut]})`);
    rows.forEach(r => L.push(`- ${TL_Q[r.q].label}, ${(TL_SC.find(x => x.k === r.sc) || {}).label.toLowerCase()}: now ${fmt(r.now)} ${TL_Q[r.q].unit}, highest ${fmt(r.max)} in ${r.maxYear}${r.lim != null ? (r.firstAbove ? `, above ${fmt(r.lim)} from ${r.firstAbove}` : `, stays below ${fmt(r.lim)}`) : ""}`)); L.push(""); } }
  L.push("Main uncertainty drivers (Spearman rank correlation over the Monte Carlo runs)");
  R.sens.filter(it => R.rows.some(r => r.id === it.id && r.key)).forEach(it => { const d = sensitivity(it, R).filter(x => Math.abs(x.rho) >= 0.1).slice(0, 2); if(d.length) L.push(`- ${it.label}: ${d.map(x => `${x.f.label} ${x.rho >= 0 ? "+" : "−"}${Math.abs(x.rho).toFixed(2)}`).join(", ")}`); });
  L.push("");
  L.push("Where and how to trap it");
  R.sugg.forEach(s => L.push(`- ${s}`));
  L.push("");
  L.push("CHemTrace · © 2026 Li-Ling T. ETH Zürich · contact: litail@ethz.ch");
  L.push("Intended use: an overview of the whole system to form assumptions and a first plan of where to act and what to measure; teaching; comparing scenarios. Check the priorities with specialised models (exports for PHREEQC, HYDRUS-1D and MODFLOW 6) and site data. Not for AltlV decisions, remediation design, concentrations or arrival times at a specific well, or individual health-risk assessments.");
  L.push("Screening-level estimate from documented equations (see the page's methods). It does not replace a site investigation. Check limit values against the current text on fedlex.admin.ch.");
  return L.join("\n");
}

function renderAdvOverview(){
  const R = RES;
  panel.innerHTML = `
    <div class="p-bar"><span class="p-zone">Screening run · ${esc(scenText())}</span></div>
    <h2><span class="sym">${S.metal}</span> ${esc(R.title)}</h2>
    <p class="risk">${esc(R.summary)}</p>
    <section><h3>Key results</h3><div class="runlist">${R.rows.filter(r => r.key).map(runRow).join("")}</div></section>
    ${(() => { const c = R.bud.c; const t3 = BUD.map(b => [b, c.rel > 0 ? c.B[b.k] / c.rel : 0]).filter(x => x[1] > 0).sort((x, y) => y[1] - x[1]).slice(0, 3); return t3.length ? `<section><h3>Where it is after ${R.bud.T} yr</h3><div class="runlist">${t3.map(([b, p]) => `<div class="runrow"><span>${esc(b.label)}<b>${fmtPct(p)}</b></span></div>`).join("")}</div></section>` : ""; })()}
    <section><h3>Where to act first</h3><ul class="trap">${R.sugg.slice(0, 3).map(s => `<li>${esc(s)}</li>`).join("")}</ul></section>
    <p class="mini">Hover a compartment for its field guide · <a href="#resGrid">all result cards</a> · equations at the end of this step</p>`;
}
function advBlock(id){
  if(!RES) return "";
  const rs = RES.rows.filter(r => r.comp.includes(id) && (r.key || r.status !== "info")).slice(0, 4);
  return rs.length ? `<div class="yours"><h3>Your scenario here</h3><div class="runlist">${rs.map(runRow).join("")}</div></div>` : "";
}
function drawScene(){
  const bg = $("#badges"), rm = $("#relMark");
  if(!S.adv || !RES){ bg.innerHTML = ""; rm.innerHTML = ""; return; }
  const sym = {ok:"✓", warn:"!", check:"?", crit:"!"};
  bg.innerHTML = Object.entries(RES.compStatus).filter(([c, s]) => BPOS[c] && s !== "info").map(([c, s]) => { const [x, y] = BPOS[c]; return `<g class="bdg ${s}"><circle cx="${x}" cy="${y}" r="10"/><text x="${x}" y="${y + 0.5}">${sym[s]}</text></g>`; }).join("");
  const [x, y] = RES.relPos;
  rm.innerHTML = `<circle class="rel-ring" cx="${x}" cy="${y}" r="14"/><circle class="rel-dot" cx="${x}" cy="${y}" r="5"/>`;
}
/* ================= REDOX LADDER (optional) =================
   Electron balance per litre of water reaching the aquifer (mmol e⁻/L): organic carbon (4 e⁻ per C) is burnt with O₂ (4 e⁻),
   then NO₃⁻ → N₂ (5 e⁻), then Mn(IV) and Fe(III) oxides held by the sediment, then SO₄²⁻ → H₂S (8 e⁻).
   The oxides are a stock, not a flux: the surplus eats them away near the source, so the zone turns sulfidic once they are used up. */
const LAD_ZONE = 10, LAD_RB = 1.8, LAD_PE = {oxic:8, suboxic:4, anoxic:0, sulfidic:-3};
const LAD_LBL = {oxic:"oxic", suboxic:"suboxic", anoxic:"anoxic", sulfidic:"sulfidic"};
// the ladder's output: the predominant terminal electron-accepting process (TEAP), not a species distribution
const TEAP_LBL = {o2:"O₂ reduction", no3:"Nitrate reduction", mn:"Mn(IV) oxide reduction", fe:"Fe(III) oxide reduction", so4:"Sulfate reduction", ch4:"Methanogenesis"};
// organic contamination counts only as an electron donor (mmol e⁻ per mg): hydrocarbons from the stoichiometry of
// benzene 0.38, toluene 0.39 and alkanes 0.44; COD by definition (4 e⁻ per O₂); organic carbon 4 e⁻ per C
const HC_E = 0.42, COD_E = 4 / 32, DOC_E = 4 / 12;
const ORG_LBL = {fuel:"hydrocarbons", leachate:"leachate", sewage:"sewage or manure", doc:"organic carbon from the contamination"};
function migrateOrg(src, I){ if(src && src.orgType === undefined && num(src.docSrc) > 0) I.orgType = "doc"; }
function orgType(I){ return I.orgType && I.orgType !== "none" ? I.orgType : (num(I.docSrc) > 0 && !I.orgType ? "doc" : "none"); }
function orgElectrons(I){
  const t = orgType(I);
  return t === "fuel" ? HC_E * num(I.orgHc) : t === "leachate" || t === "sewage" ? COD_E * num(I.orgCod) : t === "doc" ? DOC_E * num(I.docSrc) : 0;
}
function redoxLadder(I){
  const ne = Math.max(0.005, num(I.ne) || 0.2), T = num(I.budT) || 1;
  const bg = DOC_E * num(I.docIn), org = orgElectrons(I);
  const e = {o2:4 * num(I.o2In) / 32, no3:5 * num(I.no3In) / 62, so4:8 * num(I.so4In) / 96, doc:bg + org, docBg:bg, org, orgType:orgType(I)};
  const cap = {mn:2 * num(I.aqMn) * 1000 / 54.94 * LAD_RB / ne, fe:num(I.aqFe) * 1000 / 55.85 * LAD_RB / ne};
  const v = num(I.K) * YEAR_S * num(I.grad) / ne;
  const s1 = e.doc - e.o2, s2 = s1 - e.no3;
  let cls, tEx = Infinity, tMn = Infinity, meth = false, teap;
  if(s1 <= 0){ cls = "oxic"; teap = "o2"; }
  else if(s2 <= 0){ cls = "suboxic"; teap = "no3"; }
  else {
    tMn = v > 0 ? cap.mn / s2 * LAD_ZONE / v : Infinity;
    tEx = v > 0 ? (cap.mn + cap.fe) / s2 * LAD_ZONE / v : Infinity;
    cls = tEx <= T && e.so4 > 0 ? "sulfidic" : "anoxic";
    meth = tEx <= T && s2 > e.so4;
    teap = tEx > T ? (tMn > T ? "mn" : "fe") : meth ? "ch4" : "so4";
  }
  let drain = null;
  if(I.satDays !== "" && I.satDays != null && isFinite(Number(I.satDays))){
    const d = num(I.satDays); let k = d < 14 ? 0 : d <= 180 ? 1 : 2;
    if(num(I.oc) < 1 && k > 0) k--;
    drain = ["well", "periodic", "perm"][k];
  }
  return {cls, teap, e, cap, v, s1, s2, tEx, tMn, T, meth, drain, pe:LAD_PE[cls]};
}
// with the ladder on, its classes replace the choices on the Soil and Groundwater tabs
function applyLadder(I){
  if(!I || I.rlOn !== "on") return null;
  const L = redoxLadder(I);
  I.redox = L.cls;
  if(L.drain) I.drain = L.drain;
  return L;
}
function ladderText(L){
  const f = x => fmt(Math.max(0, x));
  const don = L.e.org > 0 ? `electron donors ${f(L.e.doc)} (natural organic carbon ${f(L.e.docBg)}, ${ORG_LBL[L.e.orgType]} ${f(L.e.org)})` : `electron donors (natural organic carbon) ${f(L.e.doc)}`;
  const bal = `Electron balance, mmol e⁻/L: ${don} against O₂ ${f(L.e.o2)}, nitrate ${f(L.e.no3)}, sulfate ${f(L.e.so4)}; oxide stock in the sediment Mn ${f(L.cap.mn)}, Fe ${f(L.cap.fe)} per litre of pore water`;
  let how;
  if(L.cls === "oxic") how = "Oxygen is enough to oxidise all the electron donors: the oxides stay intact.";
  else if(L.cls === "suboxic") how = "Oxygen runs out and nitrate takes the rest: the Mn and Fe oxides stay intact.";
  else if(!isFinite(L.tEx)) how = "Electron donors are left after oxygen and nitrate; with no groundwater flow the oxides are not used up.";
  else how = `Electron donors are left after oxygen and nitrate. In the first ${LAD_ZONE} m of the aquifer they use up the Mn oxides in about ${fmtYr(L.tMn)} years and the Fe oxides in about ${fmtYr(L.tEx)} years${L.tEx <= L.T ? `, within the budget year (${L.T}): ${L.meth ? (L.e.so4 > 0 ? "sulfate is reduced and runs out too, so methanogenesis follows" : "with no sulfate, methanogenesis follows") : "sulfate is now reduced"}` : `, ${L.teap === "mn" ? "so Mn oxides are still being reduced" : "so Fe oxides are being reduced"} in the budget year (${L.T})`}.`;
  return {bal, how};
}

const ladderLocks = I => ({redox:I.rlOn === "on", drain:I.rlOn === "on" && I.satDays !== "" && I.satDays != null});
function syncLadderFields(){
  if(typeof document === "undefined") return;
  const lk = ladderLocks(INP);
  ["redox", "drain"].forEach(k => { const el = document.getElementById("f-" + k); if(!el) return; el.value = INP[k]; el.disabled = lk[k]; el.title = lk[k] ? "Set by the redox ladder (Redox tab)" : ""; });
}
function runAdv(){ applyLadder(INP); syncLadderFields(); applyDerived(INP); RES = compute(); deriveConditions(); renderResults(); }
function refreshAll(){ if(S.adv) runAdv(); buildFlows(); render(); drawScene(); }
function saveAdv(){ try{ localStorage.setItem("smp-adv", JSON.stringify({v:1, adv:S.adv, tab:S.tab, inp:INP})); }catch(e){} }

function fieldHTML(f){
  const id = "f-" + f.k, v = f.perMetal ? INP[f.k][S.metal] : INP[f.k];
  const unit = typeof f.unit === "function" ? f.unit(INP) : (f.unit || "");
  const lab = typeof f.label === "function" ? f.label(INP) : f.label;
  let ctl;
  if(f.type === "select"){
    const opts = typeof f.opts === "function" ? f.opts(S.metal) : f.opts;
    const lk = (f.k === "redox" || f.k === "drain") && ladderLocks(INP)[f.k], fx = f.fixed && f.fixed(INP);
    if(fx) ctl = `<select id="${id}" data-k="${f.k}" disabled aria-describedby="${id}-h"><option selected>${esc(opts[0][1])}</option></select>`;
    else ctl = `<select id="${id}" data-k="${f.k}"${lk ? ' disabled title="Set by the redox ladder (Redox tab)"' : ""}>${opts.map(([val, l]) => `<option value="${val}"${String(v) === String(val) ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
  } else {
    ctl = `<input id="${id}" data-k="${f.k}" type="number" step="any" inputmode="decimal" value="${v === "" || v == null ? "" : v}"${f.optional ? ` placeholder="${esc((typeof f.ph === "function" ? f.ph(INP) : f.ph) || "calculated")}"` : ""}>`;
  }
  return `<div class="fld"><label for="${id}">${esc(lab)}${unit ? `<span class="u">${esc(unit)}</span>` : ""}</label>${ctl}${(typeof f.help === "function" ? f.help(f.k === "medium" ? S.metal : INP) : f.help) ? `<span class="help" id="${id}-h">${esc(typeof f.help === "function" ? f.help(f.k === "medium" ? S.metal : INP) : f.help)}</span>` : ""}${f.src ? `<span class="src">${esc(f.src)}</span>` : ""}<span class="err" hidden></span></div>`;
}
function renderForm(){
  $("#advTabs").innerHTML = TABS.map(t => `<button role="tab" id="tab-${t.id}" data-tab="${t.id}" aria-selected="${S.tab === t.id}" aria-controls="tp-${t.id}" tabindex="${S.tab === t.id ? 0 : -1}">${esc(t.label)}</button>`).join("");
  $("#advPanels").innerHTML = TABS.map(t => {
    const note = TABNOTES[t.id](INP);
    const fs = FIELDS.filter(f => f.tab === t.id && (!f.show || f.show(INP)));
    const qh = TAB_HELP[t.id] ? `<div class="tab-q"><button type="button" class="qbtn sm" aria-expanded="false" aria-controls="th-${t.id}" title="What this tab does">?</button><div class="help-box" id="th-${t.id}" hidden>${TAB_HELP[t.id]}</div></div>` : "";
    if(t.id === "imp") return `<div class="imp-panel" role="tabpanel" id="tp-imp" aria-labelledby="tab-imp"${S.tab === t.id ? "" : " hidden"}>${qh}<div id="impBox"></div></div>`;
    return `<div class="fields" role="tabpanel" id="tp-${t.id}" aria-labelledby="tab-${t.id}"${S.tab === t.id ? "" : " hidden"}>${qh}${note ? `<p class="tabnote">${esc(note)}</p>` : ""}${fs.map(fieldHTML).join("")}</div>`;
  }).join("");
  renderImport();
}
function selectTab(id, focus){
  S.tab = id;
  document.querySelectorAll("#advTabs [role=tab]").forEach(b => { const on = b.dataset.tab === id; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; if(on && focus) b.focus(); });
  document.querySelectorAll("#advPanels [role=tabpanel]").forEach(p => { p.hidden = p.id !== "tp-" + id; });
  saveAdv();
}
function advMetalChanged(){
  if(!FORMS[S.metal].some(f => f.id === INP.form)){ const f = FORMS[S.metal][0]; INP.form = f.id; INP.reactive = f.fr; }
  if((INP.medium === "road" && S.metal !== "Pb") || (INP.medium === "glacier" && !GLACIER_M.has(S.metal)) || (INP.medium === "rockgl" && !ROCKGL_M.has(S.metal))) INP.medium = "soil";
  $("#presetSel").value = INP.preset;
  $("#loadExample").textContent = "Load example: " + EXAMPLES[S.metal].short;
  renderForm();
}
function validate(f, v){
  if(!isFinite(v)) return "Enter a number.";
  if(f.gt != null && v <= f.gt) return `Must be greater than ${f.gt}.`;
  if(f.min != null && v < f.min) return `Must be at least ${f.min}.`;
  if(f.max != null && v > f.max) return `Must be at most ${f.max}.`;
  return "";
}
function sanitize(src){
  const out = freshInputs(src && PRESETS[src.preset] ? src.preset : "plateau");
  if(!src || typeof src !== "object") return out;
  if(src.preset === "custom") out.preset = "custom";
  if(typeof src.siteName === "string") out.siteName = src.siteName.slice(0, 80);
  for(const f of FIELDS){
    const v = src[f.k]; if(v === undefined) continue;
    if(f.perMetal){ if(v && typeof v === "object") MLIST.forEach(mm => { if(typeof v[mm] === "number" && !validate(f, v[mm])) out[f.k][mm] = v[mm]; }); continue; }
    if(f.type === "select"){
      if(f.k === "form"){ if(typeof v === "string") out.form = v; }
      else if((typeof f.opts === "function" ? f.opts(S.metal) : f.opts).some(o => o[0] === v)) out[f.k] = v;
      continue;
    }
    if(f.optional && v === ""){ out[f.k] = ""; continue; }
    if(typeof v === "number" && !validate(f, v)) out[f.k] = v;
  }
  if(BUD_T.includes(src.budT)) out.budT = src.budT;
  if(FLOODS[src.flood]) out.flood = src.flood;
  if(src.mapLim === "tbdv" || src.mapLim === "altl") out.mapLim = src.mapLim;
  if(src.slopeSrc === "terrain") out.slopeSrc = "terrain";
  out.meas = measSanitize(src.meas); out.prio = prioSanitize(src.prio); out.rmx = rmSanitize(src.rmx); out.metClim = metClimSanitize(src.metClim);
  out.samples = samSanitize(src.samples); if(src.sampMed === "dep") out.sampMed = "dep";
  { const t = Number(src.sampT); if(src.sampT !== "" && src.sampT != null && isFinite(t) && t > 0 && t <= 1000) out.sampT = t; }
  [["sampN1", 3, 12], ["sampN2", 1, 10]].forEach(([k, a, b]) => { const v = Number(src[k]); if(Number.isInteger(v) && v >= a && v <= b) out[k] = v; });
  Object.entries(TL_KEYS).forEach(([k, r]) => { const v = Number(src[k]); if(src[k] !== "" && src[k] != null && isFinite(v) && v >= r[0] && v <= r[1]) out[k] = v; });
  if(TL_FUT[src.tlFut]) out.tlFut = src.tlFut;
  out.wx = wxSanitize(src.wx, "P"); out.wxQ = wxSanitize(src.wxQ, "Q");
  if(Number(src.q347) > 0 && Number(src.q347) < 1e5) out.q347 = Number(src.q347);
  if(src.impSrc && typeof src.impSrc === "object") Object.entries(src.impSrc).forEach(([k, v]) => { if(/^(Q|q347|precip|wt|wcT)$/.test(k) && typeof v === "string") out.impSrc[k] = v.slice(0, 80); });
  migrateOrg(src, out);   // inputs saved before organic contamination types existed
  return out;
}
let advTimer = 0;
function schedule(){ clearTimeout(advTimer); advTimer = setTimeout(() => { refreshAll(); saveAdv(); }, 140); }
const fieldDef = k => FIELDS.find(f => f.k === k);
function setVal(f, v){ if(f.perMetal) INP[f.k][S.metal] = v; else INP[f.k] = v; }
function markCustom(k){
  if(!SITE_KEYS.has(k) || INP.preset === "custom") return;
  INP.preset = "custom"; $("#presetSel").value = "custom";
  const n = document.querySelector("#tp-site .tabnote"); if(n) n.textContent = TABNOTES.site(INP);
}
// 0.22.0: Explore mode is gone; the calculator is always on and the page is a sequence of steps
function setMode(adv, quiet){
  S.adv = true;
  if(!INP) loadExample(false);
  advMetalChanged(); showMapIfNeeded();
  S.pinned = null; S.hover = null;
  if(!quiet){ refreshAll(); saveAdv(); }
}
function initAdv(){
  $("#presetSel").innerHTML = Object.entries(PRESETS).map(([id, p]) => `<option value="${id}">${esc(p.label)}</option>`).join("") + `<option value="custom">Custom values</option>`;
  $("#methods").innerHTML = METHODS_HTML();
  $("#applyPreset").addEventListener("click", () => {
    const id = $("#presetSel").value; if(!PRESETS[id]) return;
    Object.assign(INP, clone(PRESETS[id].v), {preset:id, siteName:"", srcE:"", srcN:""}); renderForm(); refreshAll(); saveAdv();
  });
  $("#loadExample").addEventListener("click", () => loadExample(true));
  $("#budTSeg").innerHTML = BUD_T.map(t => `<button role="radio" aria-checked="false" data-t="${t}">${t} yr</button>`).join("");
  $("#floodSel").innerHTML = Object.entries(FLOODS).map(([k, f]) => `<option value="${k}">${esc(f.label)}</option>`).join("");
  $("#budTSeg").addEventListener("click", e => { const b = e.target.closest("button[data-t]"); if(!b || Number(b.dataset.t) === INP.budT) return; INP.budT = Number(b.dataset.t); refreshAll(); saveAdv(); });
  $("#floodSel").addEventListener("change", e => { INP.flood = e.target.value; refreshAll(); saveAdv(); });
  $("#sensSel").addEventListener("change", e => { S.sensSel = e.target.value; renderSens(); });
  $("#morrisBtn").addEventListener("click", renderMorris);
  $("#remBtn").addEventListener("click", renderRem);
  $("#advTabs").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if(b) selectTab(b.dataset.tab); });
  $("#advTabs").addEventListener("keydown", e => {
    if(e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const ids = TABS.map(t => t.id); let i = ids.indexOf(S.tab) + (e.key === "ArrowRight" ? 1 : -1); i = (i + ids.length) % ids.length;
    e.preventDefault(); selectTab(ids[i], true);
  });
  $("#advPanels").addEventListener("input", e => {
    const el = e.target, k = el.dataset && el.dataset.k; if(!k || el.tagName !== "INPUT") return;
    const f = fieldDef(k), box = el.closest(".fld"), err = box.querySelector(".err"), raw = el.value.trim();
    let msg = "";
    if(raw === "" && f.optional) setVal(f, "");
    else { const v = raw === "" ? NaN : Number(raw); msg = validate(f, v); if(!msg) setVal(f, v); }
    box.classList.toggle("bad", !!msg); err.textContent = msg; err.hidden = !msg;
    if(msg) return;
    if(k === "slope") INP.slopeSrc = "";
    markCustom(k); schedule();
  });
  $("#advPanels").addEventListener("change", e => {
    const el = e.target, k = el.dataset && el.dataset.k; if(!k || el.tagName !== "SELECT") return;
    const f = fieldDef(k); setVal(f, el.value); markCustom(k);
    if(k === "form"){ const fo = formOf(); INP.reactive = fo.fr; }
    if(k === "aqTex" && TEX[INP.aqTex]){ INP.K = TEX[INP.aqTex].K; INP.ne = TEX[INP.aqTex].ne; markCustom("K"); }
    if(k === "medium" && INP.medium === "road" && S.metal === "Pb" && INP.form === "pb2"){ INP.form = "pbo"; INP.reactive = formOf().fr; }
    if(f.structural){ renderForm(); const n = document.getElementById("f-" + k); if(n) n.focus(); }
    schedule();
  });
  $("#copyJson").addEventListener("click", () => {
    const txt = JSON.stringify({app:"chemtrace", version:1, appVersion:APP_VERSION, metal:S.metal, inputs:INP}, null, 2), btn = $("#copyJson");
    const show = () => { $("#jsonBox").hidden = false; $("#jsonTxt").value = txt; $("#jsonTxt").focus(); $("#jsonTxt").select(); $("#jsonMsg").textContent = "Copy the selected text."; };
    try{ navigator.clipboard.writeText(txt).then(() => { btn.textContent = "Copied"; setTimeout(() => { btn.textContent = "Copy inputs"; }, 1600); }, show); }catch(e){ show(); }
  });
  $("#further").addEventListener("click", e => {
    const b = e.target.closest("button[data-x]"); if(!b || b.disabled) return;
    const x = EXPORTS[b.dataset.x];
    try{ downloadText(x.file(S.metal), x.make(), x.type); }
    catch(err){ const n = $("#furtherNote"); n.hidden = false; n.textContent = "Could not build the file: " + err.message; }
  });
  $("#copyReport").addEventListener("click", () => {
    const txt = reportText(), btn = $("#copyReport");
    const show = () => { $("#jsonBox").hidden = false; $("#jsonTxt").value = txt; $("#jsonTxt").focus(); $("#jsonTxt").select(); $("#jsonMsg").textContent = "Copy the selected report text."; };
    try{ navigator.clipboard.writeText(txt).then(() => { btn.textContent = "Report copied"; setTimeout(() => { btn.textContent = "Copy report"; }, 1600); }, show); }catch(e){ show(); }
  });
  $("#pasteJson").addEventListener("click", () => { $("#jsonBox").hidden = false; $("#jsonTxt").value = ""; $("#jsonTxt").focus(); $("#jsonMsg").textContent = "Paste inputs copied from this page, then Apply."; });
  $("#jsonClose").addEventListener("click", () => { $("#jsonBox").hidden = true; });
  $("#jsonApply").addEventListener("click", () => {
    let o; try{ o = JSON.parse($("#jsonTxt").value); }catch(e){ $("#jsonMsg").textContent = "That is not valid JSON."; return; }
    const src = o && o.inputs ? o.inputs : o;
    const n = src && typeof src === "object" ? FIELDS.filter(f => src[f.k] !== undefined).length : 0;
    if(!n){ $("#jsonMsg").textContent = "No matching inputs found."; return; }
    INP = sanitize(src);
    if(o.metal && METALS[o.metal] && o.metal !== S.metal) setMetal(o.metal); else { advMetalChanged(); refreshAll(); }
    saveAdv(); $("#jsonMsg").textContent = `Applied ${n} inputs.`;
  });
  let saved = null; try{ saved = JSON.parse(localStorage.getItem("smp-adv") || "null"); }catch(e){}
  if(saved && saved.v === 1 && saved.inp && typeof saved.inp === "object"){ INP = sanitize(saved.inp); if(TABS.some(t => t.id === saved.tab)) S.tab = saved.tab; }
  return true;
}

/* ================= SITE LOOKUP (map + Swiss data grid) ================= */
const GRID = {meta:null, layers:{}, ok:null};
// Geochemical soil atlas (Agroscope/FOEN): topsoil 0-20 cm percentiles, mg/kg (Reusser, soil.ch presentation)
const ATLAS_PCT = {As:{p:[2.7,5.5,7.9,12.1,35.2], tif:40}, Hg:{p:[0.027,0.046,0.066,0.097,0.181], tif:0.302}, Pb:{p:[13,19,24,31,52], tif:64},
  // Cd, Cr, Cu, Ni, Zn: lognormal fitted to the published 10th, 50th and 90th percentiles (Reusser et al. 2023), separately below and above the median
  Cd:{p:[0.078,0.151,0.24,0.395,0.811], tif:1.34}, Cr:{p:[11.0,20.0,30.3,40.3,60.8], tif:81.0}, Cu:{p:[6.04,11.5,18.1,25.6,42.2], tif:59.9}, Ni:{p:[7.72,16.3,27.3,37.5,59.1], tif:81.3}, Zn:{p:[29.5,46.6,64.0,83.5,122.0], tif:160.0}};
const CLASS_LBL = ["", "lowest 5%", "5–10th percentile", "10–25th percentile", "25–50th percentile", "50–75th percentile", "75–90th percentile", "90–95th percentile", "highest 5%"];
const FE_OX = [null, 1.5, 2, 2.5, 3.5, 4.5, 6, 7.5, 9]; // assumed oxalate-Fe (g/kg) per total-Fe percentile class
const HYDRO = {
  1:{lbl:"Very productive aquifer in a valley floor (gravel)", aq:"porous", K:3e-3, ne:0.2},
  2:{lbl:"Productive aquifer, partly outside valley floors", aq:"porous", K:1e-3, ne:0.2},
  3:{lbl:"Less productive loose-rock aquifer (e.g. moraine)", aq:"porous", K:1e-4, ne:0.15},
  4:{lbl:"Karst aquifer", aq:"karst", K:5e-3, ne:0.02},
  5:{lbl:"Less productive fractured or porous bedrock", aq:"fractured", K:1e-6, ne:0.01},
  6:{lbl:"No productive groundwater", aq:"fractured", K:1e-7, ne:0.01},
  7:{lbl:"Glacier or firn", aq:null}, 8:{lbl:"Lake or river", aq:null}};
const ROCK = {1:"Loose sediments", 2:"Sedimentary rock", 3:"Magmatic rock", 4:"Metamorphic rock", 5:"Glacier", 6:"Water"};
const LU4 = {1:{lbl:"Settlement", land:"garden"}, 2:{lbl:"Agriculture", land:"agri"}, 3:{lbl:"Forest and woodland", land:"forest"}, 4:{lbl:"Unproductive (rock, water, glacier)", land:"forest"}};
let SITE = null, map = null, mapMarker = null;

function atlasValue(m, c){
  const t = ATLAS_PCT[m]; if(!t || !c) return null;
  const [p5, p25, p50, p75, p95] = t.p, ln = Math.log, g = (a, b) => Math.sqrt(a * b);
  const p10 = Math.exp(ln(p5) + 0.376 * (ln(p25) - ln(p5))), p90 = Math.exp(ln(p75) + 0.626 * (ln(p95) - ln(p75)));
  return [null, p5 * 0.8, g(p5, p10), g(p10, p25), g(p25, p50), g(p50, p75), g(p75, p90), g(p90, p95), g(p95, t.tif)][c];
}
async function loadGrid(){
  if(GRID.ok !== null) return GRID.ok;
  try{
    const [m, b] = await Promise.all([fetch("data/grid.json").then(r => { if(!r.ok) throw 0; return r.json(); }), fetch("data/grid.bin").then(r => { if(!r.ok) throw 0; return r.arrayBuffer(); })]);
    const n = m.ncols * m.nrows;
    m.layers.forEach(L0 => { GRID.layers[L0.name] = {spec:L0, arr: L0.type === "u8" ? new Uint8Array(b, L0.byteOffset, n) : L0.type === "u16" ? new Uint16Array(b, L0.byteOffset, n) : new Int16Array(b, L0.byteOffset, n)}; });
    GRID.meta = m; GRID.ok = true;
  }catch(e){ GRID.ok = null; return false; }      // 0.25.1: a failed download is tried again at the next click
  return GRID.ok;
}
function sampleGrid(name, E, N, search){
  const g = GRID.layers[name]; if(!g) return null;
  const m = GRID.meta, s = g.spec, c0 = Math.floor((E - m.x0) / m.res), r0 = Math.floor((m.y1 - N) / m.res);
  for(let d = 0; d <= (search == null ? 2 : search); d++){
    let best = null, bd = 1e9;
    for(let dr = -d; dr <= d; dr++) for(let dc = -d; dc <= d; dc++){
      if(Math.max(Math.abs(dr), Math.abs(dc)) !== d) continue;
      const r = r0 + dr, c = c0 + dc; if(r < 0 || c < 0 || r >= m.nrows || c >= m.ncols) continue;
      const v = g.arr[r * m.ncols + c]; if(v === s.nodata) continue;
      const dd = dr * dr + dc * dc; if(dd < bd){ bd = dd; best = (v - s.offset) / s.scale; }
    }
    if(best !== null) return {v:best, km:d};
  }
  return null;
}
// swisstopo approximate formulas (accuracy about 1 m)
function wgsToLv95(lat, lng){
  const p = (lat * 3600 - 169028.66) / 10000, l = (lng * 3600 - 26782.5) / 10000;
  return {E: 2600072.37 + 211455.93 * l - 10938.51 * l * p - 0.36 * l * p * p - 44.54 * l * l * l,
          N: 1200147.07 + 308807.95 * p + 3745.25 * l * l + 76.63 * p * p - 194.56 * l * l * p + 119.79 * p * p * p};
}
function lv95ToWgs(E, N){
  const y = (E - 2600000) / 1e6, x = (N - 1200000) / 1e6;
  const l = 2.6779094 + 4.728982 * y + 0.791484 * y * x + 0.1306 * y * x * x - 0.0436 * y * y * y;
  const p = 16.9023892 + 3.238272 * x - 0.270978 * y * y - 0.002528 * x * x - 0.0447 * y * y * x - 0.0140 * x * x * x;
  return {lat: p * 100 / 36, lng: l * 100 / 36};
}
function readSite(E, N){
  const v = k => { const s = sampleGrid(k, E, N); return s ? s.v : null; };
  const site = {E:Math.round(E), N:Math.round(N), precip:v("precip"), temp:v("temp"), ph:v("ph"), clay:v("clay"), soc:v("soc"),
    hydro:v("hydro"), rock:v("rock"), lu4:v("lu4"), luSet:v("lu_set"), pm10:v("pm10"), pm25:v("pm25"), atl:{}};
  MLIST.concat(["Sb","Fe","Ca"]).forEach(k => { site.atl[k] = v("atl_" + k); });
  site.oc = site.soc != null ? site.soc / 60 : null;
  site.inside = site.precip != null && E > 2480000 && E < 2840000 && N > 1070000 && N < 1300000;
  return site;
}
const r2 = x => x == null ? null : Math.round(x * 100) / 100;
function siteRows(s){
  const rows = [];
  const add = (k, v, src) => rows.push(`<tr><td>${esc(k)}</td><td>${v}</td><td>${esc(src)}</td></tr>`);
  add("Coordinates", `E ${s.E.toLocaleString("de-CH")}, N ${s.N.toLocaleString("de-CH")}`, "LV95");
  add("Elevation", `<span id="spElev">…</span>`, "swisstopo");
  add("Precipitation", s.precip != null ? `${fmt(s.precip)} mm/yr` : "–", "MeteoSwiss 1991–2020");
  add("Mean temperature", s.temp != null ? `${fmt(s.temp)} °C` : "–", "MeteoSwiss 1991–2020");
  add("Soil pH (0–30 cm)", s.ph != null ? fmt(s.ph) : "–", "KOBO 2022");
  add("Clay (0–30 cm)", s.clay != null ? `${fmt(s.clay)} %` : "–", "KOBO 2022");
  add("Organic carbon", s.oc != null ? `≈ ${fmt(s.oc)} % (from ${fmt(s.soc)} t/ha, 0–120 cm)` : "– (no soil map in settlements)", "KOBO 2022, converted");
  add("Aquifer", s.hydro && HYDRO[s.hydro] ? esc(HYDRO[s.hydro].lbl) : "–", "Hydrogeological map 1:500,000");
  add("Bedrock", s.rock && ROCK[s.rock] ? esc(ROCK[s.rock]) : "–", "Hydrogeological map 1:500,000");
  add("Land use", s.lu4 && LU4[s.lu4] ? `${esc(LU4[s.lu4].lbl)}${s.luSet != null && s.lu4 !== 1 && s.luSet > 20 ? ` (${fmt(s.luSet)}% settlement)` : ""}` : "–", "BFS land-use statistics");
  const c0 = s.atl[S.metal], oth = MLIST.filter(k => k !== S.metal && s.atl[k]).map(k => `${k} ≈ ${fmt(atlasValue(k, s.atl[k]))}`).join(" · ");
  add(`Background ${S.metal}`, c0 ? `≈ ${fmt(atlasValue(S.metal, c0))} mg/kg <span class="mini">(${CLASS_LBL[c0]})</span>` : "–", "Geochemical soil atlas");
  if(oth) add("Other metals", `${oth} <span class="mini">mg/kg</span>`, "Geochemical soil atlas");
  ["Sb","Fe","Ca"].forEach(k => { const c = s.atl[k]; add(`${({Sb:"Antimony", Fe:"Iron", Ca:"Calcium"})[k]} in topsoil`, c ? CLASS_LBL[c] : "–", "Geochemical soil atlas"); });
  add("Fine dust PM10 / PM2.5", s.pm10 != null ? `${fmt(s.pm10)} / ${fmt(s.pm25)} µg/m³ <span class="mini">(LRV 20 / 10)</span>` : "–", "FOEN annual maps, mean 2023–2025");
  const nb = NABEL.map(st => [st, Math.hypot(st.E - s.E, st.N - s.N)]).sort((a, b) => a[1] - b[1])[0];
  if(nb) add("Nearest NABEL station", `${esc(nb[0].n)} (${esc(nb[0].t)}), ${fmt(nb[1] / 1000)} km: Pb in PM10 ${fmt(nb[0].pbPM)} ng/m³${nb[0].pbDep != null ? `, Pb deposition ${fmt(nb[0].pbDep)} µg/(m²·d)` : ""}`, "NABEL 2024 (BAFU/Empa)");
  return rows.join("");
}
function showSite(s){
  SITE = s;
  const info = $("#spInfo"), btn = $("#spApply");
  if(!s.inside){ info.innerHTML = `<p>This point is outside the Swiss data grid. Pick a place in Switzerland.</p>`; btn.disabled = true; return; }
  const notes = [];
  if(s.rock === 3 || s.rock === 4) notes.push("Crystalline bedrock: springs and wells can carry natural arsenic (NAQUA).");
  if(s.atl.Ca >= 6) notes.push("High soil calcium: probably calcareous, which keeps lead immobile.");
  if(s.hydro === 4) notes.push("Karst: water can travel from the surface to springs within days.");
  if(s.atl.Ni >= 8 || s.atl.Cr >= 8) notes.push("Nickel or chromium in the top 5% of Swiss topsoils: possibly serpentinite or other ultramafic rock. Natural Cr(VI) can occur in springs here.");
  if(s.atl.Cd >= 8) notes.push("Cadmium in the top 5% of Swiss topsoils: often natural on Jura limestone; crops take it up more in acidic soil.");
  const zoomed = map && map.getZoom() >= 12;
  info.innerHTML = `<p class="sp-pickhint">${zoomed ? "Click again to move the point. " : "Zoomed in: click again to place the release point exactly. "}It becomes the release point when you press <b>Use as release point and fill inputs</b>.</p><table class="sp-table"><tbody>${siteRows(s)}</tbody></table>${notes.length ? `<ul class="sp-notes">${notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}<p class="mini">1 km grid; values are regional estimates, not measurements at this spot.</p>`;
  btn.disabled = false;
  $("#spE").value = s.E; $("#spN").value = s.N;
  fetch(`https://api3.geo.admin.ch/rest/services/height?easting=${s.E}&northing=${s.N}&sr=2056`).then(r => r.json()).then(j => {
    const el = document.getElementById("spElev"); if(el) el.textContent = j && j.height != null ? `${fmt(Number(j.height))} m a.s.l.` : "–";
    if(j && j.height != null && SITE === s) s.elev = Math.round(Number(j.height));
  }).catch(() => { const el = document.getElementById("spElev"); if(el) el.textContent = "not available offline"; });
  if(map){
    const ll = lv95ToWgs(s.E, s.N);
    if(mapMarker) mapMarker.setLatLng([ll.lat, ll.lng]);
    else mapMarker = window.L.circleMarker([ll.lat, ll.lng], {radius:8, className:"sp-marker"}).addTo(map);
  }
}
async function pickLv95(E, N){
  const ok = await loadGrid();
  if(!ok){ $("#spInfo").innerHTML = `<p>The Swiss data grid (data/grid.bin) could not be loaded. Open the site through a web server, not as a local file.</p>`; return; }
  showSite(readSite(E, N));
}
function applySite(){
  const s = SITE; if(!s || !s.inside) return;
  const m = S.metal;
  if(s.precip != null) INP.precip = Math.round(s.precip);
  if(s.ph != null) INP.pH = Math.round(s.ph * 10) / 10;
  if(s.oc != null) INP.oc = Math.round(s.oc * 10) / 10;
  if(s.atl.Fe) INP.fe = FE_OX[s.atl.Fe];
  MLIST.forEach(k => { const c = s.atl[k]; if(c){ const v = atlasValue(k, c); INP.bg[k] = Number(v.toPrecision(2)); } });
  const h = HYDRO[s.hydro];
  if(h && h.aq){ INP.aq = h.aq; INP.K = h.K; INP.ne = h.ne; }
  if(s.lu4 && LU4[s.lu4]) INP.land = LU4[s.lu4].land;
  if(s.pm10 != null){ INP.pm10 = Math.round(s.pm10 * 10) / 10; INP.pm25 = Math.round(s.pm25 * 10) / 10; }
  if(s.elev != null) INP.elev = s.elev;
  INP.preset = "custom"; INP.siteName = `E ${s.E}, N ${s.N}`; INP.srcE = s.E; INP.srcN = s.N;
  $("#presetSel").value = "custom";
  renderForm(); refreshAll(); saveAdv();
  $("#spApply").textContent = "Release point set, inputs filled ✓";
  setTimeout(() => { $("#spApply").textContent = "Use as release point and fill inputs"; }, 1800);
}
// base maps: swisstopo grey map or SWISSIMAGE aerial photographs; the choice is shared by both maps and remembered
const BASEMAPS = {map:{label:"Map", url:"https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-grau/default/current/3857/{z}/{x}/{y}.jpeg"},
  aerial:{label:"Aerial image", url:"https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/{z}/{x}/{y}.jpeg"}};
const BASE_MAPS_ON = [];
function addBaseLayers(LF, mp, maxZoom){
  const attr = '© <a href="https://www.swisstopo.admin.ch/" target="_blank" rel="noopener">swisstopo</a>', T = {};
  for(const k in BASEMAPS) T[k] = LF.tileLayer(BASEMAPS[k].url, {maxZoom, attribution:attr});
  let cur = "map"; try{ const v = localStorage.getItem("smp-base"); if(T[v]) cur = v; }catch(e){}
  T[cur].addTo(mp); mp.getContainer().dataset.base = cur;
  LF.control.layers({[BASEMAPS.map.label]:T.map, [BASEMAPS.aerial.label]:T.aerial}, null, {position:"topright", collapsed:false}).addTo(mp);
  const rec = {mp, T};
  mp.on("baselayerchange", e => {
    const k = e.layer === T.aerial ? "aerial" : "map"; mp.getContainer().dataset.base = k;
    try{ localStorage.setItem("smp-base", k); }catch(err){}
    BASE_MAPS_ON.forEach(o => { if(o !== rec && !o.mp.hasLayer(o.T[k])){ for(const j in o.T) if(o.mp.hasLayer(o.T[j])) o.mp.removeLayer(o.T[j]); o.T[k].addTo(o.mp); o.mp.getContainer().dataset.base = k; syncBaseRadio(o.mp, k); } });
  });
  BASE_MAPS_ON.push(rec);
}
function syncBaseRadio(mp, k){
  const want = BASEMAPS[k].label;
  mp.getContainer().querySelectorAll(".leaflet-control-layers-base label").forEach(l => { const i = l.querySelector("input"); if(i) i.checked = l.textContent.trim() === want; });
}
function initMap(){
  if(map || typeof window.L === "undefined" || !document.getElementById("spMap")) return;
  const LF = window.L;
  map = LF.map("spMap", {minZoom:7, maxZoom:17, maxBounds:[[45.4, 5.4], [48.2, 11.0]], maxBoundsViscosity:0.8}).setView([46.82, 8.23], 7);
  addBaseLayers(LF, map, 18);
  // 0.25.1: a click on the overview zooms in there, so the release point can be placed to within metres with a second click
  map.on("click", e => {
    const p = wgsToLv95(e.latlng.lat, e.latlng.lng), z = map.getZoom();
    pickLv95(p.E, p.N);
    if(z < 12) map.setView(e.latlng, 13);
  });
  // the map keeps its own size, but tell Leaflet whenever its box changes (window, sidebar, step animation)
  if(window.ResizeObserver) new ResizeObserver(() => map.invalidateSize()).observe(document.getElementById("spMap"));
  if(SITE && SITE.inside){ const ll = lv95ToWgs(SITE.E, SITE.N); mapMarker = LF.circleMarker([ll.lat, ll.lng], {radius:8, className:"sp-marker"}).addTo(map); }
}
function initSite(){
  $("#spGo").addEventListener("click", () => {
    const E = Number($("#spE").value), N = Number($("#spN").value);
    if(!(E > 2400000 && E < 2900000 && N > 1000000 && N < 1350000)){ $("#spInfo").innerHTML = "<p>Enter LV95 coordinates, for example E 2634000, N 1127500 (Visp).</p>"; return; }
    pickLv95(E, N);
    if(map){ const ll = lv95ToWgs(E, N); map.setView([ll.lat, ll.lng], Math.max(map.getZoom(), 11)); }
  });
  $("#spApply").addEventListener("click", applySite);
}
function showMapIfNeeded(){
  if(!S.adv) return;
  initMap();
  if(map) setTimeout(() => map.invalidateSize(), 60);
  initSpreadMap();
  if(SP.map) setTimeout(() => { SP.map.invalidateSize(); renderSpread(); }, 80);
}

/* ================= BUDGET OVER TIME (chart) ================= */
const SERIES_T = [0.5, 1, 2, 3, 5, 7, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90, 100];
// fixed slot per compartment group, so a colour always means the same place (validated categorical order)
const SER_G = [
  {k:"top", label:"At the source: topsoil, snow, leaves", keys:["top", "snow", "litter"]},
  {k:"down", label:"Soil elsewhere and treatment sludge", keys:["down", "fp", "regDep", "treat"]},
  {k:"sub", label:"Below the root zone", keys:["sub"]},
  {k:"gw", label:"Groundwater", keys:["gwD", "gwS"]},
  {k:"lakeW", label:"Lake water", keys:["lakeW"]},
  {k:"sed", label:"Lake sediment", keys:["sed"]},
  {k:"out", label:"Downstream past the lake", keys:["out"]},
  {k:"air", label:"Air and other losses", keys:["air", "rem", "evas", "reEm"]}
];
function renderSeries(){
  const box = $("#serChart"); if(!box || !RES || !RES.ser) return;
  const ser = RES.ser.filter(p => p.rel > 0);
  if(!ser.length){ box.innerHTML = ""; return; }
  const val = (p, g) => g.keys.reduce((a, k) => a + p.B[k], 0) / p.rel;
  const LO = 1e-5, groups = SER_G.map((g, i) => ({...g, slot:i + 1, v:ser.map(p => val(p, g))})).filter(g => g.v.some(v => v > LO));
  const W = Math.round(Math.max(300, Math.min(860, box.clientWidth || 760))), H = W < 520 ? 230 : 260, ml = 58, mr = 14, mt = 12, mb = 34, pw = W - ml - mr, ph = H - mt - mb;
  if(!renderSeries.bound){ renderSeries.bound = true; let tm = 0; window.addEventListener("resize", () => { clearTimeout(tm); tm = setTimeout(() => { if(S.adv && RES) renderSeries(); }, 200); }); }
  const X = t => ml + t / 100 * pw, L0 = Math.log10(LO), Y = v => mt + (1 - (Math.log10(Math.max(v, LO)) - L0) / (0 - L0)) * ph;
  const yt = [[1e-5, "0.001%"], [1e-4, "0.01%"], [1e-3, "0.1%"], [1e-2, "1%"], [1e-1, "10%"], [1, "100%"]].map(([v, lb]) => `<g class="sc-tick"><line x1="${ml}" x2="${W - mr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/><text x="${ml - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${lb}</text></g>`).join("");
  const xt = (W < 520 ? [0, 25, 50, 75, 100] : [0, 10, 25, 50, 75, 100]).map(t => `<text class="sc-x" x="${X(t).toFixed(1)}" y="${H - 12}" text-anchor="middle">${t}</text>`).join("");
  const lines = groups.map(g => `<polyline class="sc-line s${g.slot}" points="${ser.map((p, i) => `${X(p.t).toFixed(1)},${Y(g.v[i]).toFixed(1)}`).join(" ")}"/>`).join("");
  box.innerHTML = `<div class="sc-legend">${groups.map(g => `<span><i class="sw s${g.slot}"></i>${esc(g.label)}</span>`).join("")}</div>
    <div class="sc-plot"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Share of the released metal in each place over 100 years, logarithmic scale">${yt}${xt}<text class="sc-x" x="${ml + pw / 2}" y="${H - 1}" text-anchor="middle">years since the release started</text>${lines}<line class="sc-cross" id="scCross" x1="0" x2="0" y1="${mt}" y2="${mt + ph}" visibility="hidden"/><rect class="sc-hit" x="${ml}" y="${mt}" width="${pw}" height="${ph}"/></svg><div class="sc-tip" id="scTip" hidden></div></div>
    <details class="sc-table"><summary>Show as a table</summary><div class="tbl-wrap"><table><thead><tr><th>Year</th>${groups.map(g => `<th>${esc(g.label)}</th>`).join("")}</tr></thead><tbody>${ser.map((p, i) => `<tr><td>${p.t}</td>${groups.map(g => `<td>${fmtPct(g.v[i])}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details>`;
  const svg = box.querySelector("svg"), hit = box.querySelector(".sc-hit"), cross = $("#scCross"), tip = $("#scTip");
  const show = ev => {
    const r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * W;
    let bi = 0; ser.forEach((p, i) => { if(Math.abs(X(p.t) - x) < Math.abs(X(ser[bi].t) - x)) bi = i; });
    const p = ser[bi]; cross.setAttribute("x1", X(p.t)); cross.setAttribute("x2", X(p.t)); cross.setAttribute("visibility", "visible");
    tip.hidden = false; tip.innerHTML = `<b>Year ${p.t}</b>` + groups.map(g => `<span><i class="sw s${g.slot}"></i>${esc(g.label)} <b>${fmtPct(g.v[bi])}</b></span>`).join("");
    const left = X(p.t) / W * r.width; tip.style.left = Math.min(Math.max(0, left + 12), r.width - tip.offsetWidth - 4) + "px";
  };
  hit.addEventListener("pointermove", show); hit.addEventListener("pointerdown", show);
  hit.addEventListener("pointerleave", () => { cross.setAttribute("visibility", "hidden"); tip.hidden = true; });
}

/* ================= SPREAD MAP: where to act over time ================= */
const SRC_DEF = {visp:[2634000, 1127500, "Visp"], plateau:[2612900, 1214950, "Kirchberg (BE)"], jura:[2553000, 1217000, "La Chaux-de-Fonds"], ticino:[2706350, 1096670, "Astano (TI)"]};
const FRAMES = BUD_T;
const SP = {map:null, ov:{}, terrain:null, tKey:"", tState:"idle", tMsg:"", frame:null, playing:false, timer:0, mode:"", cache:null, fitKey:"", act:[],
  samView:"upd", samK:null, srcS:null, srcShow:true, samMsg:"", samNote:"", samRK:"", samOn:false};
const COMPASS = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
const compass = a => COMPASS[Math.round(((a % 360) + 360) % 360 / 22.5) % 16];
function srcOf(){
  if(num(INP.srcE) && num(INP.srcN)) return {E:Number(INP.srcE), N:Number(INP.srcN), label:INP.siteName && INP.preset === "custom" ? "your site" : "your location", def:false};
  const d = SRC_DEF[INP.preset] || SRC_DEF.plateau;
  return {E:d[0], N:d[1], label:d[2] + " (preset place)", def:true};
}
const toLL = (E, N) => { const w = lv95ToWgs(E, N); return [w.lat, w.lng]; };
async function loadTerrain(E, N){
  const key = `${Math.round(E / 25) * 25},${Math.round(N / 25) * 25}`;
  if(SP.tKey === key && (SP.tState === "ok" || SP.tState === "loading")) return;
  SP.tKey = key; SP.tState = "loading"; SP.terrain = null; SP.tMsg = "Loading terrain and streams from swisstopo…"; renderSpreadStatus();
  const n = 49, step = 50, half = (n - 1) / 2 * step, x0 = E - half, y0 = N - half, Z = new Float32Array(n * n).fill(NaN);
  try{
    let next = 0, done = 0;
    const worker = async () => {
      while(next < n){
        const j = next++, y = y0 + j * step;
        const geom = JSON.stringify({type:"LineString", coordinates:[[x0, y], [x0 + 2 * half, y]]});
        const r = await fetch(`https://api3.geo.admin.ch/rest/services/profile.json?sr=2056&nb_points=${n}&geom=${encodeURIComponent(geom)}`);
        if(!r.ok) throw new Error("terrain " + r.status);
        (await r.json()).forEach(p => { const i = Math.round(p.dist / step); const z = p.alts && (p.alts.COMB != null ? p.alts.COMB : p.alts.DTM25); if(i >= 0 && i < n && z != null) Z[j * n + i] = z; });
        done++; if(done % 7 === 0 && SP.tKey === key){ SP.tMsg = `Loading terrain from swisstopo… ${Math.round(done / n * 100)}%`; renderSpreadStatus(); }
      }
    };
    await Promise.all(Array.from({length:8}, worker));
    const env = [x0, y0, x0 + 2 * half, y0 + 2 * half].join(",");
    let rivers = [];
    try{
      const r = await fetch(`https://api3.geo.admin.ch/rest/services/api/MapServer/identify?geometry=${env}&geometryType=esriGeometryEnvelope&layers=all:ch.swisstopo.vec25-gewaessernetz_referenz&mapExtent=${env}&imageDisplay=600,600,96&tolerance=0&sr=2056&returnGeometry=true&geometryFormat=geojson&limit=200`);
      const j = await r.json();
      (j.results || []).forEach(f => { const g = f.geometry; if(!g) return; const parts = g.type === "MultiLineString" ? g.coordinates : g.type === "LineString" ? [g.coordinates] : []; parts.forEach(c => rivers.push({c, name:(f.properties && f.properties.name || "").trim(), kind:f.properties && f.properties.objectval_de || ""})); });
    }catch(e){ rivers = null; }
    for(let k = 0; k < Z.length; k++) if(isNaN(Z[k])){ const i = k % n, j = (k - i) / n; const nb = [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]].map(([a, b]) => a >= 0 && a < n && b >= 0 && b < n ? Z[b * n + a] : NaN).filter(v => !isNaN(v)); if(nb.length) Z[k] = nb.reduce((a, b) => a + b, 0) / nb.length; }
    if(SP.tKey !== key) return;
    SP.terrain = deriveTerrain({E, N, n, step, x0, y0, Z, rivers}); SP.tState = "ok"; SP.tMsg = "";
    // apply the slope only at a real location; the preset places are illustrative
    if(srcOf().def){ if(INP.slopeSrc === "terrain"){ INP.slope = ""; INP.slopeSrc = ""; renderForm(); refreshAll(); saveAdv(); return; } }
    else if(!num(INP.slope) || INP.slopeSrc === "terrain"){
      const sl = Math.round(SP.terrain.slope * 10) / 10;
      if(String(INP.slope) !== String(sl)){ INP.slope = sl; INP.slopeSrc = "terrain"; renderForm(); refreshAll(); saveAdv(); return; }
    }
    renderSpread();
  }catch(e){
    if(SP.tKey !== key) return;
    SP.tState = "fail"; SP.tMsg = "The swisstopo terrain service could not be reached, so slope, runoff path and terrain direction are missing. Set the groundwater direction yourself."; renderSpread();
  }
}
function deriveTerrain(T){
  const {n, step, Z, x0, y0} = T, c = (n - 1) / 2, z = (i, j) => Z[j * n + i];
  const gx = (z(c + 1, c) - z(c - 1, c)) / (2 * step), gy = (z(c, c + 1) - z(c, c - 1)) / (2 * step);
  const slope = Math.hypot(gx, gy) * 100, aspect = (Math.atan2(-gx, -gy) * 180 / Math.PI + 360) % 360;
  // plane fitted to the terrain within 1 km: a stand-in for the water-table slope
  let sx = 0, sy = 0, sz = 0, sxx = 0, syy = 0, sxy = 0, sxz = 0, syz = 0, cnt = 0;
  for(let j = 0; j < n; j++) for(let i = 0; i < n; i++){
    const dx = (i - c) * step, dy = (j - c) * step; if(dx * dx + dy * dy > 1e6) continue; const v = z(i, j); if(isNaN(v)) continue;
    sx += dx; sy += dy; sz += v; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; sxz += dx * v; syz += dy * v; cnt++;
  }
  const mx = sx / cnt, my = sy / cnt, mz = sz / cnt, cxx = sxx / cnt - mx * mx, cyy = syy / cnt - my * my, cxy = sxy / cnt - mx * my, cxz = sxz / cnt - mx * mz, cyz = syz / cnt - my * mz;
  const det = cxx * cyy - cxy * cxy, b = (cxz * cyy - cyz * cxy) / det, d = (cyz * cxx - cxz * cxy) / det;
  const planeAz = (Math.atan2(-b, -d) * 180 / Math.PI + 360) % 360, planeGrad = Math.hypot(b, d);
  // runoff path: steepest descent until a stream, a hollow or the edge of the 2.4 km window
  const segs = []; (T.rivers || []).forEach(r => { for(let k = 1; k < r.c.length; k++) segs.push([r.c[k - 1], r.c[k], r]); });
  const nearRiver = (E, N) => { let best = 1e9, who = null; for(const [a, b2, r] of segs){ const vx = b2[0] - a[0], vy = b2[1] - a[1], L2 = vx * vx + vy * vy || 1; let t = ((E - a[0]) * vx + (N - a[1]) * vy) / L2; t = Math.max(0, Math.min(1, t)); const dd = Math.hypot(E - a[0] - t * vx, N - a[1] - t * vy); if(dd < best){ best = dd; who = r; } } return [best, who]; };
  let i = c, j = c, len = 0, stop = "hollow", stream = null; const path = [[T.E, T.N]], seen = new Set([j * n + i]);
  for(let s = 0; s < 300; s++){
    const [dr, who] = segs.length ? nearRiver(x0 + i * step, y0 + j * step) : [1e9, null];
    if(dr < 35 && s > 0){ stop = "stream"; stream = who; break; }
    let bi = -1, bj = -1, bs = 0;
    for(let dj = -1; dj <= 1; dj++) for(let di = -1; di <= 1; di++){
      if(!di && !dj) continue; const a = i + di, b2 = j + dj; if(a < 0 || b2 < 0 || a >= n || b2 >= n) continue;
      const sdrop = (z(i, j) - z(a, b2)) / (step * Math.hypot(di, dj)); if(sdrop > bs && !seen.has(b2 * n + a)){ bs = sdrop; bi = a; bj = b2; }
    }
    if(bi < 0){ stop = "hollow"; break; }
    len += step * Math.hypot(bi - i, bj - j); i = bi; j = bj; seen.add(j * n + i); path.push([x0 + i * step, y0 + j * step]);
    if(i === 0 || j === 0 || i === n - 1 || j === n - 1){ stop = "edge"; break; }
  }
  return {...T, slope, aspect, planeAz, planeGrad, path, pathLen:len, stop, stream, riversOk:T.rivers != null};
}
function gwDirection(){
  if(INP.gwDir !== "" && INP.gwDir != null && isFinite(INP.gwDir)) return {az:((Number(INP.gwDir) % 360) + 360) % 360, src:"user"};
  if(SP.terrain) return {az:SP.terrain.planeAz, src:"terrain", flat:SP.terrain.planeGrad < 0.005};
  return null;
}
function spreadLimit(m){ return INP.mapLim === "altl" ? {v:LIM.altl1[m], name:"AltlV concentration value"} : {v:LIM.tbdv[m], name:"drinking-water limit (TBDV)"}; }
// error function (Abramowitz & Stegun 7.1.26) for the Domenico plume
function erf(x){ const s = x < 0 ? -1 : 1; x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); }
// Domenico (1987) continuous plane source, no decay, retarded velocity; x along flow from the source plane, y across.
// Dispersivity from plume length (Xu & Eckstein 1995, as in US EPA BIOSCREEN): ax = 0.83 (log10 L)^2.414, ay = ax/10, az = ax/100
function framePrep(P, t){
  return P.srcs.filter(s => s.C0 > 0 && t - s.t0 > 0).map(s => ({C0:s.C0, vt:P.vr * (t - s.t0), Y:P.Y, Z:P.Z, under:P.under}));
}
// dispersivity grows with distance from the source (Xu & Eckstein 1995 relation, as used in US EPA BIOSCREEN)
const axAt = x => 0.83 * Math.pow(Math.log10(Math.max(10, x)), 2.414);
function cAt(x, y, Q, ax){
  let c = 0;
  for(const q of Q){
    if(x <= 0){ if(q.under && x > -q.Y && Math.abs(y) <= q.Y / 2) c += q.C0; continue; }
    const a = 1 - erf((x - q.vt) / (2 * Math.sqrt(ax * q.vt) + 1e-9)); if(a < 1e-9) continue;
    const sy = 2 * Math.sqrt(ax / 10 * x);
    c += q.C0 / 4 * a * (erf((y + q.Y / 2) / sy) - erf((y - q.Y / 2) / sy)) * erf(q.Z / (2 * Math.sqrt(ax / 100 * x)));
  }
  return c;
}
function plumeParams(I, m, o, u){
  const porous = I.aq === "porous", R = porous ? 1 + 1.8 * o.kdAq / I.ne : 1, vr = o.qAq / I.ne / R;
  const bg = I.bgGw[m] * u.bg;
  if(I.medium === "gw") return {vr, R, bg, Y:I.gwWidth, Z:o.b, under:false, srcs:[{C0:o.cAdd, t0:0}]};
  const air = I.medium === "air", Y = air ? Math.sqrt(I.footprint * 1e6) : Math.sqrt(I.area);
  const f = fastOf(I);
  const srcs = [{C0:o.cwAdd / o.D.daf * f, t0:0}, {C0:o.vz.cwt / o.D.daf * (1 - f), t0:o.tArr}];
  if(o.coll && o.coll.cWt > 0) srcs.push({C0:o.coll.cWt / o.D.daf, t0:o.coll.tC});   // colloid-bound metal, unretarded
  return {vr, R, bg, Y, Z:o.D.d, under:true, srcs};
}
function spreadSetup(){
  const I = INP, m = S.metal, R = RES; if(!R) return null;
  const key = R; if(SP.cache && SP.cache.key === key) return SP.cache;
  const dir = gwDirection(), src = srcOf();
  const cache = {key, dir, src, frames:{}, ok:false, why:""};
  SP.cache = cache;
  if(riverLike(I)){ cache.why = "river"; return cache; }
  if(I.aq === "karst"){ cache.why = "karst"; return cache; }
  if(!dir){ cache.why = "nodir"; return cache; }
  const oC = core(I, m, ONES), PC = plumeParams(I, m, oC, ONES);
  const runs = R.MC.slice(0, 100).map(x => plumeParams(I, m, x, x.u));
  const vr90 = runs.map(p => p.vr).sort((a, b) => a - b)[Math.floor(runs.length * 0.9)] || PC.vr;
  const th = dir.az * Math.PI / 180, fE = Math.sin(th), fN = Math.cos(th), lE = -fN, lN = fE;
  const world = (x, y) => [src.E + x * fE + y * lE, src.N + x * fN + y * lN];
  const soilX = I.medium === "gw" ? 0 : PC.Y / 2;                     // the source plane sits at the down-gradient edge of the source area
  Object.assign(cache, {ok:true, oC, PC, runs, vr90, world, soilX, Y:PC.Y});
  return cache;
}
function spreadFrame(c, t){
  if(c.frames[t]) return c.frames[t];
  const m = S.metal, lim = spreadLimit(m).v, soilX = c.soilX, Y = c.Y, nx = 96, ny = 48;
  const bgOver = c.PC.bg >= lim, thr = P => bgOver ? 0.1 * lim : lim - P.bg;   // if background alone breaks the limit, map where the release adds 10% of it
  const QC = framePrep(c.PC, t), tC = thr(c.PC), QR = c.runs.map(P => [framePrep(P, t), thr(P)]);
  // size the grid to where runs can exceed by this year: scan the centre line of every run
  const runLen = (Q, th) => { if(!Q.length) return 0; const reach = Math.max(...Q.map(q => q.vt)) * 1.5 + Y, top = Math.log10(Math.max(reach, 2)); let last = 0;
    for(let k = 0; k <= 90; k++){ const x = Math.pow(10, k / 90 * top); if(cAt(x, 0, Q, axAt(x)) > th) last = x; } return last; };
  const lens = QR.map(([Q, th]) => runLen(Q, th)).sort((a, b) => a - b), p90 = lens[Math.floor(lens.length * 0.9)], lc = runLen(QC, tC);
  const L = Math.min(15000, Math.max(3 * Y, 60, 1.3 * Math.max(p90, lc) + 0.5 * Y));
  const Wh = Math.min(6000, Y / 2 + 4 * Math.sqrt(axAt(L) / 10 * L) + 0.25 * Y + 5);
  const xs = c.soilX > 0 ? Math.max(Y, 20) : Math.min(Y, 0.05 * L), x0 = -xs, dx = (L + xs) / nx, dy = 2 * Wh / ny;
  const nodes = []; for(let jj = 0; jj <= ny; jj++){ const row = []; for(let ii = 0; ii <= nx; ii++){ const [E, N] = c.world(x0 + ii * dx, -Wh + jj * dy); row.push(toLL(E, N)); } nodes.push(row); }
  const best = new Uint8Array(nx * ny), pex = new Float32Array(nx * ny);
  for(let ii = 0; ii < nx; ii++){
    const x = x0 + (ii + 0.5) * dx - soilX, ax = axAt(x);
    for(let jj = 0; jj < ny; jj++){
      const y = -Wh + (jj + 0.5) * dy, k = jj * nx + ii;
      if(QC.length && cAt(x, y, QC, ax) > tC) best[k] = 1;
      let e = 0; for(const [Q, th] of QR) if(Q.length && cAt(x, y, Q, ax) > th) e++;
      pex[k] = e / QR.length;
    }
  }
  const zone = mask => { let n = 0, xmax = -1e9, ymin = 1e9, ymax = -1e9; for(let jj = 0; jj < ny; jj++) for(let ii = 0; ii < nx; ii++) if(mask(jj * nx + ii)){ n++; xmax = Math.max(xmax, x0 + (ii + 1) * dx); ymin = Math.min(ymin, -Wh + jj * dy); ymax = Math.max(ymax, -Wh + (jj + 1) * dy); } return n ? {area:n * dx * dy, len:Math.max(0, xmax), wid:ymax - ymin} : null; };
  const f = {t, best, pex, lim, bgOver, nx, ny, x0, dx, dy, Wh, L, nodes, zB:zone(k => best[k]), zP:zone(k => pex[k] >= 0.1)};
  c.frames[t] = f; return f;
}
function cssVar(n){ return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || "#888"; }
// geodienste.ch fair use: at most 10 WMS requests a minute, each image at most 360,000 pixels.
// So the cantonal layer is one image per map view, requested after panning stops and only while it is switched on.
const CW = {on:false, img:null, timer:0, times:[], seq:0, attr:'Groundwater protection: cantons via <a href="https://www.geodienste.ch" target="_blank" rel="noopener">geodienste.ch</a>'};
const CW_URL = "https://geodienste.ch/db/planerischer_gewaesserschutz_v1_2_0/deu", CW_MAXPX = 360000, CW_PER_MIN = 9;
// Both geodienste.ch layers share one request log, so together they stay under the fair-use limit.
// The sewer network comes from the national utility cadastre (Leitungskataster), medium wastewater; cantons decide
// what is public, and pipes appear only at about 1:25,000 or closer (map zoom 15).
const WMS_DEF = {
  cant:{url:CW_URL, layers:"gewaesserschutzbereiche,grundwasserschutzareale,grundwasserschutzzonen", opacity:0.45, z:350, attr:CW.attr},
  sewer:{url:"https://wfs.geodienste.ch/leitungskataster_v2_0_0/deu", layers:"abwasser", opacity:0.95, z:352, minZoom:15,
    attr:'Sewer network: cantons and utilities via <a href="https://www.geodienste.ch/services/leitungskataster" target="_blank" rel="noopener">geodienste.ch</a>'}
};
const WMS_ST = {cant:CW, sewer:{on:false, img:null, timer:0, seq:0}};
function wmsOv(key, on){
  const st = WMS_ST[key], d = WMS_DEF[key];
  st.on = on; clearTimeout(st.timer);
  if(on){ SP.map.attributionControl.addAttribution(d.attr); wmsSchedule(key, 0); }
  else { SP.map.attributionControl.removeAttribution(d.attr); if(st.img){ SP.map.removeLayer(st.img); st.img = null; } st.seq++; }
  wmsHint();
}
const cantWms = on => wmsOv("cant", on);
function wmsSchedule(key, delay){
  const st = WMS_ST[key]; clearTimeout(st.timer);
  const now = Date.now(); CW.times = CW.times.filter(t => now - t < 60000);
  const wait = CW.times.length >= CW_PER_MIN ? 60000 - (now - CW.times[0]) + 50 : 0;     // stay under the per-minute limit
  st.timer = setTimeout(() => wmsLoad(key), Math.max(delay == null ? 600 : delay, wait));
}
function wmsHint(){
  const el = document.getElementById("sewerHint"); if(!el || !SP.map) return;
  el.hidden = !(WMS_ST.sewer.on && SP.map.getZoom() < WMS_DEF.sewer.minZoom);
}
function wmsLoad(key){
  const st = WMS_ST[key], d = WMS_DEF[key];
  if(!st.on || !SP.map) return;
  if(d.minZoom && SP.map.getZoom() < d.minZoom){ if(st.img){ SP.map.removeLayer(st.img); st.img = null; } wmsHint(); return; }
  const LF = window.L, b = SP.map.getBounds(), sz = SP.map.getSize();
  const k = Math.min(1, Math.sqrt(CW_MAXPX / Math.max(1, sz.x * sz.y))), w = Math.max(1, Math.floor(sz.x * k)), h = Math.max(1, Math.floor(sz.y * k));
  const sw = LF.CRS.EPSG3857.project(b.getSouthWest()), ne = LF.CRS.EPSG3857.project(b.getNorthEast());
  const url = `${d.url}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=${d.layers}&STYLES=&CRS=EPSG:3857&BBOX=${sw.x.toFixed(1)},${sw.y.toFixed(1)},${ne.x.toFixed(1)},${ne.y.toFixed(1)}&WIDTH=${w}&HEIGHT=${h}&FORMAT=image/png&TRANSPARENT=true`;
  const seq = ++st.seq; CW.times.push(Date.now());
  const pane = key + "Pane";
  if(!SP.map.getPane(pane)){ const pn = SP.map.createPane(pane); pn.style.zIndex = d.z; pn.style.pointerEvents = "none"; }   // under the plume and markers
  const img = LF.imageOverlay(url, b, {opacity:d.opacity, interactive:false, pane});
  img.once("load", () => { if(seq !== st.seq || !st.on){ SP.map.removeLayer(img); return; } if(st.img) SP.map.removeLayer(st.img); st.img = img; });
  img.once("error", () => { if(seq === st.seq) SP.map.removeLayer(img); });
  img.addTo(SP.map); wmsHint();
}
function initSpreadMap(){
  if(SP.map || typeof window.L === "undefined" || !document.getElementById("spMap2")) return;
  const LF = window.L;
  SP.map = LF.map("spMap2", {minZoom:8, maxZoom:18, maxBounds:[[45.4, 5.4], [48.2, 11.0]], maxBoundsViscosity:0.8, preferCanvas:true, zoomSnap:0.5}).setView([46.82, 8.23], 8);
  SP.canvas = LF.canvas({padding:0.3});
  addBaseLayers(LF, SP.map, 19);
  SP.ov.cant = null;   // cantonal protection zones: one image per map view, see cantWms()
  SP.ov.hk100 = LF.tileLayer("https://wmts.geo.admin.ch/1.0.0/ch.bafu.hydrogeologische-karte_100/default/current/3857/{z}/{x}/{y}.png", {maxZoom:19, opacity:0.75, attribution:"Hydrogeological map 1:100,000 © FOEN"});
  SP.ov.ara = LF.tileLayer("https://wmts.geo.admin.ch/1.0.0/ch.bafu.gewaesserschutz-klaeranlagen_anteilq347/default/current/3857/{z}/{x}/{y}.png", {maxZoom:19, attribution:"Wastewater treatment plants © FOEN"});
  SP.ov.tracer = LF.tileLayer("https://wmts.geo.admin.ch/1.0.0/ch.bafu.hydrogeologie-markierversuche/default/current/3857/{z}/{x}/{y}.png", {maxZoom:19, attribution:"Tracer tests © FOEN"});
  SP.draw = LF.layerGroup().addTo(SP.map);
  SP.map.on("click", e => {
    if(!SP.mode) return;
    const p = wgsToLv95(e.latlng.lat, e.latlng.lng), s = srcOf();
    if(SP.mode === "sam"){ samAddAt(p.E, p.N); return; }      // 0.26.0: stays on, so several points can be placed
    if(SP.mode === "dir"){ const az = (Math.atan2(p.E - s.E, p.N - s.N) * 180 / Math.PI + 360) % 360; INP.gwDir = Math.round(az); }
    else if(SP.mode === "src"){ INP.srcE = Math.round(p.E); INP.srcN = Math.round(p.N); SP.fitKey = ""; }
    SP.mode = ""; $("#spMap2").classList.remove("picking"); renderForm(); refreshAll(); saveAdv();
  });
  document.querySelectorAll("#spLayers input[data-ov]").forEach(cb => cb.addEventListener("change", () => {
    const leg = document.getElementById("leg-" + cb.dataset.ov); if(leg) leg.hidden = !cb.checked;
    if(WMS_DEF[cb.dataset.ov]){ wmsOv(cb.dataset.ov, cb.checked); return; }
    const l = SP.ov[cb.dataset.ov]; if(l){ if(cb.checked) l.addTo(SP.map); else SP.map.removeLayer(l); }
  }));
  SP.map.on("moveend", () => { Object.keys(WMS_ST).forEach(k => { if(WMS_ST[k].on) wmsSchedule(k); }); wmsHint(); });
  $("#spTerrDir").addEventListener("change", () => drawSpread());
  $("#spT").addEventListener("input", e => { SP.frame = Number(e.target.value); drawSpread(); });
  $("#spPlay").addEventListener("click", () => setSpreadPlay(!SP.playing));
  $("#spLim").addEventListener("change", e => { INP.mapLim = e.target.value; SP.cache = null; drawSpread(); saveAdv(); });
  $("#spDir").addEventListener("click", e => {
    const b = e.target.closest("button[data-act]"); if(!b) return;
    const a = b.dataset.act;
    if(a === "dir" || a === "src"){ SP.mode = SP.mode === a ? "" : a; $("#spMap2").classList.toggle("picking", !!SP.mode); renderSpreadStatus();
      if(SP.mode){ const r = $("#spMap2").getBoundingClientRect(); if(r.top < 0 || r.bottom > window.innerHeight) $("#spMap2").scrollIntoView({block:"nearest", behavior:reduceMotion ? "auto" : "smooth"}); }
      return; }
    // 0.25.1: after moving the source, read the site data there as well, so soil, climate and background match the new place
    if(a === "fill"){ const s = srcOf(); b.disabled = true; pickLv95(s.E, s.N).then(() => { if(SITE && SITE.inside){ applySite(); SP.fitKey = ""; } else { b.disabled = false; renderSpreadStatus(); } }); return; }
    if(a === "clear"){ INP.gwDir = ""; renderForm(); refreshAll(); saveAdv(); }
    if(a === "home"){ INP.srcE = ""; INP.srcN = ""; SP.fitKey = ""; renderForm(); refreshAll(); saveAdv(); }
  });
}
/* Support layers drawer: opens to the left over the map when the button beside the map is clicked */
(function(){
  const dr = $("#spDrawer"), btn = $("#spLayersBtn"); if(!dr || !btn) return;
  const set = open => {
    dr.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open));
    if(open){ const f = dr.querySelector("input"); if(f) f.focus({preventScroll:true}); if(window.innerWidth <= 860) dr.scrollIntoView({block:"nearest", behavior:reduceMotion ? "auto" : "smooth"}); }
  };
  btn.addEventListener("click", () => set(!dr.classList.contains("open")));
  $("#spDrawerX").addEventListener("click", () => { set(false); btn.focus(); });
  dr.addEventListener("keydown", e => { if(e.key === "Escape"){ set(false); btn.focus(); } });
  const count = () => { const n = [...dr.querySelectorAll("input[data-ov]")].filter(x => x.checked).length; $("#spLayersCnt").textContent = n ? `${n} on` : ""; };
  dr.addEventListener("change", count); count();
})();
function setSpreadPlay(on){
  SP.playing = on; clearInterval(SP.timer);
  $("#spPlay").innerHTML = on ? "❚❚ Pause" : "▶ Play"; $("#spPlay").setAttribute("aria-pressed", String(on));
  if(on){ if(SP.frame >= FRAMES.length - 1) SP.frame = -1; SP.timer = setInterval(() => { SP.frame++; if(SP.frame >= FRAMES.length){ SP.frame = FRAMES.length - 1; setSpreadPlay(false); return; } $("#spT").value = SP.frame; drawSpread(); }, reduceMotion ? 1600 : 1000); SP.frame++; if(SP.frame < FRAMES.length){ $("#spT").value = SP.frame; drawSpread(); } }
}
function renderSpreadStatus(){
  const el = $("#spDir"); if(!el || !INP) return;
  const s = srcOf(), d = gwDirection(), T = SP.terrain, picking = SP.mode;
  const srcTxt = `<b>Source:</b> ${esc(s.label)}, E ${Math.round(s.E).toLocaleString("de-CH")}, N ${Math.round(s.N).toLocaleString("de-CH")}`;
  let dirTxt;
  if(d && d.src === "user") dirTxt = `<span class="pill ok">Set by you</span> Groundwater flows towards <b>${Math.round(d.az)}° (${compass(d.az)})</b>.`;
  else if(d) dirTxt = `<span class="pill check">Not set</span> Using the terrain direction <b>${Math.round(d.az)}° (${compass(d.az)})</b> as a stand-in${d.flat ? ", but the terrain is nearly flat here, so it says little" : ""}. Set the real direction from the cantonal groundwater map or your wells.`;
  else dirTxt = `<span class="pill check">Not set</span> Set the groundwater direction to draw the spread: click <b>Set direction</b>, then click a point downstream of the source.`;
  const terr = T ? `<b>Terrain:</b> slope ${fmt(T.slope)}% at the source (${s.def ? "not applied to erosion at the preset's illustrative place; move the source to your site" : INP.slopeSrc === "terrain" ? "used to scale erosion" : `your slope of ${fmt(INP.slope)}% is used instead`}). ${T.stop === "stream" ? `Runoff reaches ${T.stream && T.stream.name ? esc(T.stream.name) : "a stream"} after about ${fmt(Math.round(T.pathLen / 10) * 10)} m.` : T.stop === "edge" ? `Runoff runs more than ${fmt(Math.round(T.pathLen / 10) * 10)} m downhill, beyond the 2.4 km terrain window.` : `Runoff collects in a hollow after about ${fmt(Math.round(T.pathLen / 10) * 10)} m${T.riversOk ? "" : " (stream data unavailable)"}.`}` : (SP.tMsg ? esc(SP.tMsg) : "");
  // do the inputs describe the place of the source? (a site filled from the map within 500 m)
  const fm = String(INP.siteName || "").match(/^E (\d+), N (\d+)$/), far = num(INP.srcE) && (INP.preset !== "custom" ? true : fm ? Math.hypot(Number(fm[1]) - s.E, Number(fm[2]) - s.N) > 500 : false);
  const fillTxt = far ? `<p class="mini"><span class="pill check">Check</span> The soil, climate and background inputs still come from ${INP.preset === "custom" ? `the site at E ${Number(fm[1]).toLocaleString("de-CH")}, N ${Number(fm[2]).toLocaleString("de-CH")}` : `the ${esc(PRESETS[INP.preset] ? PRESETS[INP.preset].label : "preset")} preset`}. <button class="btn ghost sm" data-act="fill">Fill inputs from the source's place</button></p>` : "";
  el.innerHTML = `<p>${srcTxt}. <button class="btn ghost sm" data-act="src" aria-pressed="${picking === "src"}">${picking === "src" ? "Click the map…" : "Move source"}</button>${num(INP.srcE) ? ` <button class="btn ghost sm" data-act="home">Use preset place</button>` : ""}</p>${fillTxt}
    <p>${dirTxt} <button class="btn sm" data-act="dir" aria-pressed="${picking === "dir"}">${picking === "dir" ? "Click a point downstream…" : (d && d.src === "user" ? "Change direction" : "Set direction")}</button>${d && d.src === "user" ? ` <button class="btn ghost sm" data-act="clear">Clear</button>` : ""}</p>
    ${terr ? `<p class="mini">${terr}</p>` : ""}`;
  const a = $("#spGeoLink"); if(a) a.href = `https://map.geo.admin.ch/?lang=en&E=${Math.round(s.E)}&N=${Math.round(s.N)}&zoom=9&layers=ch.bafu.hydrogeologische-karte_100,ch.swisstopo.geologie-hydrogeologische_karte-grundwasservorkommen,ch.bafu.hydrogeologie-markierversuche,ch.bafu.gewaesserschutz-klaeranlagen_anteilq347`;
  const pk = $("#samPick"); if(pk && (pk.getAttribute("aria-pressed") === "true") !== (SP.mode === "sam")){ pk.setAttribute("aria-pressed", String(SP.mode === "sam")); pk.textContent = SP.mode === "sam" ? "Done adding points" : "Add points on the map"; }
}
function renderSpread(){
  if(!S.adv || !RES || !$("#spread")) return;
  if(SP.frame == null){ const k = FRAMES.indexOf(INP.budT); SP.frame = k >= 0 ? k : 2; }
  $("#spT").max = FRAMES.length - 1; $("#spT").value = SP.frame; $("#spLim").value = INP.mapLim || "tbdv";
  const s = srcOf();
  if(typeof window.L === "undefined"){ $("#spAct").innerHTML = "<li>The map library could not load. Open the site through a web server.</li>"; return; }
  initSpreadMap();
  loadTerrain(s.E, s.N);
  SP.cache = null;
  drawSpread();
}
/* deposition field around a stack: topsoil above the soil standard, by year, shaped by the wind */
const DEP_NA = 36;
function depRing(sh, j, forest){
  const a = AIR_R[j - 1], b = AIR_R[j], rm = a > 0 ? Math.sqrt(a * b) : b / 2, d = sh.prof.sits.map(() => 0);
  sh.prof.forEach(p => { const vmix = (1 - sh.ls.fF) * p.c.vd + sh.ls.fF * p.c.vdF, ratio = vmix > 0 ? (forest ? p.c.vdF : p.c.vd) / vmix : 0;
    p.S.forEach((st, i) => { d[i] += st.f * p.w * (st.dry[j] * ratio + st.wet[j]) / (rm * (b - a)); }); });
  return d;     // per situation: fraction of the release per m² (per year if continuous) per radian of wind-direction density
}
// weights that turn depRing into deposition per m²: open land, sector az; valley, strip dir (0 up, 1 down) at ring j
const depW = (I, sh, az) => sh.prof.sits.map(st => st.dir ? secDens(st.dir, az) : windDens(I, az));
const depWV = (sh, dir, j) => { const vl = sh.prof.vl, a = AIR_R[j - 1], b = AIR_R[j], rm = a > 0 ? Math.sqrt(a * b) : b / 2; return sh.prof.sits.map(st => (dir ? 1 - st.up : st.up) * rm / valleyW(vl, rm)); };
// 0.26.0: the deposition field for given inputs and uncertainty runs, so the sampling plan and the source search can use it outside the page
function depBuild(I, m, MC){
  // the lowest Swiss soil value for this land use: VBBo guide value, else trigger value, else AltlV remediation value
  const g = LIM.guide[m], tr = trigOf(m, I.land), rv = m === "Cr" ? null : I.land === "garden" ? LIM.remGarden[m] : I.land === "agri" ? LIM.remAgri[m] : null;
  const lim = g || tr || rv || null, limName = g ? "VBBo guide value" : tr ? "VBBo trigger value" : rv ? "AltlV remediation value" : "", forest = I.land === "forest";
  const o = core(I, m, ONES), runs = MC.slice(0, 100);
  const re = snowReemOf(I, m), snowF = o => { const sn = o.air.sn; return sn.perennial ? 0 : 1 - sn.f * (re + (1 - re) * num(I.snowRun) / 100); };
  // per ring and situation: d, what stays in the topsoil; dO, what a deposition gauge in the open collects (no snow loss, open-land deposition)
  const prep = x => { const sf = snowF(x), sc = x.airScale, d = [null], dO = [null];
    for(let j = 1; j < AIR_R.length; j++){ const raw = depRing(x.air, j, forest); d.push(raw.map(v => v * sc * sf)); dO.push((forest ? depRing(x.air, j, false) : raw).map(v => v * sc)); }
    return {x, d, dO, bg:I.bg[m] * (x.u ? x.u.bg : 1)}; };
  const C = prep(o), Rr = runs.map(prep), Ms = I.depthMix / 100 * I.rhob * 1000;
  // topsoil added by the release (mg/kg) in ring j with direction weights wt, t years after the release started
  const add = (P, j, wt, t) => {
    let dj = 0; const dd = P.d[j]; for(let i = 0; i < wt.length; i++) dj += wt[i] * dd[i];
    const k = P.x.k, J = I.amount * 1e6 * dj, D = I.duration;
    const Sm = isPulse(I) ? J * Math.exp(-k * t) : (k > 0 ? J / k * (1 - Math.exp(-k * Math.min(t, D))) * Math.exp(-k * Math.max(0, t - D)) : J * Math.min(t, D));
    return Sm / Ms;
  };
  const conc = (P, j, wt, t) => P.bg + add(P, j, wt, t);
  return {I, m, lim, limName, C, Rr, add, conc, frames:{}, sh:o.air, vl:o.air.prof.vl};
}
function depSetup(){
  const R = RES;
  if(!R || INP.medium !== "air") return null;
  if(SP.dep && SP.dep.key === R) return SP.dep;
  SP.dep = Object.assign(depBuild(INP, S.metal, R.MC), {key:R});
  return SP.dep;
}
// K: the runs updated with measured samples (0.26.0); without it, the model alone
function depFrame(t, K){
  const D = depSetup(); if(!D) return null;
  if(!D.lim) return {t, cells:[], rB:0, rP:0, lim:null};
  const store = K ? K.frames : D.frames;
  if(store[t]) return store[t];
  const I = INP, vl = D.vl, NA = vl ? 2 : DEP_NA, az = k => vl ? (k ? (vl.az + 180) % 360 : vl.az) : (k + 0.5) * 360 / DEP_NA;
  const wts = vl ? null : Array.from({length:DEP_NA}, (_, k) => depW(I, D.sh, az(k)));
  const j0 = AIR_R.findIndex(r => r >= 20), cells = [], s = K ? K.src : null, nR = D.Rr.length;
  let rB = 0, rP = 0, dirB = null, best = 0;
  for(let j = Math.max(1, j0); j < AIR_R.length; j++){
    let any = false; const rm = Math.sqrt(Math.max(AIR_R[j - 1], 1) * AIR_R[j]);
    for(let k = 0; k < NA; k++){
      const wt = vl ? depWV(D.sh, k, j) : wts[k];
      let cb, pe = 0;
      if(K){
        const a = az(k) * Math.PI / 180, ef = K.ef(s.E + rm * Math.sin(a), s.N + rm * Math.cos(a));
        cb = K.bC + K.cC * ef * D.add(D.C, j, wt, t);
        for(let i = 0; i < nR; i++) if(K.b[i] + K.c[i] * ef * D.add(D.Rr[i], j, wt, t) > D.lim) pe += K.w[i];
      } else {
        cb = D.conc(D.C, j, wt, t);
        let e = 0; for(const P of D.Rr) if(D.conc(P, j, wt, t) > D.lim) e++;
        pe = e / nR;
      }
      const b = cb > D.lim;
      if(b || pe >= 0.1){ cells.push({j, k, b}); any = true; if(b){ rB = Math.max(rB, AIR_R[j]); if(cb > best){ best = cb; dirB = az(k); } } else rP = Math.max(rP, AIR_R[j]); }
    }
    if(!any && AIR_R[j] > 3 * Math.max(rB, rP, 200)) break;
  }
  const f = {t, cells, rB, rP: Math.max(rP, rB), dirB, lim:D.lim, limName:D.limName, vl};
  store[t] = f; return f;
}

/* ================= SAMPLING PLAN AND SOURCE SEARCH (0.26.0, releases to air) =================
   Points carry coordinates; results enter per metal (topsoil mg/kg or deposition gauge µg/(m²·d)).
   Update: each uncertainty run gets the release scale that fits the results best (log10 misfit), and a weight
   exp(−SSE/2σ²); what the runs still miss near the samples is spread around them (residual field).
   Next points: where the updated runs disagree most whether the Swiss value is exceeded.
   Source search: every place on a grid around the samples is tried as the source; each gets its best release
   and a probability from its misfit. */
// SAM_RMIN: no planned point closer than 50 m to the stack (usually the plant's own grounds; the near field is the least certain part of the model)
// SAM_RREF: the reference point stays within 5 km, where the soil is still comparable
const SAM_SIG = 0.3, SAM_LAM = 200, SAM_K0 = 0.5, SAM_ESS = 10, SAM_C = [-3, 3], SAM_CS = [-4, 4], SAM_NG = 41, SAM_RMIN = 50, SAM_RREF = 5000, SAM_RMAX = 20000;
const SAM_KIND = {ref:"Reference", peak:"Peak", edge:"Zone edge", grad:"Fall-off", side:"Side", more:"More", next:"Next", src:"Source check", user:"Yours"};
const SAM_UNIT = {soil:"mg/kg", dep:"µg/(m²·d)"};
const samMed = a => { if(!a.length) return null; const s = a.slice().sort((x, y) => x - y), h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; };
const samWq = (v, w, q) => { const o = Array.from(v, (x, i) => [x, w[i]]).sort((a, b) => a[0] - b[0]); let c = 0; for(const [x, wi] of o){ c += wi; if(c >= q - 1e-12) return x; } return o.length ? o[o.length - 1][0] : NaN; };
// ring of a distance: AIR_R is log-spaced from 5 m to R_FAR
function ringOf(r){
  const n = AIR_R.length; if(!(r >= AIR_R[1])) return 1;
  let j = Math.min(n - 1, Math.floor((n - 2) * Math.log(r / AIR_R[1]) / Math.log(R_FAR / AIR_R[1])) + 2);
  while(j > 1 && r < AIR_R[j - 1]) j--; while(j < n - 1 && r >= AIR_R[j]) j++;
  return j;
}
// years of release before sampling: your value, else the duration (continuous) or 1 year (single event)
const samYear = I => { const t = num(I.sampT); return t > 0 ? t : isPulse(I) ? 1 : Math.max(1, num(I.duration) || 1); };
const samBgDep = (I, m) => { const d = bgAirOf(I, m).dep; return d ? d.v : 0; };
const samLim = (D, m, med) => med === "dep" ? (LIM.lrvDep[m] ? {v:LIM.lrvDep[m], name:"LRV deposition limit"} : null) : D.lim ? {v:D.lim, name:D.limName} : null;
// minimum distance between two sampling points: 30 m, or 30% of the distance of the nearer one from the source
const samGap = (a, b, src) => Math.max(30, 0.3 * Math.min(Math.hypot(a.E - src.E, a.N - src.N), Math.hypot(b.E - src.E, b.N - src.N)));
const samFree = (c, list, src) => list.every(q => Math.hypot(c.E - q.E, c.N - q.N) >= samGap(c, q, src));
// where a point lies from the source: ring, bearing and the direction weights (valley: inside the band only)
function samGeo(D, I, pt, src){
  const dx = pt.E - src.E, dy = pt.N - src.N, r = Math.hypot(dx, dy);
  if(!(r < R_FAR)) return null;
  const j = ringOf(r), vl = D.vl, az = (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360;
  if(!vl) return {j, r, az, wt:depW(I, D.sh, az)};
  const a = (az - vl.az) * Math.PI / 180;
  if(Math.abs(r * Math.sin(a)) > valleyW(vl, Math.max(r, 1)) / 2) return {j, r, az, wt:null};
  return {j, r, az, wt:depWV(D.sh, Math.cos(a) >= 0 ? 0 : 1, j)};
}
// added by the input release at a point, for one run: topsoil (mg/kg) at year t, or what a gauge collects (µg/(m²·d))
function samAdd(D, P, g, med, t){
  if(!g || !g.wt) return 0;
  if(med === "dep"){ let s = 0; const dd = P.dO[g.j], wt = g.wt; for(let i = 0; i < wt.length; i++) s += wt[i] * dd[i]; return D.I.amount * 1e9 / 365 * s; }
  return D.add(P, g.j, g.wt, t);
}
// release scale c that fits y ≈ b + c·a best in log10 (coarse scan, then golden section)
function samFit(y, b, a, rng){
  const n = y.length, ly = y.map(v => Math.log10(v)), [lo, hi] = rng || SAM_C;
  const f = u => { const c = Math.pow(10, u); let s = 0; for(let i = 0; i < n; i++){ const p = b[i] + c * a[i], e = ly[i] - Math.log10(p > 1e-12 ? p : 1e-12); s += e * e; } return s; };
  if(!a.some(v => v > 0)) return {c:1, sse:f(0), flat:true};
  const N = 24, h = (hi - lo) / N; let bu = lo, bs = Infinity;
  for(let k = 0; k <= N; k++){ const u = lo + k * h, s = f(u); if(s < bs){ bs = s; bu = u; } }
  let A = Math.max(lo, bu - h), B = Math.min(hi, bu + h); const g = (Math.sqrt(5) - 1) / 2;
  let x1 = B - g * (B - A), x2 = A + g * (B - A), f1 = f(x1), f2 = f(x2);
  for(let k = 0; k < 40; k++){ if(f1 < f2){ B = x2; x2 = x1; f2 = f1; x1 = B - g * (B - A); f1 = f(x1); } else { A = x1; x1 = x2; f1 = f2; x2 = A + g * (B - A); f2 = f(x2); } }
  const u = (A + B) / 2, s = f(u);
  return s <= bs ? {c:Math.pow(10, u), sse:s, edge:u <= lo + 0.01 || u >= hi - 0.01} : {c:Math.pow(10, bu), sse:bs, edge:bu <= lo || bu >= hi};
}
// a result for the metal: the value, below detection (then half the detection limit is used), or null
function samVal(s, m){
  const v = s.vals && s.vals[m]; if(!(typeof v === "number" && isFinite(v) && v > 0)) return null;
  const nd = !!(s.nd && s.nd[m]); return {v, nd, y:nd ? v / 2 : v};
}
function samPts(D, I, m, samples, src){
  const pulse = isPulse(I), out = [];
  (samples || []).forEach((s, idx) => { const v = samVal(s, m); if(!v || (s.med === "dep" && pulse)) return; out.push(Object.assign({s, idx, med:s.med === "dep" ? "dep" : "soil", g:src ? samGeo(D, I, s, src) : null}, v)); });
  return out;
}
// backgrounds: the median of measured reference points, else your inputs (topsoil) and the background deposition
function samBg(I, m, pts){
  const ref = md => samMed(pts.filter(p => p.med === md && p.s.kind === "ref").map(p => p.y));
  return {soil:ref("soil"), dep:ref("dep"), depIn:samBgDep(I, m)};
}
// update the runs with the measured results (null if there are none for this metal)
function samCond(D, I, m, samples, src){
  const T = samYear(I), pts = samPts(D, I, m, samples, src);
  if(!pts.length) return null;
  const bg = samBg(I, m, pts), bD = bg.dep != null ? bg.dep : bg.depIn;
  const bOf = (P, md) => md === "dep" ? bD : bg.soil != null ? bg.soil : P.bg;
  const y = pts.map(p => p.y);
  const fitRun = P => { const a = pts.map(p => samAdd(D, P, p.g, p.med, T)), b = pts.map(p => bOf(P, p.med)), f = samFit(y, b, a); return {a, b, c:f.c, sse:f.sse, edge:f.edge}; };
  const fC = fitRun(D.C), fR = D.Rr.map(fitRun), s0 = Math.min(...fR.map(f => f.sse));
  const wOf = tau => { const w = fR.map(f => Math.exp(-(f.sse - s0) / (2 * SAM_SIG * SAM_SIG * tau))), sw = w.reduce((a, v) => a + v, 0); return w.map(v => v / sw); };
  const essOf = w => 1 / w.reduce((a, v) => a + v * v, 0);
  // too few runs left carrying the weight: widen the misfit allowance until at least SAM_ESS runs count
  let tau = 1, w = wOf(1);
  if(essOf(w) < Math.min(SAM_ESS, fR.length)){ let lo = 0, hi = 6; for(let k = 0; k < 30; k++){ const mid = (lo + hi) / 2; if(essOf(wOf(Math.pow(10, mid))) < Math.min(SAM_ESS, fR.length)) lo = mid; else hi = mid; } tau = Math.pow(10, hi); w = wOf(tau); }
  // what the best estimate still misses, as a factor on the added part, spread around each sample
  const res = pts.map((p, i) => { const b = fC.b[i], eps = 0.1 * (b > 0 ? b : p.y), pa = fC.c * fC.a[i]; return clamp(Math.log10((Math.max(p.y - b, 0) + eps) / (pa + eps)), -1, 1); });
  const ef = (E, N) => { let s = 0, k = 0; for(let i = 0; i < pts.length; i++){ const q = Math.exp(-Math.hypot(E - pts[i].s.E, N - pts[i].s.N) / SAM_LAM); s += q * res[i]; k += q; } return Math.pow(10, s / (SAM_K0 + k)); };
  const fit = pts.map((p, i) => {
    const raw = fC.b[i] + fC.c * fC.a[i], upd = fC.b[i] + fC.c * fC.a[i] * ef(p.s.E, p.s.N);
    const lr = p.nd ? (raw > p.v ? Math.log10(p.v / raw) : 0) : Math.log10(p.y / Math.max(raw, 1e-12));
    return {idx:p.idx, id:p.s.id, med:p.med, v:p.v, nd:p.nd, model:raw, upd, lr, flag:Math.abs(lr) >= 1};
  });
  const cs = fR.map(f => f.c);
  return {T, src, pts, fit, res, ef, cC:fC.c, edgeC:fC.edge, c:cs, w, ess:essOf(w), tau, rmse:Math.sqrt(fC.sse / pts.length),
    bC:bg.soil != null ? bg.soil : D.C.bg, b:D.Rr.map(P => bg.soil != null ? bg.soil : P.bg), bD, bg, cLo:samWq(cs, w, 0.1), cHi:samWq(cs, w, 0.9),
    nClear:pts.filter((p, i) => !p.nd && p.y >= 1.5 * fC.b[i]).length, frames:{}};
}
// candidate places: every second ring from 50 m out to 20 km, 36 directions (valley: along the axis, both ways)
function samCands(D, I, src){
  const out = [], vl = D.vl, j0 = AIR_R.findIndex(r => r >= SAM_RMIN);
  const azs = vl ? [vl.az, (vl.az + 180) % 360] : Array.from({length:DEP_NA}, (_, k) => (k + 0.5) * 360 / DEP_NA);
  for(let j = Math.max(2, j0); j < AIR_R.length; j += 2){
    const rm = Math.sqrt(AIR_R[j - 1] * AIR_R[j]); if(rm > SAM_RMAX) break;
    azs.forEach(az => { const a = az * Math.PI / 180, p = {E:src.E + rm * Math.sin(a), N:src.N + rm * Math.cos(a)}; p.r = rm; p.az = az; p.g = samGeo(D, I, p, src); if(p.g && p.g.wt) out.push(p); });
  }
  return out;
}
// best estimate, run values and the share of (weighted) runs above the limit at each candidate
function samEval(D, K, cands, t, med, m){
  const lim = samLim(D, m, med), n = D.Rr.length, bD = K ? K.bD : samBgDep(D.I, m);
  const bOf = (P, i) => med === "dep" ? bD : K ? (i < 0 ? K.bC : K.b[i]) : P.bg, cOf = i => K ? (i < 0 ? K.cC : K.c[i]) : 1;
  cands.forEach(c => {
    const ef = K ? K.ef(c.E, c.N) : 1;
    c.aC = cOf(-1) * ef * samAdd(D, D.C, c.g, med, t); c.bC = bOf(D.C, -1); c.tC = c.bC + c.aC;
    const add = new Float64Array(n), tot = new Float64Array(n); let pe = 0;
    for(let i = 0; i < n; i++){ add[i] = cOf(i) * ef * samAdd(D, D.Rr[i], c.g, med, t); tot[i] = bOf(D.Rr[i], i) + add[i]; if(lim && tot[i] > lim.v) pe += K ? K.w[i] : 1 / n; }
    c.add = add; c.tot = tot; c.p = pe;
  });
  return lim;
}
const samPt = (c, kind, why, med) => ({E:Math.round(c.E), N:Math.round(c.N), med, kind, why});
// first points, before any result: a reference place, the peak, the edges of the zone, and the sides
function samFirst(D, I, m, src, n, med, taken){
  if(med === "dep" && isPulse(I)) return {pts:[], err:"Deposition gauges measure a release that is still running; for a single event, sample the topsoil."};
  const t = samYear(I), cands = samCands(D, I, src), lim = samEval(D, null, cands, t, med, m);
  const unit = SAM_UNIT[med], q90 = c => Array.from(c.add).sort((a, b) => a - b)[Math.floor(c.add.length * 0.9)];
  const near = cands.filter(c => c.r >= SAM_RMIN);
  if(!near.length) return {pts:[], err:"No place to sample was found around the release point."};
  // highest deposit; directions that tie (the prevailing-wind sector is flat) go to the one nearest the main wind direction
  const aMax = Math.max(...near.map(c => c.aC)), mz = D.vl ? null : airMainDir(I);
  const peak = near.filter(c => c.aC >= aMax * (1 - 1e-6)).reduce((a, c) => mz != null && angDiff(c.az, mz) < angDiff(a.az, mz) ? c : a);
  if(!(peak.aC > 0)) return {pts:[], err:"The model puts no deposit on the ground around this source, so samples cannot show it."};
  const bg = peak.bC > 0 ? peak.bC : peak.aC, picks = [], all = (taken || []).slice(), notes = [];
  if(!D.vl && mz == null && near.filter(c => Math.abs(c.r - peak.r) < 1e-6).every(c => c.aC >= peak.aC * (1 - 1e-6))) notes.push("No prevailing wind is set (Air & surface tab, or import a station year), so every direction gets the same and the plan starts towards the north.");
  const add = (c, kind, why) => { if(!c) return; const p = samPt(c, kind, why, med); picks.push(p); all.push(p); };
  const free = c => samFree(c, all, src);
  const az0 = peak.az, same = c => angDiff(c.az, az0) < 1e-6, opp = c => D.vl ? angDiff(c.az, az0) > 90 : angDiff(c.az, az0) >= 135;
  // reference: against the wind, where 90% of the runs add less than 2% of the background (nearest first, then most opposite)
  const oppC = cands.filter(c => opp(c) && c.r >= Math.max(100, peak.r) && c.r <= SAM_RREF).sort((a, b) => a.r - b.r || angDiff(b.az, az0) - angDiff(a.az, az0));
  let ref = oppC.find(c => q90(c) < 0.02 * bg);
  if(!ref && oppC.length){ ref = oppC.reduce((a, c) => q90(c) < q90(a) * (1 - 1e-9) ? c : a, oppC[0]);
    notes.push(`No place within ${fmt(SAM_RREF / 1000)} km is free of the release in all runs; the reference point is where it adds least (up to ${fmt(Math.ceil(q90(ref) / bg * 100))}% of the background).${D.vl ? " In a valley the plume stays on the valley floor: a side valley, or the valley side above the plume, makes a better reference." : ""}`); }
  add(ref, "ref", ref ? `${fmt(Math.round(ref.r / 10) * 10)} m ${compass(ref.az)} of the source, where the release adds less than ${q90(ref) < 0.02 * bg ? "2" : fmt(Math.ceil(q90(ref) / bg * 100))}% to the background in 90% of the runs. It gives the natural background of this soil: choose a spot with the same soil and use.` : "");
  const pkFree = free(peak);
  add(pkFree ? peak : null, "peak", `Highest deposit: about ${fmt(peak.tC)} ${unit} expected, ${fmt(Math.round(peak.r))} m ${compass(peak.az)} of the source. It shows whether the release is there at all, and how big it is.`);
  if(!pkFree) notes.push("The peak lies on a point you already have.");
  const line = cands.filter(c => same(c) && c.r > peak.r && free(c));
  const argmin = (arr, f) => arr.reduce((a, c) => !a || f(c) < f(a) ? c : a, null);
  let e1 = null, e2 = null;
  if(lim && Math.max(peak.p, ...line.map(c => c.p)) >= 0.1){
    if(peak.p >= 0.5){
      e1 = argmin(line, c => Math.abs(c.p - 0.5));
      add(e1, "edge", e1 ? `Edge of the zone above the ${lim.name} (${fmt(lim.v)} ${unit}): half of the runs are above here. It decides how far removal or cover must reach.` : "");
      const l2 = line.filter(c => !e1 || c.r > e1.r); e2 = argmin(l2.filter(free), c => Math.abs(c.p - 0.1));
      add(e2, "edge", e2 ? `Outer edge: 1 run in 10 is above the ${lim.name} here. Below it here means the zone ends before this point.` : "");
    } else {
      e1 = argmin(line, c => Math.abs(c.p - 0.1));
      add(e1, "edge", e1 ? `Outer edge: 1 run in 10 is above the ${lim.name} (${fmt(lim.v)} ${unit}) here.` : "");
    }
  }
  if(!e1){
    e1 = argmin(line, c => Math.abs(Math.log((c.aC + 1e-30) / (0.3 * peak.aC))));
    add(e1, "grad", e1 ? `The deposit has dropped to about a third of the peak here. It shows how fast it falls with distance.` : "");
  }
  if(!e2){
    const target = peak.aC >= bg ? 0.1 * bg : 0.1 * peak.aC, l2 = line.filter(c => (!e1 || c.r > e1.r) && free(c));
    e2 = argmin(l2, c => Math.abs(Math.log((c.aC + 1e-30) / target)));
    add(e2, "grad", e2 ? (peak.aC >= bg ? "The release adds about 10% to the background here: about as far as samples can show it." : "About a tenth of the peak: the far end of the deposit.") : "");
  }
  if(peak.aC < 0.1 * bg) notes.push(med === "soil" ? "Even at the peak the model expects less than 10% above the background, so topsoil samples will hardly show this release. Deposition gauges are more sensitive." : "Even at the peak the model expects less than 10% above the background deposition.");
  // sides: across the main direction (valley: the other way along the valley)
  const rs = e1 ? Math.sqrt(peak.r * e1.r) : peak.r * 1.5;
  const sideAt = (az, r) => argmin(cands.filter(c => angDiff(c.az, az) < 1e-6 + 360 / DEP_NA / 2 && free(c)), c => Math.abs(Math.log(c.r / r)));
  if(D.vl){
    const o = (az0 + 180) % 360, s1 = sideAt(o, e1 ? e1.r : rs);
    add(s1, "side", s1 ? `The other way along the valley (${compass(o)}): checks the share of hours with wind ${angDiff(o, D.vl.az) < 1 ? "up" : "down"} the valley.` : "");
    const s2 = sideAt(o, peak.r); add(s2, "side", s2 ? "Near the source on the other side: shows whether it gets less, as the wind shares say." : "");
  } else {
    [90, -90].forEach(d => { const az = (az0 + d + 360) % 360, s = sideAt(az, rs); add(s, "side", s ? `Beside the main direction (${compass(az)}): shows how wide the deposit spreads.` : ""); });
  }
  // order of importance (reference, peak, first edge, first side, then the rest); then fill with the places where the runs disagree most
  const by = k => picks.filter(p => k.includes(p.kind)), r1 = by(["edge", "grad"]), r2 = by(["side"]);
  const out = [...by(["ref"]), ...by(["peak"]), ...r1.slice(0, 1), ...r2.slice(0, 1), ...r1.slice(1), ...r2.slice(1)];
  let pts = out.slice(0, n);
  if(pts.length < n){
    const nx = samPick(D, null, cands, lim, n - pts.length, (taken || []).concat(pts), src, med, true);
    pts = pts.concat(nx.map(p => Object.assign(p, {kind:"more"})));
  }
  return {pts, notes, peak:{E:peak.E, N:peak.N, r:peak.r, az:peak.az, v:peak.tC}, lim, t};
}
// greedy choice of the places that decide most: chance near 50% of being above the limit (no limit: widest spread of the runs)
// fill: also take places where the runs disagree on the amount, to make up the number asked for (first plan)
function samPick(D, K, cands, lim, n, taken, src, med, fill){
  const w = K ? K.w : null, nR = D.Rr.length, out = [], all = taken.slice();
  cands.forEach(c => {
    let mu = 0, sw = 0; for(let i = 0; i < nR; i++){ const wi = w ? w[i] : 1 / nR, l = Math.log10(Math.max(c.tot[i], 1e-12)); mu += wi * l; sw += wi; } mu /= sw;
    let v = 0; for(let i = 0; i < nR; i++){ const wi = w ? w[i] : 1 / nR, l = Math.log10(Math.max(c.tot[i], 1e-12)); v += wi * (l - mu) * (l - mu); }
    c.sc2 = Math.min(1, Math.sqrt(v / sw) / SAM_SIG) * Math.min(1, c.aC / (0.1 * (c.bC > 0 ? c.bC : c.aC || 1)));
    c.sc = lim ? 4 * c.p * (1 - c.p) : c.sc2;
  });
  const take = (list, why) => { for(const c of list){ if(out.length >= n) break; if(!samFree(c, all, src)) continue; const p = samPt(c, "next", why(c), med); out.push(p); all.push(p); } };
  take(cands.filter(c => c.sc >= (lim ? 0.36 : 0.5)).sort((a, b) => b.sc - a.sc), c => lim ? `${fmtPct(c.p)} of the ${K ? "updated " : ""}runs put this place above the ${lim.name}: a result here decides whether it belongs to the zone.` : `The ${K ? "updated " : ""}runs disagree most here (best estimate ${fmt(c.tC)} ${SAM_UNIT[med]}).`);
  if(fill && out.length < n) take(cands.filter(c => c.sc2 >= 0.05).sort((a, b) => b.sc2 - a.sc2), c => `The runs disagree most on how much arrives here (best estimate ${fmt(c.tC)} ${SAM_UNIT[med]}): it narrows down the release.`);
  return out;
}
// next points after results: candidates evaluated with the updated runs
function samNext(D, K, I, m, src, n, med, taken){
  if(med === "dep" && isPulse(I)) return {pts:[], settled:false, err:"Deposition gauges measure a release that is still running."};
  const t = samYear(I), cands = samCands(D, I, src), lim = samEval(D, K, cands, t, med, m);
  const pts = samPick(D, K, cands, lim, n, taken || [], src, med);
  const maxSc = cands.reduce((a, c) => Math.max(a, c.sc || 0), 0);
  return {pts, settled:!pts.length, lim, maxSc};
}
// source search: every grid place around the samples as the source, each with its best release; probability from the misfit
function samSource(D, I, m, samples){
  const T = samYear(I), pts = samPts(D, I, m, samples, null);
  if(pts.length < 4) return {err:"need", n:pts.length, clear:0};
  const bg = samBg(I, m, pts), b = pts.map(p => p.med === "dep" ? (bg.dep != null ? bg.dep : bg.depIn) : (bg.soil != null ? bg.soil : D.C.bg));
  const y = pts.map(p => p.y), clear = pts.filter((p, i) => !p.nd && p.y >= 1.5 * b[i]).length;
  if(clear < 2) return {err:"clear", n:pts.length, clear};
  const Es = pts.map(p => p.s.E), Ns = pts.map(p => p.s.N), E0 = Math.min(...Es), E1 = Math.max(...Es), N0 = Math.min(...Ns), N1 = Math.max(...Ns);
  const span = Math.max(E1 - E0, N1 - N0, 500), half = span / 2 + Math.max(1000, 0.5 * span), cx = (E0 + E1) / 2, cy = (N0 + N1) / 2, NG = SAM_NG, step = 2 * half / (NG - 1);
  const cells = [];
  for(let jy = 0; jy < NG; jy++) for(let ix = 0; ix < NG; ix++){
    const s = {E:cx - half + ix * step, N:cy - half + jy * step};
    const a = pts.map(p => samAdd(D, D.C, samGeo(D, I, p.s, s), p.med, T)), f = samFit(y, b, a, SAM_CS);
    cells.push({E:s.E, N:s.N, ix, jy, c:f.c, sse:f.sse, flat:!!f.flat});
  }
  const s0 = Math.min(...cells.map(c => c.sse));
  let sw = 0; cells.forEach(c => { c.w = c.flat ? 0 : Math.exp(-(c.sse - s0) / (2 * SAM_SIG * SAM_SIG)); sw += c.w; });
  if(!(sw > 0)) return {err:"flat", n:pts.length, clear};
  cells.forEach(c => { c.w /= sw; });
  const ord = cells.slice().sort((a, b) => b.w - a.w); let cum = 0;
  ord.forEach(c => { c.z = cum < 0.5 ? 50 : cum < 0.9 ? 90 : 0; cum += c.w; });
  const best = ord[0], top = ord.filter(c => c.z);
  const rel = best.c * I.amount, cTop = top.map(c => c.c), wTop = top.map(c => c.w), wS = wTop.reduce((a, v) => a + v, 0);
  return {E:Math.round(best.E), N:Math.round(best.N), c:best.c, release:rel, cLo:samWq(cTop, wTop.map(v => v / wS), 0.05), cHi:samWq(cTop, wTop.map(v => v / wS), 0.95),
    rmse:Math.sqrt(best.sse / pts.length), n:pts.length, clear, step, NG, cx, cy, half, cells, top,
    A50:top.filter(c => c.z === 50).length * step * step, A90:top.length * step * step,
    edge:best.ix === 0 || best.jy === 0 || best.ix === NG - 1 || best.jy === NG - 1, T, med:pts.map(p => p.med)};
}
// three places that tell the likely source places apart best: where their predictions disagree most
function samSrcNext(D, I, m, S0, samples, med, n){
  const T = samYear(I), top = S0.top.slice(0, 120), sw = top.reduce((a, c) => a + c.w, 0), bgs = samBg(I, m, samPts(D, I, m, samples, null));
  const b = med === "dep" ? (bgs.dep != null ? bgs.dep : bgs.depIn) : (bgs.soil != null ? bgs.soil : D.C.bg);
  const NT = 15, h = 2 * S0.half / (NT - 1), cand = [];
  for(let jy = 0; jy < NT; jy++) for(let ix = 0; ix < NT; ix++){
    const p = {E:S0.cx - S0.half + ix * h, N:S0.cy - S0.half + jy * h};
    if((samples || []).some(s => Math.hypot(s.E - p.E, s.N - p.N) < h)) continue;
    let mu = 0; const L = top.map(c => { const l = Math.log10(Math.max(b + c.c * samAdd(D, D.C, samGeo(D, I, p, c), med, T), 1e-12)); mu += c.w * l; return l; }); mu /= sw;
    let v = 0; top.forEach((c, i) => { v += c.w * (L[i] - mu) * (L[i] - mu); }); p.sc = v / sw; cand.push(p);
  }
  cand.sort((a, c) => c.sc - a.sc);
  const out = [];
  for(const p of cand){ if(out.length >= n || p.sc < 0.01) break; if(out.every(q => Math.hypot(q.E - p.E, q.N - p.N) >= 2 * h)) out.push({E:Math.round(p.E), N:Math.round(p.N), med, kind:"src", why:`The likely source places disagree most about this spot (spread ${fmt(Math.pow(10, Math.sqrt(p.sc)))}×): a result here tells them apart.`}); }
  return out;
}
// coordinates from a table: LV95, LV03 or WGS 84 (latitude/longitude columns named so); metals in wide or long form
function samImport(text, defMed){
  const lines = String(text || "").replace(/^﻿/, "").split(/\r?\n/).filter(l => l.trim());
  if(lines.length < 2) return {err:"The table needs a header row and at least one row of results."};
  const d = [";", "\t", ","].map(c => [c, (lines[0].match(new RegExp(c === "\t" ? "\\t" : c, "g")) || []).length]).sort((a, b) => b[1] - a[1])[0][0];
  const rows = lines.map(l => impSplit(l, d)), head = rows[0], body = rows.slice(1), nc = head.length;
  const decComma = d !== "," && body.some(r => r.some(x => /^-?\d+,\d+$/.test(String(x).trim())));
  const numAt = (r, k) => { const v = impNum(r[k], decComma); return v ? v.v : null; };
  const share = (k, lo, hi) => { let a = 0, t = 0; body.forEach(r => { const v = numAt(r, k); if(v != null){ t++; if(v >= lo && v <= hi) a++; } }); return t ? a / body.length : 0; };
  const find = (lo, hi, not) => { for(let k = 0; k < nc; k++) if(k !== not && share(k, lo, hi) >= 0.9) return k; return -1; };
  let kE = find(2.48e6, 2.84e6), kN = find(1.07e6, 1.30e6, kE), sys = "LV95";
  if(kE < 0 || kN < 0){ kE = find(480000, 840000); kN = find(70000, 300000, kE); sys = "LV03"; }
  if(kE < 0 || kN < 0){
    kN = head.findIndex(h => /^(lat|latitude|breite|wgs.?84.?n|y_wgs)/i.test(h)); kE = head.findIndex(h => /^(lon|lng|long|longitude|länge|laenge|wgs.?84.?e|x_wgs)/i.test(h)); sys = "WGS 84";
    if(kE < 0 || kN < 0 || share(kN, 45.7, 47.9) < 0.9 || share(kE, 5.8, 10.6) < 0.9) return {err:"No coordinate columns found. Use Swiss coordinates (LV95 E 2,480,000–2,840,000 and N 1,070,000–1,300,000, or LV03), or columns named lat and lon."};
  }
  const kId = head.findIndex(h => /^(id|name|nr\.?|no\.?|#|probe|sample|messstelle|punkt|point|site|station|ort|lieu)/i.test(h.trim()));
  const kMed = head.findIndex(h => /^(medium|matrix|typ|type|art|sample type|probenart)/i.test(h.trim()));
  const medOf = (s, unit) => { const x = String(s || "").toLowerCase(); if(/dep|bergerhoff|staub|niederschlag|gauge|retomb/.test(x)) return "dep"; if(/soil|boden|sol|top|erde/.test(x)) return "soil"; if(/m²|m2/.test(unit || "")) return "dep"; if(/kg/.test(unit || "")) return "soil"; return defMed === "dep" ? "dep" : "soil"; };
  const xy = r => { let E = numAt(r, kE), N = numAt(r, kN); if(E == null || N == null) return null; if(sys === "LV03"){ E += 2e6; N += 1e6; } else if(sys === "WGS 84"){ const p = wgsToLv95(N, E); E = p.E; N = p.N; } return {E:Math.round(E), N:Math.round(N)}; };
  const used = new Set([kE, kN, kId, kMed]);
  // long form: a column of metal names and one of values
  const kPar = head.findIndex((h, k) => !used.has(k) && body.filter(r => impMetal(r[k])).length >= 0.5 * body.length);
  const out = new Map(); let nRows = 0, nVal = 0;
  const put = (r, m, raw, unit) => {
    const p = xy(r); if(!p) return; const v = impNum(raw, decComma); if(!v || !(v.v > 0)) return;
    const id = kId >= 0 && String(r[kId]).trim() ? String(r[kId]).trim().slice(0, 20) : `${p.E},${p.N}`, med = medOf(kMed >= 0 ? r[kMed] : "", unit);
    const key = id + "|" + med; if(!out.has(key)) out.set(key, {id:kId >= 0 && String(r[kId]).trim() ? id : "", E:p.E, N:p.N, med, vals:{}, nd:{}});
    const s = out.get(key), cv = unit ? impConv(v.v, unit, med) : v.v; if(cv == null) return;
    s.vals[m] = cv; if(v.nd) s.nd[m] = true; else delete s.nd[m]; nVal++;
  };
  if(kPar >= 0){
    const kVal = head.findIndex((h, k) => !used.has(k) && k !== kPar && /wert|value|result|valeur|messwert|konz|conc/i.test(h)), kU = head.findIndex((h, k) => !used.has(k) && /einheit|unit|unité|unite/i.test(h));
    if(kVal < 0) return {err:"The table lists metals in a column, but no column of values (named Wert, value or result) was found."};
    body.forEach(r => { const mm = impMetal(r[kPar]); if(!mm || mm.sp) return; nRows++; put(r, mm.m, r[kVal], kU >= 0 ? impUnitOf(r[kU]) : impUnitOf(head[kVal])); });
  } else {
    const mc = head.map((h, k) => used.has(k) ? null : impMetal(h)).map((x, k) => x && !x.sp ? {k, m:x.m, unit:impUnitOf(head[k])} : null).filter(Boolean);
    if(!mc.length) return {err:"No metal columns found. Name them by symbol or name (Pb, Blei, lead; optionally with the unit, e.g. Pb (mg/kg))."};
    body.forEach(r => { nRows++; mc.forEach(c => put(r, c.m, r[c.k], c.unit)); });
  }
  const pts = [...out.values()].filter(s => Object.keys(s.vals).length);
  if(!pts.length) return {err:"No results with coordinates were found in the table."};
  return {pts, sys, nRows, nVal};
}
// inputs for the scripting API: a release to air with its runs (sets S and INP; the caller restores them)
function samApiSetup(metal, inputs){
  S.metal = metal; S.water = "base";
  INP = Object.assign(freshInputs(PRESETS[(inputs || {}).preset] ? inputs.preset : "plateau"), clone(inputs || {}), {medium:"air"});
  if(!FORMS[metal].some(f => f.id === INP.form)) INP.form = FORMS[metal][0].id;
  applyLadder(INP); applyDerived(INP);
  INP.samples = samSanitize(INP.samples);
  return depBuild(INP, metal, compute().MC);
}
function samSanitize(a){
  if(!Array.isArray(a)) return [];
  return a.filter(x => x && isFinite(Number(x.E)) && isFinite(Number(x.N)) && Number(x.E) > 2.4e6 && Number(x.E) < 2.9e6 && Number(x.N) > 1.0e6 && Number(x.N) < 1.35e6).slice(0, 200).map((x, i) => {
    const vals = {}, nd = {};
    MLIST.forEach(mm => { const v = x.vals ? Number(x.vals[mm]) : NaN; if(x.vals && x.vals[mm] !== "" && x.vals[mm] != null && isFinite(v) && v > 0){ vals[mm] = v; if(x.nd && x.nd[mm]) nd[mm] = true; } });
    return {id:String(x.id == null ? "" : x.id).slice(0, 20) || String(i + 1), E:Math.round(Number(x.E)), N:Math.round(Number(x.N)), med:x.med === "dep" ? "dep" : "soil", kind:SAM_KIND[x.kind] ? x.kind : "user",
      why:String(x.why || "").slice(0, 300), round:clamp(Math.round(Number(x.round) || 0), 0, 99), vals, nd};
  });
}
function drawSpread(){
  if(!SP.map || !RES) return;
  renderSpreadStatus();
  const LF = window.L, I = INP, m = S.metal, t = FRAMES[SP.frame], c = spreadSetup(), s = srcOf(), T = SP.terrain;
  $("#spTout").textContent = `${t} year${t > 1 ? "s" : ""}`; $("#spActT").textContent = t;
  SP.draw.clearLayers();
  const crit = cssVar("--crit"), warn = cssVar("--warn"), ink = cssVar("--ink"), water = cssVar("--water-deep"), soilC = cssVar("--soil");
  const fit = [toLL(s.E, s.N)];
  let f = null;
  const K = I.medium === "air" && SP.samView !== "model" ? samCondCur() : null;     // 0.26.0: zones updated with measured samples
  // source area, drawn aligned with the flow so it lines up with the plume
  const dir = gwDirection(), th = (dir ? dir.az : 0) * Math.PI / 180, fE = Math.sin(th), fN = Math.cos(th);
  const ser = RES.ser.find(p => p.t === t), Ms = I.depthMix / 100 * I.rhob * 1000;
  let soilTxt = null;
  if(soilLike(I)){
    soilTxt = {};
    const air = I.medium === "air", A = air ? I.footprint * 1e6 : I.area, h = Math.sqrt(A) / 2;
    const corner = (a, b) => toLL(s.E + a * fE - b * fN, s.N + a * fN + b * fE);
    const conc = ser ? I.bg[m] + ser.B.top * 1e6 / (A * Ms) : null, ss = conc != null ? soilStatus(m, conc, I.land, cr6Of(I, m, conc - I.bg[m], RES && RES.o0 ? RES.o0.f6m : 1)) : ["info"];
    const col = ss[0] === "crit" ? crit : ss[0] === "warn" ? warn : soilC;
    let shape;
    if(air) shape = LF.circle(toLL(s.E, s.N), {radius:Math.sqrt(A / Math.PI), renderer:SP.canvas, color:col, weight:2, fillColor:col, fillOpacity:0.06});
    else if(I.medium === "road"){
      const ra = Number(I.roadDir) * Math.PI / 180, hl = num(I.roadL) / 2, rE = Math.sin(ra), rN = Math.cos(ra);
      const pt = (a, b) => toLL(s.E + a * rE + b * rN, s.N + a * rN - b * rE);
      shape = LF.polygon([pt(-hl, -ROAD_STRIP), pt(hl, -ROAD_STRIP), pt(hl, ROAD_STRIP), pt(-hl, ROAD_STRIP)], {renderer:SP.canvas, color:col, weight:4, fillColor:col, fillOpacity:0.5});
      fit.push(pt(-hl, 0), pt(hl, 0));
    }
    else shape = LF.polygon([corner(-h, -h), corner(h, -h), corner(h, h), corner(-h, h)], {renderer:SP.canvas, color:col, weight:2, fillColor:col, fillOpacity:0.35});
    shape.bindTooltip(`${air ? "Deposition footprint (average)" : I.medium === "road" ? `Roadside strip, ${ROAD_STRIP} m on each side` : "Source area"} · topsoil ${fmt(conc)} mg/kg`).addTo(SP.draw);
    if(air){
      const df = depFrame(t, K);
      if(df && df.cells.length){
        const q = (r, a) => toLL(s.E + r * Math.sin(a * Math.PI / 180), s.N + r * Math.cos(a * Math.PI / 180)), da = 360 / DEP_NA;
        const strip = (r0, r1, az) => { const vl = df.vl, a = az * Math.PI / 180, eE = Math.sin(a), eN = Math.cos(a), w = valleyW(vl, Math.sqrt(Math.max(r0, 1) * r1)) / 2;
          const pt = (r, l) => toLL(s.E + r * eE + l * eN, s.N + r * eN - l * eE); return [[pt(r0, -w), pt(r1, -w), pt(r1, w), pt(r0, w)]]; };
        const quads = sel => df.cells.filter(sel).map(cl => { const r0 = AIR_R[cl.j - 1], r1 = AIR_R[cl.j];
          if(df.vl) return strip(r0, r1, cl.k ? (df.vl.az + 180) % 360 : df.vl.az);
          const a0 = cl.k * da, a1 = a0 + da; return [[q(r0, a0), q(r1, a0), q(r1, a1), q(r0, a1)]]; });
        const qp = quads(cl => !cl.b), qb = quads(cl => cl.b);
        if(qp.length) LF.polygon(qp, {renderer:SP.canvas, stroke:false, fillColor:warn, fillOpacity:0.42, interactive:false}).addTo(SP.draw);
        if(qb.length) LF.polygon(qb, {renderer:SP.canvas, stroke:false, fillColor:crit, fillOpacity:0.6, interactive:false}).addTo(SP.draw);
        const rr = Math.max(df.rP, 100); fit.push(toLL(s.E + rr, s.N + rr), toLL(s.E - rr, s.N - rr));
      }
      soilTxt.dep = df; soilTxt.K = K;
    }
    if(air){ const r = Math.sqrt(A / Math.PI); fit.push(toLL(s.E + r, s.N + r), toLL(s.E - r, s.N - r)); }
    soilTxt = Object.assign(soilTxt || {}, {conc, ss, A});
  }
  // runoff path
  if(T && T.path.length > 1 && soilLike(I)){
    LF.polyline(T.path.map(([E, N]) => toLL(E, N)), {renderer:SP.canvas, color:warn, weight:4, opacity:0.9, dashArray:"6 5"}).bindTooltip("Runoff path: eroded soil washes this way").addTo(SP.draw);
    const end = T.path[T.path.length - 1];
    LF.circleMarker(toLL(end[0], end[1]), T.stop === "stream" ? {renderer:SP.canvas, radius:6, color:"#fff", weight:2, fillColor:crit, fillOpacity:1} : {renderer:SP.canvas, radius:5, color:warn, weight:2, fillColor:"#fff", fillOpacity:1}).bindTooltip(T.stop === "stream" ? "Reaches the stream here" : "Collects here").addTo(SP.draw);
    T.path.forEach(([E, N]) => fit.push(toLL(E, N)));
  }
  LF.circleMarker(toLL(s.E, s.N), {renderer:SP.canvas, radius:4, color:ink, weight:2, fillColor:cssVar("--metal"), fillOpacity:1}).bindTooltip("Release point").addTo(SP.draw);
  // groundwater zones, drawn above the source and path so small early plumes stay visible
  if(c && c.ok){
    f = spreadFrame(c, t);
    const rings = sel => { const out = []; for(let jj = 0; jj < f.ny; jj++) for(let ii = 0; ii < f.nx; ii++) if(sel(jj * f.nx + ii)) out.push([[f.nodes[jj][ii], f.nodes[jj][ii + 1], f.nodes[jj + 1][ii + 1], f.nodes[jj + 1][ii]]]); return out; };
    const rp = rings(k => !f.best[k] && f.pex[k] >= 0.1), rb = rings(k => f.best[k]);
    if(rp.length) LF.polygon(rp, {renderer:SP.canvas, stroke:false, fillColor:warn, fillOpacity:0.42, interactive:false}).addTo(SP.draw);
    if(rb.length) LF.polygon(rb, {renderer:SP.canvas, stroke:false, fillColor:crit, fillOpacity:0.6, interactive:false}).addTo(SP.draw);
    // fit to the zone of the last frame, so the animation keeps one scale and shows the growth
    const noZone = I.medium === "air" && !(fl => fl.zP || fl.zB)(spreadFrame(c, FRAMES[FRAMES.length - 1]));   // air: the footprint and deposition set the view when groundwater shows nothing
    const fl = spreadFrame(c, FRAMES[FRAMES.length - 1]), zl = Math.max((fl.zP || fl.zB || {len:noZone ? 0 : 3 * c.Y}).len, (f.zP || f.zB || {len:0}).len), zw = Math.max(noZone ? 0 : c.Y, ((fl.zP || fl.zB || {wid:noZone ? 0 : c.Y}).wid) / 2);
    c.fitL = zl;
    if(zl > 0) fit.push(toLL(...c.world(zl, 0)), toLL(...c.world(zl / 2, zw)), toLL(...c.world(zl / 2, -zw)));
  }
  // direction arrows: yours solid, terrain dashed (support); green with a white halo, wind blue and dotted
  const arrow = (az, len, style, halo) => { const a = az * Math.PI / 180, e = [s.E + len * Math.sin(a), s.N + len * Math.cos(a)], hd = len * 0.22;
    const wing = d => { const b = (az + 180 + d) * Math.PI / 180; return toLL(e[0] + hd * Math.sin(b), e[1] + hd * Math.cos(b)); };
    const draw = st => { const o = Object.assign({renderer:SP.canvas, weight:3, interactive:false}, st);
      LF.polyline([toLL(s.E, s.N), toLL(e[0], e[1])], o).addTo(SP.draw); LF.polyline([wing(-28), toLL(e[0], e[1]), wing(28)], o).addTo(SP.draw); };
    if(halo) draw(Object.assign({}, style, {color:"#fff", opacity:0.9, weight:(style.weight || 3) + 4}));
    draw(style); };
  const alen = Math.max(120, Math.min(1500, c && c.ok && c.fitL ? c.fitL * 0.45 : 300)), dirC = cssVar("--dir");
  if(dir && dir.src === "user") arrow(dir.az, alen, {color:dirC, opacity:1, weight:4}, true);
  if(I.medium === "air"){
    const wl = Math.max(alen * 0.9, 1.3 * Math.sqrt(num(I.footprint) * 1e6 / Math.PI)), wst = {color:cssVar("--water-deep"), opacity:0.9, dashArray:"2 6"}, vl = valleyOf(I), mz = airMainDir(I);
    if(vl){ arrow(vl.az, wl, wst); arrow((vl.az + 180) % 360, wl * 0.7, wst); }
    else if(mz != null) arrow(mz, wl, wst);
  }
  if(T && $("#spTerrDir").checked) arrow(T.planeAz, alen * 0.8, {color:dirC, opacity:0.85, dashArray:"6 7"}, true);
  const df0 = I.medium === "air" ? depFrame(FRAMES[FRAMES.length - 1], K) : null;
  const fk = `${Math.round(s.E)},${Math.round(s.N)},${dir ? Math.round(dir.az) : "-"},${c && c.ok ? Number((c.fitL || 0).toPrecision(1)) : 0},${I.medium},${df0 ? Number(df0.rP.toPrecision(1)) : 0}`;
  if(df0 && df0.rP > 0){ const rr = df0.rP * 1.1; fit.push(toLL(s.E + rr, s.N + rr), toLL(s.E - rr, s.N - rr)); }
  if(I.medium === "air") samDraw(LF, fit);
  if(SP.fitKey !== fk){ SP.fitKey = fk; const b = LF.latLngBounds(fit); SP.map.fitBounds(b.pad(0.25), {maxZoom:16}); }
  renderSpreadAct(c, f, t, soilTxt);
  renderSam();
}
// 0.26.0: the runs updated with the measured samples of the current metal, kept while nothing changes
function samCondCur(){
  const D = depSetup(); if(!D || !(INP.samples || []).length) return null;
  const s = srcOf(), key = `${S.metal}|${samYear(INP)}|${Math.round(s.E)},${Math.round(s.N)}|${JSON.stringify(INP.samples)}`;
  if(SP.samK && SP.samK.D === D && SP.samK.key === key) return SP.samK.K;
  const K = samCond(D, INP, S.metal, INP.samples, s);
  SP.samK = {D, key, K}; return K;
}
const samSrcKey = () => `${S.metal}|${samYear(INP)}|${JSON.stringify((INP.samples || []).filter(x => samVal(x, S.metal)).map(x => [x.E, x.N, x.med, x.kind === "ref", x.vals[S.metal], !!x.nd[S.metal]]))}`;
// the search does not depend on the release point: it stays valid when only the point (or the sampling plan) changes
const SAM_SIG_SKIP = new Set(["srcE", "srcN", "samples", "sampMed", "sampN1", "sampN2", "siteName", "slope", "slopeSrc"]);
const samSig = () => JSON.stringify(INP, (k, v) => SAM_SIG_SKIP.has(k) ? undefined : v) + S.metal;
const samSrcCur = () => {
  const D = depSetup(), s = SP.srcS; if(!s || s.busy || !D || s.key !== samSrcKey()) return null;
  if(s.D !== D){ if(s.sig !== samSig()) return null; s.D = D; }
  return s.res;
};
// status of a sample for the current metal: planned, reference, above or below the Swiss value for its medium
function samStatus(x, D, m, K){
  // classes carry an s- prefix: plain names such as .ref are taken elsewhere on the page
  const v = samVal(x, m); if(!v) return {cls:"s-plan", txt:"planned"};
  const fl = K && K.fit.find(f => f.idx === INP.samples.indexOf(x));
  if(x.kind === "ref") return {cls:"s-ref" + (fl && fl.flag ? " s-flag" : ""), v, txt:"reference"};
  const lim = D ? samLim(D, m, x.med) : null;
  const cls = !lim ? "meas" : v.nd ? (v.v <= lim.v ? "ok" : "meas") : v.v > lim.v ? "crit" : "ok";
  return {cls:"s-" + cls + (fl && fl.flag ? " s-flag" : ""), v, lim, txt:!lim ? "measured" : cls === "crit" ? `above the ${lim.name}` : cls === "ok" ? `below the ${lim.name}` : "below detection"};
}
function samDraw(LF, fit){
  const D = depSetup(), m = S.metal, K = samCondCur(), list = INP.samples || [], src = samSrcCur();
  const lgS = document.getElementById("lgSam"), lgR = document.getElementById("lgSrc");
  if(lgS) lgS.hidden = !list.length; if(lgR) lgR.hidden = !(src && SP.srcShow);
  // likely source places: the 90% area light, the 50% area darker, the best place marked
  if(src && SP.srcShow){
    const col = cssVar("--srch"), h = src.step / 2, sq = c => [[toLL(c.E - h, c.N - h), toLL(c.E + h, c.N - h), toLL(c.E + h, c.N + h), toLL(c.E - h, c.N + h)]];
    const z9 = src.top.filter(c => c.z === 90).map(sq), z5 = src.top.filter(c => c.z === 50).map(sq);
    if(z9.length) LF.polygon(z9, {renderer:SP.canvas, stroke:false, fillColor:col, fillOpacity:0.16, interactive:false}).addTo(SP.draw);
    if(z5.length) LF.polygon(z5, {renderer:SP.canvas, stroke:false, fillColor:col, fillOpacity:0.38, interactive:false}).addTo(SP.draw);
    LF.marker(toLL(src.E, src.N), {icon:LF.divIcon({className:"sam-srcpin", html:"<span>✕</span>", iconSize:[22, 22], iconAnchor:[11, 11]}), keyboard:false})
      .bindTooltip(`Most likely source: E ${src.E.toLocaleString("de-CH")}, N ${src.N.toLocaleString("de-CH")}`).addTo(SP.draw);
    if(SP.samFit === "src"){ src.top.forEach(c => fit.push(toLL(c.E, c.N))); }
  }
  list.forEach((x, i) => {
    const st = samStatus(x, D, m, K), u = SAM_UNIT[x.med];
    const tip = `${esc(x.id)} · ${SAM_KIND[x.kind] || "Point"}${st.v ? ` · ${m} ${st.v.nd ? "below " + fmt(st.v.v) : fmt(st.v.v)} ${u}, ${st.txt}` : " · planned"}${x.med === "dep" ? " · deposition gauge" : ""}`;
    LF.marker(toLL(x.E, x.N), {icon:LF.divIcon({className:`sam-pin ${st.cls}${x.kind === "next" || x.kind === "src" ? " s-nxt" : ""}`, html:`<span>${esc(String(x.id).slice(0, 4))}</span>`, iconSize:[24, 24], iconAnchor:[12, 12]}), keyboard:false, riseOnHover:true})
      .bindTooltip(tip).on("click", () => { const el = document.getElementById("samv-" + i); if(el){ el.scrollIntoView({block:"nearest", behavior:reduceMotion ? "auto" : "smooth"}); el.focus({preventScroll:true}); } }).addTo(SP.draw);
    if(SP.samFit === "pts") fit.push(toLL(x.E, x.N));
  });
  // a new plan or import resets the view once so all points are in sight
  if(SP.samFit){ SP.samFit = ""; SP.fitKey = ""; }
}
// expected value at a point: best estimate, updated with the results if there are any
function samPred(D, K, x, m){
  const I = D.I; if(x.med === "dep" && isPulse(I)) return null;
  const a = samAdd(D, D.C, samGeo(D, I, x, srcOf()), x.med, samYear(I)), f = K ? K.cC * K.ef(x.E, x.N) : 1;
  return (x.med === "dep" ? (K ? K.bD : samBgDep(I, m)) : (K ? K.bC : D.C.bg)) + f * a;
}
const samNextId = () => (INP.samples || []).reduce((a, x) => Math.max(a, /^\d+$/.test(x.id) ? Number(x.id) : 0), 0) + 1;
const samNew = (p, round) => ({id:String(samNextId()), E:p.E, N:p.N, med:p.med, kind:p.kind, why:p.why, round, vals:{}, nd:{}});
const samHasVal = x => Object.keys(x.vals || {}).length > 0;
const samArea = A => A >= 1e6 ? `${fmt(A / 1e6)} km²` : `${fmt(A / 1e4)} ha`;
const samMisfitTxt = r => { const f = Math.pow(10, r); return f < 1.1 ? "Results and model agree within 10%." : `Results and model typically differ by a factor ${fmt(f)}.`; };
function samHTML(D){
  const I = INP, m = S.metal, list = I.samples || [], K = samCondCur(), pulse = isPulse(I), mName = METALS[m].name.toLowerCase(), u0 = pulse ? "kg" : "kg/yr";
  const nM = list.filter(x => samVal(x, m)).length, def = fmt(samYear(Object.assign({}, I, {sampT:""})));
  let h = `<div class="sam-hd"><h4 id="samTitle">Where to sample, and where the source is</h4>
    <p>CHemTrace places the first sampling points on the map. Enter the results: the zones update and the next points are proposed. With four results or more it can also search for the source.</p></div>
    <div class="sam-ctl">
      <div class="ctl"><label class="ctl-label" for="samMed">Samples</label><select id="samMed"><option value="soil"${I.sampMed !== "dep" ? " selected" : ""}>Topsoil, 0–${fmt(I.depthMix)} cm (mg/kg)</option><option value="dep"${I.sampMed === "dep" ? " selected" : ""}${pulse ? " disabled" : ""}>Deposition gauges, Bergerhoff (µg/(m²·d))</option></select></div>
      <div class="ctl"><label class="ctl-label" for="samT">Years of release before sampling</label><input type="number" id="samT" min="0.1" max="1000" step="any" inputmode="decimal" value="${I.sampT === "" || I.sampT == null ? "" : I.sampT}" placeholder="${def}"></div>
      <div class="ctl"><label class="ctl-label" for="samN1">First points</label><input type="number" id="samN1" min="3" max="12" step="1" value="${I.sampN1}"></div>
      <div class="ctl"><label class="ctl-label" for="samN2">Next points per round</label><input type="number" id="samN2" min="1" max="10" step="1" value="${I.sampN2}"></div>
    </div>
    <div class="sam-btns">
      <button type="button" class="btn sm" data-sa="plan">${list.some(x => x.kind !== "user") ? "Plan first points again" : "Plan first points"}</button>
      <button type="button" class="btn sm" data-sa="next"${nM ? "" : " disabled"}>Suggest next points</button>
      <button type="button" class="btn ghost sm" id="samPick" data-sa="pick" aria-pressed="${SP.mode === "sam"}">${SP.mode === "sam" ? "Done adding points" : "Add points on the map"}</button>
      <button type="button" class="btn ghost sm" data-sa="imp">Import results…</button><input type="file" id="samFile" accept=".csv,.txt,.tsv,text/csv,text/plain" hidden>
      <button type="button" class="btn ghost sm" data-sa="exp"${list.length ? "" : " disabled"}>Export CSV</button>
      <button type="button" class="btn ghost sm" data-sa="clear"${list.length ? "" : " disabled"}>Remove all points</button>
    </div>
    <details class="sam-paste"><summary>Paste results from a spreadsheet</summary><textarea id="samPaste" rows="4" spellcheck="false" placeholder="Point;E;N;Pb (mg/kg)&#10;A1;2612950;1214990;48&#10;A2;2613400;1215300;&lt;5"></textarea><button type="button" class="btn ghost sm" data-sa="paste">Read the table</button></details>
    <p class="sam-msg" id="samMsg" role="status">${esc(SP.samMsg || "")}</p>`;
  if(!list.length) h += `<p class="sam-empty">No points yet. <b>Plan first points</b> puts them where they tell most; you can also add your own on the map or import earlier results with coordinates.</p>`;
  else {
    const rows = list.map((x, i) => {
      const st = samStatus(x, D, m, K), v = samVal(x, m), fl = K && K.fit.find(f => f.idx === i), u = SAM_UNIT[x.med];
      let ex = "–";
      if(fl) ex = `${fmt(fl.upd)}${fl.flag ? ` <span class="pill check" title="Result and model differ by a factor 10 or more">${fl.lr > 0 ? fmt(Math.pow(10, fl.lr)) + "× above" : fmt(Math.pow(10, -fl.lr)) + "× below"}</span>` : ""}`;
      else { const p = samPred(D, K, x, m); if(p != null) ex = fmt(p); }
      const val = v ? (v.nd ? "<" : "") + v.v : "";
      // the result comes first after the number, so it stays in view on a phone
      return `<tr><td><span class="sam-no ${st.cls}${x.kind === "next" || x.kind === "src" ? " s-nxt" : ""}">${esc(x.id)}</span></td>
        <td class="sam-v"><input type="text" inputmode="decimal" id="samv-${i}" data-sv="${i}" value="${esc(val)}" aria-label="${esc(METALS[m].name)} at point ${esc(x.id)}, ${u}"><span class="u">${u}</span></td>
        <td class="num">${ex}</td>
        <td class="sam-why"><b>${SAM_KIND[x.kind] || "Point"}</b>${x.round > 1 ? ` <span class="mini">round ${x.round}</span>` : ""}<small>${esc(x.why)}</small></td>
        <td><input type="text" inputmode="numeric" id="same-${i}" data-se="${i}" value="${x.E}" aria-label="E coordinate of point ${esc(x.id)}"></td>
        <td><input type="text" inputmode="numeric" id="samn-${i}" data-sn="${i}" value="${x.N}" aria-label="N coordinate of point ${esc(x.id)}"></td>
        <td><select id="samm-${i}" data-sm="${i}" aria-label="Sample type at point ${esc(x.id)}"><option value="soil"${x.med !== "dep" ? " selected" : ""}>Topsoil</option><option value="dep"${x.med === "dep" ? " selected" : ""}${pulse ? " disabled" : ""}>Gauge</option></select></td>
        <td><button type="button" class="sam-x" id="samx-${i}" data-sdel="${i}" aria-label="Remove point ${esc(x.id)}">×</button></td></tr>`;
    }).join("");
    h += `<div class="tbl-wrap"><table class="sam-tbl"><thead><tr><th>Point</th><th>${esc(m)} result</th><th>Expected</th><th>What and why</th><th>E (LV95)</th><th>N (LV95)</th><th>Sample</th><th><span class="sr-only">Remove</span></th></tr></thead><tbody>${rows}</tbody></table></div>
      <p class="mini sam-hint">Results: a number, or &lt;5 for below a detection limit of 5; Enter moves to the next point. Expected: best estimate at the point${K ? ", updated with your results" : ""}. Coordinates also accept LV03.</p>`;
  }
  // what the results say
  if(K){
    const pl = K.pts.length > 1 ? "s" : "", flags = K.fit.filter(f => f.flag);
    h += `<div class="sam-out"><p><b>Updated with ${K.pts.length} ${mName} result${pl}.</b> `;
    if(K.bg.soil != null) h += `Topsoil background from your reference point${K.pts.filter(p => p.med === "soil" && p.s.kind === "ref").length > 1 ? "s" : ""}: ${fmt(K.bg.soil)} mg/kg (your input ${fmt(I.bg[m])}). `;
    if(K.bg.dep != null) h += `Background deposition from your reference gauge${K.pts.filter(p => p.med === "dep" && p.s.kind === "ref").length > 1 ? "s" : ""}: ${fmt(K.bg.dep)} µg/(m²·d). `;
    h += K.nClear ? `The release that fits best is about <b>${fmt(K.cC * I.amount)} ${u0}</b> (${fmt(K.cC)}× your input; 80% of the updated runs between ${fmt(K.cLo * I.amount)} and ${fmt(K.cHi * I.amount)}). ${samMisfitTxt(K.rmse)}</p>`
      : `No result is clearly above the background yet (1.5× or more), so the release can only be bounded from above: about ${fmt(K.cHi * I.amount)} ${u0} or less in 90% of the updated runs.</p>`;
    if(K.edgeC) h += `<p><span class="pill check">Check</span> The results are more than 1,000 times away from the model. Check the units, the release point and the inputs.</p>`;
    if(flags.length) h += `<p><span class="pill check">Check</span> Point${flags.length > 1 ? "s" : ""} ${flags.map(f => esc(f.id)).join(", ")} differ${flags.length > 1 ? "" : "s"} from the model by a factor 10 or more. A second source, a local spot (ash, a path, a building) or a sampling or unit error is more likely than the model being that far off.</p>`;
    h += `<div class="sam-view" role="radiogroup" aria-label="Zones on the map"><label><input type="radio" name="samView" value="upd"${SP.samView !== "model" ? " checked" : ""}> Zones updated with your results</label><label><input type="radio" name="samView" value="model"${SP.samView === "model" ? " checked" : ""}> Model only</label></div>`;
    if(SP.samNote) h += `<p>${SP.samNote}</p>`;
    h += `</div>`;
  } else if(list.length) h += `<p class="mini">Enter ${mName} results in the table to update the map and get the next points.</p>`;
  // source search
  const S0 = samSrcCur(), busy = SP.srcS && SP.srcS.busy, nP = K ? K.pts.length : 0, nC = K ? K.nClear : 0;
  h += `<div class="sam-src"><h5>Where is the source?</h5>`;
  if(nP < 4 || nC < 2) h += `<p class="mini">Needs at least four ${mName} results, two of them clearly above the background (1.5× or more). Now: ${nP} result${nP === 1 ? "" : "s"}, ${nC} clearly above.</p>`;
  else if(busy) h += `<p>Searching…</p>`;
  else if(!S0 || S0.err) h += `<p>Every place on a ${SAM_NG} × ${SAM_NG} grid around your samples is tried as the source, each with the release that fits best; the misfit gives each place its probability.</p>${S0 && S0.err ? `<p><span class="pill check">Check</span> No place fits better than another: the results do not point to a source.</p>` : ""}<div class="sam-btns"><button type="button" class="btn sm" data-sa="srch">Search for the source</button></div>`;
  else {
    const s = srcOf(), d = Math.hypot(S0.E - s.E, S0.N - s.N), az = (Math.atan2(S0.E - s.E, S0.N - s.N) * 180 / Math.PI + 360) % 360;
    h += `<p><b>Most likely at E ${S0.E.toLocaleString("de-CH")}, N ${S0.N.toLocaleString("de-CH")}</b>, ${d < S0.step ? "at the release point you entered" : `${fmt(Math.round(d / 10) * 10)} m ${compass(az)} of the release point you entered`}. Half of the probability lies in the dark area (${samArea(S0.A50)}), 90% in the light area (${samArea(S0.A90)}).</p>
      <p>Release that fits there: about <b>${fmt(S0.release)} ${u0}</b> (${fmt(S0.cLo * I.amount)}–${fmt(S0.cHi * I.amount)} within the 90% area). ${samMisfitTxt(S0.rmse)}</p>
      ${S0.edge ? `<p><span class="pill check">Check</span> The best place is on the edge of the searched area, so the source may lie further out. Add samples in that direction.</p>` : ""}
      <p class="mini">It assumes the stack height, weather and particle sizes you entered: a source at another height puts its peak at another distance.</p>
      <div class="sam-btns"><button type="button" class="btn sm" data-sa="srcuse">Use as release point</button><button type="button" class="btn ghost sm" data-sa="srcrel">Use the place and this release</button><button type="button" class="btn ghost sm" data-sa="srcpts">Add 3 points that narrow it down</button><button type="button" class="btn ghost sm" data-sa="srcshow" aria-pressed="${SP.srcShow}">${SP.srcShow ? "Hide on the map" : "Show on the map"}</button></div>`;
  }
  return h + `</div>`;
}
function renderSam(force){
  const box = $("#sam"); if(!box || !INP) return;
  samBind();
  const I = INP, air = I.medium === "air", D = air ? depSetup() : null, s = srcOf();
  const key = [air, S.metal, samYear(I), I.sampMed, I.sampN1, I.sampN2, I.depthMix, SP.mode, SP.samView, SP.samMsg, SP.samNote, SP.srcShow, Math.round(s.E), Math.round(s.N), SP.srcS ? (SP.srcS.busy ? "busy" : SP.srcS.key) : "", JSON.stringify(I.samples)].join("|");
  if(!force && SP.samRK === key && SP.samRD === D) return;
  SP.samRK = key; SP.samRD = D;
  const ae = document.activeElement, fid = ae && box.contains(ae) && ae.id ? ae.id : null;
  box.innerHTML = air && D ? samHTML(D) : `<div class="sam-hd"><h4 id="samTitle">Where to sample, and where the source is</h4><p class="mini">Sampling plans and the source search work for releases to air for now (topsoil and deposition gauges). Groundwater follows.</p></div>`;
  if(fid){ const el = document.getElementById(fid); if(el) el.focus({preventScroll:true}); }
}
// put the map at the year nearest to the sampling time
function samSyncFrame(){
  const T = samYear(INP); let k = 0;
  FRAMES.forEach((t, i) => { if(Math.abs(Math.log(t / T)) < Math.abs(Math.log(FRAMES[k] / T))) k = i; });
  if(SP.playing) setSpreadPlay(false);
  SP.frame = k; const sl = $("#spT"); if(sl) sl.value = k;
  return FRAMES[k];
}
// samples do not change the model run: save, then redraw the map (zones, markers) and this panel
function samChanged(){
  saveAdv();
  clearTimeout(SP.samTimer);
  SP.samTimer = setTimeout(() => { if(SP.map && RES) drawSpread(); else renderSam(true); }, 0);
}
function samAddAt(E, N){
  const id = String(samNextId());
  INP.samples.push({id, E:Math.round(E), N:Math.round(N), med:INP.sampMed === "dep" && !isPulse(INP) ? "dep" : "soil", kind:"user", why:"Added by you on the map.", round:0, vals:{}, nd:{}});
  SP.samMsg = `Point ${id} added. Enter its result in the table, or click the map again for more.`;
  samChanged();
}
function samImportText(text, name){
  const r = samImport(text, INP.sampMed);
  if(r.err){ SP.samMsg = r.err; renderSam(true); return; }
  let nNew = 0, nFill = 0;
  r.pts.forEach(p => {
    const near = x => Math.hypot(x.E - p.E, x.N - p.N);
    // a result fills the point with the same name nearby, or a planned point without results within 30 m
    let tgt = p.id ? INP.samples.find(x => x.id === p.id && near(x) <= 100) : null;
    if(!tgt) tgt = INP.samples.filter(x => !samHasVal(x) && near(x) <= 30).sort((a, b) => near(a) - near(b))[0];
    if(tgt){ Object.keys(p.vals).forEach(k => { tgt.vals[k] = p.vals[k]; if(p.nd[k]) tgt.nd[k] = true; else delete tgt.nd[k]; }); tgt.med = p.med; nFill++; return; }
    const id = p.id && !INP.samples.some(x => x.id === p.id) ? p.id : String(samNextId());
    INP.samples.push({id, E:p.E, N:p.N, med:p.med, kind:"user", why:`Imported from ${String(name || "the table").slice(0, 60)}.`, round:0, vals:p.vals, nd:p.nd}); nNew++;
  });
  INP.samples = samSanitize(INP.samples);
  SP.samMsg = `Read ${r.nVal} result${r.nVal === 1 ? "" : "s"} (${r.sys} coordinates): ${nFill} filled existing point${nFill === 1 ? "" : "s"}, ${nNew} new.`;
  SP.samFit = "pts"; samChanged();
}
function samCSV(){
  const q = v => { const s = String(v == null ? "" : v); return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const head = ["point", "what", "E_LV95", "N_LV95", "lat", "lon", "medium", "unit", ...MLIST, "why"];
  const rows = (INP.samples || []).map(x => { const w = lv95ToWgs(x.E, x.N);
    return [x.id, SAM_KIND[x.kind] || "", x.E, x.N, w.lat.toFixed(6), w.lng.toFixed(6), x.med === "dep" ? "deposition gauge" : "topsoil", SAM_UNIT[x.med], ...MLIST.map(mm => x.vals[mm] != null ? (x.nd[mm] ? "<" : "") + x.vals[mm] : ""), x.why]; });
  return [head, ...rows].map(r => r.map(q).join(";")).join("\r\n");
}
function samAction(a, b){
  const I = INP, m = S.metal, D = depSetup(), src = srcOf();
  if(a === "pick"){
    SP.mode = SP.mode === "sam" ? "" : "sam"; const mp = $("#spMap2"); if(mp){ mp.classList.toggle("picking", SP.mode === "sam");
      if(SP.mode){ const r = mp.getBoundingClientRect(); if(r.top < 0 || r.bottom > window.innerHeight) mp.scrollIntoView({block:"nearest", behavior:reduceMotion ? "auto" : "smooth"}); } }
    SP.samMsg = SP.mode === "sam" ? "Click the map to add points; click Done adding points when finished." : SP.samMsg;
    renderSpreadStatus(); renderSam(true); return;
  }
  if(a === "imp"){ const f = $("#samFile"); if(f) f.click(); return; }
  if(a === "paste"){ const t = $("#samPaste"); if(t && t.value.trim()) samImportText(t.value, "the pasted table"); return; }
  if(a === "exp"){ downloadText(`chemtrace_sampling_points.csv`, "﻿" + samCSV(), "text/csv"); return; }
  if(a === "clear"){
    if(b.dataset.armed !== "1"){ b.dataset.armed = "1"; b.textContent = "Click again to remove all"; setTimeout(() => { if(b.isConnected){ b.dataset.armed = ""; b.textContent = "Remove all points"; } }, 4000); return; }
    INP.samples = []; SP.samMsg = "All points removed."; SP.samNote = ""; SP.srcS = null; samChanged(); return;
  }
  if(a === "srcshow"){ SP.srcShow = !SP.srcShow; samChanged(); return; }
  if(!D) return;
  if(a === "plan"){
    const keep = I.samples.filter(x => x.kind === "user" || samHasVal(x)), r = samFirst(D, I, m, src, I.sampN1, I.sampMed === "dep" && !isPulse(I) ? "dep" : "soil", keep);
    if(r.err){ SP.samMsg = r.err; renderSam(true); return; }
    I.samples = keep; r.pts.forEach(p => I.samples.push(samNew(p, 1)));
    const fy = samSyncFrame();
    SP.samMsg = `${r.pts.length} points planned for sampling after ${fmt(samYear(I))} year${samYear(I) === 1 ? "" : "s"} of release; the map shows year ${fy}.${r.notes.length ? " " + r.notes.join(" ") : ""}`; SP.samNote = "";
    SP.samFit = "pts"; samChanged(); return;
  }
  if(a === "next"){
    const K = samCondCur(); if(!K){ SP.samMsg = `Enter ${METALS[m].name.toLowerCase()} results first.`; renderSam(true); return; }
    I.samples = I.samples.filter(x => !((x.kind === "next" || x.kind === "src") && !samHasVal(x)));     // proposals not yet sampled are replaced
    const round = I.samples.reduce((acc, x) => Math.max(acc, x.round || 1), 1) + 1;
    const r = samNext(D, K, I, m, src, I.sampN2, I.sampMed === "dep" && !isPulse(I) ? "dep" : "soil", I.samples);
    if(r.err){ SP.samMsg = r.err; samChanged(); return; }
    r.pts.forEach(p => I.samples.push(samNew(p, round)));
    SP.samNote = r.settled ? (r.lim ? `<span class="pill ok">Settled</span> Every place is now either below 10% or above 90% chance of being above the ${esc(r.lim.name)}: more points would hardly change the zones.` : `<span class="pill ok">Settled</span> The updated runs agree everywhere the release is measurable: more points would hardly change the picture.`) : "";
    SP.samMsg = r.settled ? "No further points needed." : `${r.pts.length} next point${r.pts.length > 1 ? "s" : ""} added (round ${round}).`;
    SP.samFit = r.pts.length ? "pts" : ""; samChanged(); return;
  }
  if(a === "srch"){
    SP.srcS = {busy:true}; renderSam(true);
    setTimeout(() => { const res = samSource(D, INP, S.metal, INP.samples); SP.srcS = {D, key:samSrcKey(), sig:samSig(), res}; SP.srcShow = true; if(!res.err) SP.samFit = "src"; samChanged(); }, 30);
    return;
  }
  const S0 = samSrcCur(); if(!S0 || S0.err) return;
  if(a === "srcuse" || a === "srcrel"){
    I.srcE = S0.E; I.srcN = S0.N; if(a === "srcrel") I.amount = Number(S0.release.toPrecision(2));
    SP.fitKey = ""; SP.samMsg = `Release point moved to the most likely place${a === "srcrel" ? ` and the release set to ${fmt(I.amount)} ${isPulse(I) ? "kg" : "kg/yr"}` : ""}. Read the site data there with “Fill inputs from the source's place” above the map.`;
    renderForm(); refreshAll(); saveAdv(); return;
  }
  if(a === "srcpts"){
    const pts = samSrcNext(D, I, m, S0, I.samples, I.sampMed === "dep" && !isPulse(I) ? "dep" : "soil", 3), round = I.samples.reduce((acc, x) => Math.max(acc, x.round || 1), 1) + 1;
    pts.forEach(p => I.samples.push(samNew(p, round)));
    SP.samMsg = pts.length ? `${pts.length} points added where the likely source places disagree most.` : "The likely source places agree everywhere around the samples: more points would hardly narrow it down.";
    SP.samFit = "pts"; samChanged(); return;
  }
}
function samBind(){
  const box = $("#sam"); if(!box || box.dataset.bound) return; box.dataset.bound = "1";
  box.addEventListener("click", e => {
    const d = e.target.closest("button[data-sdel]");
    if(d){ const i = Number(d.dataset.sdel), x = INP.samples[i]; if(x){ INP.samples.splice(i, 1); SP.samMsg = `Point ${x.id} removed.`; samChanged(); } return; }
    const b = e.target.closest("button[data-sa]"); if(b && !b.disabled) samAction(b.dataset.sa, b);
  });
  // Enter in a result field moves to the next point's result
  box.addEventListener("keydown", e => {
    const el = e.target; if(e.key !== "Enter" || !el.dataset || el.dataset.sv == null) return;
    e.preventDefault(); const nx = document.getElementById("samv-" + (Number(el.dataset.sv) + 1));
    if(nx) nx.focus(); else el.blur();
  });
  box.addEventListener("change", e => {
    const el = e.target, I = INP, m = S.metal;
    if(el.id === "samFile"){ const f = el.files && el.files[0]; if(!f) return; f.text().then(t => samImportText(t, f.name)); el.value = ""; return; }
    if(el.id === "samMed"){ I.sampMed = el.value === "dep" ? "dep" : "soil"; samChanged(); return; }
    if(el.id === "samT"){ const v = Number(el.value); I.sampT = el.value !== "" && isFinite(v) && v > 0 && v <= 1000 ? v : ""; samSyncFrame(); samChanged(); return; }
    if(el.id === "samN1" || el.id === "samN2"){ const k = el.id === "samN1" ? "sampN1" : "sampN2", [a, b] = k === "sampN1" ? [3, 12] : [1, 10], v = Math.round(Number(el.value)); I[k] = isFinite(v) ? clamp(v, a, b) : I[k]; samChanged(); return; }
    if(el.name === "samView"){ SP.samView = el.value === "model" ? "model" : "upd"; samChanged(); return; }
    const x = (k => k != null ? I.samples[Number(k)] : null)(el.dataset.sv ?? el.dataset.se ?? el.dataset.sn ?? el.dataset.sm);
    if(!x) return;
    if(el.dataset.sv != null){
      const raw = el.value.trim();
      if(!raw){ delete x.vals[m]; delete x.nd[m]; SP.samMsg = ""; samChanged(); return; }
      const v = impNum(raw, false);
      if(!v || !(v.v > 0)){ SP.samMsg = `Point ${x.id}: enter a number above 0, or <5 for below a detection limit of 5.`; renderSam(true); return; }
      x.vals[m] = v.v; if(v.nd) x.nd[m] = true; else delete x.nd[m]; SP.samMsg = ""; samChanged(); return;
    }
    if(el.dataset.sm != null){ x.med = el.value === "dep" ? "dep" : "soil"; samChanged(); return; }
    const k = el.dataset.se != null ? "E" : "N", v0 = impNum(el.value, false); let v = v0 ? v0.v : NaN;
    if(k === "E" && v >= 480000 && v <= 840000) v += 2e6; if(k === "N" && v >= 70000 && v <= 300000) v += 1e6;     // LV03
    const ok = k === "E" ? v > 2.4e6 && v < 2.9e6 : v > 1.0e6 && v < 1.35e6;
    if(!ok){ SP.samMsg = `Point ${x.id}: ${k} must be a Swiss coordinate (LV95 ${k === "E" ? "2,480,000–2,840,000" : "1,070,000–1,300,000"}, or LV03).`; renderSam(true); return; }
    x[k] = Math.round(v); SP.samMsg = ""; samChanged();
  });
}
function renderSpreadAct(c, f, t, soilTxt){
  const I = INP, m = S.metal, T = SP.terrain, L = [], lim = spreadLimit(m), ser = RES.ser.find(p => p.t === t);
  const yr = `${t} year${t > 1 ? "s" : ""}`;
  if(soilTxt && soilTxt.dep){
    const df = soilTxt.dep, towards = df.vl ? (df.dirB != null ? `, along the valley, furthest ${angDiff(df.dirB, df.vl.az) < 1 ? "up" : "down"} the valley (${compass(df.dirB)})` : ", along the valley") : airMainDir(I) != null ? `, furthest towards the ${compass(airMainDir(I))}` : "";
    if(!df.lim) L.push(`<b>Deposition:</b> no Swiss soil value for ${METALS[m].name.toLowerCase()} on this land use, so the map shows no soil zone.`);
    else if(df.rB > 0) L.push(`<b>Topsoil above the ${df.limName} (${fmt(df.lim)} mg/kg)</b> up to ${fmt(Math.round(df.rB))} m from the stack by year ${t}${towards}. <b>Sample these soils first, then decide on removal, cover or use restrictions.</b>`);
    else L.push(`<b>Deposition:</b> no topsoil above the ${df.limName} (${fmt(df.lim)} mg/kg) at the best estimate by year ${t}.`);
    if(df.rP > df.rB * 1.2 + 10) L.push(`<b>Possibly above</b> (at least 10% of runs): up to ${fmt(Math.round(df.rP))} m. Measure bulk deposition there (Bergerhoff samplers) to narrow it down.`);
    if(I.windFrom === "" && !df.vl && airMainDir(I) == null) L.push("Set the prevailing wind (Air & surface tab), or import a station year, to see which side of the stack gets most.");
    const K = soilTxt.K;
    if(K) L.push(`<b>Updated with your ${K.pts.length} ${METALS[m].name.toLowerCase()} result${K.pts.length > 1 ? "s" : ""}:</b> the zones use the release that fits them best (about ${fmt(K.cC)}× your input) and what the model still misses near the samples. Choose <b>Model only</b> under “Where to sample” to compare.`);
  }
  if(soilTxt && soilTxt.conc != null){
    const st = soilTxt.ss, area = soilTxt.A >= 1e6 ? `${fmt(soilTxt.A / 1e6)} km²` : `${fmt(soilTxt.A)} m²`;
    L.push(st[0] === "crit" || st[0] === "warn" ? `<b>Soil at the source${I.medium === "air" ? " (footprint average)" : I.medium === "road" ? " (roadside strip)" : ""}:</b> ${fmt(soilTxt.conc)} mg/kg over ${area}, above the ${esc(st[2].replace(/: ([\d,.]+ mg\/kg)$/, " ($1)"))}. <b>Investigate this area first for removal or cover.</b>` : `<b>Soil at the source:</b> ${fmt(soilTxt.conc)} mg/kg over ${area}, below Swiss soil values.`);
  }
  if(soilLike(I) && ser){
    const dk = ser.B.down + ser.B.fp;
    if(dk > 0) L.push(`<b>Downslope:</b> ${fmt(dk)} kg washed off by year ${t}${T ? ` along the ${fmt(Math.round(T.pathLen / 10) * 10)} m runoff path${T.stop === "stream" ? " to the stream" : ""}` : ""}. Sample the field edge and where the path flattens.`);
  }
  if(c && c.why === "river") L.push("A river release follows the river, not the land: see the mass budget for where it settles.");
  else if(c && c.why === "karst") L.push("<b>Karst:</b> water runs through conduits to springs, often kilometres away within days, so a plume shape would mislead. Turn on <b>Tracer tests</b> to see where tracer tests were run nearby; their results (which springs the water reached, and how fast) are held by the canton. Sample springs after heavy rain.");
  else if(c && c.why === "nodir") L.push("<b>Groundwater:</b> set the flow direction to draw where the plume goes.");
  else if(f){
    const pre = c.dir.src === "user" ? "" : " (direction from terrain, not yet set by you)";
    if(f.bgOver) L.push(`Background groundwater (${fmt(c.PC.bg)} µg/L) already exceeds the ${esc(lim.name)}, so the zones show where the release adds at least 10% of the limit on top.`);
    if(f.zB) L.push(`<b>Groundwater above the ${esc(lim.name)} (${lim.v} µg/L):</b> up to ${fmt(Math.round(f.zB.len))} m downstream and ${fmt(Math.round(f.zB.wid))} m wide by year ${t}${pre}. <b>Check wells and springs in the red zone first.</b>`);
    else L.push(`<b>Groundwater:</b> no zone above the ${esc(lim.name)} at the best estimate by year ${t}${pre}.`);
    if(f.zP && (!f.zB || f.zP.len > f.zB.len * 1.2 + f.dx)) L.push(`<b>Possibly above the limit</b> (at least 10% of runs): up to ${fmt(Math.round(f.zP.len))} m downstream. Consider monitoring wells at the edge of the amber zone.`);
    if(soilLike(I) && I.aq === "porous" && !(I.fastShare > 0) && c.oC.tArr > t) L.push(`Seepage needs ${c.oC.tArr > 1e6 ? "more than a million" : "about " + fmt(c.oC.tArr)} years to reach the water table by slow matrix flow. Shooting-range data show metals can arrive in decades through fast paths: test that with the fast-path share (Budget & floods tab).`);
    if(c.PC.vr * 100 < 5) L.push(`${METALS[m].name} moves only about ${c.PC.vr * 100 < 1 ? fmt(c.PC.vr * 1e4) + " cm" : fmt(c.PC.vr * 100) + " m"} per century in this aquifer, so any zone stays close to the source.`);
    if(I.aq === "fractured") L.push("Fractured rock: the plume is drawn as if the rock were evenly porous. Real flow follows fractures, so treat the shape as a rough corridor.");
  }
  L.push("Turn on <b>Cantonal protection zones</b> to see whether S1–S3 zones of drinking-water wells or springs lie in the coloured area.");
  SP.act = L.map(x => x.replace(/<[^>]+>/g, ""));
  $("#spAct").innerHTML = L.map(x => `<li>${x}</li>`).join("");
}

/* ================= FORMS BY PHASE: five condition scenarios ================= */
// Each scenario changes the conditions on top of the user's inputs; the mass budget is rerun for it,
// then each compartment's mass is split into chemical forms with the indicative rules in FORM_RULES.
const SCEN = [
  {k:"today", label:"Today as entered", what:"Your inputs, unchanged", mod:I => I},
  {k:"wet", label:"Waterlogged, reducing soil", what:"Soil permanently waterlogged; aquifer anoxic (iron-reducing)", mod:I => Object.assign(I, {drain:"perm", redox:I.redox === "sulfidic" ? "sulfidic" : "anoxic"})},
  {k:"acid", label:"Acidified soil", what:"Soil pH 1.5 units lower", mod:I => Object.assign(I, {pH:Math.max(3.5, Math.round((I.pH - 1.5) * 10) / 10)})},
  {k:"flood", label:"Extreme floods every ~10 years", what:"Random 1-in-10-year floods with your flood settings (best estimate spreads them evenly)", mod:I => Object.assign(I, {flood:"rp10"})},
  {k:"lake", label:"Anoxic lake bottom and wetlands", what:"Lake bottom water permanently anoxic; many wetlands in the catchment", mod:I => Object.assign(I, {lakeO2:"perm", wet:"many"})}
];
const SCEN_KEYS = ["drain", "redox", "pH", "flood", "lakeO2", "wet"];
// fixed colour slot per form, so a colour always means the same form, in every phase and scenario
const FORM_DEF = {
  As:[{k:"orig", label:"Original form, not yet weathered"}, {k:"asV_s", label:"Arsenate As(V) on iron oxides"}, {k:"asIII_s", label:"Arsenite As(III) in reduced solids"}, {k:"asS", label:"Arsenic sulfides"},
      {k:"asV_d", label:"Arsenate As(V), dissolved"}, {k:"asIII_d", label:"Arsenite As(III), dissolved"}, {k:"asMe", label:"Methylated arsenic, dissolved"}, {k:"dust", label:"Arsenic on dust particles"}],
  Hg:[{k:"orig", label:"Original form, not yet weathered"}, {k:"hgOM", label:"Hg(II) bound to organic matter"}, {k:"hgS", label:"Mercury sulfide HgS, formed"}, {k:"meHg", label:"Methylmercury"},
      {k:"hgD", label:"Dissolved Hg(II), bound to dissolved organic carbon"}, {k:"hg0", label:"Elemental Hg⁰ gas"}, {k:"dust", label:"Hg(II) on dust particles"}],
  Pb:[{k:"orig", label:"Original form, not yet weathered"}, {k:"pbSorb", label:"Pb on organic matter and oxides"}, {k:"pbCO3", label:"Lead carbonates"}, {k:"pbS", label:"Lead sulfide, formed"},
      {k:"pbPO4", label:"Lead phosphate (pyromorphite)"}, {k:"pbD", label:"Dissolved Pb, free and with organic carbon"}, {k:"dust", label:"Lead in dust particles"}],
  Cd:[{k:"orig", label:"Original form, not yet weathered"}, {k:"cdSorb", label:"Cd on clay, oxides and organic matter"}, {k:"cdCO3", label:"Cadmium carbonate (otavite)"}, {k:"cdS", label:"Cadmium sulfide, formed"},
      {k:"cdD", label:"Dissolved Cd²⁺ and chloride complexes"}, {k:"dust", label:"Cadmium on dust particles"}],
  Cu:[{k:"orig", label:"Original form, not yet weathered"}, {k:"cuOM", label:"Cu bound to organic matter"}, {k:"cuOx", label:"Cu on iron and manganese oxides and clay"}, {k:"cuCO3", label:"Copper carbonates (malachite)"},
      {k:"cuS", label:"Copper sulfide, formed"}, {k:"cuDOC", label:"Dissolved Cu bound to organic carbon"}, {k:"cuD", label:"Free Cu²⁺ and inorganic complexes"}, {k:"dust", label:"Copper on dust particles"}],
  Zn:[{k:"orig", label:"Original form, not yet weathered"}, {k:"znSorb", label:"Zn on oxides, clay and organic matter"}, {k:"znCO3", label:"Zinc carbonates (smithsonite, hydrozincite)"}, {k:"znS", label:"Zinc sulfide, formed"},
      {k:"znD", label:"Dissolved Zn²⁺"}, {k:"dust", label:"Zinc on dust particles"}],
  Ni:[{k:"orig", label:"Original form, not yet weathered"}, {k:"niSorb", label:"Ni on oxides, clay and organic matter"}, {k:"niS", label:"Nickel sulfide, formed"}, {k:"niD", label:"Dissolved Ni²⁺"}, {k:"dust", label:"Nickel on dust particles"}],
  Cr:[{k:"orig", label:"Original form, not yet weathered"}, {k:"cr3s", label:"Cr(III) hydroxide and Cr(III) on organic matter"}, {k:"cr6s", label:"Chromate Cr(VI) on iron oxides"},
      {k:"cr6d", label:"Chromate Cr(VI), dissolved"}, {k:"cr3d", label:"Cr(III), dissolved with organic carbon"}, {k:"dust", label:"Chromium on dust particles"}]
};
const PHASES = [{k:"soil", label:"Soil and sediment"}, {k:"water", label:"Water"}, {k:"air", label:"Air"}];
// Indicative shares (assumptions from general geochemistry; see methods). r = soil redox 0 oxic / 1 periodically waterlogged / 2 permanently,
// a = aquifer 0 oxic / 1 suboxic / 2 anoxic / 3 sulfidic, l = lake bottom water 0 oxic / 1 seasonal / 2 permanent anoxia, s = sulfate factor
const FORM_RULES = {
  As:{
    soilSolid:(x, c) => { const f3 = [0.05, 0.3, 0.7][c.r]; return {asIII_s:x * f3, asV_s:x * (1 - f3)}; },
    soilWater:(x, c) => { const me = [0.02, 0.05, 0.1][c.r], f3 = [0.1, 0.5, 0.85][c.r]; return {asMe:x * me, asIII_d:x * (1 - me) * f3, asV_d:x * (1 - me) * (1 - f3)}; },
    gwWater:(x, c) => { const f3 = [0.05, 0.3, 0.8, 0.9][c.a]; return {asIII_d:x * f3, asV_d:x * (1 - f3)}; },
    gwSolid:(x, c) => c.a === 3 ? {asS:x * 0.6, asIII_s:x * 0.3, asV_s:x * 0.1} : {asIII_s:x * [0.05, 0.3, 0.8][c.a], asV_s:x * (1 - [0.05, 0.3, 0.8][c.a])},
    lakeWater:(x, c) => { const f3 = [0.05, 0.15, 0.3][c.l], me = {year:{oligo:0.03, meso:0.05, eu:0.1}, summer:{oligo:0.05, meso:0.1, eu:0.2}, winter:{oligo:0.02, meso:0.02, eu:0.03}}[c.season][c.troph]; return {asMe:x * me, asIII_d:x * (1 - me) * f3, asV_d:x * (1 - me) * (1 - f3)}; },
    sed:(x, c) => { const sS = [0, 0.2, 0.5][c.lY] * c.s, f5 = [0.7, 0.4, 0.15][c.lY]; return {asS:x * sS, asV_s:x * f5, asIII_s:x * (1 - sS - f5)}; },
    riverD:x => ({asV_d:x * 0.9, asIII_d:x * 0.1}), riverP:x => ({asV_s:x}),
    air:x => ({dust:x})
  },
  Hg:{
    soilSolid:(x, c) => { const me = [0.002, 0.01, 0.03][c.r], hs = [0, 0.05, 0.2][c.r]; return {meHg:x * me, hgS:x * hs, hgOM:x * (1 - me - hs)}; },
    soilWater:(x, c) => { const me = [0.02, 0.1, 0.3][c.r]; return {meHg:x * me, hgD:x * (1 - me)}; },
    gwWater:(x, c) => { const me = c.a >= 2 ? 0.05 : 0.01; return {meHg:x * me, hgD:x * (1 - me)}; },
    gwSolid:(x, c) => c.a === 3 ? {hgS:x * 0.5, hgOM:x * 0.5} : {hgOM:x},
    lakeWater:(x, c) => { const me = Math.min(0.4, [0.03, 0.1, 0.2][c.l] + c.wet + {oligo:0, meso:0.02, eu:0.05}[c.troph]) * {year:1, summer:0.7, winter:1.2}[c.season]; return {meHg:x * me, hgD:x * (1 - me)}; },
    sed:(x, c) => { const me = [0.004, 0.01, 0.02][c.lY], hs = [0.1, 0.3, 0.5][c.lY] * c.s; return {meHg:x * me, hgS:x * hs, hgOM:x * (1 - me - hs)}; },
    riverD:x => ({meHg:x * 0.02, hgD:x * 0.98}), riverP:x => ({hgOM:x}),
    air:(x, c) => c.form === "hg0" ? {hg0:x} : {dust:x}
  },
  Pb:{
    soilSolid:(x, c) => { const cb = c.pH >= 7.5 ? 0.4 : c.pH >= 6.5 ? 0.2 : 0, ps = [0, 0.05, 0.15][c.r], pp = c.pHigh ? 0.15 : 0; return {pbCO3:x * cb, pbS:x * ps, pbPO4:x * pp, pbSorb:x * (1 - cb - ps - pp)}; },
    soilWater:x => ({pbD:x}),
    gwWater:x => ({pbD:x}),
    gwSolid:(x, c) => c.a === 3 ? {pbS:x * 0.5, pbSorb:x * 0.5} : {pbSorb:x},
    lakeWater:x => ({pbD:x}),
    sed:(x, c) => { const ps = [0, 0.2, 0.5][c.lY] * c.s; return {pbS:x * ps, pbSorb:x * (1 - ps)}; },
    riverD:x => ({pbD:x}), riverP:x => ({pbSorb:x}),
    air:x => ({dust:x})
  },
  Cd:{
    soilSolid:(x, c) => { const cb = c.pH >= 7.5 ? 0.3 : c.pH >= 7 ? 0.1 : 0, cs = [0, 0.05, 0.2][c.r]; return {cdCO3:x * cb, cdS:x * cs, cdSorb:x * (1 - cb - cs)}; },
    soilWater:x => ({cdD:x}), gwWater:x => ({cdD:x}),
    gwSolid:(x, c) => c.a === 3 ? {cdS:x * 0.6, cdSorb:x * 0.4} : {cdSorb:x},
    lakeWater:x => ({cdD:x}),
    sed:(x, c) => { const cs = [0, 0.3, 0.6][c.lY] * c.s; return {cdS:x * cs, cdSorb:x * (1 - cs)}; },
    riverD:x => ({cdD:x}), riverP:x => ({cdSorb:x}), air:x => ({dust:x})
  },
  Cu:{
    soilSolid:(x, c) => { const cb = c.pH >= 7.5 ? 0.15 : 0, cs = [0, 0.05, 0.2][c.r], r = 1 - cb - cs; return {cuCO3:x * cb, cuS:x * cs, cuOM:x * r * 0.65, cuOx:x * r * 0.35}; },
    soilWater:x => ({cuDOC:x * 0.98, cuD:x * 0.02}),          // > 99% organically complexed in Swiss drainage water (Aldrich et al. 2002)
    gwWater:x => ({cuDOC:x * 0.7, cuD:x * 0.3}),
    gwSolid:(x, c) => c.a === 3 ? {cuS:x * 0.6, cuOx:x * 0.4} : {cuOx:x},
    lakeWater:x => ({cuDOC:x * 0.95, cuD:x * 0.05}),
    sed:(x, c) => { const cs = [0.1, 0.3, 0.6][c.lY] * c.s; return {cuS:x * cs, cuOM:x * (1 - cs)}; },
    riverD:x => ({cuDOC:x * 0.9, cuD:x * 0.1}), riverP:x => ({cuOM:x}), air:x => ({dust:x})
  },
  Zn:{
    soilSolid:(x, c) => { const cb = c.pH >= 7.5 ? 0.25 : c.pH >= 7 ? 0.1 : 0, zs = [0, 0.05, 0.2][c.r]; return {znCO3:x * cb, znS:x * zs, znSorb:x * (1 - cb - zs)}; },
    soilWater:x => ({znD:x}), gwWater:x => ({znD:x}),
    gwSolid:(x, c) => c.a === 3 ? {znS:x * 0.6, znSorb:x * 0.4} : {znSorb:x},
    lakeWater:x => ({znD:x}),
    sed:(x, c) => { const zs = [0, 0.3, 0.6][c.lY] * c.s; return {znS:x * zs, znSorb:x * (1 - zs)}; },
    riverD:x => ({znD:x}), riverP:x => ({znSorb:x}), air:x => ({dust:x})
  },
  Ni:{
    soilSolid:(x, c) => { const ns = [0, 0.03, 0.1][c.r]; return {niS:x * ns, niSorb:x * (1 - ns)}; },
    soilWater:x => ({niD:x}), gwWater:x => ({niD:x}),
    gwSolid:(x, c) => c.a === 3 ? {niS:x * 0.5, niSorb:x * 0.5} : {niSorb:x},
    lakeWater:x => ({niD:x}),
    sed:(x, c) => { const ns = [0, 0.2, 0.4][c.lY] * c.s; return {niS:x * ns, niSorb:x * (1 - ns)}; },
    riverD:x => ({niD:x}), riverP:x => ({niSorb:x}), air:x => ({dust:x})
  },
  Cr:{
    // f6: share of Cr as chromate, by soil drainage or aquifer redox (crF6); dissolved Cr(VI) share follows from its far lower Kd
    soilSolid:(x, c) => { const f6 = crF6({sp:c.sp, drain:CR_DRAIN[c.r]}); return {cr6s:x * f6, cr3s:x * (1 - f6)}; },
    soilWater:(x, c) => { const w6 = crW6(crF6({sp:c.sp, drain:CR_DRAIN[c.r]})); return {cr6d:x * w6, cr3d:x * (1 - w6)}; },
    gwWater:(x, c) => { const w6 = crW6(crF6({sp:c.sp, redox:CR_REDOX[c.a]})); return {cr6d:x * w6, cr3d:x * (1 - w6)}; },
    gwSolid:(x, c) => { const f6 = crF6({sp:c.sp, redox:CR_REDOX[c.a]}); return {cr6s:x * f6, cr3s:x * (1 - f6)}; },
    lakeWater:(x, c) => { const f6 = [0.7, 0.5, 0.2][c.l]; return {cr6d:x * f6, cr3d:x * (1 - f6)}; },
    sed:(x, c) => { const f6 = [0.05, 0.01, 0][c.lY]; return {cr6s:x * f6, cr3s:x * (1 - f6)}; },
    riverD:(x, c) => { const f6 = c.sp === "VI" ? 0.7 : 0.2; return {cr6d:x * f6, cr3d:x * (1 - f6)}; }, riverP:x => ({cr3s:x}), air:x => ({dust:x})
  }
};
const CR_DRAIN = ["well", "periodic", "perm"], CR_REDOX = ["oxic", "suboxic", "anoxic", "sulfidic"];
// share of dissolved Cr that is Cr(VI) when a share f6 of all Cr is Cr(VI): chromate is about 500 times less sorbed than Cr(III)
const crW6 = f6 => f6 > 0 ? f6 * 500 / (f6 * 500 + 1 - f6) : 0;
function formSplit(I, m, b){
  const o = b.o, B = b.B, R = FORM_RULES[m], F = {soil:{}, water:{}, air:{}}, form = FORMS[m].find(f => f.id === I.form) || FORMS[m][0];
  let harvest = 0;
  const put = (ph, obj) => { for(const k in obj){ const v = obj[k]; if(v > 0) F[ph][k] = (F[ph][k] || 0) + v; } };
  const c = {r:I.drain === "perm" ? 2 : I.drain === "periodic" ? 1 : 0, a:{oxic:0, suboxic:1, anoxic:2, sulfidic:3}[I.redox] || 0,
    l:lakeLevel(I), lY:lakeLevel(I, true), season:I.season || "year", troph:I.troph || "meso", s:I.so4 === "low" ? 0.5 : 1, wet:{none:0, some:0.02, many:0.05}[I.wet] || 0, pH:I.pH, pHigh:I.pstat === "high", form:I.form, sp:form.sp};
  if(soilLike(I)){
    const fr = Math.min(1, I.reactive / 100), soilM = B.top + B.down + B.fp + B.regDep;
    const fwTop = I.theta / (I.theta + I.rhob * o.Kd), fwSub = I.theta / (I.theta + I.rhob * o.kdSub);
    put("soil", {orig:soilM * (1 - fr)});
    put("soil", R.soilSolid(soilM * fr * (1 - fwTop), c)); put("water", R.soilWater(soilM * fr * fwTop, c));
    put("soil", R.soilSolid(B.sub * (1 - fwSub), c)); put("water", R.soilWater(B.sub * fwSub, c));
  }
  put("water", R.gwWater(B.gwD, c)); put("soil", R.gwSolid(B.gwS, c));
  put("water", R.lakeWater(B.lakeW, c)); put("soil", R.sed(B.sed, c));
  const trap = b.lake ? I.trapEff / 100 : 0, dsh = b.fdB / (b.fdB + (1 - b.fdB) * (1 - trap) || 1);
  put("water", R.riverD(B.out * dsh, c)); put("water", R.riverP(B.out * (1 - dsh), c));
  put("soil", R.soilSolid(B.litter + B.treat, c));
  put("water", m === "Hg" ? {hgD:B.snow} : {dust:B.snow});
  if(m === "Hg"){ const g = Math.min(B.air, b.airGas || 0); put("air", {hg0:g + B.rem + B.evas + B.reEm}); put("air", R.air(B.air - g, Object.assign({}, c, {form:"dust"}))); }
  else { put("air", R.air(B.air, c)); harvest = B.rem; }
  const tot = {}; PHASES.forEach(p => { tot[p.k] = Object.values(F[p.k]).reduce((a, v) => a + v, 0); });
  return {F, tot, harvest, rel:b.rel, origLabel:form.label};
}
function formsRun(I0, m){
  const T = I0.budT;
  return SCEN.map(sc => {
    const I = sc.mod(clone(I0)), same = sc.k !== "today" && SCEN_KEYS.every(k => I[k] === I0[k]);
    const b = budget(I, m, ONES, T, floodPlan(I.flood, T, null));
    return {sc, I, same, T, ...formSplit(I, m, b)};
  });
}
const formLabel = (m, k, origLabel) => k === "orig" ? `Original form: ${origLabel}` : (FORM_DEF[m].find(f => f.k === k) || {label:k}).label;
function renderForms(){
  const box = $("#formsBody"); if(!box || !RES || !RES.forms) return;
  const m = S.metal, FD = FORM_DEF[m], runs = RES.forms, T = runs[0].T, slot = k => FD.findIndex(f => f.k === k) + 1;
  $("#formsTitle").textContent = `Which forms, in which phase, after ${T} year${T > 1 ? "s" : ""}: five scenarios`;
  const used = new Set(); runs.forEach(r => PHASES.forEach(p => Object.keys(r.F[p.k]).forEach(k => used.add(k))));
  const legend = FD.filter(f => used.has(f.k)).map(f => `<span><i class="fsw fs${slot(f.k)}"></i>${esc(formLabel(m, f.k, runs[0].origLabel))}</span>`).join("");
  const cell = (r, p) => {
    const tot = r.tot[p.k], share = r.rel > 0 ? tot / r.rel : 0;
    if(!(tot > 0)) return `<div class="fcell empty"><div class="fph"><span>${esc(p.label)}</span><b>0%</b></div><p class="fnone">None</p></div>`;
    const items = Object.entries(r.F[p.k]).map(([k, v]) => [k, v / tot]).sort((a, b) => slot(a[0]) - slot(b[0]));
    const bar = items.filter(([, f]) => f > 0).map(([k, f]) => `<i class="fseg fs${slot(k)}" style="flex-grow:${Math.max(f, 0.004).toFixed(4)}" title="${esc(formLabel(m, k, r.origLabel))}: ${fmtPct(f)} of this phase, ${fmtPct(f * share)} of all released"></i>`).join("");
    const top = items.slice().sort((a, b) => b[1] - a[1]).slice(0, 3).filter(([, f]) => f >= 0.01);
    return `<div class="fcell"><div class="fph"><span>${esc(p.label)}</span><b>${fmtPct(share)}</b></div><div class="fbar" role="img" aria-label="${esc(p.label)}: ${esc(top.map(([k, f]) => formLabel(m, k, r.origLabel) + " " + fmtPct(f)).join(", "))}">${bar}</div>
      <ul class="ftop">${top.map(([k, f]) => `<li><i class="fsw fs${slot(k)}"></i>${esc(formLabel(m, k, r.origLabel))} <b>${fmtPct(f)}</b></li>`).join("")}</ul></div>`;
  };
  // the biggest shift against today, in percentage points of a phase (forms) or of the total (phases)
  const base = runs[0], shr = (r, p, k) => r.tot[p] > 0 ? (r.F[p][k] || 0) / r.tot[p] : 0;
  const change = r => {
    if(r === base || r.same) return "";
    let best = null;
    PHASES.forEach(p => {
      const dp = r.tot[p.k] / r.rel - base.tot[p.k] / base.rel;
      if(!best || Math.abs(dp) > Math.abs(best.d)) best = {d:dp, txt:`<b>${esc(p.label)}</b> ${fmtPct(base.tot[p.k] / base.rel)} → ${fmtPct(r.tot[p.k] / r.rel)} of the metal`};
      new Set([...Object.keys(r.F[p.k]), ...Object.keys(base.F[p.k])]).forEach(k => {
        const d = shr(r, p.k, k) - shr(base, p.k, k);
        if(Math.abs(d) > Math.abs(best.d)) best = {d, txt:`<b>${esc(formLabel(m, k, r.origLabel))}</b> in ${esc(p.label.toLowerCase())}: ${fmtPct(shr(base, p.k, k))} → ${fmtPct(shr(r, p.k, k))}`};
      });
    });
    return best && Math.abs(best.d) >= 0.005 ? `<span class="fchg">Biggest change from today: ${best.txt}</span>` : `<span class="fchg">Little change from today</span>`;
  };
  const rows = runs.map((r, i) => `<div class="frow"><div class="fscen"><b>${i + 1}. ${esc(r.sc.label)}</b><span>${esc(r.same ? "Same as today for your inputs" : r.sc.what)}</span>${change(r)}${r.harvest > 0 ? `<span>Removed with harvest: ${fmtPct(r.harvest / r.rel)}</span>` : ""}</div>${PHASES.map(p => cell(r, p)).join("")}</div>`).join("");
  // what changes: the main form in water across scenarios
  const mainW = runs.map(r => { const e = Object.entries(r.F.water).sort((a, b) => b[1] - a[1])[0]; return e ? `${formLabel(m, e[0], r.origLabel)} (${fmtPct(e[1] / r.tot.water)})` : null; });
  const tbl = `<details class="sc-table"><summary>Show as a table</summary><div class="tbl-wrap"><table><thead><tr><th>Scenario</th><th>Phase</th><th>Form</th><th>Share of phase</th><th>Share of all released</th><th>Mass</th></tr></thead><tbody>${runs.map((r, i) => PHASES.map(p => Object.entries(r.F[p.k]).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<tr><td>${i + 1}. ${esc(r.sc.label)}</td><td>${esc(p.label)}</td><td>${esc(formLabel(m, k, r.origLabel))}</td><td>${fmtPct(v / r.tot[p.k])}</td><td>${fmtPct(v / r.rel)}</td><td>${fmt(v)} kg</td></tr>`).join("")).join("")).join("")}</tbody></table></div></details>`;
  box.innerHTML = `<div class="flegend">${legend}</div><div class="fgrid"><div class="frow fhead"><span>Scenario</span>${PHASES.map(p => `<span>${esc(p.label)}</span>`).join("")}</div>${rows}</div>
    <p class="fsum">${mainW.some(Boolean) ? `<b>Main form in water:</b> ${runs.map((r, i) => `${i + 1}. ${esc(mainW[i] || "none")}`).join(" · ")}.` : ""}</p>${tbl}`;
}

/* ================= WHERE TO ACT FIRST: SCREENING PRIORITY (0.15.0) =================
   A transparent rule set, not a legal classification. Each source–pathway–receptor link is rated by
   consequence (who or what is exposed), time to impact, the share of uncertainty runs above the Swiss value,
   measured values the user imported, and a stress test under harsher conditions. The user can override it. */
const PRIO_CAT = {
  act:{label:"Act now", pill:"crit", rank:0},
  measure:{label:"Measure first", pill:"check", rank:1},
  monitor:{label:"Monitor", pill:"warn", rank:2},
  record:{label:"Record only", pill:"info", rank:3}
};
const PRIO_SEV = {3:"High: people directly (drinking water, children, breathing, fish eaters)", 2:"Medium: crops, streams, groundwater, seepage at a contaminated site", 1:"Low: soil life and fertility"};
const PRIO_TCOL = [{k:0, label:"Now"}, {k:1, label:"Within 5 years"}, {k:2, label:"5–25 years"}, {k:3, label:"Later or not expected"}];
const ACT_LEAD = 5;   // years a remedy typically needs from planning to effect (assumption)
// measured media in the import, and which links they inform
const MEAS_MED = {gw:"Groundwater or spring", seep:"Seepage water or eluate", river:"River or lake water", soil:"Topsoil", air:"Air (PM10)", dep:"Dust deposition"};
const MEAS_UNIT = {gw:"µg/L", seep:"µg/L", river:"µg/L", soil:"mg/kg", air:"ng/m³", dep:"µg/(m²·d)"};
const MEAS_POS = {src:"At or below the source", down:"Downstream or downgradient", ref:"Reference (background)"};
function measFor(I, m, med){
  const xs = (I.meas || []).filter(x => x.metal === m && x.med === med && x.pos !== "ref");
  if(!xs.length) return null;
  const det = xs.filter(x => !x.nd), max = det.length ? Math.max(...det.map(x => x.v)) : Math.max(...xs.map(x => x.v));
  return {n:xs.length, max, allNd:!det.length, unit:MEAS_UNIT[med]};
}
// stress scenarios: harsher but plausible conditions; the same core equations with changed inputs
const STRESS = [
  {k:"wet", label:"waterlogged soil, anoxic aquifer", mod:I => Object.assign(I, {drain:"perm", redox:I.redox === "sulfidic" ? "sulfidic" : "anoxic"})},
  {k:"acid", label:"soil pH 1.5 units lower", mod:I => Object.assign(I, {pH:Math.max(3.5, Math.round((I.pH - 1.5) * 10) / 10)})},
  {k:"storm", label:"storm runoff", water:"storm", mod:I => I},
  {k:"low", label:"low river flow", mod:I => Object.assign(I, {Q:num(I.q347) > 0 ? num(I.q347) : I.Q / 3})}
];
const STRESS_FIELD = {gw:o => o.cgw, seep:o => o.cw, soil:o => o.Ctot, riverE:o => o.rivD, riverD:o => o.cD};
function stressOf(I, m, fieldKey, lim){
  if(!STRESS_FIELD[fieldKey] || !(lim > 0)) return [];
  const out = [], keepW = S.water;
  for(const sc of STRESS){
    if((sc.k === "storm" || sc.k === "low") && !fieldKey.startsWith("river")) continue;
    if((sc.k === "wet" || sc.k === "acid") && fieldKey.startsWith("river") && !soilLike(I)) continue;
    try{
      if(sc.water) S.water = sc.water;
      const o = core(sc.mod(clone(I)), m, ONES), v = STRESS_FIELD[fieldKey](o);
      if(v > lim) out.push(sc.label);
    } finally { S.water = keepW; }
  }
  return out;
}
// for crops and gardens: the lowest of the VBBo trigger value and the AltlV remediation value for that use, else the VBBo guide value
function soilLimLow(m, land){
  const c = [trigOf(m, land), m === "Cr" ? null : land === "garden" ? LIM.remGarden[m] : LIM.remAgri[m]].filter(x => x > 0);
  if(c.length){ const v = Math.min(...c); return {v, name:v === trigOf(m, land) ? `VBBo trigger value for ${land === "garden" ? "food crops" : m === "Cu" ? "fodder crops" : "food and fodder crops"}` : `AltlV remediation value for ${land === "garden" ? "gardens and playgrounds" : "agriculture"}`}; }
  return LIM.guide[m] ? {v:LIM.guide[m], name:"VBBo guide value"} : null;
}
const tCol = t => !(t > 0.1) ? 0 : t <= ACT_LEAD ? 1 : t <= 25 ? 2 : 3;
function prioLinks(I, m, R, o){
  const rows = R.rows, row = id => rows.find(r => r.id === id), MC = R.MC, links = [];
  const pexOf = (r, lim) => { if(!r || !(lim > 0)) return null; if(r.mc && r.mc.f){ const v = MC.map(r.mc.f).filter(x => isFinite(x)); return v.length ? v.filter(x => x > lim).length / v.length : null; } return r.v > lim ? 1 : 0; };
  const add = L => { if(!L.row) return; L.v = L.row.v; L.ratio = L.lim > 0 ? L.v / L.lim : null; L.pex = L.lim > 0 ? pexOf(L.row, L.lim) : null; links.push(L); };
  const gwRel = I.medium === "gw", fastSet = I.aq !== "porous" || num(I.fastShare) > 0;
  // groundwater: drinking water or the groundwater resource (protected by the GSchV whether used or not)
  const gwRow = row("gwPot") || row("gwC");
  if(gwRow){
    const drink = I.drink === "yes", lim = drink ? LIM.tbdv[m] : LIM.altl1[m];
    const t = gwRel ? o.tW : fastSet ? 0.5 : o.tArr;
    add({id:"gw", rec:drink ? "Drinking water from groundwater" : "Groundwater resource", path:gwRel ? "Plume in the aquifer to the well or spring" : "Seepage from the topsoil to the water table",
      sev:drink ? 3 : 2, row:gwRow, lim, limName:drink ? "drinking-water limit (TBDV)" : "AltlV concentration value", med:"gw", field:"gw", t,
      ttxt:gwRel ? `travel time to the well about ${fmtYr(o.tW)} years` : fastSet ? "fast paths (karst, fractured rock or your fast-path share): months to a few years" : `about ${fmtYr(o.tArr)} years to the water table by matrix flow`,
      slowTiming:!gwRel && !fastSet});
  }
  const pore = row("pore");
  if(pore) add({id:"seep", rec:"Groundwater below the site (AltlV seepage value)", path:"Seepage water leaving the topsoil", sev:2, row:pore, lim:LIM.altl1[m], limName:"AltlV concentration value", med:"seep", field:"seep", t:0, ttxt:"seepage leaves the topsoil now"});
  const sb = row("sbPore");
  if(sb) add({id:"sb", rec:"Groundwater below the range (antimony)", path:"Antimony in seepage water", sev:2, row:sb, lim:10, limName:"AltlV value for antimony", med:null, t:0, ttxt:"seepage leaves the topsoil now"});
  const soilC = row("soilC");
  if(soilC){
    const L0 = {path:"Topsoil at the source", row:soilC, med:"soil", field:"soil", t:0, ttxt:"the topsoil is affected now"};
    if(I.land === "garden"){
      const sl = soilLimLow(m, "garden");
      if(sl) add(Object.assign({}, L0, {id:"child", rec:"Children playing, garden produce", sev:3, lim:sl.v, limName:sl.name}));
      const dose = row("dose");
      if(dose && dose.mc && dose.mc.lim) add({id:"dose", rec:"Children swallowing soil", path:"Hand-to-mouth soil ingestion", sev:3, row:dose, lim:dose.mc.lim / 10, limName:"10% of the health reference (the share allotted to soil)", med:null, t:0, ttxt:"exposure happens now"});
    } else if(I.land === "agri"){ const sl = soilLimLow(m, "agri"); if(sl) add(Object.assign({}, L0, {id:"crops", rec:"Food and fodder crops", sev:2, lim:sl.v, limName:sl.name})); }
    else if(LIM.guide[m]) add(Object.assign({}, L0, {id:"soillife", rec:"Soil life and fertility", sev:1, lim:LIM.guide[m], limName:"VBBo guide value"}));
  }
  const rv = row("swQ347") || row("rivE") || row("rivD");
  if(rv){
    const g = LIM.gschv[m];
    add({id:"river", rec:"Stream life", path:rv.id === "swQ347" ? "Treatment-plant effluent at low flow" : rv.id === "rivE" ? "Eroded soil reaching the river" : "Release to the river", sev:2, row:rv, lim:g || (m === "As" ? 10 : null), limName:g ? "GSchV value (dissolved)" : "drinking-water limit (no GSchV value for As)", med:"river", field:rv.id === "rivE" ? "riverE" : "riverD", t:0, ttxt:"the river carries it now"});
  }
  const airC = row("airC");
  if(airC) add({id:"air", rec:"People breathing nearby", path:"Fine dust at the most exposed point", sev:3, row:airC, lim:AIR_LIM[m] ? AIR_LIM[m].v : null, limName:AIR_LIM[m] ? AIR_LIM[m].txt.split(":")[0] : "no air limit", med:"air", t:0, ttxt:"annual mean while the release runs"});
  const dep = row("dep");
  if(dep && !isPulse(I)) add({id:"dep", rec:"Soil and crops around the stack", path:"Dust deposition at the most exposed point", sev:2, row:dep, lim:LIM.lrvDep[m] || null, limName:"LRV deposition limit", med:"dep", t:0, ttxt:"annual mean while the release runs"});
  const me = row("methyl");
  if(me) add({id:"fish", rec:"People eating fish", path:"Methylmercury in lakes downstream", sev:I.fish !== "none" ? 3 : 2, row:me, lim:null, statusOnly:true, limName:"methylation index", med:null, t:0, ttxt:"methylation runs where water is oxygen-poor"});
  // background-only value of each link, so a background above the value is not blamed on the release
  const crVI = m === "Cr" && formOf().sp === "VI";
  const bgOf = L => L.id === "child" || L.id === "crops" || L.id === "soillife" ? o.bg : L.id === "dose" ? (crVI ? 0 : o.Ctot > 0 ? L.v * o.bg / o.Ctot : 0)
    : L.id === "seep" ? (isFinite(o.cwAdd) ? Math.max(0, o.cw - o.cwAdd) : null) : L.id === "gw" ? num(I.bgGw[m]) : L.id === "river" ? num(I.bgRiv[m]) : null;
  // measured values, stress test and the suggested category
  links.forEach(L => {
    L.bgv = bgOf(L);
    L.meas = L.med ? measFor(I, m, L.med) : null;
    L.stress = L.field && L.lim > 0 && L.v <= L.lim ? stressOf(I, m, L.field, L.lim) : [];
    L.tc = tCol(L.t);
    Object.assign(L, prioCat(L));
  });
  return links.sort((a, b) => PRIO_CAT[a.cat].rank - PRIO_CAT[b.cat].rank || b.sev - a.sev || a.tc - b.tc);
}
// the rule set, in order; the first rule that applies decides
function prioCat(L){
  if(L.statusOnly){
    const s = L.row.status;
    return s === "crit" ? {cat:"measure", why:"High methylation potential: measure methylmercury in fish and sediment before acting"} : s === "warn" ? {cat:"monitor", why:"Moderate methylation potential"} : {cat:"record", why:"Low methylation potential"};
  }
  if(!(L.lim > 0)) return {cat:"record", why:"No Swiss value to compare with: record the result and compare with measurements"};
  const M = L.meas, pex = L.pex == null ? (L.ratio > 1 ? 1 : 0) : L.pex;
  if(M && !M.allNd && M.max > L.lim) return {cat:"act", why:`Measured ${fmt(M.max)} ${M.unit} is above the ${L.limName} (${fmt(L.lim)})`};
  if(L.bgv > L.lim){   // background alone above the value: judge the release by what it adds
    const inc = Math.max(0, L.v - L.bgv), bt = `The background alone is above the ${L.limName} (${fmt(L.bgv)} vs ${fmt(L.lim)} ${L.row.unit})`;
    if(inc < 0.1 * L.lim) return {cat:"record", bgAbove:true, why:`${bt} and this release adds only ${fmt(inc)}: a question for the canton's soil or water monitoring, not a reason to act on this source`};
    if(inc < L.lim) return {cat:"monitor", bgAbove:true, why:`${bt}; this release adds ${fmt(inc)}, ${fmtPct(inc / L.lim)} of the value, to an exposure that is already above it`};
  }
  if(M && pex >= 0.5 && M.max <= L.lim) return {cat:"measure", why:`The model says above, but your ${M.n} measured value${M.n > 1 ? "s are" : " is"} below the ${L.limName}: resolve the disagreement before acting`};
  if(pex >= 0.9){
    if(L.sev === 1) return {cat:"measure", why:"Above the soil guide value: confirm it and find the cause (VBBo)"};
    if(L.tc <= 1) return {cat:"act", why:`At least 90% of the runs are above the ${L.limName}, and the impact is ${L.tc ? "within 5 years" : "already happening"}`};
    if(L.slowTiming) return {cat:"measure", why:"Above, but only later by slow matrix flow; the validation shows real arrival can be decades sooner, so test for fast paths now"};
    return {cat:"monitor", why:`Above, but expected ${L.tc === 2 ? "in 5–25 years" : "later than 25 years"}: monitor and plan`};
  }
  if(pex >= 0.1) return {cat:"measure", why:`${fmt(pex * 100)}% of the runs are above the ${L.limName}: the outcome is open, and a measurement can decide it`};
  if(L.stress.length) return {cat:"monitor", why:`Below today, but above with ${L.stress.join(" or ")}`};
  if(L.ratio >= 0.5) return {cat:"monitor", why:`Below, but within a factor of 2 of the ${L.limName}`};
  return {cat:"record", why:`Below the ${L.limName} in more than 90% of the runs${M ? ", and in your measurements" : ""}`};
}
const prioEff = L => { const o = (INP.prio || {})[L.id]; return o && PRIO_CAT[o.cat] ? o.cat : L.cat; };
// cheap measures that help in every scenario
function noRegret(I, m, links){
  const out = [], has = c => links.some(L => prioEff(L) === c), any = has("act") || has("measure") || has("monitor");
  const bgL = links.filter(L => L.bgAbove && prioEff(L) === "record");
  if(bgL.length) out.push(`The natural or diffuse background is already above the value for ${bgL.map(L => L.rec.toLowerCase()).join(" and ")}: ask the canton whether this is known from its monitoring${bgL.some(L => L.id === "dose" || L.id === "child") ? "; the usual garden advice (wash hands and vegetables, cover bare soil where children play) applies regardless of this source" : ""}.`);
  if(!any) return out;
  out.push("Stop or reduce the source first: every other measure works better once no new metal arrives.");
  if(soilLike(I) && RES && RES.o0 && RES.o0.kE > RES.o0.kL) out.push("Keep the soil covered (vegetation, mulch, buffer strips): erosion is the main way the metal leaves this soil.");
  if(soilLike(I) && I.pH < 6 && ["Cd", "Zn", "Ni", "Pb", "Cu"].includes(m)) out.push("Lime the soil towards pH 6.5–7: it lowers mobility and crop uptake of this metal.");
  if(I.land === "garden" && links.some(L => (L.id === "child" || L.id === "dose") && prioEff(L) !== "record")) out.push("Until results are in: no vegetables on bare affected soil, cover play areas with clean soil or turf, wash hands and vegetables.");
  if(links.some(L => L.id === "gw" && prioEff(L) !== "record") && I.drink === "yes") out.push("Tell the water supplier and add the metal to the routine analysis of the nearest wells and springs.");
  if(m === "Cr" && formOf().sp === "VI") out.push("Avoid adding oxidants or manganese-rich material; keep the soil moist and rich in organic matter, which reduces Cr(VI).");
  if(m === "As" && I.drain !== "well") out.push("Avoid waterlogging and phosphate fertiliser on this soil: both release arsenic.");
  return out;
}

/* ================= WHAT TO MEASURE NEXT (0.15.0) ================= */
// direct measurements of the exposed medium, by link
const MP = {
  gw:{what:"Groundwater: dissolved and total metal", where:"At least one well or spring upgradient (background) and two downgradient, as close to the source as possible (rarely more than 30 m away), with water levels in all of them (they also give the flow direction)", how:"Filter on site (0.45 µm) for the dissolved metal; on site O₂, pH, conductivity, temperature, Eh and turbidity; in the lab Fe²⁺, Mn²⁺, nitrate and sulfate; avoid carry-over between wells and leave the lab analyses to the lab in charge", when:"Preliminary investigation: at least 4 samplings a year downgradient and 2 upgradient, at high and low groundwater (spring and autumn); detailed investigation: 2 more a year inside the expected plume; in karst also within days after heavy rain"},
  seep:{what:"Seepage water or an eluate test", where:"Topsoil from the most affected part of the source; suction cups below the root zone for field values", how:"Eluate test with the method used for AltlV assessments; filtered suction-cup samples", when:"Eluates any time; suction cups in spring and after wet periods"},
  soil:{what:"Topsoil and a depth profile", where:"Composite samples (0–20 cm) on a grid over the source area, two reference samples outside it, and one profile (0–20, 20–40, 40–80 cm) at the most affected spot", how:"Total content as used for the VBBo values; also pH, organic carbon, oxalate iron and texture. In the profile also pH and carbonate down to the soil base: the subsoil holds the metal back on its way to groundwater. Take about 200 g of sample per millimetre of the largest grain", when:"Any time; before tillage or earthworks"},
  child:{what:"Play areas, beds and garden produce", where:"0–5 cm where children play, 0–20 cm in beds; leafy and root vegetables", how:"Total content; an in-vitro bioaccessibility test to replace the 100% default", when:"Soil any time; vegetables at harvest"},
  crops:{what:"Crops and the soluble soil fraction", where:"Edible parts of the main crops on the affected field and on a reference field", how:"Total content in the crops; NaNO₃-extractable metal in the soil (VBBo soluble values exist for Cd, Cu, Ni and Zn)", when:"At harvest"},
  river:{what:"River water: dissolved and total, with suspended sediment", where:"Upstream and downstream of the inflow or the eroding field", how:"Filtered (0.45 µm) and unfiltered samples, suspended sediment and DOC; discharge from the nearest FOEN station (Import data tab)", when:"At base flow and during at least one storm, ideally the first flush after a dry spell"},
  air:{what:"Dust deposition and fine dust", where:"At the most exposed point (see the deposition zone on the spread map) and at a reference site", how:"Bulk deposition gauges (Bergerhoff) for a full year; PM10 filters if the air value is near the limit; moss samples to map the pattern", when:"A full year: the Swiss values are annual means"},
  fish:{what:"Methylmercury in fish and sediment, and bottom-water oxygen", where:"Predatory fish and surface sediment downstream; the deepest point of the lake", how:"Total mercury and methylmercury; an oxygen profile", when:"Fish any time; oxygen in late summer"},
  fast:{what:"A test for fast paths to groundwater", where:"At the most affected spot of the source", how:"A depth profile of the metal (0–20, 20–40, 40–80 cm, deeper if possible) or a dye-tracer infiltration test. Metal already below 40 cm means matrix flow describes this site too slowly", when:"Any time"},
  dir:{what:"Groundwater flow direction", where:"Water levels in at least three wells or piezometers around the source, or the canton's groundwater map", how:"Level the well heads and measure the depth to water on the same day; the direction is down the slope of the water table", when:"Once; repeat at high and low water if the wells are near a river"}
};
const MP_MED = {gw:"gw", seep:"seep", sb:"seep", child:"child", dose:"child", crops:"crops", soillife:"soil", river:"river", air:"air", dep:"air", fish:"fish"};
const MP_DONE = {gw:"gw", seep:"seep", soil:"soil", child:"soil", crops:"soil", river:"river", air:"air"};
// metal-specific additions, only for the measurements they concern
const MP_METAL = {
  As:{keys:["gw", "seep", "river"], txt:"speciate As(III) and As(V)"},
  Cr:{keys:["gw", "seep", "river", "soil", "child", "crops"], txt:"measure Cr(VI) separately (soil: EN 15192; water: ion chromatography): the Swiss site values refer to it"},
  Hg:{keys:["gw", "seep", "river"], txt:"add methylmercury where the water is oxygen-poor"},
  Cd:{keys:["crops", "child"], txt:"include the NaNO₃-soluble cadmium"},
  Cu:{keys:["gw", "seep", "river"], txt:"add DOC: it binds most dissolved copper"},
  Zn:{keys:["gw"], txt:"avoid galvanised sampling equipment and well fittings"},
  Ni:{keys:["soil", "gw"], txt:"check the geology: serpentinite gives natural nickel and chromium"}
};
function planOf(I, m, R, links){
  const tasks = new Map(), put = (key, base, L, why) => {
    if(!tasks.has(key)) tasks.set(key, Object.assign({key, links:[], why:[], cat:prioEff(L)}, base));
    const t = tasks.get(key);
    if(!t.links.includes(L.rec)) t.links.push(L.rec);
    if(why && !t.why.includes(why)) t.why.push(why);
    if(PRIO_CAT[prioEff(L)].rank < PRIO_CAT[t.cat].rank) t.cat = prioEff(L);
  };
  links.filter(L => prioEff(L) !== "record").forEach(L => {
    const c = prioEff(L), mk = MP_MED[L.id];
    if(mk){
      const why = c === "measure" ? "decides an open outcome" : c === "act" ? "confirms the exceedance and sets the baseline for measures" : "tracks a result close to the limit";
      put(mk, MP[mk], L, why);
    }
    if(L.slowTiming && L.pex >= 0.1) put("fast", MP.fast, L, "arrival time rests on slow matrix flow");
    const it = R.sens.find(x => x.id === L.row.id);
    if(it) sensitivity(it, R).filter(x => Math.abs(x.rho) >= 0.3 && x.f.k !== "floods").slice(0, 2).forEach(x => { put("f-" + x.f.k, {what:x.f.label, where:"On site", how:x.f.meas, when:"Before the next model run", spread:[]}, L, null); const t = tasks.get("f-" + x.f.k); if(!t.spread.includes(L.row.label)) t.spread.push(L.row.label); });
  });
  if(links.some(L => L.id === "gw" && prioEff(L) !== "record") && INP.gwDir === "" && !riverLike(I)) put("dir", MP.dir, links.find(L => L.id === "gw"), "the spread map needs it");
  const out = [...tasks.values()];
  out.forEach(t => {
    if(t.spread && t.spread.length) t.why.push(`the largest source of uncertainty in ${t.spread.map(x => `“${x}”`).join(t.spread.length > 2 ? ", " : " and ").replace(/, ([^,]*)$/, " and $1")}`);
    const dk = MP_DONE[t.key];
    t.done = dk ? (I.meas || []).filter(x => x.metal === m && x.med === (dk === "child" || dk === "crops" ? "soil" : dk)).length : 0;
    if(t.key === "river" && I.medium === "sewer") Object.assign(t, {what:"Stormwater, effluent and the stream", where:I.swSys === "comb" ? "Treatment-plant effluent, the main overflow points, and the stream upstream and downstream of both" : I.swSys === "sep" ? "Stormwater outlets to the stream, and the stream upstream and downstream of them" : "Topsoil of the infiltration swales and the groundwater below them", how:"Flow-proportional composite samples (filtered and unfiltered) over whole rain events; the plant's own effluent data and overflow volumes from the canton; DOC and suspended solids", when:"Several rain events across the year, the first flush after a dry spell, and at low flow for the effluent"});
    if(MP_METAL[m] && MP_METAL[m].keys.includes(t.key)) t.how += `; ${MP_METAL[m].txt}`;
    // 0.24.0: sampling density of a preliminary investigation by area p (ha), as taught in the course Environmental Geotechnics (ETH),
    // on the soil task, or on the first soil-related task when there is none
    const soilT = out.find(x => x.key === "soil") || out.find(x => x.key === "seep" || x.key === "crops" || x.key === "child");
    if(t === soilT && (I.medium === "soil" || I.medium === "spoil" || I.medium === "waste") && num(I.area) > 0){
      const p = num(I.area) / 1e4, f = x => Math.floor(x + 1e-9);
      t.where += `. For ${fmt(p)} ha, a preliminary investigation takes about ${f(10 + 10 * p)} soundings to 0.5 m and ${f(3 + 3 * p)} to 2 m, ${f(1 + p)} groundwater well${f(1 + p) > 1 ? "s" : ""}, and pools the samples into about ${f(2 + p)} soil analyses from 0–0.5 m and ${f(1 + p)} from 0.5–2 m (rule of thumb from the course Environmental Geotechnics, ETH)`;
    }
    // 0.23.0: the labile fraction that organisms take up (free-ion model), measured with DGT
    if(MB_FDOC[m] && t.key === "river") t.how += "; DGT samplers (diffusive gradients in thin films, 2–4 weeks) for the labile metal that organisms take up";
    if(MB_FDOC[m] && t.key === "crops") t.how += "; DGT in moist soil for the plant-available metal";
    if(t.key === "fast" && INP.collOn !== "off") t.how += "; filter seepage at 0.45 µm and at a smaller size (e.g. 25 nm or ultrafiltration) to see how much metal rides on colloids";
  });
  return out.sort((a, b) => PRIO_CAT[a.cat].rank - PRIO_CAT[b.cat].rank || (a.key.startsWith("f-") ? 1 : 0) - (b.key.startsWith("f-") ? 1 : 0));
}

function renderPrio(){
  const box = $("#prioBody"); if(!box || !RES) return;
  const links = RES.prio || [], m = S.metal;
  if(!links.length){ box.innerHTML = `<p class="sp-note">No result to rate in this scenario.</p>`; $("#prioNoRegret").innerHTML = ""; return; }
  const chip = L => { const c = prioEff(L); return `<span class="pchip ${PRIO_CAT[c].pill}" title="${esc(L.rec)}: ${esc(PRIO_CAT[c].label)}">${esc(L.rec)}</span>`; };
  const grid = `<div class="pmx" role="table" aria-label="Screening priority by consequence and time to impact">
    <div class="pmx-row pmx-hd" role="row"><span role="columnheader">Consequence ↓ · time to impact →</span>${PRIO_TCOL.map(c => `<span role="columnheader">${c.label}</span>`).join("")}</div>
    ${[3, 2, 1].map(sv => `<div class="pmx-row" role="row"><span class="pmx-sev" role="rowheader">${esc(PRIO_SEV[sv])}</span>${PRIO_TCOL.map(c => `<span class="pmx-cell" role="cell">${links.filter(L => L.sev === sv && L.tc === c.k).map(chip).join("")}</span>`).join("")}</div>`).join("")}
  </div>`;
  const val = L => L.statusOnly ? `${fmt(L.v)} / 10` : `${fmt(L.v)} ${esc(L.row.unit)}${L.lim > 0 ? ` <small>(${esc(L.limName)} ${fmt(L.lim)})</small>` : ""}`;
  const rows = links.map(L => {
    const eff = prioEff(L), ov = (INP.prio || {})[L.id];
    return `<div class="prow">
      <div class="prow-h"><span class="pill ${PRIO_CAT[eff].pill}">${PRIO_CAT[eff].label}</span><b>${esc(L.rec)}</b><small>${esc(L.path)}</small></div>
      <div class="prow-b">
        <span><i>Value</i>${val(L)}</span>
        <span><i>Runs above</i>${L.pex == null ? "–" : fmtPct(L.pex)}</span>
        <span><i>Measured</i>${L.meas ? `${L.meas.allNd ? "below detection" : "max " + fmt(L.meas.max) + " " + esc(L.meas.unit)} (${L.meas.n})` : "none yet"}</span>
        <span><i>Time to impact</i>${esc(L.ttxt)}</span>
      </div>
      <p class="prow-why"><b>Why:</b> ${esc(L.why)}.${L.stress.length && L.cat !== "monitor" ? ` Above with ${esc(L.stress.join(" or "))}.` : ""}${ov ? ` <b>You set ${esc(PRIO_CAT[ov.cat].label)}</b>${ov.why ? `: ${esc(ov.why)}` : ""} (suggested: ${PRIO_CAT[L.cat].label}).` : ""}</p>
      <div class="prow-ov"><label class="mini" for="pov-${L.id}">Your decision</label>
        <select id="pov-${L.id}" data-pov="${L.id}"><option value="">Use the suggestion (${PRIO_CAT[L.cat].label})</option>${Object.entries(PRIO_CAT).map(([k, c]) => `<option value="${k}"${ov && ov.cat === k ? " selected" : ""}>${c.label}</option>`).join("")}</select>
        <input type="text" data-povw="${L.id}" placeholder="Reason (goes into the report)" value="${ov ? esc(ov.why || "") : ""}" ${ov ? "" : "hidden"} maxlength="200"></div>
    </div>`;
  }).join("");
  box.innerHTML = grid + `<div class="prows">${rows}</div>`;
  const nr = noRegret(INP, m, links);
  $("#prioNoRegret").innerHTML = nr.length ? `<h4>No-regret measures</h4><ul class="trap">${nr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
}
function renderPlan(){
  const box = $("#planBody"); if(!box || !RES) return;
  const plan = RES.plan || [];
  if(!plan.length){ box.innerHTML = `<p class="sp-note">Nothing to measure first at screening level: every result is far below the Swiss values. A few reference samples still confirm the background.</p>`; return; }
  box.innerHTML = `<ol class="plan-list">${plan.map(t => `<li>
    <div class="plan-h"><span class="pill ${PRIO_CAT[t.cat].pill}">${PRIO_CAT[t.cat].label}</span><b>${esc(t.what)}</b>${t.done ? `<span class="pill ok">${t.done} value${t.done > 1 ? "s" : ""} imported</span>` : ""}</div>
    <dl><dt>Why</dt><dd>${esc(t.why.join("; "))} (${esc(t.links.join(", "))})</dd><dt>Where</dt><dd>${esc(t.where)}</dd><dt>How</dt><dd>${esc(t.how)}</dd><dt>When</dt><dd>${esc(t.when)}</dd></dl></li>`).join("")}</ol>`;
}
function prioReport(L0){
  const links = (RES && RES.prio) || [];
  if(!links.length) return;
  L0.push("Where to act first (screening priority, not a legal classification)");
  links.forEach(L => { const eff = prioEff(L), ov = (INP.prio || {})[L.id];
    L0.push(`- ${PRIO_CAT[eff].label}: ${L.rec} (${L.path}). ${L.why}.${ov ? ` Set by the user${ov.why ? `: ${ov.why}` : ""}; suggested ${PRIO_CAT[L.cat].label}.` : ""}`); });
  const nr = noRegret(INP, S.metal, links); if(nr.length){ L0.push("No-regret measures:"); nr.forEach(x => L0.push(`- ${x}`)); }
  L0.push("");
  const plan = RES.plan || [];
  if(plan.length){ L0.push("What to measure next"); plan.forEach((t, i) => L0.push(`${i + 1}. ${t.what} [${PRIO_CAT[t.cat].label}] – ${t.why.join("; ")}. Where: ${t.where}. How: ${t.how}. When: ${t.when}.${t.done ? ` ${t.done} values imported.` : ""}`)); L0.push(""); }
}
document.addEventListener("change", e => {
  const s = e.target.closest && e.target.closest("[data-pov]"); if(!s || !INP) return;
  INP.prio = INP.prio || {}; const k = s.dataset.pov;
  if(s.value){ INP.prio[k] = {cat:s.value, why:(INP.prio[k] && INP.prio[k].why) || ""}; } else delete INP.prio[k];
  saveAdv(); RES.plan = planOf(INP, S.metal, RES, RES.prio); renderPrio(); renderPlan();
  const w = document.querySelector(`[data-povw="${k}"]`); if(w && s.value) w.focus();
});
document.addEventListener("input", e => {
  const w = e.target.closest && e.target.closest("[data-povw]"); if(!w || !INP || !INP.prio) return;
  const o = INP.prio[w.dataset.povw]; if(o){ o.why = w.value.slice(0, 200); saveAdv(); }
});

/* ================= IMPORT DATA (0.15.0) =================
   Reads CSV or text files in the browser: FOEN hydrological stations (discharge, water and groundwater levels,
   water temperature), FOEN and cantonal water-quality tables (NAQUA, NADUF/NAWA or own lab results), NABEL,
   and MeteoSwiss open station data. Layouts vary, so columns are recognised by name and content, and you can
   correct what each column is. Nothing leaves the browser. */
const IMP = {name:"", res:null, msg:""};
const IMP_KIND = {
  q:{label:"Discharge", unit:"m³/s"}, ql:{label:"Discharge", unit:"l/s"}, wl:{label:"Water level (river or lake)", unit:"m a.s.l."},
  gwl:{label:"Groundwater level", unit:"m a.s.l."}, gwd:{label:"Depth to groundwater", unit:"m"}, wt:{label:"Water temperature", unit:"°C"},
  pr:{label:"Precipitation", unit:"mm"}, at:{label:"Air temperature", unit:"°C"},
  ws:{label:"Wind speed", unit:"m/s"}, wd:{label:"Wind direction (from)", unit:"°"}, stab:{label:"Stability class (A–F or 1–6)", unit:""}, gr:{label:"Global radiation", unit:"W/m²"}, cc:{label:"Cloud cover", unit:"oktas or %"},
  conc:{label:"Concentration (choose metal)", unit:""}, skip:{label:"Ignore", unit:""}
};
const IMP_METALS = [
  ["Cr", /chromat|chrom\w*\s*[(-]?\s*vi\b|\bcr\s*[(-]?\s*(vi|6)\b|cr6|hexaval/i, "VI"],
  ["As", /arsen|arsénic|arsenic/i], ["Hg", /quecksilber|mercure|mercury|mercurio/i], ["Pb", /\bblei|plomb|\blead\b|piombo/i],
  ["Cd", /cadmi/i], ["Cu", /kupfer|cuivre|copper|\brame\b/i], ["Zn", /\bzink|\bzinc|zinco/i], ["Ni", /nickel|nichel/i], ["Cr", /\bchrom|chromium|cromo/i]
];
const IMP_SYM = /(^|[^A-Za-z])(As|Hg|Pb|Cd|Cu|Zn|Ni|Cr)(?![a-z])/;
function impMetal(name){
  const s = String(name || "");
  for(const [m, re, sp] of IMP_METALS) if(re.test(s)) return {m, sp:sp || null};
  const k = s.match(IMP_SYM); return k ? {m:k[2], sp:/vi|6/i.test(s.slice(k.index + k[0].length, k.index + k[0].length + 6)) && k[2] === "Cr" ? "VI" : null} : null;
}
function impKindOf(name, unit){
  const s = (String(name) + " " + String(unit || "")).toLowerCase();
  if(/station_abbr/.test(s)) return null;
  // 0.25.0: hourly weather for a dispersion climatology (MeteoSwiss codes fkl010, dkl010, gre000 and names)
  if(/^fkl010|^fu3010|windgeschw|wind ?speed|vitesse du vent|velocit. del vento/.test(s)) return "ws";
  if(/^dkl010|windrichtung|wind ?dir|direction du vent|direzione del vento/.test(s)) return "wd";
  if(/^gre000|globalstrahlung|global ?radiation|rayonnement global|radiazione globale/.test(s)) return "gr";
  if(/^nto000|bewölkung|bewoelkung|cloud|nébulosité|nebulosite|nuvolosit/.test(s)) return "cc";
  if(/ausbreitungsklasse|stabilit|pasquill/.test(s)) return "stab";
  if(/^rre|niederschlag|précipitation|precipitation|precip|regen|pluie|rain/.test(s)) return "pr";
  if(/^tre|lufttemp|air temp|température de l.air|temperatura dell.aria/.test(s)) return "at";
  if(/abfluss|débit|debit|discharge|portata|\bq\b|m3\/s|m³\/s/.test(s)) return /l\/s/.test(s) ? "ql" : "q";
  if(/grundwasser|eaux souterraines|groundwater|falda|piezo/.test(s)) return /tiefe|depth|profondeur|flurabstand|m u\. ?t|m u\.g/.test(s) ? "gwd" : "gwl";
  if(/pegel|wasserstand|niveau|water level|livello/.test(s)) return "wl";
  if(/wassertemp|température de l.eau|water temp|temperatur|température|temperature/.test(s)) return "wt";
  return null;
}
// numbers: Swiss thousands ' and spaces, decimal comma, detection limits "< 0.5"
function impNum(x, decComma){
  let s = String(x == null ? "" : x).trim().replace(/^"|"$/g, "");
  if(!s) return null;
  const nd = /^[<≤]/.test(s) || /^(n\.?\s?n\.?|n\.?d\.?|bdl|<bg|< ?ng)$/i.test(s);
  if(/^(n\.?\s?n\.?|n\.?d\.?|bdl|-|–|na|nan|null)$/i.test(s)) return nd ? {v:0, nd:true} : null;
  s = s.replace(/^[<≤>]\s*/, "").replace(/['’\s](?=\d{3}\b)/g, "");
  if(decComma || (/^-?\d+,\d+$/.test(s))) s = s.replace(",", ".");
  if(!/^[-+]?\d*\.?\d+(e[-+]?\d+)?$/i.test(s)) return null;
  const v = Number(s); return isFinite(v) ? {v, nd} : null;
}
function impDate(x, yearCol){
  const s = String(x == null ? "" : x).trim().replace(/^"|"$/g, "");
  let k;
  if((k = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2})(?::(\d{2}))?)?/))) return Date.UTC(+k[1], k[2] - 1, +k[3], +(k[4] || 0), +(k[5] || 0));
  if((k = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/))) return Date.UTC(+k[3], k[2] - 1, +k[1], +(k[4] || 0), +(k[5] || 0));
  if((k = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?$/))) return Date.UTC(+k[3], k[2] - 1, +k[1], +(k[4] || 0), +(k[5] || 0));
  if((k = s.match(/^(\d{4})(\d{2})(\d{2})(\d{2})?(\d{2})?$/)) && +k[2] >= 1 && +k[2] <= 12) return Date.UTC(+k[1], k[2] - 1, +k[3], +(k[4] || 0), +(k[5] || 0));
  if((k = s.match(/^(\d{4})-(\d{1,2})$/)) || (k = s.match(/^(\d{1,2})\.(\d{4})$/))) return k[1].length === 4 ? Date.UTC(+k[1], k[2] - 1, 1) : Date.UTC(+k[2], k[1] - 1, 1);
  if(yearCol && (k = s.match(/^(1[89]\d\d|20\d\d)$/))) return Date.UTC(+k[1], 0, 1);
  return null;
}
function impSplit(line, d){
  if(line.indexOf('"') < 0) return line.split(d).map(x => x.trim());
  const out = []; let cur = "", q = false;
  for(let i = 0; i < line.length; i++){ const c = line[i];
    if(c === '"'){ if(q && line[i + 1] === '"'){ cur += '"'; i++; } else q = !q; }
    else if(c === d && !q){ out.push(cur.trim()); cur = ""; } else cur += c; }
  out.push(cur.trim()); return out;
}
function impUnitOf(s){
  const t = String(s || "").replace(/μ/g, "µ").replace(/\s/g, "").toLowerCase();
  const k = t.match(/\[([^\]]+)\]|\(([^)]+)\)/); const u = k ? (k[1] || k[2]) : t;
  if(/ng\/l/.test(u)) return "ng/L"; if(/[µu]g\/l/.test(u)) return "µg/L"; if(/mg\/l/.test(u)) return "mg/L";
  if(/mg\/kg|ppm|µg\/g|ug\/g/.test(u)) return "mg/kg"; if(/[µu]g\/kg/.test(u)) return "µg/kg";
  if(/ng\/m3|ng\/m³/.test(u)) return "ng/m³"; if(/[µu]g\/m3|[µu]g\/m³/.test(u)) return "µg/m³";
  if(/[µu]g\/\(?m2|[µu]g\/\(?m²/.test(u)) return "µg/(m²·d)"; if(/mg\/\(?m2|mg\/\(?m²/.test(u)) return "mg/(m²·d)";
  if(/m3\/s|m³\/s/.test(u)) return "m³/s"; if(/l\/s/.test(u)) return "l/s"; if(/°c|degc/.test(u)) return "°C"; if(/^mm$|\bmm\b/.test(u)) return "mm";
  if(/m\s*ü|m\.?ü\.?m|m a\.?s\.?l|masl|m s\.?m|m\.?s\.?m/.test(String(s).toLowerCase())) return "m a.s.l.";
  return "";
}
// to the units used by the model; null if the unit cannot go to that medium
function impConv(v, unit, med){
  const w = {"µg/L":1, "ng/L":1e-3, "mg/L":1e3}, so = {"mg/kg":1, "µg/kg":1e-3}, ai = {"ng/m³":1, "µg/m³":1e3}, de = {"µg/(m²·d)":1, "mg/(m²·d)":1e3};
  const f = (med === "soil" ? so : med === "air" ? ai : med === "dep" ? de : w)[unit];
  return f ? v * f : null;
}
function impMedGuess(unit, ctx){
  if(unit === "mg/kg" || unit === "µg/kg") return "soil";
  if(unit === "ng/m³" || unit === "µg/m³") return "air";
  if(/m²/.test(unit)) return "dep";
  const c = String(ctx || "").toLowerCase();
  if(/naduf|nawa|fluss|rivière|riviere|river|bach|see\b|lac\b|lake|oberflächen/.test(c)) return "river";
  if(/eluat|éluat|eluate|sickerwasser|seepage|lysimet|saugkerz/.test(c)) return "seep";
  return "gw";
}
function impParse(text, name){
  const lines = text.replace(/^﻿/, "").split(/\r?\n/).map(l => l.replace(/\s+$/, "")).filter(l => l.trim() !== "");
  if(lines.length < 2) return {err:"The file has fewer than two lines."};
  // delimiter: the one that splits most lines into the same number of fields (more than one)
  let best = null;
  for(const d of [";", "\t", ",", "|"]){
    const cnt = {}; lines.slice(0, 400).forEach(l => { const n = impSplit(l, d).length; if(n > 1) cnt[n] = (cnt[n] || 0) + 1; });
    const top = Object.entries(cnt).sort((a, b) => b[1] - a[1] || b[0] - a[0])[0];
    if(top && (!best || top[1] > best.n)) best = {d, nf:+top[0], n:top[1]};
  }
  if(!best) return {err:"No columns found. Save the table as CSV (semicolon or comma) or paste it from a spreadsheet."};
  const rowsAll = lines.map(l => impSplit(l, best.d));
  // header: first row with the common field count whose cells are mostly text, followed by data rows
  const nMin = Math.max(2, best.nf - 1), fits = r => r.length >= nMin && r.length <= best.nf + 1;
  let h = rowsAll.findIndex((r, i) => fits(r) && r.filter(c => c && impNum(c) == null && impDate(c) == null).length >= Math.max(1, Math.ceil(r.length / 2)) && rowsAll[i + 1] && rowsAll[i + 1].length >= nMin);
  let noHead = false;
  if(h < 0 || rowsAll.slice(h + 1).filter(fits).length < rowsAll.filter(fits).length / 2){
    // no header row: the table starts at the first row with the common field count; lines before it are metadata
    const f = rowsAll.findIndex(fits);
    h = f; noHead = true;
  }
  const meta = {};
  rowsAll.slice(0, h).forEach(r => { const kv = r.length >= 2 ? [r[0], r.slice(1).filter(Boolean).join(" ")] : String(r[0]).split(/:\s*/); if(kv[0] && kv[1]) meta[kv[0].replace(/[:#]/g, "").trim().toLowerCase()] = kv[1].trim(); });
  lines.slice(0, h).forEach(l => { const k = l.match(/^\s*#?\s*([^:;=]+)[:=]\s*(.+)$/); if(k && !meta[k[1].trim().toLowerCase()]) meta[k[1].trim().toLowerCase()] = k[2].replace(/;+$/, "").trim(); });
  const head = noHead ? rowsAll[h].map((c, i) => `Column ${i + 1}`) : rowsAll[h].map((c, i) => c || `Column ${i + 1}`), data = rowsAll.slice(noHead ? h : h + 1).filter(r => r.length >= Math.max(2, head.length - 1));
  const decComma = best.d !== "," && data.slice(0, 200).some(r => r.some(c => /^-?\d+,\d+$/.test(c)));
  const n = head.length, sample = data.slice(0, 300);
  const colInfo = head.map((hn, j) => {
    const vals = sample.map(r => r[j]).filter(x => x != null && x !== "");
    const yearish = /jahr|year|année|anno|^yyyy$/i.test(hn);
    const pd = vals.filter(x => impDate(x, yearish) != null).length, pn = vals.filter(x => impNum(x, decComma) != null).length;
    return {j, name:hn, unit:impUnitOf(hn), date:vals.length ? pd / vals.length : 0, num:vals.length ? pn / vals.length : 0, yearish, n:vals.length};
  });
  const lower = head.map(x => x.toLowerCase());
  const find = re => lower.findIndex(x => re.test(x));
  const iParam = find(/^(parameter|paramètre|parametro|stoff|substanz|substance|element|analyt|analyte|komponente|messgr(ö|oe)sse|grandeur|determinand)/);
  const iVal = find(/^(wert|value|valeur|valore|resultat|résultat|result|messwert|konzentration|concentration|gehalt|teneur)/);
  const iUnit = find(/^(einheit|parametereinheit|unit|unité|unite|unità|dimension)/);
  const iSite = find(/^(messstelle|stationsname|station|site|standort|stelle|probenahmestelle|lieu|ort|location|sample|probe)/);
  const dateCols = colInfo.filter(c => c.date >= 0.8 && !(c.num >= 0.99 && !c.yearish && !/dat|zeit|time|timestamp|tag|jour/i.test(c.name)));
  let iDate = dateCols.length ? dateCols[0].j : -1;
  const iTime = iDate >= 0 ? lower.findIndex((x, j) => j !== iDate && /^(zeit|time|heure|uhrzeit)$/.test(x)) : -1;
  const ctx = [name, JSON.stringify(meta)].join(" ");
  const res = {name, delim:best.d === "\t" ? "tab" : best.d, decComma, meta, head, nRows:data.length, cols:[], series:[], conc:[], kind:"table"};
  const tOf = r => { if(iDate < 0) return null; let t = impDate(r[iDate], colInfo[iDate].yearish); if(t != null && iTime >= 0){ const k = String(r[iTime] || "").match(/(\d{1,2}):(\d{2})/); if(k) t += (+k[1] * 60 + +k[2]) * 60000; } return t; };
  // long format: one row per measurement with a parameter column
  if(iParam >= 0 && iVal >= 0){
    const groups = new Map();
    data.forEach(r => {
      const p = r[iParam], x = impNum(r[iVal], decComma); if(!p || !x) return;
      const unit = iUnit >= 0 ? impUnitOf(r[iUnit]) || impUnitOf(p) : impUnitOf(p) || impUnitOf(head[iVal]) || impUnitOf(meta.einheit || meta.unit || meta.parametereinheit);
      const mt = impMetal(p), kd = mt ? null : impKindOf(p, unit);
      const key = mt ? "m:" + mt.m + (mt.sp || "") + "|" + unit + "|" + (/gelöst|dissous|dissolved|filtr/i.test(p) ? "d" : "t") : kd ? "k:" + kd + "|" + unit : null;
      if(!key) return;
      if(!groups.has(key)) groups.set(key, {mt, kd, unit, param:p, frac:/gelöst|dissous|dissolved|filtr/i.test(p) ? "dissolved" : "total", pts:[]});
      groups.get(key).pts.push({t:tOf(r), v:x.v, nd:x.nd, site:iSite >= 0 ? r[iSite] : (meta.stationsname || meta.station || "")});
    });
    groups.forEach(g => { if(g.mt) res.conc.push({metal:g.mt.m, sp:g.mt.sp, unit:g.unit, param:g.param, frac:g.frac, pts:g.pts, med:impMedGuess(g.unit, ctx)}); else res.series.push({kind:g.kd, unit:g.unit, name:g.param, pts:g.pts.filter(p => p.t != null)}); });
    res.conc = impBySite(res.conc);
    res.kind = res.conc.length ? "quality" : "series";
    res.cols = [];
    return res;
  }
  // wide format: a date column (or none) and value columns; recognise each column by its name and unit
  const metaKind = impKindOf((meta.parameter || meta["paramètre"] || "") + " " + (meta.einheit || meta.parametereinheit || meta.unit || ""), meta.einheit || meta.parametereinheit || meta.unit);
  colInfo.forEach(c => {
    const stabLike = c.n > 0 && sample.map(r => r[c.j]).filter(x => x != null && x !== "").filter(x => stabCode(x) != null && !/^\d+$/.test(String(x).trim())).length / c.n >= 0.8;
    if(c.j === iDate || c.j === iTime || c.j === iSite || (c.num < 0.6 && !stabLike && impKindOf(c.name, c.unit) !== "stab") || /nummer|number|numéro|numero|^nr\.?$|^id$|^code$|stationsnr/i.test(c.name)) return;
    const mt = impMetal(c.name), unit = c.unit || impUnitOf(meta.einheit || meta.parametereinheit || meta.unit || "");
    let kind = mt ? "conc" : impKindOf(c.name, unit) || (stabLike ? "stab" : null) || (/^(wert|value|valeur|valore|messwert)$/i.test(c.name) ? metaKind : null);
    if(!kind && colInfo.filter(x => x.num >= 0.6 && x.j !== iDate).length === 1 && iDate >= 0) kind = metaKind || null;
    res.cols.push({j:c.j, name:c.name, unit, kind:kind || "skip", metal:mt ? mt.m : "", sp:mt ? mt.sp : null, frac:/gelöst|dissous|dissolved|filtr/i.test(c.name) ? "dissolved" : "total", guessed:!!kind});
  });
  // MeteoSwiss open data: known parameter codes
  // (rre150*0: precipitation total; tre200*0: mean air temperature at 2 m; 0.25.0, hourly or 10-minute: fkl010 wind speed,
  // dkl010 wind direction, gre000 global radiation; the other codes are left out)
  if(lower.includes("reference_timestamp")) res.cols.forEach(c => { const k = c.name.toLowerCase(); if(/^rre150[hdmy]0$/.test(k)){ c.kind = "pr"; c.unit = "mm"; c.guessed = true; } else if(/^tre200[hdmy]0$/.test(k)){ c.kind = "at"; c.unit = "°C"; c.guessed = true; }
    else if(/^fkl010[hz]0$/.test(k)){ c.kind = "ws"; c.unit = "m/s"; c.guessed = true; } else if(/^dkl010[hz]0$/.test(k)){ c.kind = "wd"; c.unit = "°"; c.guessed = true; }
    else if(/^gre000[hz]0$/.test(k)){ c.kind = "gr"; c.unit = "W/m²"; c.guessed = true; } else { c.kind = "skip"; c.guessed = false; } });
  res.iDate = iDate; res.iTime = iTime; res.iSite = iSite; res.data = data; res.colInfo = colInfo; res.ctx = ctx; res.tOf = tOf;
  impBuild(res);
  return res;
}
// turn the (possibly user-corrected) column meanings into series and concentration groups
function impBuild(res){
  if(!res.data) return res;
  res.series = []; res.conc = [];
  res.cols.forEach(c => {
    if(c.kind === "skip") return;
    const pts = res.data.map(r => { const x = c.kind === "stab" ? (k => k == null ? null : {v:k, nd:false})(stabCode(r[c.j])) : impNum(r[c.j], res.decComma); return x ? {t:res.tOf(r), v:x.v, nd:x.nd, site:res.iSite >= 0 ? r[res.iSite] : ""} : null; }).filter(Boolean);
    if(c.kind === "conc"){ if(c.metal) res.conc.push({metal:c.metal, sp:c.sp, unit:c.unit, param:c.name, frac:c.frac, pts, med:impMedGuess(c.unit, res.ctx)}); }
    else res.series.push({kind:c.kind, unit:c.unit || IMP_KIND[c.kind].unit, name:c.name, pts:pts.filter(p => p.t != null)});
  });
  res.conc = impBySite(res.conc);
  res.kind = res.conc.length && !res.series.length ? "quality" : res.series.length ? "series" : "unknown";
  return res;
}
function impBySite(groups){
  const out = [];
  groups.forEach(g => {
    const sites = [...new Set(g.pts.map(p => p.site).filter(Boolean))];
    if(sites.length < 2 || sites.length > 12){ out.push(g); return; }
    sites.forEach(st => out.push(Object.assign({}, g, {pts:g.pts.filter(p => p.site === st), site:st, med:g.med, pos:/ref|referenz|référence|background|hintergrund|upstream|oberstrom|amont/i.test(st) ? "ref" : g.pos})));
  });
  return out;
}
/* 0.25.0: a dispersion climatology from an hourly station year: hours per Pasquill class, the harmonic-mean wind of
   each class (concentration goes with 1/u) and the share of each of 16 downwind directions. The class comes from a
   stability column, or from wind speed and global radiation (and cloud cover at night) with the course's Pasquill table
   (slide 13, Blackadar 1997). Assumptions: strong irradiation from 600 W/m², moderate from 300 W/m² (clear-sky radiation
   at about 60° and 35° sun elevation, the classic limits); below 50 W/m² the hour counts as night (the hour around
   sunrise and sunset counts as night in Turner's scheme); a calm night (< 2 m/s), left blank in the table, counts as F;
   without cloud cover a night hour counts half for each cloud column. */
const PQ_DAY = 50;
const PQ_TAB = {day:[["A", "AB", "B"], ["AB", "B", "C"], ["B", "BC", "C"], ["C", "CD", "D"], ["C", "D", "D"]], night:[["F", "F"], ["E", "F"], ["D", "E"], ["D", "D"], ["D", "D"]]};
function stabCode(x){
  const t = String(x == null ? "" : x).trim().replace(/^"|"$/g, "").toUpperCase();
  if(/^[A-F]$/.test(t)) return t.charCodeAt(0) - 65;
  if(/^[1-6]$/.test(t)) return +t - 1;
  return ({"V":0, "IV":1, "III/2":2, "III2":2, "III/1":3, "III1":3, "II":4, "I":5})[t.replace(/\s/g, "")] ?? null;   // Klug/Manier (VDI 3782 Part 1)
}
function pqClass(ws, gr, cc){
  const r = ws < 2 ? 0 : ws < 3 ? 1 : ws < 5 ? 2 : ws < 6 ? 3 : 4, out = {};
  const add = (code, w) => { const ks = code.split(""); ks.forEach(k => { out[k] = (out[k] || 0) + w / ks.length; }); };
  if(gr != null && gr >= PQ_DAY) add(PQ_TAB.day[r][gr >= 600 ? 0 : gr >= 300 ? 1 : 2], 1);
  else if(cc == null){ add(PQ_TAB.night[r][0], 0.5); add(PQ_TAB.night[r][1], 0.5); }
  else add(PQ_TAB.night[r][(cc > 8 ? cc / 12.5 : cc) >= 4 ? 0 : 1], 1);
  return out;
}
function metClimFrom(res, name){
  const ser = k => (res.series || []).find(x => x.kind === k), sWs = ser("ws"), sWd = ser("wd"), sSt = ser("stab"), sGr = ser("gr"), sCc = ser("cc");
  if(!sWs) return {err:"needs a wind speed column"};
  if(!sSt && !sGr) return {err:"needs a stability-class column, or global radiation to derive the class from the course's Pasquill table"};
  const map = s => { const mm = new Map(); if(s) s.pts.forEach(p => { if(p.t != null && isFinite(p.v)) mm.set(p.t, p.v); }); return mm; };
  const wd = map(sWd), st = map(sSt), gr = map(sGr), cc = map(sCc);
  const acc = {}; STAB_K.forEach(k => { acc[k] = {w:0, inv:0, dir:new Array(IMP_SECT).fill(0)}; });
  let n = 0, uSum = 0, t0 = Infinity, t1 = -Infinity;
  const ts = sWs.pts.filter(p => p.t != null && isFinite(p.v) && p.v >= 0).sort((a, b) => a.t - b.t);
  if(ts.length < 100) return {err:"needs at least 100 dated wind values"};
  const dts = []; for(let i = 1; i < Math.min(ts.length, 500); i++) dts.push(ts[i].t - ts[i - 1].t); dts.sort((a, b) => a - b);
  if(dts[Math.floor(dts.length / 2)] > 1.5 * 3600000) return {err:"needs hourly (or finer) values: daily means hide the stable nights"};
  ts.forEach(p => {
    const u = Math.max(CALM_U, p.v), sc = st.get(p.t);
    let wts = null;
    if(sSt){ if(sc != null && STAB_K[sc]) wts = {[STAB_K[sc]]:1}; }
    else { const g = gr.get(p.t); if(g != null) wts = pqClass(p.v, g, cc.has(p.t) ? cc.get(p.t) : null); }
    if(!wts) return;
    const d = wd.get(p.t), calm = p.v < CALM_U || d == null || !isFinite(d);
    Object.entries(wts).forEach(([k, w]) => {
      const a = acc[k]; a.w += w; a.inv += w / u;
      if(calm) a.dir.forEach((_, i) => { a.dir[i] += w / IMP_SECT; });
      else a.dir[((Math.round(((d + 180) % 360) / (360 / IMP_SECT)) % IMP_SECT) + IMP_SECT) % IMP_SECT] += w;
    });
    n++; uSum += p.v; t0 = Math.min(t0, p.t); t1 = Math.max(t1, p.t);
  });
  if(n < 100) return {err:"too few hours with both wind and stability (or radiation)"};
  const cls = STAB_K.filter(k => acc[k].w > 0).map(k => ({k, f:acc[k].w / n, u:Number((acc[k].w / acc[k].inv).toPrecision(3)), dir:acc[k].dir.map(v => Number((v / acc[k].w).toPrecision(4)))}));
  return {src:String(name || "station file").slice(0, 80), n, y0:new Date(t0).getUTCFullYear(), y1:new Date(t1).getUTCFullYear(), how:sSt ? "stab" : "rad", uMean:Number((uSum / n).toPrecision(3)), cls, years:(t1 - t0) / (365.25 * DAY)};
}
const DAY = 86400000;
function impStats(s){
  const pts = s.pts.filter(p => isFinite(p.v) && p.t != null).sort((a, b) => a.t - b.t);
  if(pts.length < 2) return {n:pts.length};
  const dts = []; for(let i = 1; i < Math.min(pts.length, 2000); i++) dts.push(pts[i].t - pts[i - 1].t);
  dts.sort((a, b) => a - b); const dt = dts[Math.floor(dts.length / 2)];
  const step = dt < 0.5 * DAY ? "sub" : dt < 1.5 * DAY ? "day" : dt < 40 * DAY ? "month" : "year";
  // daily means from finer data
  let ser = pts;
  if(step === "sub"){ const by = new Map(); pts.forEach(p => { const d = Math.floor(p.t / DAY); const a = by.get(d) || [0, 0]; a[0] += p.v; a[1]++; by.set(d, a); }); ser = [...by.entries()].map(([d, a]) => ({t:d * DAY, v:s.kind === "pr" ? a[0] : a[0] / a[1]})); }
  const vals = ser.map(p => p.v), mean = vals.reduce((a, b) => a + b, 0) / vals.length, sorted = vals.slice().sort((a, b) => a - b);
  const q = p => sorted[Math.min(sorted.length - 1, Math.max(0, Math.round(p * (sorted.length - 1))))];
  const st = {n:pts.length, step:step === "sub" ? "day" : step, t0:pts[0].t, t1:pts[pts.length - 1].t, mean, min:sorted[0], max:sorted[sorted.length - 1]};
  const yr = t => new Date(t).getUTCFullYear();
  if(s.kind === "q" || s.kind === "ql"){ const f = s.kind === "ql" ? 1e-3 : 1; st.meanQ = mean * f; st.maxQ = st.max * f; if(st.step === "day") st.q347 = q(18 / 365) * f; }
  if(s.kind === "pr"){
    const need = {day:330, month:12, year:1}[st.step], byY = new Map(), cnt = new Map();
    ser.forEach(p => { const y = yr(p.t); byY.set(y, (byY.get(y) || 0) + p.v); cnt.set(y, (cnt.get(y) || 0) + 1); });
    const full = [...byY.entries()].filter(([y]) => cnt.get(y) >= need).sort((a, b) => a[0] - b[0]);
    if(full.length){
      st.years = full.length; st.annual = full.reduce((a, [, v]) => a + v, 0) / full.length;
      const w = full.reduce((a, b) => b[1] > a[1] ? b : a); st.wettest = {y:w[0], v:w[1]};
      const last = full.slice(-10); st.last10 = last.reduce((a, [, v]) => a + v, 0) / last.length;
      if(st.step === "day") st.maxDay = st.max;
    }
  }
  const elev = INP ? num(INP.elev) : 0;
  if(s.kind === "gwl" && elev > 0){ st.depthHigh = Math.max(0, elev - st.max); st.depthMean = Math.max(0, elev - mean); }
  if(s.kind === "gwd"){ st.depthHigh = st.min; st.depthMean = mean; }
  return st;
}
const fmtD = t => t == null ? "–" : new Date(t).toISOString().slice(0, 10);
function impConcGroups(res){
  return res.conc.map((g, i) => {
    const det = g.pts.filter(p => !p.nd), vals = det.map(p => p.v).sort((a, b) => a - b);
    return Object.assign({}, g, {i, n:g.pts.length, nDet:det.length, max:vals.length ? vals[vals.length - 1] : null, median:vals.length ? vals[Math.floor(vals.length / 2)] : null,
      t0:Math.min(...g.pts.map(p => p.t).filter(t => t != null)), t1:Math.max(...g.pts.map(p => p.t).filter(t => t != null)), sites:[...new Set(g.pts.map(p => p.site).filter(Boolean))]});
  });
}
function renderImport(){
  const box = document.getElementById("impBox"); if(!box) return;
  const r = IMP.res, m = S.metal;
  const meas = INP.meas || [];
  const grp = new Map(); meas.forEach(x => { const k = [x.metal, x.med, x.pos, x.src].join("|"); const g = grp.get(k) || {metal:x.metal, med:x.med, pos:x.pos, src:x.src, v:[], nd:0}; if(x.nd) g.nd++; else g.v.push(x.v); grp.set(k, g); });
  const measTbl = grp.size ? `<div class="tbl-wrap"><table class="imp-tbl"><thead><tr><th>Metal</th><th>Medium</th><th>Where</th><th>Values</th><th>Median · max</th><th>From</th><th></th></tr></thead><tbody>${[...grp.entries()].map(([k, g]) => {
      const v = g.v.sort((a, b) => a - b); return `<tr${g.metal === m ? "" : ' class="dim"'}><td>${g.metal}</td><td>${esc(MEAS_MED[g.med])}</td><td>${esc(MEAS_POS[g.pos])}</td><td>${v.length + g.nd}${g.nd ? ` (${g.nd} below detection)` : ""}</td><td>${v.length ? `${fmt(v[Math.floor(v.length / 2)])} · ${fmt(v[v.length - 1])} ${esc(MEAS_UNIT[g.med])}` : "–"}</td><td>${esc(g.src)}</td><td><button class="btn ghost sm" data-imp-del="${esc(k)}">Remove</button></td></tr>`; }).join("")}</tbody></table></div>`
    : `<p class="mini">No measured values yet. They appear here after you add them from a file, and the priority rating and the measurement plan use them.</p>`;
  let parsed = "";
  if(r && r.err) parsed = `<p class="fx-warn">${esc(r.err)}</p>`;
  else if(r){
    const metaTxt = Object.entries(r.meta).slice(0, 6).map(([k, v]) => `${esc(k)}: ${esc(v)}`).join(" · ");
    const colRow = (c, i) => `<tr><td>${esc(c.name)}</td>
        <td><select data-imp-col="${i}" data-f="kind" aria-label="What column ${esc(c.name)} is">${Object.entries(IMP_KIND).map(([k, d]) => `<option value="${k}"${c.kind === k ? " selected" : ""}>${esc(d.label)}</option>`).join("")}</select>${c.guessed ? "" : ' <small class="mini">not recognised</small>'}</td>
        <td>${c.kind === "conc" ? `<select data-imp-col="${i}" data-f="metal" aria-label="Metal in column ${esc(c.name)}"><option value="">–</option>${MLIST.map(x => `<option${c.metal === x ? " selected" : ""}>${x}</option>`).join("")}</select>` : ""}</td>
        <td>${c.kind === "conc" ? `<select data-imp-col="${i}" data-f="unit" aria-label="Unit of column ${esc(c.name)}">${["µg/L", "ng/L", "mg/L", "mg/kg", "µg/kg", "ng/m³", "µg/m³", "µg/(m²·d)", "mg/(m²·d)"].map(u => `<option${c.unit === u ? " selected" : ""}>${u}</option>`).join("")}</select>` : esc(c.unit || (IMP_KIND[c.kind] || {}).unit || "")}</td></tr>`;
    // long tables of columns (MeteoSwiss files have about 40): show the recognised ones, fold away the ignored ones
    const used = (r.cols || []).map((c, i) => [c, i]).filter(([c]) => c.kind !== "skip"), rest = (r.cols || []).map((c, i) => [c, i]).filter(([c]) => c.kind === "skip");
    const thead = `<thead><tr><th>Column</th><th>What it is</th><th>Metal</th><th>Unit</th></tr></thead>`;
    const colTbl = r.cols && r.cols.length ? (used.length || rest.length <= 6 ? `<div class="tbl-wrap"><table class="imp-tbl">${thead}<tbody>${(used.length && rest.length > 6 ? used : used.concat(rest)).map(([c, i]) => colRow(c, i)).join("")}</tbody></table></div>` : "")
      + (rest.length > 6 ? `<details class="imp-more"><summary>${used.length ? `${rest.length} other columns are ignored` : `${rest.length} columns not recognised`}: show them to set what they are</summary><div class="tbl-wrap"><table class="imp-tbl">${thead}<tbody>${rest.map(([c, i]) => colRow(c, i)).join("")}</tbody></table></div></details>` : "") : "";
    const ser = r.series.map((s, i) => {
      const st = impStats(s), k = IMP_KIND[s.kind] || {label:s.kind};
      if(!(st.n >= 2)) return `<div class="imp-card"><b>${esc(k.label)}</b> <span class="mini">(${esc(s.name)})</span><p class="mini">Too few dated values to summarise.</p></div>`;
      const per = `${fmtD(st.t0)} to ${fmtD(st.t1)}, ${st.n.toLocaleString("en")} values (${({day:"daily", month:"monthly", year:"yearly"})[st.step]})`;
      const btns = [];
      let body = "";
      if(st.meanQ != null){
        body = `Mean ${fmt(st.meanQ)} m³/s · highest ${st.step === "day" ? "daily mean" : "value"} ${fmt(st.maxQ)} m³/s` + (st.q347 != null ? ` · Q347 (low flow, reached or exceeded on 347 days a year) ${fmt(st.q347)} m³/s` + ((st.t1 - st.t0) / (365.25 * DAY) < 9.5 ? ` (the legal Q347 is averaged over ten years; this file covers ${fmt((st.t1 - st.t0) / (365.25 * DAY))})` : "") : " · Q347 needs daily values");
        btns.push(`<button class="btn sm" data-imp-use="Q" data-v="${st.meanQ}" data-s="${i}">Use the mean for the river (${fmt(st.meanQ)} m³/s)</button>`);
        if(st.q347 != null) btns.push(`<button class="btn ghost sm" data-imp-use="q347" data-v="${st.q347}" data-s="${i}">Use Q347 for the low-flow check</button>`);
        btns.push(`<button class="btn ghost sm" data-imp-wxq="${i}">Use as monthly discharge (Over time)</button>`);
      } else if(s.kind === "pr" && st.annual != null){
        body = `Mean ${fmt(st.annual)} mm/yr over ${st.years} full year${st.years > 1 ? "s" : ""} · last ${Math.min(10, st.years)} years ${fmt(st.last10)} mm/yr · wettest ${st.wettest.y} (${fmt(st.wettest.v)} mm)` + (st.maxDay != null ? ` · wettest day ${fmt(st.maxDay)} mm` : "");
        btns.push(`<button class="btn sm" data-imp-use="precip" data-v="${Math.round(st.annual)}" data-s="${i}">Use ${fmt(st.annual)} mm/yr as precipitation</button>`);
        btns.push(`<button class="btn ghost sm" data-imp-wx="${i}">Use as weather history (Over time)</button>`);
        if(st.years >= 10 && Math.abs(st.last10 / st.annual - 1) > 0.05) btns.push(`<button class="btn ghost sm" data-imp-use="precip" data-v="${Math.round(st.last10)}" data-s="${i}">Use the last 10 years (${fmt(st.last10)} mm/yr)</button>`);
      } else if(s.kind === "pr") body = "Needs at least one complete year to give an annual total.";
      else if(s.kind === "gwl" || s.kind === "gwd"){
        body = s.kind === "gwl" ? `Mean ${fmt(st.mean)} m a.s.l., highest ${fmt(st.max)} m a.s.l.` : `Mean depth ${fmt(st.mean)} m, shallowest ${fmt(st.min)} m`;
        if(st.depthHigh != null){ body += ` · depth to water at the highest level about ${fmt(st.depthHigh)} m`; btns.push(`<button class="btn sm" data-imp-use="wt" data-v="${Math.max(0.5, st.depthHigh).toFixed(1)}" data-s="${i}">Use ${fmt(Math.max(0.5, st.depthHigh))} m as depth to the water table (cautious)</button>`); }
        else body += " · set the site elevation (Site & climate tab, or pick the site on the map) to turn levels into a depth";
      } else if(s.kind === "wt"){ body = `Mean ${fmt(st.mean)} °C, range ${fmt(st.min)}–${fmt(st.max)} °C`; btns.push(`<button class="btn ghost sm" data-imp-use="wcT" data-v="${st.mean.toFixed(1)}" data-s="${i}">Use the mean in the PHREEQC file</button>`); }
      else if(s.kind === "wd"){ const t = new Array(8).fill(0); s.pts.forEach(p => { if(isFinite(p.v)) t[Math.round((((p.v % 360) + 360) % 360) / 45) % 8]++; }); const k = t.indexOf(Math.max(...t)); body = `Most often from the ${compass(k * 45)} (${fmtPct(t[k] / Math.max(1, s.pts.length))} of the values); used for the weather for dispersion below`; }
      else if(s.kind === "stab"){ const t = new Array(6).fill(0); s.pts.forEach(p => { if(t[p.v] != null) t[p.v]++; }); body = `${STAB_K.map((k, j) => `${k} ${fmtPct(t[j] / Math.max(1, s.pts.length))}`).join(", ")}; used for the weather for dispersion below`; }
      else body = `Mean ${fmt(st.mean)} ${esc(s.unit)}, range ${fmt(st.min)}–${fmt(st.max)}`;
      return `<div class="imp-card"><b>${esc(k.label)}</b> <span class="mini">(${esc(s.name)})</span><p>${body}</p><p class="mini">${per}</p><div class="imp-btns">${btns.join("")}</div></div>`;
    }).join("");
    const cg = impConcGroups(r).map(g => `<div class="imp-card"><b>${g.metal}${g.sp === "VI" ? " (Cr(VI))" : ""}${g.site ? ` · ${esc(g.site)}` : ""}</b> <span class="mini">(${esc(g.param)}, ${esc(g.frac)}${g.unit ? ", " + esc(g.unit) : ", unit not found"})</span>
        <p>${g.n} value${g.n > 1 ? "s" : ""}${g.n - g.nDet ? `, ${g.n - g.nDet} below detection` : ""}${g.max != null ? ` · median ${fmt(g.median)} · max ${fmt(g.max)} ${esc(g.unit)}` : ""}${isFinite(g.t0) ? ` · ${fmtD(g.t0)} to ${fmtD(g.t1)}` : ""}${g.sites.length ? ` · ${g.sites.length} site${g.sites.length > 1 ? "s" : ""}: ${esc(g.sites.slice(0, 3).join(", "))}${g.sites.length > 3 ? "…" : ""}` : ""}</p>
        <div class="imp-btns"><label class="mini">Medium <select data-imp-g="${g.i}" data-f="med">${Object.entries(MEAS_MED).map(([k, l]) => `<option value="${k}"${g.med === k ? " selected" : ""}>${esc(l)}</option>`).join("")}</select></label>
        <label class="mini">Where <select data-imp-g="${g.i}" data-f="pos">${Object.entries(MEAS_POS).map(([k, l]) => `<option value="${k}"${(g.pos || "src") === k ? " selected" : ""}>${esc(l)}</option>`).join("")}</select></label>
        <button class="btn sm" data-imp-add="${g.i}">Add to measured values</button>${(g.pos === "ref") ? `<button class="btn ghost sm" data-imp-bg="${g.i}">Use the median as background ${g.metal}</button>` : ""}</div></div>`).join("");
    let met = "";
    if(r.series.some(x => x.kind === "ws")){
      const mc = metClimFrom(r, r.name);
      met = mc.err ? `<div class="imp-card"><b>Weather for dispersion</b><p class="mini">A station year for the air path ${esc(mc.err)}.</p></div>`
        : `<div class="imp-card"><b>Weather for dispersion</b> <span class="mini">(${mc.how === "stab" ? "stability classes from the file" : "classes from wind and global radiation, course Pasquill table"})</span>
          <p>${mc.n.toLocaleString("en")} hours, ${mc.y0}${mc.y1 > mc.y0 ? `–${mc.y1}` : ""}: ${mc.cls.map(c => `${c.k} ${fmtPct(c.f)} (${fmt(c.u)} m/s)`).join(", ")} · mean wind ${fmt(mc.uMean)} m/s</p>${mc.years < 0.9 ? `<p class="fx-warn">Less than a year: seasons are missing, so the shares may not hold for an annual mean.</p>` : ""}
          <div class="imp-btns"><button class="btn sm" data-imp-met="1">Use as weather for dispersion (stability classes and wind directions)</button></div></div>`;
    }
    parsed = `<div class="imp-res"><p><b>${esc(r.name)}</b>: ${r.nRows.toLocaleString("en")} rows, columns separated by ${r.delim === "tab" ? "tabs" : `“${esc(r.delim)}”`}${r.decComma ? ", decimal comma" : ""}.${metaTxt ? ` <span class="mini">${metaTxt}</span>` : ""}</p>
      ${colTbl}${ser}${met}${cg}${!ser && !cg ? `<p class="fx-warn">No time series or metal concentrations recognised. Set what each column is above.</p>` : ""}</div>`;
  }
  box.innerHTML = `<p class="tabnote">Read data files into CHemTrace: FOEN (BAFU) hydrological stations (discharge, water and groundwater levels, water temperature), FOEN and cantonal water-quality data (NAQUA, NADUF, NAWA) or your own laboratory results, NABEL air data and MeteoSwiss station data. Save the table as CSV or text (Excel: File → Save as → CSV), or copy it from the spreadsheet and paste it below. The file is read in your browser and is not uploaded.</p>
    <div class="imp-in"><label class="btn ghost" for="impFile">Choose a file…</label><input type="file" id="impFile" accept=".csv,.txt,.tsv,.dat,.prn,text/csv,text/plain" hidden>
      <details class="imp-paste"><summary>…or paste a table</summary><textarea id="impTxt" rows="5" spellcheck="false" placeholder="Paste rows from a spreadsheet, including the header row"></textarea><button class="btn sm" id="impTxtGo">Read the pasted table</button></details>
      <span class="mini" role="status" id="impMsg">${esc(IMP.msg)}</span></div>
    ${parsed}
    <h4 class="imp-h">Measured values used by the priority rating and the measurement plan</h4>${measTbl}
    <h4 class="imp-h">Weather used for the air path</h4>${INP.metClim && INP.metClim.cls ? `<ul class="plain"><li>${esc(INP.metClim.src)}: ${fmt(INP.metClim.n)} hours, ${INP.metClim.cls.map(c => `${c.k} ${fmtPct(c.f)}`).join(", ")}${INP.stabMode === "imp" ? " (in use)" : " (not in use: choose it under Weather for dispersion on the Air & surface tab)"} <button class="btn ghost sm" data-imp-met-del="1">Remove</button></li></ul>` : `<p class="mini">None yet: the air path uses the stability classes of one year at Zürich-Affoltern from the course. Read an hourly MeteoSwiss station file with wind speed, wind direction and global radiation (or a stability class) and use the button above.</p>`}
    <h4 class="imp-h">Weather and discharge used by Over time</h4>${(INP.wx || INP.wxQ) ? `<ul class="plain">${INP.wx ? `<li>Weather: ${esc(INP.wx.src)}, ${INP.wx.P.length} months from ${INP.wx.y0}${INP.wx.T ? ", with temperature" : ""} <button class="btn ghost sm" data-imp-wx-del="P">Remove</button></li>` : ""}${INP.wxQ ? `<li>Discharge: ${esc(INP.wxQ.src)}, ${INP.wxQ.Q.length} months from ${INP.wxQ.y0} <button class="btn ghost sm" data-imp-wx-del="Q">Remove</button></li>` : ""}</ul>` : `<p class="mini">None yet: Over time uses the average climate from your inputs. Read a MeteoSwiss station file (precipitation, ideally with temperature) or a discharge series and use the buttons above.</p>`}
    <details class="imp-where"><summary>Where to get the data</summary><ul class="plain">
      <li><b>River and lake discharge, water levels, water temperature (FOEN):</b> <a href="https://www.hydrodaten.admin.ch/" target="_blank" rel="noopener">hydrodaten.admin.ch</a> for recent data; longer series from the FOEN hydrological data service (<a href="https://www.bafu.admin.ch/de/messwerte-zum-thema-wasser-beziehen" target="_blank" rel="noopener">how to order</a>).</li>
      <li><b>Groundwater quality and levels (NAQUA):</b> values for single stations on request from FOEN (same page).</li>
      <li><b>River chemistry (NADUF, NAWA):</b> <a href="https://opendata.eawag.ch/" target="_blank" rel="noopener">Eawag open data</a>.</li>
      <li><b>Air (NABEL):</b> the <a href="https://www.bafu.admin.ch/en/data-query-nabel" target="_blank" rel="noopener">NABEL data query</a>.</li>
      <li><b>Wind and radiation for the air path (MeteoSwiss):</b> an hourly station file from <a href="https://opendatadocs.meteoswiss.ch" target="_blank" rel="noopener">MeteoSwiss open data</a> (for example …_h_historical…csv) with wind speed (fkl010h0), wind direction (dkl010h0) and global radiation (gre000h0); stability classes for teaching and research from IDAWEB. One full year is enough.</li>
      <li><b>Precipitation and temperature (MeteoSwiss):</b> station files from <a href="https://opendatadocs.meteoswiss.ch" target="_blank" rel="noopener">MeteoSwiss open data</a>, for example ogd-smn_ber_m.csv (monthly) or …_d_historical.csv (daily).</li>
      <li><b>Your own samples:</b> one row per sample with columns such as Date, Site, Parameter, Value, Unit, or one column per metal (for example “Pb [µg/L]”).</li></ul>
      <p class="mini">FOEN files come in several layouts. If a column is not recognised, set what it is in the table that appears after reading.</p></details>`;
}
function impRead(text, name){
  IMP.name = name; IMP.res = impParse(text, name); IMP.msg = IMP.res.err ? "" : "File read.";
  renderImport();
}
function impFile(f){
  if(!f) return;
  if(f.size > 30e6){ IMP.msg = "The file is larger than 30 MB: cut it to the period you need."; renderImport(); return; }
  const rd = new FileReader();
  rd.onload = () => {
    const buf = new Uint8Array(rd.result); let text;
    try{ text = new TextDecoder("utf-8", {fatal:true}).decode(buf); } catch(e){ text = new TextDecoder("windows-1252").decode(buf); }   // older Swiss files are often Latin-1
    impRead(text, f.name);
  };
  rd.readAsArrayBuffer(f);
}
document.addEventListener("change", e => {
  if(e.target.id === "impFile"){ impFile(e.target.files[0]); return; }
  const c = e.target.closest && e.target.closest("[data-imp-col]");
  if(c && IMP.res && IMP.res.cols){ const col = IMP.res.cols[+c.dataset.impCol]; col[c.dataset.f] = c.value; col.guessed = true; if(c.dataset.f === "kind" && c.value === "conc" && !col.metal) col.metal = S.metal; if(c.dataset.f === "kind" && c.value === "conc" && !col.unit) col.unit = "µg/L"; impBuild(IMP.res); renderImport(); return; }
  const g = e.target.closest && e.target.closest("[data-imp-g]");
  if(g && IMP.res){ IMP.res.conc[+g.dataset.impG][g.dataset.f] = g.value; renderImport(); }
});
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("button"); if(!b || !INP) return;
  if(b.id === "impTxtGo"){ const t = $("#impTxt").value; if(t.trim()) impRead(t, "pasted table"); return; }
  if(b.dataset.impUse){
    const k = b.dataset.impUse, v = Number(b.dataset.v); if(!isFinite(v)) return;
    INP[k] = k === "precip" ? Math.round(v) : Number(v.toPrecision(3));
    IMP.msg = k === "Q" ? `River discharge set to ${fmt(v)} m³/s (River & lake tab).` : k === "q347" ? `Q347 of ${fmt(v)} m³/s is used for the low-flow check in the priority rating.` : k === "precip" ? `Precipitation set to ${fmt(v)} mm/yr (Site & climate tab).` : k === "wt" ? `Depth to the water table set to ${fmt(v)} m (Groundwater tab).` : `Water temperature ${fmt(v)} °C goes into the PHREEQC file.`;
    INP.impSrc = Object.assign({}, INP.impSrc || {}, {[k]:IMP.name});
    renderForm(); refreshAll(); saveAdv(); return;
  }
  if(b.dataset.impWx != null && IMP.res){
    const ps = IMP.res.series[+b.dataset.impWx], ts = IMP.res.series.find(x => x.kind === "at"), P = tlMonthly(ps.pts, "sum");
    if(!P){ IMP.msg = "No dated values to use."; renderImport(); return; }
    let T = null;
    if(ts){ const Tm = tlMonthly(ts.pts, "mean"); if(Tm){ const off = (Tm.y0 - P.y0) * 12 + (Tm.m0 - P.m0); T = P.v.map((_, i) => { const j = i - off; return j >= 0 && j < Tm.v.length ? Tm.v[j] : null; }); } }
    INP.wx = {src:String(IMP.name).slice(0, 80), y0:P.y0, m0:P.m0, P:P.v, T};
    IMP.msg = `Weather history set: ${P.v.length} months from ${P.y0}${T ? ", with temperature" : ""}. See Over time under the results.`;
    refreshAll(); saveAdv(); renderImport(); return;
  }
  if(b.dataset.impWxq != null && IMP.res){
    const qs = IMP.res.series[+b.dataset.impWxq], Q = tlMonthly(qs.pts, "mean"), f = qs.kind === "ql" ? 1e-3 : 1;
    if(!Q){ IMP.msg = "No dated values to use."; renderImport(); return; }
    INP.wxQ = {src:String(IMP.name).slice(0, 80), y0:Q.y0, m0:Q.m0, Q:Q.v.map(v => v == null ? null : v * f)};
    IMP.msg = `Monthly discharge set: ${Q.v.length} months from ${Q.y0}. See Over time under the results.`;
    refreshAll(); saveAdv(); renderImport(); return;
  }
  if(b.dataset.impMet && IMP.res){
    const mc = metClimFrom(IMP.res, IMP.name); if(mc.err){ IMP.msg = "Not used: " + mc.err + "."; renderImport(); return; }
    INP.metClim = metClimSanitize(mc); INP.stabMode = "imp"; INP.windU = Number(Math.max(0.3, mc.uMean).toFixed(1));
    IMP.msg = `Weather for dispersion set from ${mc.n.toLocaleString("en")} hours (${mc.y0}${mc.y1 > mc.y0 ? `–${mc.y1}` : ""}); mean wind ${fmt(mc.uMean)} m/s. See the Air & surface tab.`;
    renderForm(); refreshAll(); saveAdv(); renderImport(); return;
  }
  if(b.dataset.impMetDel){ INP.metClim = null; if(INP.stabMode === "imp") INP.stabMode = "clim"; renderForm(); refreshAll(); saveAdv(); renderImport(); return; }
  if(b.dataset.impWxDel){ if(b.dataset.impWxDel === "P") INP.wx = null; else INP.wxQ = null; refreshAll(); saveAdv(); renderImport(); return; }
  if(b.dataset.impAdd != null && IMP.res){
    const g = impConcGroups(IMP.res)[+b.dataset.impAdd], med = g.med || "gw", pos = g.pos || "src", out = [];
    let bad = 0;
    g.pts.forEach(p => { const v = impConv(p.v, g.unit, med); if(v == null){ bad++; return; } out.push({metal:g.metal, med, pos, v:Number(v.toPrecision(4)), nd:!!p.nd, t:p.t != null ? fmtD(p.t) : "", site:String(p.site || "").slice(0, 60), src:String(IMP.name).slice(0, 60), frac:g.frac}); });
    INP.meas = (INP.meas || []).concat(out).slice(-1500);
    IMP.msg = out.length ? `${out.length} ${g.metal} value${out.length > 1 ? "s" : ""} added as ${MEAS_MED[med].toLowerCase()}.` + (bad ? ` ${bad} skipped: the unit ${g.unit || "(none)"} does not fit this medium.` : "") : `Nothing added: the unit ${g.unit || "(none)"} does not fit ${MEAS_MED[med].toLowerCase()}.`;
    refreshAll(); saveAdv(); renderImport(); return;
  }
  if(b.dataset.impBg != null && IMP.res){
    const g = impConcGroups(IMP.res)[+b.dataset.impBg], med = g.med || "gw", v = g.median != null ? impConv(g.median, g.unit, med) : null;
    const key = med === "soil" ? "bg" : med === "river" ? "bgRiv" : med === "gw" || med === "seep" ? "bgGw" : null;
    if(v == null || !key){ IMP.msg = "This medium has no background input."; renderImport(); return; }
    INP[key][g.metal] = Number(v.toPrecision(2)); IMP.msg = `Background ${g.metal} set to ${fmt(v)} ${MEAS_UNIT[med]} from the reference samples.`;
    renderForm(); refreshAll(); saveAdv(); return;
  }
  if(b.dataset.impDel){
    const [metal, med, pos, src] = b.dataset.impDel.split("|");
    INP.meas = (INP.meas || []).filter(x => !(x.metal === metal && x.med === med && x.pos === pos && x.src === src));
    refreshAll(); saveAdv(); renderImport();
  }
});
function measSanitize(a){
  if(!Array.isArray(a)) return [];
  return a.filter(x => x && MLIST.includes(x.metal) && MEAS_MED[x.med] && MEAS_POS[x.pos] && typeof x.v === "number" && isFinite(x.v) && x.v >= 0).slice(-1500)
    .map(x => ({metal:x.metal, med:x.med, pos:x.pos, v:x.v, nd:!!x.nd, t:String(x.t || "").slice(0, 10), site:String(x.site || "").slice(0, 60), src:String(x.src || "").slice(0, 60), frac:x.frac === "dissolved" ? "dissolved" : "total"}));
}
function prioSanitize(o){
  const out = {}; if(!o || typeof o !== "object") return out;
  Object.entries(o).forEach(([k, v]) => { if(/^[a-z]{2,10}$/.test(k) && v && PRIO_CAT[v.cat]) out[k] = {cat:v.cat, why:String(v.why || "").slice(0, 200)}; });
  return out;
}

/* ================= OVER TIME: PAST AND FUTURE RELEASES (0.16.0) =================
   Month by month, with the weather of each month: a release that ran in the past and stopped now, one that
   continues, and one that only starts now. Past months use the imported weather record where it exists;
   future months use average climate, a repeat of the record, or a warmer climate (CH2025: +4.9 °C in
   Switzerland at 3 °C global warming; precipitation changes set by the user). The equations are the
   topsoil mass balance of the screening model with monthly recharge, erosion and river flow. */
const TL_NOW = (() => { const d = new Date(); return {y:d.getUTCFullYear(), m:d.getUTCMonth() + 1}; })();
const TL_Q = {soil:{label:"Topsoil at the source", unit:"mg/kg", med:"soil"}, seep:{label:"Seepage water leaving the topsoil", unit:"µg/L", med:"seep"},
  gw:{label:"Groundwater under the source", unit:"µg/L", med:"gw"}, river:{label:"River, dissolved", unit:"µg/L", med:"river"}};
const TL_SC = [
  {k:"past", label:"Released in the past, stopped now", cls:"tl-a"},
  {k:"cont", label:"Released in the past and continuing", cls:"tl-b"},
  {k:"fut", label:"Released only from now on", cls:"tl-c"}
];
const TL_FUT = {avg:"Average climate", repeat:"Repeat the imported record", warm:"Warmer climate (CH2025-type)"};
const tlT0 = I => 12.0 - 0.0055 * num(I.elev);                  // mean air temperature from elevation (Bern 553 m: about 9 °C)
const TL_AMP = 9.2;                                               // seasonal amplitude, °C (Swiss Plateau: January about 0 °C, July about 18 °C)
const rechW = T => clamp(1 - T / 25, 0.1, 1);                    // share of water reaching the soil that recharges, by temperature (evapotranspiration)
// average climate: twelve months of precipitation (mm) and temperature (°C), from the record if there is one
function tlAvgClim(I, amp){
  const wx = I.wx, P = new Array(12).fill(0), T = new Array(12).fill(0), n = new Array(12).fill(0), nT = new Array(12).fill(0);
  if(wx && wx.P && wx.P.length >= 12){
    wx.P.forEach((p, i) => { const k = (wx.m0 - 1 + i) % 12; if(p != null && isFinite(p)){ P[k] += p; n[k]++; } const t = wx.T ? wx.T[i] : null; if(t != null && isFinite(t)){ T[k] += t; nT[k]++; } });
    if(n.every(x => x > 0)) return {P:P.map((v, k) => v / n[k]), T:T.map((v, k) => nT[k] ? v / nT[k] : tlT0(I) - (amp == null ? TL_AMP : amp) * Math.cos(2 * Math.PI * k / 12)), src:"record"};
  }
  const a = amp == null ? TL_AMP : amp;
  return {P:new Array(12).fill(num(I.precip) / 12), T:Array.from({length:12}, (_, k) => tlT0(I) - a * Math.cos(2 * Math.PI * k / 12)), src:"inputs"};
}
// weather for one month (y, m): record for past months where available, otherwise the chosen future climate
function tlWeather(I, y, m, clim, opt){
  const wx = I.wx, past = y < TL_NOW.y || (y === TL_NOW.y && m <= TL_NOW.m);
  if(wx && wx.P){ const i = (y - wx.y0) * 12 + (m - wx.m0); if(i >= 0 && i < wx.P.length && wx.P[i] != null && (past || opt.fut === "repeat")) return {P:wx.P[i], T:wx.T && wx.T[i] != null ? wx.T[i] : clim.T[m - 1], src:"record"}; }
  if(!past && opt.fut === "repeat" && wx && wx.P && wx.P.length >= 12){
    const n = wx.P.length, j = (((y - TL_NOW.y) * 12 + (m - TL_NOW.m)) % n + n) % n;
    if(wx.P[j] != null) return {P:wx.P[j], T:wx.T && wx.T[j] != null ? wx.T[j] : clim.T[m - 1], src:"repeat"};
  }
  let P = clim.P[m - 1], T = clim.T[m - 1];
  if(!past && opt.fut === "warm"){
    const fw = 1 + num(opt.dW) / 100, fs = 1 + num(opt.dS) / 100, f = [12, 1, 2].includes(m) ? fw : [6, 7, 8].includes(m) ? fs : (fw + fs) / 2;
    P *= f; T += num(opt.dT);
  }
  return {P, T, src:past ? "average" : opt.fut};
}
// discharge for one month: imported monthly discharge, else the mean discharge scaled with the water reaching the ground
function tlQ(I, y, m, inp, inpMean){
  const q = I.wxQ; if(q && q.Q){ const i = (y - q.y0) * 12 + (m - q.m0); if(i >= 0 && i < q.Q.length && q.Q[i] > 0) return q.Q[i]; }
  return Math.max(I.Q * 0.1, I.Q * (inpMean > 0 ? inp / inpMean : 1));
}
function tlRun(I, m, opt){
  I = srcEff(I, m);
  opt = Object.assign({start:TL_NOW.y - 20, dur:20, ahead:30, fut:"avg", dT:4.9, dW:10, dS:-15, dH:10, amp:null, meas:null}, opt || {});
  const o = core(I, m, ONES), soil = soilLike(I), clim = tlAvgClim(I, opt.amp), hk = tlHooks(I, m, o, opt.meas);
  const y0 = Math.min(opt.start, TL_NOW.y), y1 = TL_NOW.y + opt.ahead, months = [];
  for(let y = y0; y <= y1; y++) for(let mm = 1; mm <= 12; mm++){ if(y === y1 && mm > TL_NOW.m) break; months.push({y, m:mm, t:y + (mm - 0.5) / 12}); }
  const nowI = months.findIndex(x => x.y === TL_NOW.y && x.m === TL_NOW.m);
  // normalise so the average climate gives the annual recharge and erosion of the screening model
  let snow = 0; const avgIn = [];
  for(let rep = 0; rep < 2; rep++) for(let k = 0; k < 12; k++){ const T = clim.T[k], P = clim.P[k]; let inp; if(T < 0){ snow += P; inp = 0; } else { inp = P + snow; snow = 0; } if(rep) avgIn.push({inp, T}); }
  const sumP = clim.P.reduce((a, b) => a + b, 0), cR = num(I.infil) / 100 * sumP / Math.max(1e-9, avgIn.reduce((a, x) => a + x.inp * rechW(x.T), 0));
  const eNorm = avgIn.reduce((a, x) => a + Math.pow(x.inp, 1.5), 0) / 12, inMean = avgIn.reduce((a, x) => a + x.inp, 0) / 12;
  // weather series
  snow = 0;
  const W = months.map(x => {
    const w = tlWeather(I, x.y, x.m, clim, opt); let inp;
    if(w.T < 0){ snow += w.P; inp = 0; } else { inp = w.P + snow; snow = 0; }
    const fut = x.y > TL_NOW.y || (x.y === TL_NOW.y && x.m > TL_NOW.m);
    return {P:w.P, T:w.T, src:w.src, inp, q:cR * inp * rechW(w.T) / 1000, eF:eNorm > 0 ? Math.pow(inp, 1.5) / eNorm * (fut && opt.fut === "warm" ? 1 + num(opt.dH) / 100 : 1) : 1, Q:tlQ(I, x.y, x.m, inp, inMean)};
  });
  const nowT = TL_NOW.y + (TL_NOW.m - 1) / 12;
  const sc = {past:[opt.start, nowT], cont:[opt.start, nowT + opt.dur], fut:[nowT, nowT + opt.dur]};
  const out = {months, nowI, W, clim:clim.src, opt, soil, medium:I.medium, series:{}, o};
  const dt = 1 / 12;
  for(const [k, [a, b]] of Object.entries(sc)){
    if(isPulse(I) && k === "cont") continue;
    const ser = {soil:[], seep:[], gw:[], river:[]};
    if(soil){
      const den0 = o.Kd + I.theta / I.rhob, Ms = o.Ms, J = I.amount * 1e6 * o.share / o.A, E = o.E;   // E in kg/(m²·yr)
      let S = 0, cut = false; const cwA = [], colA = [], qfA = [];
      months.forEach((x, i) => {
        const t0 = x.y + (x.m - 1) / 12, w = W[i];
        if(isPulse(I) && t0 <= a && a < t0 + dt) S += I.amount * 1e6 * o.share / o.A;
        if(hk.cutAt != null && !cut && t0 >= hk.cutAt - 1e-9){ S *= 1 - hk.cutF; cut = true; }      // excavation (0.24.0)
        const on = !isPulse(I) && t0 >= a - 1e-9 && t0 < b - 1e-9 && !(hk.stopAt != null && t0 >= hk.stopAt - 1e-9);
        // 0.24.0: a measure or the waste phases can change Kd, the seepage through the source and erosion
        const Kd = hk.kd ? hk.kd(t0, a) : o.Kd, den = Kd + I.theta / I.rhob, qf = hk.qF ? hk.qF(t0) : 1, ef = hk.eF ? hk.eF(t0) : 1;
        const kL = o.fr * w.q * qf * 12 / (o.d * (I.theta + I.rhob * Kd)), kE = E * w.eF * ef * I.er / Ms, k = kL + o.kO + kE + o.kEv + o.kRs;
        const ek = Math.exp(-k * dt), Jm = on ? J : 0;
        S = S * ek + (k > 0 ? Jm * (1 - ek) / k : Jm * dt);
        const dC = S / Ms, Ctot = o.bg + dC, capT = hk.cap ? hk.cap(t0, a) : o.cap;
        let cwAdd = o.fr * dC / den * 1000, cwBg = hk.kd ? o.cwBg * den0 / den : o.cwBg;
        if(capT != null && cwAdd + cwBg > capT){ const s = capT / (cwAdd + cwBg); cwAdd *= s; cwBg *= s; }
        cwA.push(cwAdd); qfA.push(qf);
        const cc = o.coll ? collConc(I) * 1e-3 : 0; colA.push(o.fr * dC * cc);
        ser.soil.push(Ctot); ser.seep.push(cwAdd + cwBg + (o.coll ? o.fr * dC * cc + o.coll.cBg : 0));
        const eKg = Ctot * E * w.eF * ef * dt * I.er * o.A * (I.sdr / 100) * 1e-6;
        ser.river.push(I.bgRiv[m] + eKg * 1e9 / (w.Q * YEAR_S / 12 * 1000) * o.fd);
      });
      const fast = fastOf(I), n = cwA.length, P = new Float64Array(n + 1);
      cwA.forEach((c, i) => { P[i + 1] = P[i] + c; });
      // with a measure the travel advances with the cumulative seepage (τ axis); both runs of a comparison use it
      let tau = null, CI = null;
      if(hk.tau){ tau = new Float64Array(n + 1); CI = new Float64Array(n + 1); for(let i = 0; i < n; i++){ const dd = qfA[i] * dt; tau[i + 1] = tau[i] + dd; CI[i + 1] = CI[i] + cwA[i] * dd; } }
      // seepage crosses the subsoil and the deposits with the travel-time distribution of the screening model;
      // a solubility limit at depth (lead, Cr(III)) caps what reaches the water table
      const lagC = o.coll ? Math.round(o.coll.tC * 12) : 0;
      months.forEach((x, i) => { const t0 = x.y + (x.m - 1) / 12;
        let late = (tau ? vzConvTau(cwA, tau, CI, i, o.vz.K) : vzConvAt(P, i, o.vz.K, dt)) * o.vz.dec; if(o.vz.capWt != null) late = Math.min(late, o.vz.capWt);
        const col = o.coll && i - lagC >= 0 ? colA[i - lagC] * o.coll.filt * (qfA[i - lagC] || 1) : 0;
        const daf = qfA[i] !== 1 ? dafFn(o.Kmy, I.grad, I.thick, o.q * qfA[i], Math.sqrt(o.A)).daf : o.D.daf, g = hk.gwF ? hk.gwF(t0, a) : 1;
        ser.gw.push(I.bgGw[m] + (fast * cwA[i] + (1 - fast) * late + col) * g / daf); });
    } else if(I.medium === "gw"){
      const lag = Math.round(o.tW * 12);
      months.forEach((x, i) => { const j = i - (isFinite(lag) ? lag : 1e9); const tj = j >= 0 ? months[j].y + (months[j].m - 1) / 12 : -1e9; ser.gw.push(I.bgGw[m] + (j >= 0 && tj >= a - 1e-9 && tj < b - 1e-9 ? o.cAdd : 0)); });
    } else {
      months.forEach((x, i) => { const t0 = x.y + (x.m - 1) / 12, on = t0 >= a - 1e-9 && t0 < b - 1e-9; ser.river.push(I.bgRiv[m] + (on ? I.amount * 1e9 / (W[i].Q * YEAR_S * 1000) * o.fd : 0)); });
    }
    out.series[k] = ser;
  }
  return out;
}
/* ================= 0.24.0: REMEDIATION OPTIONS IN THE MONTHLY RUN =================
   Course Environmental Geotechnics (ETH) and FOEN (2014) Assessment of remediation options: what a measure changes
   in the screening model, applied from a start year. Defaults and reasons are on the assumptions page. */
const RM = {
  cap:{label:"Seal or cover the source (cap)", short:"Cap", how:"cuts the seepage through the source to a share and stops erosion for the life of the cap; the release stops"},
  lime:{label:"Lime the topsoil", short:"Liming", how:"raises the topsoil pH to the target; Kd follows the relations"},
  dig:{label:"Excavate the source", short:"Excavation", how:"removes a share of the added metal from the source at once and stops the release"},
  prb:{label:"Reactive barrier in the aquifer", short:"Reactive barrier", how:"removes a share of the metal in the groundwater passing it, for the life of its filling"},
  imm:{label:"Immobilise in place (amendments)", short:"Immobilisation", how:"multiplies the topsoil Kd for the life of the amendment"}
};
const RM_DEF = {type:"cap", y:"", sc:"cont", f:10, life:50, pH:6.5, cut:95, eff:90, plife:20, imm:5, ilife:30};
const RM_KEYS = {y:[1900, 2200], f:[0, 100], life:[1, 500], pH:[4, 8.5], cut:[0, 100], eff:[0, 100], plife:[1, 200], imm:[1, 100], ilife:[1, 500]};
function rmOf(I){ const r = Object.assign({}, RM_DEF, I.rmx || {}); if(!RM[r.type]) r.type = "cap"; return r; }
function rmSanitize(src){
  const out = Object.assign({}, RM_DEF);
  if(!src || typeof src !== "object") return out;
  if(RM[src.type]) out.type = src.type;
  if(src.sc === "past" || src.sc === "cont") out.sc = src.sc;
  Object.entries(RM_KEYS).forEach(([k, r]) => { const v = Number(src[k]); if(src[k] !== "" && src[k] != null && isFinite(v) && v >= r[0] && v <= r[1]) out[k] = v; });
  return out;
}
// the measure in model terms: {type, y (start, decimal year), f, life, pH, cut, eff, imm}
function rmMeas(r, type){
  const t = type || r.type, y = num(r.y) || TL_NOW.y + (TL_NOW.m - 1) / 12;
  return {type:t, y, f:clamp(num(r.f) / 100, 0, 1), life:num(r.life) || 50, pH:num(r.pH) || 6.5, cut:clamp(num(r.cut) / 100, 0, 1), eff:clamp(num(r.eff) / 100, 0, 1), plife:num(r.plife) || 20, imm:Math.max(1, num(r.imm) || 1), ilife:num(r.ilife) || 30};
}
function tlHooks(I, m, o, M){
  const H = {tau:false};
  if(o.w){   // waste: Kd and lead solubility follow the pH phases; the liner lets only its leakage through for 50 years
    const w = o.w, ph = w.ph;
    if(!w.kE){ const kd3 = WASTE_PH.map(p => o.kdOfPH(p)); H.kd = (t, a) => kd3[wPhaseAt(ph, t - a)]; }
    const cf = capFnOf(m, (FORMS[m].find(f => f.id === I.form) || {}).sp);
    if(cf) H.cap = (t, a) => { const c = cf(WASTE_PH[wPhaseAt(ph, t - a)]); return isFinite(c) ? c : null; };
    if(w.lin.q != null) H.gwF = (t, a) => (t - a) < LINER_LIFE ? w.leak : 1;
  }
  if(!M) return H;
  H.tau = true;
  if(M.type === "none") return H;
  const on = t => t >= M.y - 1e-9, life = (t, L) => on(t) && t < M.y + L;
  const kd0 = H.kd, kdB = (t, a) => kd0 ? kd0(t, a) : o.Kd, cap0 = H.cap, g0 = H.gwF;
  if(M.type === "cap"){ H.qF = t => life(t, M.life) ? M.f : 1; H.eF = t => life(t, M.life) ? 0 : 1; H.stopAt = M.y; }
  else if(M.type === "lime"){
    const kdL = o.kdOfPH(M.pH), cf = m === "Pb" ? pbCap : o.cap != null && m === "Cr" ? crCap : null;   // liming stays below pH 8.5
    H.kd = (t, a) => on(t) && I.pH < M.pH ? kdL : kdB(t, a);
    if(cf) H.cap = (t, a) => on(t) && I.pH < M.pH ? cf(M.pH) : (cap0 ? cap0(t, a) : o.cap);
  }
  else if(M.type === "dig"){ H.cutAt = M.y; H.cutF = M.cut; H.stopAt = M.y; }
  else if(M.type === "prb") H.gwF = (t, a) => (g0 ? g0(t, a) : 1) * (life(t, M.plife) ? 1 - M.eff : 1);
  else if(M.type === "imm") H.kd = (t, a) => kdB(t, a) * (life(t, M.ilife) ? M.imm : 1);
  return H;
}
// how well a measure fits this site, from the course rules (FOEN 2014 criteria: feasibility, effect, environment)
function rmFit(I, m, type){
  const tex = TEX[I.depTex], fine = tex && (I.depTex === "silt" || I.depTex === "clay" || I.depTex === "till"), sp = (FORMS[m].find(f => f.id === I.form) || {}).sp;
  const oxy = m === "As" || (m === "Cr" && sp !== "III");
  if(type === "cap") return ["good", "Stops erosion and most seepage at once. The metal stays in place (no decontamination): the cap needs upkeep and monitoring, and barriers are taken to last about 50 years" + (I.medium === "spoil" ? "; covering also slows sulfide oxidation" : "")];
  if(type === "lime"){
    if(I.medium === "waste" || I.medium === "spoil") return ["poor", "Not for a waste body or rock fill"];
    if(oxy) return ["poor", "Higher pH makes arsenate and chromate more mobile"];
    if(I.pH >= 6.5) return ["poor", `The soil is already at pH ${fmt(I.pH)}`];
    return [m === "Cd" || m === "Zn" || m === "Ni" ? "good" : "limited", "Cheap and reversible, must be repeated; aim for pH 6.5–7, not higher (above about 8.5 lead and zinc dissolve again). " + (m === "Cu" || m === "Pb" ? "Copper and lead are held mainly by organic matter, so the gain is smaller" : "Works best for cadmium, zinc and nickel")];
  }
  if(type === "dig") return [num(I.wt) < 2 ? "limited" : "good", "Fast and certain, the most used measure in Switzerland (about 43% of remediations). Costs energy, transport and landfill space, and only works where the ground is not built over; the material needs a VVEA class (see the VVEA result)" + (num(I.wt) < 2 ? ". The water table is shallow: digging below it needs sheet piling" : "") + (fine ? ". Soil washing of the excavated material works only for sandy and silty soil" : "")];
  if(type === "prb"){
    if(I.aq !== "porous") return ["poor", "Needs a porous aquifer: karst and fractured rock bypass a barrier"];
    const med = {Cr:"zero-valent iron (reduces chromate to Cr(III))", As:"iron oxides or zero-valent iron", Hg:"sulfur-modified media", Pb:"apatite or zeolite", Cd:"apatite or zeolite", Zn:"apatite or zeolite", Cu:"apatite or zeolite", Ni:"zeolite"}[m];
    return [m === "Cr" || m === "As" ? "good" : "limited", `Filling: ${med}. Needs detailed knowledge of the local groundwater flow, monitoring, and replacement when the filling is used up (in the course's chromate case a single row of piles was not enough)` + (num(I.wt) + num(I.thick) > 20 ? ". The aquifer is deep: a trench becomes costly" : "")];
  }
  if(type === "imm") return [m === "Pb" || m === "As" || m === "Cd" || m === "Zn" ? "limited" : "limited", ({As:"Iron oxides or iron grit bind arsenate", Pb:"Phosphate forms pyromorphite (not on arsenic-rich soil: phosphate releases arsenate)", Cd:"Lime, clay minerals or iron oxides", Zn:"Lime, clay minerals or iron oxides", Ni:"Lime or clay minerals", Cu:"Organic matter or iron oxides", Cr:"Reducing amendments (iron(II), organic matter) for chromate", Hg:"Activated carbon or sulfur amendments"})[m] + ". No decontamination; long-term behaviour uncertain: monitor"];
  return ["limited", ""];
}
const RM_TEXT = [
  ["Pump-and-treat", "Collects contaminated groundwater; works for metals in water but takes long, changes groundwater levels and works poorly in silt, clay or karst"],
  ["Soil washing", "Ex situ, after excavation: fast for many metals but only for sandy and silty soils"],
  ["Phytoextraction", "Plants take up the metal: for low to moderate contamination, takes years to decades, the plants must be disposed of"],
  ["Natural attenuation", "Metals do not degrade: acceptable only if sorption and dilution keep the values met without measures, with monitoring"]
];

function tlLim(I, m, q){
  if(q === "soil"){ const l = soilLimFor(m, I.land) || LIM.guide[m]; return l ? {v:l, name:"Swiss soil value"} : null; }
  if(q === "seep") return {v:LIM.altl1[m], name:"AltlV value"};
  if(q === "gw") return I.drink === "yes" ? {v:LIM.tbdv[m], name:"drinking-water limit"} : {v:LIM.altl1[m], name:"AltlV value"};
  if(q === "river") return LIM.gschv[m] ? {v:LIM.gschv[m], name:"GSchV value"} : null;
  return null;
}
const tlQs = I => soilLike(I) ? ["soil", "seep", "gw", "river"] : I.medium === "gw" ? ["gw"] : ["river"];
function tlSummary(R, I, m){
  const tl = R, rows = [];
  tlQs(I).forEach(q => {
    const lim = tlLim(I, m, q);
    Object.entries(tl.series).forEach(([k, s]) => {
      const v = s[q]; if(!v || !v.length) return;
      const now = v[tl.nowI], fut = v.slice(tl.nowI), mx = Math.max(...fut), iMx = tl.nowI + fut.indexOf(mx);
      const iEx = lim ? v.findIndex(x => x > lim.v) : -1;
      rows.push({q, sc:k, now, max:mx, maxYear:tl.months[iMx].y, firstAbove:iEx >= 0 ? tl.months[iEx].y : null, lim:lim ? lim.v : null});
    });
  });
  return rows;
}
function renderTimeline(){
  const box = $("#tlBody"); if(!box || !RES || !INP) return;
  const I = INP, m = S.metal;
  const opt = {start:num(I.tlStart) || TL_NOW.y - 20, dur:num(I.tlDur) || 20, ahead:num(I.tlAhead) || 30, fut:I.tlFut || "avg", dT:I.tlDT, dW:I.tlDW, dS:I.tlDS, dH:I.tlDH};
  let tl; try{ tl = tlRun(I, m, opt); } catch(e){ box.innerHTML = `<p class="fx-warn">The timeline could not be calculated: ${esc(String(e.message || e))}</p>`; return; }
  RES.tl = tl;
  const qs = tlQs(I); if(!qs.includes(S.tlQ)) S.tlQ = qs.includes("gw") ? "gw" : qs[0];
  const q = S.tlQ, lim = tlLim(I, m, q), info = TL_Q[q];
  const ctl = `<div class="bud-ctl tl-ctl">
    <div class="ctl"><label class="ctl-label" for="tlQ">Show</label><select id="tlQ">${qs.map(k => `<option value="${k}"${k === q ? " selected" : ""}>${esc(TL_Q[k].label)}</option>`).join("")}</select></div>
    <div class="ctl"><label class="ctl-label" for="tlStart">Past release started in</label><input id="tlStart" type="number" min="1900" max="${TL_NOW.y}" step="1" value="${opt.start}"></div>
    <div class="ctl"><label class="ctl-label" for="tlDur">Future release lasts</label><span class="tl-in"><input id="tlDur" type="number" min="1" max="100" step="1" value="${opt.dur}"> years</span></div>
    <div class="ctl"><label class="ctl-label" for="tlAhead">Look ahead</label><span class="tl-in"><input id="tlAhead" type="number" min="5" max="100" step="1" value="${opt.ahead}"> years</span></div>
    <div class="ctl"><label class="ctl-label" for="tlFut">Future weather</label><select id="tlFut">${Object.entries(TL_FUT).filter(([k]) => k !== "repeat" || (I.wx && I.wx.P)).map(([k, l]) => `<option value="${k}"${k === opt.fut ? " selected" : ""}>${esc(l)}</option>`).join("")}</select></div>
    ${opt.fut === "warm" ? `<div class="ctl tl-warm"><span class="ctl-label">Warmer climate</span><span class="tl-in">+<input id="tlDT" type="number" step="0.1" value="${num(I.tlDT)}"> °C · winter rain <input id="tlDW" type="number" step="1" value="${num(I.tlDW)}">% · summer rain <input id="tlDS" type="number" step="1" value="${num(I.tlDS)}">% · heavy rain <input id="tlDH" type="number" step="1" value="${num(I.tlDH)}">%</span></div>` : ""}
  </div>`;
  // chart
  const months = tl.months, sers = TL_SC.filter(s => tl.series[s.k] && tl.series[s.k][q] && tl.series[s.k][q].length);
  const meas = (I.meas || []).filter(x => x.metal === m && x.med === info.med && x.pos !== "ref" && /^\d{4}-\d{2}-\d{2}$/.test(x.t)).map(x => ({t:+x.t.slice(0, 4) + (+x.t.slice(5, 7) - 0.5) / 12, v:x.v, nd:x.nd}));
  const dmax = Math.max(...sers.flatMap(s => tl.series[s.k][q]).concat(meas.map(x => x.v)).filter(isFinite));
  const limIn = lim && lim.v <= Math.max(dmax, 1e-12) * 4;          // a limit far above the curves is named, not drawn, so the curves stay readable
  const vmax = (Math.max(dmax, limIn ? lim.v : 0) * 1.08) || 1, vmin = 0;
  const bw = box.clientWidth || 760, Wd = Math.round(Math.max(300, Math.min(860, bw))), H = Wd < 520 ? 240 : 280, ml = 62, mr = 14, mt = 14, mb = 34, pw = Wd - ml - mr, ph = H - mt - mb;
  const t0 = months[0].t - 0.5 / 12, t1 = months[months.length - 1].t + 0.5 / 12;
  const X = t => ml + (t - t0) / (t1 - t0) * pw, Y = v => mt + (1 - (v - vmin) / (vmax - vmin)) * ph;
  const step = Math.max(1, Math.round((t1 - t0) / (Wd < 520 ? 4 : 8) / 5) * 5);
  const xt = []; for(let y = Math.ceil(t0 / step) * step; y <= t1; y += step) xt.push(`<text class="sc-x" x="${X(y).toFixed(1)}" y="${H - 12}" text-anchor="middle">${y}</text>`);
  const yt = [0, 0.25, 0.5, 0.75, 1].map(f => { const v = vmin + f * (vmax - vmin); return `<g class="sc-tick"><line x1="${ml}" x2="${Wd - mr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/><text x="${ml - 6}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${fmt(v)}</text></g>`; }).join("");
  const nowX = X(months[tl.nowI].t);
  const lines = sers.map(s => `<polyline class="tl-line ${s.cls}" points="${tl.series[s.k][q].map((v, i) => `${X(months[i].t).toFixed(1)},${Y(v).toFixed(1)}`).join(" ")}"/>`).join("");
  const limL = lim && !limIn ? `<text class="tl-lim-t" x="${Wd - mr - 4}" y="${mt + 10}" text-anchor="end">${esc(lim.name)} ${fmt(lim.v)} ${esc(info.unit)}: far above this scale</text>` : lim ? `<line class="tl-lim" x1="${ml}" x2="${Wd - mr}" y1="${Y(lim.v).toFixed(1)}" y2="${Y(lim.v).toFixed(1)}"/><text class="tl-lim-t" x="${Wd - mr - 4}" y="${(Y(lim.v) - 5).toFixed(1)}" text-anchor="end">${esc(lim.name)} ${fmt(lim.v)}</text>` : "";
  const dots = meas.filter(x => x.t >= t0 && x.t <= t1).map(x => `<circle class="tl-meas${x.nd ? " nd" : ""}" cx="${X(x.t).toFixed(1)}" cy="${Y(x.v).toFixed(1)}" r="4"><title>Measured ${fmt(x.v)} ${info.unit}${x.nd ? " (below detection)" : ""}</title></circle>`).join("");
  const svg = `<svg viewBox="0 0 ${Wd} ${H}" role="img" aria-label="${esc(info.label)} over time in three release scenarios">${yt}${xt.join("")}
    <line class="tl-now" x1="${nowX.toFixed(1)}" x2="${nowX.toFixed(1)}" y1="${mt}" y2="${mt + ph}"/><text class="tl-now-t" x="${(nowX + 4).toFixed(1)}" y="${mt + 10}">now</text>
    ${limL}${lines}${dots}<text class="sc-x" x="${ml - 48}" y="${mt + 4}">${esc(info.unit)}</text></svg>`;
  const legend = `<div class="sc-legend">${sers.map(s => `<span><i class="tl-sw ${s.cls}"></i>${esc(s.label)}</span>`).join("")}${lim ? `<span><i class="tl-sw tl-limsw"></i>${esc(lim.name)}</span>` : ""}${meas.length ? `<span><i class="tl-sw tl-meassw"></i>Your measured values</span>` : ""}</div>`;
  // summary table
  const rows = tlSummary(tl, I, m).filter(r => r.q === q);
  const lbl = k => (TL_SC.find(s => s.k === k) || {}).label;
  const tbl = `<div class="tbl-wrap"><table class="tl-tbl"><thead><tr><th>Scenario</th><th>Now</th><th>Highest in the next ${opt.ahead} years</th><th>First above the ${lim ? esc(lim.name) : "limit"}</th></tr></thead><tbody>${rows.map(r => `<tr><td><i class="tl-sw ${TL_SC.find(s => s.k === r.sc).cls}"></i>${esc(lbl(r.sc))}</td><td>${fmt(r.now)} ${info.unit}</td><td>${fmt(r.max)} ${info.unit} (${r.maxYear})</td><td>${lim ? (r.firstAbove ? (r.firstAbove <= TL_NOW.y ? `<b>${r.firstAbove}</b> (already)` : r.firstAbove) : "not within the period") : "–"}</td></tr>`).join("")}</tbody></table></div>`;
  const wx = I.wx, nRec = wx && wx.P ? wx.P.length : 0;
  const wxTxt = nRec ? `Past weather: imported record ${esc(wx.src || "")}, ${wx.y0}–${wx.y0 + Math.floor((wx.m0 - 1 + nRec - 1) / 12)}; months outside it use the average of the record.` : "Past weather: average climate from your precipitation and elevation (import a MeteoSwiss station file on the Import data tab to use the real weather of each month).";
  const lagTxt = soilLike(I) ? ` Groundwater follows seepage after about ${fmtYr(tl.o.tArr)} years of matrix flow through the subsoil and deposits, spread out by dispersion${I.aq !== "porous" || num(I.fastShare) > 0 ? ", with a fast share arriving within the month" : ""}.` : "";
  box.innerHTML = ctl + legend + `<div class="sc-plot tl-plot">${svg}</div>` + tbl + `<p class="sp-note">${wxTxt} ${opt.fut === "warm" ? `Future: CH2025 gives about +4.9 °C for Switzerland at 3 °C global warming, drier summers, slightly wetter winters and heavier rain; the precipitation changes here are your settings (see klimaszenarien.ch for your region).` : ""}${lagTxt} Best estimate only, without the uncertainty runs; snow is stored in months below 0 °C and melts in the next warmer month.</p>`;
  renderRemed();
}
function renderRemed(){
  const box = $("#rmBody"); if(!box || !RES || !INP) return;
  const sec = document.getElementById("step-time");
  if(sec && sec.hidden){ S.rmDirty = true; return; }
  S.rmDirty = false;
  const I = INP, m = S.metal, r = rmOf(I);
  if(!soilLike(I)){ box.innerHTML = `<p class="sp-note">The measures here act on a source in or on the ground. For a release ${I.medium === "gw" ? "straight into groundwater, stop the inflow and consider pump-and-treat or a reactive barrier downstream" : "to surface water, act on the discharge itself"}.</p>`; return; }
  const opt = {start:num(I.tlStart) || TL_NOW.y - 20, dur:num(I.tlDur) || 20, ahead:num(I.tlAhead) || 30, fut:I.tlFut || "avg", dT:I.tlDT, dW:I.tlDW, dS:I.tlDS, dH:I.tlDH};
  const sc = isPulse(I) ? "past" : (r.sc && r.sc !== "fut" ? r.sc : "cont"), scL = (TL_SC.find(x => x.k === sc) || {}).label || sc;
  const qs = tlQs(I), q = qs.includes(S.tlQ) ? S.tlQ : "gw", lim = tlLim(I, m, q), info = TL_Q[q];
  let base, run, rows = [];
  try{
    base = tlRun(I, m, Object.assign({}, opt, {meas:{type:"none"}}));
    run = tlRun(I, m, Object.assign({}, opt, {meas:rmMeas(r)}));
    const stat = tl => { const v = tl.series[sc] && tl.series[sc][q]; if(!v) return null; const fut = v.slice(tl.nowI); const above = lim ? fut.filter(x => x > lim.v).length / 12 : null; return {max:Math.max(...fut), above, end:fut[fut.length - 1]}; };
    rows.push(Object.assign({k:"none", label:"No measure"}, stat(base)));
    Object.keys(RM).forEach(k => { const tl = k === r.type ? run : tlRun(I, m, Object.assign({}, opt, {meas:rmMeas(r, k)})); rows.push(Object.assign({k, label:RM[k].label, fit:rmFit(I, m, k)}, stat(tl))); });
  } catch(e){ box.innerHTML = `<p class="fx-warn">The measures could not be calculated: ${esc(String(e.message || e))}</p>`; return; }
  const yNow = TL_NOW.y, yS = num(r.y) || yNow;
  const par = {cap:`<span class="tl-in"><input id="rm-f" type="number" min="0" max="100" step="1" value="${r.f}"> % of the seepage still passes · lasts <input id="rm-life" type="number" min="1" max="500" step="1" value="${r.life}"> years</span>`,
    lime:`<span class="tl-in">to pH <input id="rm-pH" type="number" min="4" max="8.5" step="0.1" value="${r.pH}"></span>`,
    dig:`<span class="tl-in"><input id="rm-cut" type="number" min="0" max="100" step="1" value="${r.cut}"> % of the added metal removed</span>`,
    prb:`<span class="tl-in">removes <input id="rm-eff" type="number" min="0" max="100" step="1" value="${r.eff}"> % · lasts <input id="rm-plife" type="number" min="1" max="200" step="1" value="${r.plife}"> years</span>`,
    imm:`<span class="tl-in">Kd × <input id="rm-imm" type="number" min="1" max="100" step="0.5" value="${r.imm}"> · lasts <input id="rm-ilife" type="number" min="1" max="500" step="1" value="${r.ilife}"> years</span>`}[r.type];
  const ctl = `<div class="bud-ctl tl-ctl">
    <div class="ctl"><label class="ctl-label" for="rm-type">Measure</label><select id="rm-type">${Object.entries(RM).map(([k, x]) => `<option value="${k}"${k === r.type ? " selected" : ""}>${esc(x.label)}</option>`).join("")}</select></div>
    <div class="ctl"><label class="ctl-label" for="rm-y">Starts in</label><input id="rm-y" type="number" min="1900" max="2200" step="1" value="${yS}"></div>
    <div class="ctl"><span class="ctl-label">Settings</span>${par}</div>
    ${isPulse(I) ? "" : `<div class="ctl"><label class="ctl-label" for="rm-sc">Release</label><select id="rm-sc"><option value="cont"${sc === "cont" ? " selected" : ""}>continues</option><option value="past"${sc === "past" ? " selected" : ""}>stopped now</option></select></div>`}
  </div>`;
  // chart: without and with the measure
  const months = run.months, a = base.series[sc] && base.series[sc][q], b = run.series[sc] && run.series[sc][q];
  let chart = "";
  if(a && b){
    const vmax = (Math.max(...a, ...b, lim && lim.v <= Math.max(...a) * 4 ? lim.v : 0) * 1.08) || 1;
    const bw = box.clientWidth || 760, Wd = Math.round(Math.max(300, Math.min(860, bw))), H = Wd < 520 ? 230 : 260, ml = 62, mr = 14, mt = 24, mb = 34, pw = Wd - ml - mr, ph = H - mt - mb;
    const t0 = months[0].t - 0.5 / 12, t1 = months[months.length - 1].t + 0.5 / 12, X = t => ml + (t - t0) / (t1 - t0) * pw, Y = v => mt + (1 - v / vmax) * ph;
    const step = Math.max(1, Math.round((t1 - t0) / (Wd < 520 ? 4 : 8) / 5) * 5), xt = [];
    for(let y = Math.ceil(t0 / step) * step; y <= t1; y += step) xt.push(`<text class="sc-x" x="${X(y).toFixed(1)}" y="${H - 12}" text-anchor="middle">${y}</text>`);
    const yt = [0, 0.5, 1].map(f => `<g class="sc-tick"><line x1="${ml}" x2="${Wd - mr}" y1="${Y(f * vmax).toFixed(1)}" y2="${Y(f * vmax).toFixed(1)}"/><text x="${ml - 6}" y="${(Y(f * vmax) + 4).toFixed(1)}" text-anchor="end">${fmt(f * vmax)}</text></g>`).join("");
    const pl = (v, cls) => `<polyline class="tl-line ${cls}" points="${v.map((x, i) => `${X(months[i].t).toFixed(1)},${Y(x).toFixed(1)}`).join(" ")}"/>`;
    const mX = X(rmMeas(r).y), limL = lim && lim.v <= vmax ? `<line class="tl-lim" x1="${ml}" x2="${Wd - mr}" y1="${Y(lim.v).toFixed(1)}" y2="${Y(lim.v).toFixed(1)}"/><text class="tl-lim-t" x="${Wd - mr - 4}" y="${(Y(lim.v) - 5).toFixed(1)}" text-anchor="end">${esc(lim.name)} ${fmt(lim.v)}</text>` : "";
    chart = `<div class="sc-legend"><span><i class="tl-sw rm-base"></i>No measure</span><span><i class="tl-sw rm-with"></i>With: ${esc(RM[r.type].short.toLowerCase())}</span>${lim ? `<span><i class="tl-sw tl-limsw"></i>${esc(lim.name)}</span>` : ""}</div>
    <div class="sc-plot tl-plot"><svg viewBox="0 0 ${Wd} ${H}" role="img" aria-label="${esc(info.label)} with and without the measure">${yt}${xt.join("")}<line class="tl-now" x1="${mX.toFixed(1)}" x2="${mX.toFixed(1)}" y1="${mt}" y2="${mt + ph}"/><text class="tl-now-t" x="${(mX + 4).toFixed(1)}" y="${mt + 10}">measure</text>${limL}${pl(a, "rm-base")}${pl(b, "rm-with")}<text class="sc-x" x="4" y="12">${esc(info.unit)}</text></svg></div>`;
  }
  const fitP = {good:"ok", limited:"warn", poor:"crit"}, fitL = {good:"Fits", limited:"Limited", poor:"Poor fit"};
  const tbl = `<div class="tbl-wrap"><table class="tl-tbl rm-tbl"><thead><tr><th>Option (default settings, from ${yNow})</th><th>${esc(info.label)}: highest in the next ${opt.ahead} years</th><th>Years above the ${lim ? esc(lim.name) : "limit"}</th><th>Removes the metal?</th><th>Fit for this site</th></tr></thead><tbody>${rows.map(x => `<tr${x.k === r.type ? ' class="on"' : ""}><td>${esc(x.label)}</td><td>${x.max == null ? "–" : fmt(x.max) + " " + info.unit}</td><td>${x.above == null ? "–" : fmt(x.above)}</td><td>${x.k === "dig" ? "Yes, moves it to a landfill" : x.k === "prb" ? "From the water, into the filling" : x.k === "none" ? "–" : "No, holds it in place"}</td><td>${x.fit ? `<span class="pill ${fitP[x.fit[0]]}">${fitL[x.fit[0]]}</span> ${esc(x.fit[1])}` : ""}</td></tr>`).join("")}</tbody></table></div>`;
  box.innerHTML = ctl + chart + tbl + `<p class="sp-note">Release that ${sc === "past" ? (isPulse(I) ? "happened at the start year" : "stopped now") : "continues"} (${esc(scL)}). The table runs every option with its default settings starting ${yNow}; the chart shows your settings. ${esc(RM[r.type].label)}: ${esc(RM[r.type].how)}. Not modelled: ${RM_TEXT.map(([n, t]) => `${n.toLowerCase()} (${t.charAt(0).toLowerCase() + t.slice(1)})`).join("; ")}. Costs are yours to add: the course gives older US orientation values per m³ of fixation 50–300, landfilling 100–400, soil washing 80–400 and phytoextraction 15–40 dollars. Choose with the authority by feasibility, effect, environmental impact and cost (FOEN 2014, Assessment of remediation options); the goal is to remove the need for remediation, not to make the site perfectly clean. <a href="manual.html#remed" target="_blank" rel="noopener">How it works</a> · <a href="assumptions.html#geo24" target="_blank" rel="noopener">defaults and why</a></p>`;
}
document.addEventListener("change", e => {
  const el = e.target; if(!INP || !el.id || !el.id.startsWith("rm-")) return;
  const r = rmOf(INP), k = el.id.slice(3);
  if(k === "type"){ if(RM[el.value]) r.type = el.value; }
  else if(k === "sc"){ r.sc = el.value === "past" ? "past" : "cont"; }
  else if(RM_KEYS[k]){ const v = Number(el.value), lim = RM_KEYS[k]; if(isFinite(v) && v >= lim[0] && v <= lim[1]) r[k] = k === "y" && v === TL_NOW.y ? "" : v; else { el.value = r[k] === "" ? TL_NOW.y : r[k]; return; } }
  INP.rmx = r; saveAdv(); renderRemed();
});
const TL_KEYS = {tlStart:[1900, 2100], tlDur:[1, 100], tlAhead:[5, 100], tlDT:[-5, 10], tlDW:[-60, 100], tlDS:[-80, 100], tlDH:[-50, 200]};
document.addEventListener("change", e => {
  const el = e.target; if(!INP || !el.id) return;
  if(el.id === "tlQ"){ S.tlQ = el.value; renderTimeline(); return; }
  if(el.id === "tlFut"){ INP.tlFut = TL_FUT[el.value] ? el.value : "avg"; saveAdv(); renderTimeline(); return; }
  if(TL_KEYS[el.id]){ const v = Number(el.value), r = TL_KEYS[el.id]; if(isFinite(v) && v >= r[0] && v <= r[1]){ INP[el.id] = v; saveAdv(); renderTimeline(); } else el.value = INP[el.id]; }
});
// monthly weather from an imported series: precipitation sums and mean temperatures per calendar month
function tlMonthly(pts, how){
  const by = new Map();
  pts.forEach(p => { if(p.t == null || !isFinite(p.v)) return; const d = new Date(p.t), k = d.getUTCFullYear() * 12 + d.getUTCMonth(); const a = by.get(k) || {s:0, n:0, days:new Set()}; a.s += p.v; a.n++; a.days.add(d.getUTCDate()); by.set(k, a); });
  if(!by.size) return null;
  const ks = [...by.keys()].sort((a, b) => a - b), k0 = ks[0], k1 = ks[ks.length - 1], out = [];
  const daily = pts.length > by.size * 3;
  for(let k = k0; k <= k1; k++){ const a = by.get(k); out.push(a && (!daily || a.days.size >= 25) ? (how === "sum" ? a.s : a.s / a.n) : null); }
  return {y0:Math.floor(k0 / 12), m0:k0 % 12 + 1, v:out.slice(0, 1800)};
}
function wxSanitize(w, key){
  if(!w || typeof w !== "object" || !Array.isArray(w[key])) return null;
  const y0 = Math.round(Number(w.y0)), m0 = Math.round(Number(w.m0)); if(!(y0 > 1700 && y0 < 2200 && m0 >= 1 && m0 <= 12)) return null;
  const arr = a => Array.isArray(a) ? a.slice(0, 1800).map(x => x == null || !isFinite(Number(x)) ? null : Number(x)) : null;
  const o = {src:String(w.src || "").slice(0, 80), y0, m0}; o[key] = arr(w[key]); if(key === "P") o.T = arr(w.T);
  return o;
}

/* ================= COMPARE SITES (0.18.0) =================
   Saved scenarios (site × metal × release) recalculated with the current model and ranked by their most urgent
   source–pathway–receptor link: rating first (with the user's own decisions), then consequence, time to impact
   and how far the value is above the limit. Stored in this browser only; save the list as a file to share it. */
const CMP_MAX = 50, CMP_CACHE = new Map(), CMP_SIG = new Map();   // in memory: the inputs as they were when added or opened
let CMP = [];
try{ const o = JSON.parse(localStorage.getItem("smp-cmp") || "null"); if(o && o.v === 1 && Array.isArray(o.list)) CMP = cmpClean(o.list); }catch(e){}
function cmpClean(list){
  return (Array.isArray(list) ? list : []).filter(e => e && typeof e === "object" && METALS[e.metal] && e.inp && typeof e.inp === "object").slice(0, CMP_MAX)
    .map((e, i) => ({id:typeof e.id === "string" && /^[\w-]{1,40}$/.test(e.id) ? e.id : "s" + Date.now().toString(36) + i, name:String(e.name || "Site").slice(0, 80), metal:e.metal, inp:e.inp, t:typeof e.t === "string" ? e.t.slice(0, 10) : ""}));
}
function cmpSave(){ try{ localStorage.setItem("smp-cmp", JSON.stringify({v:1, list:CMP})); }catch(e){} }
const cmpOrder = (a, b) => PRIO_CAT[a.cat].rank - PRIO_CAT[b.cat].rank || b.sev - a.sev || a.tc - b.tc || (b.ratio || 0) - (a.ratio || 0);
// summary of one scenario's priority links; uses the global state, so call it with S.metal and INP set
function cmpSummary(R){
  const links = (R.prio || []).map(L => { const ov = (INP.prio || {})[L.id];
    return {rec:L.rec, path:L.path, cat:prioEff(L), sev:L.sev, tc:L.tc, ttxt:L.ttxt, ratio:L.ratio, v:L.v, unit:L.row.unit, lim:L.lim, limName:L.limName, statusOnly:!!L.statusOnly, why:ov ? `Your decision${ov.why ? ": " + ov.why : ""}` : L.why}; }).sort(cmpOrder);
  const n = {}; Object.keys(PRIO_CAT).forEach(k => { n[k] = links.filter(L => L.cat === k).length; });
  const plan = (R.plan || []).slice(0, 2).map(t => ({what:t.what, where:t.where, how:t.how, when:t.when, cat:t.cat, why:t.why.join("; ")}));
  return {links, top:links[0] || null, n, plan, release:MEDIUM_LBL[INP.medium], amount:INP.amount, unit:isPulse(INP) ? "kg once" : "kg/yr"};
}
function cmpEval(e){
  if(CMP_CACHE.has(e.id)) return CMP_CACHE.get(e.id);
  const keepM = S.metal, keepI = INP, keepW = S.water;
  let r;
  try{
    S.metal = e.metal; S.water = "base"; INP = sanitize(e.inp);
    if(!FORMS[e.metal].some(f => f.id === INP.form)) INP.form = FORMS[e.metal][0].id;
    applyLadder(INP); applyDerived(INP);
    r = cmpSummary(compute());
    if(!CMP_SIG.has(e.id)) CMP_SIG.set(e.id, e.metal + JSON.stringify(INP));
  }catch(err){ r = {err:String(err.message || err)}; }
  finally{ S.metal = keepM; INP = keepI; S.water = keepW; }
  CMP_CACHE.set(e.id, r); return r;
}
function cmpRanked(){
  const rows = CMP.map(e => Object.assign({e}, cmpEval(e)));
  if(RES && INP){
    const sig = S.metal + JSON.stringify(INP), same = CMP.find(e => CMP_SIG.get(e.id) === sig);
    if(same) rows.forEach(r => { if(r.e === same) r.open = true; });
    else rows.push(Object.assign({cur:true, e:{name:cmpDefName(), metal:S.metal}}, cmpSummary(RES)));
  }
  const key = r => r.top || {cat:"record", sev:0, tc:9, ratio:0};
  return rows.filter(r => !r.err).sort((a, b) => cmpOrder(key(a), key(b))).concat(rows.filter(r => r.err));
}
const cmpDefName = () => INP.preset === "custom" ? (INP.siteName ? `Map site ${INP.siteName}` : "Custom site") : PRESETS[INP.preset].label;
const cmpVal = L => !L ? "–" : L.statusOnly ? `${fmt(L.v)} / 10` : `${fmt(L.v)} ${L.unit}${L.lim > 0 ? ` (${fmt(L.ratio)} × the ${L.limName})` : ""}`;
function renderCmp(){
  const box = $("#cmpBody"); if(!box) return;
  const rows = cmpRanked(), nm = $("#cmpName");
  if(nm && INP) nm.placeholder = cmpDefName();
  const cnt = r => Object.entries(r.n || {}).filter(([, v]) => v).map(([k, v]) => `${v} ${PRIO_CAT[k].label.toLowerCase()}`).join(" · ") || "nothing rated";
  box.innerHTML = rows.length < 2 ? `<p class="sp-note">Add this scenario, then change the site, metal or release and add the next one. ${CMP.length ? "" : "Nothing saved yet."}</p>` + (rows.length ? cmpTable(rows, cnt) : "") : cmpTable(rows, cnt);
  $("#cmpCsv").disabled = $("#cmpJson").disabled = $("#cmpClear").disabled = !CMP.length;
}
function cmpTable(rows, cnt){
  let k = 0;
  return `<div class="tbl-wrap"><table class="cmp-tbl"><thead><tr><th>#</th><th>Site</th><th>Metal and release</th><th>Rating</th><th>Most urgent link</th><th>Why</th><th>Check first on site</th><th></th></tr></thead><tbody>${rows.map(r => {
    if(r.err) return `<tr><td>–</td><td><b>${esc(r.e.name)}</b></td><td>${esc(METALS[r.e.metal].name)}</td><td colspan="4">Could not be calculated: ${esc(r.err)}</td><td><button type="button" class="btn ghost sm" data-cmp-rm="${esc(r.e.id)}">Remove</button></td></tr>`;
    const p0 = (r.plan || [])[0];
    const t = r.top, c = t ? t.cat : "record";
    return `<tr${r.cur || r.open ? ' class="cmp-cur"' : ""}><td class="num">${++k}</td><td><b>${esc(r.e.name)}</b>${r.cur ? `<br><small>open now, not added</small>` : r.open ? `<br><small>open now</small>` : r.e.t ? `<br><small>added ${esc(r.e.t)}</small>` : ""}</td>
      <td><span class="sym-s">${esc(r.e.metal)}</span> to ${esc(r.release)}<br><small>${fmt(r.amount)} ${esc(r.unit)}</small></td>
      <td><span class="pill ${PRIO_CAT[c].pill}">${esc(PRIO_CAT[c].label)}</span><br><small>${esc(cnt(r))}</small></td>
      <td>${t ? `${esc(t.rec)}<br><small>${esc(t.path)} · ${esc(t.ttxt)}</small><br><small>${esc(cmpVal(t))}</small>` : "–"}</td>
      <td><small>${t ? esc(t.why) : "–"}</small></td>
      <td>${p0 ? `<b>${esc(p0.what)}</b><br><small>${esc(p0.where)}</small>` : `<small>Nothing urgent: a few reference samples confirm the background</small>`}</td>
      <td class="cmp-act">${r.cur ? "" : `<button type="button" class="btn ghost sm" data-cmp-open="${esc(r.e.id)}">Open</button><button type="button" class="btn ghost sm" data-cmp-rm="${esc(r.e.id)}" aria-label="Remove ${esc(r.e.name)}">Remove</button>`}</td></tr>`;
  }).join("")}</tbody></table></div>`;
}
function cmpAdd(){
  if(!INP) return;
  const nm = $("#cmpName"), name = (nm.value.trim() || cmpDefName()).slice(0, 80);
  if(CMP.length >= CMP_MAX){ $("#cmpMsg").textContent = `At most ${CMP_MAX} scenarios: remove one first.`; return; }
  const e = {id:"s" + Date.now().toString(36) + Math.floor(Math.random() * 1e4), name, metal:S.metal, inp:clone(INP), t:new Date().toISOString().slice(0, 10)};
  CMP.push(e); CMP_CACHE.set(e.id, cmpSummary(RES)); CMP_SIG.set(e.id, S.metal + JSON.stringify(INP)); cmpSave(); nm.value = "";
  $("#cmpMsg").textContent = `Added “${name}” (${METALS[S.metal].name}). Now change the site, metal or release and add the next one.`;
  renderCmp();
}
function cmpOpen(id){
  const e = CMP.find(x => x.id === id); if(!e) return;
  INP = sanitize(e.inp);
  if(e.metal !== S.metal) setMetal(e.metal); else { advMetalChanged(); refreshAll(); }
  CMP_SIG.set(e.id, S.metal + JSON.stringify(INP)); renderCmp();
  saveAdv(); $("#cmpMsg").textContent = `Opened “${e.name}”. Changes are not saved to the comparison until you add it again.`;
}
function cmpCsvText(){
  const rows = cmpRanked().filter(r => !r.cur && !r.err), q = v => { const s = String(v == null ? "" : v); return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const head = ["rank", "site", "metal", "release", "amount", "amount_unit", "highest_rating", "receptor", "pathway", "time_to_impact", "value", "unit", "limit", "limit_name", "times_limit", "why", "check_first", "where", "how", "when", "check_second"].concat(Object.keys(PRIO_CAT).map(k => "n_" + k), ["added", "model_version"]);
  return [head].concat(rows.map((r, i) => { const t = r.top || {};
    const p4 = x => typeof x === "number" && isFinite(x) ? Number(x.toPrecision(4)) : x;
    const pl = r.plan || [], p0 = pl[0] || {};
    return [i + 1, r.e.name, r.e.metal, r.release, p4(r.amount), r.unit, t.cat ? PRIO_CAT[t.cat].label : "", t.rec, t.path, t.ttxt, p4(t.v), t.unit, p4(t.lim), t.limName, p4(t.ratio), t.why, p0.what, p0.where, p0.how, p0.when, pl[1] ? pl[1].what : ""].concat(Object.keys(PRIO_CAT).map(k => r.n[k]), [r.e.t, APP_VERSION]); }))
    .map(r => r.map(q).join(",")).join("\r\n") + "\r\n";
}
/* ================= REMEDIAL TARGETS (0.20.0) =================
   The model run backwards: the largest release, and the topsoil concentration it gives, at which a receptor
   just meets its Swiss value; best estimate and met in 90% of the uncertainty runs (like a remedial-target
   back-calculation). Linear in the release except for solubility caps and background, solved by secant steps. */
const REM_REC = [
  {row:["pore"], rec:"Seepage water leaving the topsoil", lim:m => LIM.altl1[m] ? {v:LIM.altl1[m], name:"AltlV concentration value"} : null},
  {row:["gwPot", "gwC"], rec:I => I.drink === "yes" ? "Drinking water from groundwater" : "Groundwater resource", lim:(m, I) => I.drink === "yes" ? {v:LIM.tbdv[m], name:"drinking-water limit (TBDV)"} : (LIM.altl1[m] ? {v:LIM.altl1[m], name:"AltlV concentration value"} : null)},
  {row:["rivE", "rivD"], rec:"Stream life", lim:m => LIM.gschv[m] ? {v:LIM.gschv[m], name:"GSchV value (dissolved)"} : null},
  // 0.25.0: releases to air (the deposition and air values apply to annual means of a continuing release)
  {row:["dep"], air:"cont", rec:"Soil and crops around the stack (dust deposition)", lim:m => LIM.lrvDep[m] ? {v:LIM.lrvDep[m], name:"LRV deposition limit, annual mean"} : null},
  {row:["airC"], air:"cont", rec:"People breathing nearby", lim:m => AIR_LIM[m] ? {v:AIR_LIM[m].v, name:AIR_LIM[m].txt.split(":")[0]} : null},
  {row:["soilC"], air:"any", rec:"Topsoil in the deposition footprint (average)", lim:(m, I) => { const v = soilLimFor(m, I.land); return v ? {v, name:"Swiss soil value for this land use (VBBo, AltlV)"} : null; }}
];
const remOK = I => soilLike(I) || I.medium === "gw" || I.medium === "river";
// largest release at which f(core output) equals L, for one set of uncertain inputs u
function remAllow(I, m, u, f, L){
  const a0 = num(I.amount) > 0 ? num(I.amount) : 1, run = a => { const o = core(Object.assign({}, I, {amount:a}), m, u); o.u = u; return f(o); };
  const yb = run(a0 * 1e-9), y0 = run(a0);
  if(!isFinite(yb) || !isFinite(y0)) return {kind:"na"};
  if(yb >= L) return {kind:"bg", yb};
  if(!(y0 - yb > L * 1e-9)) return {kind:"none"};
  let ap = a0, yp = y0, a1 = a0 * (L - yb) / (y0 - yb), y1 = run(a1);
  for(let i = 0; i < 12 && Math.abs(y1 / L - 1) > 1e-4; i++){
    const s = (y1 - yp) / (a1 - ap);
    if(!(s > 0) || !isFinite(s)){ if(y1 < L){ ap = a1; yp = y1; a1 *= 4; y1 = run(a1); if(a1 > a0 * 1e9) return {kind:"cap"}; continue; } break; }
    const a2 = Math.max(a1 * 1e-3, a1 + (L - y1) / s); ap = a1; yp = y1; a1 = a2; y1 = run(a1);
  }
  return {kind:Math.abs(y1 / L - 1) < 0.01 ? "ok" : "approx", a:a1};
}
function remTargets(R){
  const I = INP, m = S.metal; if(!remOK(I)) return null;
  const runs = R.MC.filter((x, i) => i % 2 === 0), out = [];
  REM_REC.forEach(d => {
    if(d.air && (I.medium !== "air" || (d.air === "cont" && isPulse(I)))) return;
    const row = d.row.map(id => R.rows.find(r => r.id === id)).find(Boolean), lim = d.lim(m, I);
    if(!row || !row.mc || !row.mc.f || !lim || !(lim.v > 0)) return;
    const best = remAllow(I, m, ONES, row.mc.f, lim.v);
    const as = runs.map(x => { const r = remAllow(I, m, x.u, row.mc.f, lim.v); return r.kind === "bg" ? 0 : r.kind === "ok" || r.kind === "approx" ? r.a : Infinity; }).sort((a, b) => a - b);
    const a90 = as[Math.floor(0.1 * (as.length - 1))];
    const soilAt = a => soilLike(I) && isFinite(a) && a > 0 ? core(Object.assign({}, I, {amount:a}), m, ONES).Ctot : null;
    const cap = 1e5;   // above 10% metal in topsoil a target is meaningless: the receptor does not limit the release
    let sB = best.a ? soilAt(best.a) : null, s90 = soilAt(a90), A90 = a90;
    if(sB > cap){ best.kind = "none"; best.a = null; sB = null; }
    if(s90 > cap){ A90 = Infinity; s90 = null; }
    out.push({rec:typeof d.rec === "function" ? d.rec(I) : d.rec, rowId:row.id, unit:row.unit, today:row.v, lim, best, a90:A90, soilBest:sB, soil90:s90, amount:num(I.amount)});
  });
  return out;
}
/* 0.25.0: the lowest stack height (1–300 m) at which a value at the most exposed point meets its limit for this emission,
   with the same weather, plume rise and terrain; best estimate and met in 90% of 40 uncertainty runs. As in the course
   (exercise 3), the height needed grows with the emission and falls with wind speed and with the room left under the limit. */
function airAddedAt(I, m, u){
  const ac = airCalc(I, m, u.fdep), own = I.fdep !== "" && I.fdep != null, sc = own && ac.sh.loc > 0 ? Math.min(1, num(I.fdep) / 100 * u.fdep) / ac.sh.loc : 1;
  return {dep:num(I.amount) * 1e9 / 365 * ac.pk.dep.dep * sc, airC:(ac.pk.air.cPM + ac.pk.air.cGas) * num(I.amount)};
}
const AIR_HMAX = 300, AIR_HMIN = 10;      // below about 10 m buildings disturb the plume (downwash, not modelled)
function airMinH(I, m, u, key, L){
  if(!(L > 0)) return {kind:"bg"};
  const f = H => airAddedAt(Object.assign({}, I, {stackH:H}), m, u)[key];
  if(f(AIR_HMIN) <= L) return {kind:"any", H:AIR_HMIN};
  if(f(AIR_HMAX) > L) return {kind:"none"};
  let lo = AIR_HMIN, hi = AIR_HMAX;
  for(let i = 0; i < 16; i++){ const mid = Math.sqrt(lo * hi); if(f(mid) > L) lo = mid; else hi = mid; }
  return {kind:"ok", H:hi};
}
function airHeights(R){
  const I = INP, m = S.metal; if(I.medium !== "air" || isPulse(I)) return null;
  const bgA = bgAirOf(I, m), runs = R.MC.filter((x, i) => i % 10 === 0), out = [];
  [["dep", LIM.lrvDep[m], "LRV deposition limit", "µg/(m²·d)", bgA.dep ? bgA.dep.v : 0], ["airC", AIR_LIM[m] ? AIR_LIM[m].v : null, AIR_LIM[m] ? AIR_LIM[m].txt.split(":")[0] : "", "ng/m³", bgA.air ? bgA.air.v : 0]].forEach(([key, lim, name, unit, bg]) => {
    if(!(lim > 0)) return;
    const best = airMinH(I, m, ONES, key, lim - bg);
    const hs = runs.map(x => { const r = airMinH(I, m, x.u, key, lim - bg); return r.kind === "ok" || r.kind === "any" ? r.H : r.kind === "bg" ? NaN : Infinity; }).filter(h => !isNaN(h)).sort((a, b) => a - b);
    out.push({key, lim, name, unit, bg, best, h90:hs.length ? hs[Math.min(hs.length - 1, Math.ceil(0.9 * hs.length) - 1)] : null, now:num(I.stackH)});
  });
  return out;
}
function remReset(){ const b = $("#remBody"); if(b) b.innerHTML = remOK(INP) ? "" : `<p class="sp-note">Remedial targets are calculated for releases to soil, air, groundwater and rivers.</p>`; const btn = $("#remBtn"); if(btn) btn.disabled = !remOK(INP); }
function renderRem(){
  const box = $("#remBody"); if(!box || !RES) return;
  const t = remTargets(RES), u = isPulse(INP) ? "kg once" : "kg/yr";
  if(!t){ box.innerHTML = `<p class="sp-note">Remedial targets are calculated for releases to soil, groundwater and rivers.</p>`; return; }
  if(!t.length){ box.innerHTML = `<p class="sp-note">No receptor in this scenario has a Swiss value to back-calculate from.</p>`; return; }
  const aTxt = (r, a) => r.kind === "bg" || a === 0 ? "none: background alone is above" : r.kind === "none" || r.kind === "cap" || a == null || !isFinite(a) ? (r.kind === "cap" ? "not limiting (solubility caps it below)" : "not limiting: needs an implausible release or more time than the horizon") : `${fmt(a)} ${u}`;
  const chg = x => !isFinite(x.a90) ? "none needed" : x.a90 === 0 ? "remove the source; the background is the issue" : x.a90 < x.amount ? `cut by ${fmtPct(1 - x.a90 / x.amount)}` : `room for ×${fmt(x.a90 / x.amount)}`;
  box.innerHTML = `<div class="tbl-wrap"><table class="rem-tbl"><thead><tr><th>Receptor</th><th>Swiss value</th><th>Today</th><th>Acceptable release, best estimate</th><th>Acceptable release, met in 90% of runs</th>${soilLike(INP) ? "<th>Topsoil target (90%)</th>" : ""}<th>Change needed</th></tr></thead><tbody>${t.map(x => `<tr>
    <td><b>${esc(x.rec)}</b></td><td>${fmt(x.lim.v)} ${esc(x.unit)}<br><small>${esc(x.lim.name)}</small></td><td>${fmt(x.today)} ${esc(x.unit)}</td>
    <td>${esc(aTxt(x.best, x.best.a))}${x.soilBest ? `<br><small>topsoil ${fmt(x.soilBest)} mg/kg</small>` : ""}</td><td>${esc(aTxt({kind:x.a90 === 0 ? "bg" : isFinite(x.a90) ? "ok" : "none"}, x.a90))}</td>
    ${soilLike(INP) ? `<td>${x.soil90 ? `${fmt(x.soil90)} mg/kg` : "–"}</td>` : ""}<td><b>${esc(chg(x))}</b></td></tr>`).join("")}</tbody></table></div>
    <p class="sp-note">The release (and for soil the peak topsoil concentration it gives) at which each receptor just meets its Swiss value, found by running the model backwards for the best estimate and for ${Math.ceil(RES.MC.length / 2)} uncertainty runs. Use the 90% column for planning. Targets inherit every model assumption: confirm them with site Kd or eluate tests before they go into a remediation concept; under the AltlV the canton sets remediation goals.</p>${airHeightsHtml(airHeights(RES))}`;
}
function airHeightsHtml(h){
  if(!h || !h.length) return "";
  const hT = r => r.kind === "bg" ? "none: background alone is above" : r.kind === "none" ? `above ${AIR_HMAX} m: cut the emission` : r.kind === "any" ? `${AIR_HMIN} m is enough` : `${fmt(r.H)} m`;
  const h9 = x => x == null ? "–" : !isFinite(x) ? `above ${AIR_HMAX} m` : x <= AIR_HMIN ? `${AIR_HMIN} m is enough` : `${fmt(x)} m`;
  return `<h4 class="rem-h">Stack height for this emission (0.25.0)</h4><div class="tbl-wrap"><table class="rem-tbl" id="remH"><thead><tr><th>Value at the most exposed point</th><th>Limit (minus background)</th><th>Stack now</th><th>Lowest stack height, best estimate</th><th>Met in 90% of runs</th></tr></thead><tbody>${h.map(x => `<tr>
    <td><b>${x.key === "dep" ? "Dust deposition" : "Metal in air"}</b></td><td>${fmt(x.lim)} ${esc(x.unit)} <small>(${esc(x.name)})</small>${x.bg ? `<br><small>minus background ${fmt(x.bg)}</small>` : ""}</td><td>${fmt(x.now)} m</td><td>${esc(hT(x.best))}</td><td>${esc(h9(x.h90))}</td></tr>`).join("")}</tbody></table></div>
    <p class="sp-note">The lowest stack height (${AIR_HMIN}–${AIR_HMAX} m) at which the value at the most exposed point beyond 100 m meets its limit, with the same weather, plume rise and terrain, for the best estimate and for 40 uncertainty runs. A taller stack spreads the metal thinner over a larger area: it lowers the peak, not the total deposited, and the topsoil targets above still apply. Rain washes the plume out directly below it at any height, so where wet deposition alone exceeds the limit only a lower emission (better filters) helps. Below about ${AIR_HMIN} m nearby buildings disturb the plume, which the model does not include. As in exercise 3 of the course Air Pollution Modeling and Chemistry, the height needed grows with the square root of the emission divided by wind speed and by the room left under the limit. A permit follows the cantonal rules for stack heights and a full dispersion calculation.</p>`;
}
/* ---- priority list for many sites (0.20.0): read a table with one site per row ---- */
const BATCH_MAX = 25;
const BATCH_COLS = {name:"name", site:"name", metal:"metal", preset:"preset", region:"preset", release:"medium", medium:"medium", released_to:"medium",
  amount:"amount", amount_kg_per_yr:"amount", amount_kg:"amount", release_kg_per_yr:"amount", years:"duration", duration:"duration", duration_years:"duration",
  area:"area", area_m2:"area", land_use:"land", land:"land", drinking_water:"drink", drink:"drink", soil_ph:"pH", ph:"pH", organic_carbon:"oc", organic_carbon_pct:"oc", oc:"oc",
  aquifer:"aq", aquifer_type:"aq", depth_to_groundwater:"wt", depth_to_groundwater_m:"wt", wt:"wt", distance_to_well_m:"wellDist", horizon_years:"horizon",
  soil_depth_cm:"soilBase", soil_depth:"soilBase", subsoil_ph:"pHsub", subsoil_organic_carbon_pct:"ocSub", fast_path_pct:"fastShare", fast_path_share_pct:"fastShare",
  soil_measured:"m:soil", soil_measured_mg_kg:"m:soil", seepage_measured:"m:seep", seepage_measured_ug_l:"m:seep", eluate_measured_ug_l:"m:seep",
  groundwater_measured:"m:gw", groundwater_measured_ug_l:"m:gw", river_measured:"m:river", river_measured_ug_l:"m:river"};
const BATCH_MED = {"excavated rock":"spoil", "tunnel spoil":"spoil", "rock glacier":"rockgl", groundwater:"gw", "ground water":"gw", stream:"river", "surface water":"river", traffic:"road", "urban runoff":"sewer", runoff:"sewer", stack:"air", chimney:"air"};
const BATCH_TEMPLATE = "name,metal,preset,release,amount_kg_per_yr,years,area_m2,land_use,drinking_water,soil_pH,organic_carbon_pct,aquifer,depth_to_groundwater_m,soil_depth_cm,subsoil_pH,soil_measured_mg_kg,seepage_measured_ug_L,groundwater_measured_ug_L,river_measured_ug_L\r\n"
  + "Shooting range A,Pb,plateau,soil,400,30,2000,agri,yes,6.5,3,porous,8,100,7.5,1200,,4,\r\n"
  + "Garden by a former smelter,Cd,jura,soil,0.5,50,1000,garden,no,5.8,4,karst,15,50,,3.2,,,\r\n"
  + "Vineyard slope,Cu,plateau,soil,10,40,20000,agri,yes,6.8,2,porous,5,80,,180,,,\r\n";
function batchParse(text){
  const lines = String(text || "").replace(/^\uFEFF/, "").split(/\r?\n/).filter(l => l.trim() !== "");
  if(lines.length < 2) return {err:"The table needs a header row and at least one site."};
  const h = lines[0], d = [";", "\t", ","].map(x => [x, h.split(x).length]).sort((a, b) => b[1] - a[1])[0][0];
  const split = l => { const out = []; let cur = "", q = false;
    for(let i = 0; i < l.length; i++){ const c = l[i];
      if(q){ if(c === '"'){ if(l[i + 1] === '"'){ cur += '"'; i++; } else q = false; } else cur += c; }
      else if(c === '"') q = true; else if(c === d){ out.push(cur); cur = ""; } else cur += c; }
    out.push(cur); return out.map(x => x.trim()); };
  const head = split(h), keys = head.map(c => { const n = c.toLowerCase().replace(/µ/g, "u").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""); return BATCH_COLS[n] || (fieldDef(c) ? c : null); });
  if(!keys.includes("metal")) return {err:"A column named metal is needed (As, Hg, Pb, Cd, Cu, Zn, Ni or Cr)."};
  const numv = v => { const t = v.replace(/\s/g, ""); return Number(/,/.test(t) && !/\./.test(t) ? t.replace(",", ".") : t.replace(/,/g, "")); };
  const sites = [], skipped = [], ignored = head.filter((c, j) => !keys[j]);
  lines.slice(1).forEach((l, i) => {
    if(sites.length >= BATCH_MAX){ skipped.push(`row ${i + 2}: more than ${BATCH_MAX} sites`); return; }
    const cells = split(l), get = k => { const j = keys.indexOf(k); return j >= 0 ? (cells[j] || "") : ""; };
    const mt = get("metal"), metal = MLIST.find(x => x.toLowerCase() === mt.toLowerCase() || METALS[x].name.toLowerCase() === mt.toLowerCase());
    if(!metal){ skipped.push(`row ${i + 2}: metal “${mt}” not recognised`); return; }
    const src = {}, meas = []; let name = get("name") || `Site ${i + 1}`, preset = "plateau";
    const pv = get("preset").toLowerCase(); if(pv){ const p = Object.keys(PRESETS).find(x => x === pv || PRESETS[x].label.toLowerCase().startsWith(pv)); if(p) preset = p; }
    keys.forEach((k, j) => { const v = cells[j]; if(!k || v == null || v === "" || k === "name" || k === "metal" || k === "preset") return;
      if(k.startsWith("m:")){ const x = numv(v); if(isFinite(x) && x >= 0) meas.push({metal, med:k.slice(2), pos:k === "m:soil" || k === "m:seep" ? "src" : "down", v:x, nd:false, t:"", site:name.slice(0, 60), src:"table"}); return; }
      const f = fieldDef(k); if(!f || f.perMetal) return;
      if(f.type === "select"){ const opts = typeof f.opts === "function" ? f.opts(metal) : f.opts, lv = v.toLowerCase(), al = k === "medium" ? BATCH_MED[lv] : null;
        const o = opts.find(o => o[0].toLowerCase() === lv || o[0] === al || o[1].toLowerCase().startsWith(lv)); if(o) src[k] = o[0]; else skipped.push(`row ${i + 2}: ${k} “${v}” not recognised, default used`); }
      else { const x = numv(v); if(isFinite(x)) src[k] = x; } });
    sites.push({name:name.slice(0, 80), metal, inp:Object.assign({preset}, src, {meas})});
  });
  return {sites, skipped, ignored};
}
function batchImport(text){
  const r = batchParse(text), msg = $("#cmpMsg");
  if(r.err){ msg.textContent = r.err; return; }
  const room = CMP_MAX - CMP.length, add = r.sites.slice(0, room), t = new Date().toISOString().slice(0, 10);
  add.forEach((x, i) => CMP.push({id:"b" + Date.now().toString(36) + i, name:x.name, metal:x.metal, inp:x.inp, t}));
  cmpSave(); renderCmp();
  const notes = r.skipped.concat(r.sites.length > room ? [`${r.sites.length - room} sites not added: the list holds ${CMP_MAX}`] : []);
  msg.textContent = `Imported ${add.length} site${add.length === 1 ? "" : "s"} and ranked them.` + (r.ignored.length ? ` Columns ignored: ${r.ignored.join(", ")}.` : "") + (notes.length ? " " + notes.slice(0, 4).join("; ") + (notes.length > 4 ? "; …" : "") + "." : "");
}
// rank a list of {name, metal, inputs} without touching the saved list (scripting API and self-test)
function cmpRun(list){
  const es = (Array.isArray(list) ? list : []).filter(x => x && METALS[x.metal]).map((x, i) => ({id:`run${i}-${Math.random().toString(36).slice(2, 9)}`, name:String(x.name || `Scenario ${i + 1}`), metal:x.metal, inp:Object.assign({preset:"plateau"}, clone(x.inputs || {}))}));
  const rows = es.map(e => Object.assign({e}, cmpEval(e)));
  es.forEach(e => { CMP_CACHE.delete(e.id); CMP_SIG.delete(e.id); });
  const key = r => r.top || {cat:"record", sev:0, tc:9, ratio:0};
  return rows.filter(r => !r.err).sort((a, b) => cmpOrder(key(a), key(b))).map((r, i) => ({rank:i + 1, name:r.e.name, metal:r.e.metal, release:r.release, amount:r.amount, highestRating:r.top ? PRIO_CAT[r.top.cat].label : null,
    receptor:r.top ? r.top.rec : null, pathway:r.top ? r.top.path : null, timeToImpact:r.top ? r.top.ttxt : null, why:r.top ? r.top.why : null, checkFirst:(r.plan || []).map(p => ({what:p.what, where:p.where, how:p.how, when:p.when, why:p.why})), value:r.top ? r.top.v : null, unit:r.top ? r.top.unit : null, limit:r.top ? r.top.lim : null, limitName:r.top ? r.top.limName : null, timesLimit:r.top ? r.top.ratio : null,
    links:Object.fromEntries(Object.entries(r.n).map(([k, v]) => [PRIO_CAT[k].label, v]))}))
    .concat(rows.filter(r => r.err).map(r => ({rank:null, name:r.e.name, metal:r.e.metal, error:r.err})));
}
function cmpBind(){
  const box = $("#cmp"); if(!box || box.dataset.bound) return; box.dataset.bound = "1";
  $("#cmpAdd").addEventListener("click", cmpAdd);
  $("#cmpName").addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); cmpAdd(); } });
  $("#cmpCsv").addEventListener("click", () => downloadText("chemtrace-site-comparison.csv", cmpCsvText(), "text/csv"));
  $("#cmpJson").addEventListener("click", () => downloadText("chemtrace-site-comparison.json", JSON.stringify({app:"CHemTrace", version:APP_VERSION, comparison:CMP}, null, 1), "application/json"));
  $("#cmpLoad").addEventListener("change", ev => {
    const f = ev.target.files && ev.target.files[0]; if(!f) return;
    f.text().then(txt => { let o; try{ o = JSON.parse(txt); }catch(e){ $("#cmpMsg").textContent = "That file is not a saved comparison."; return; }
      const add = cmpClean(o && o.comparison), ids = new Set(CMP.map(x => x.id)), fresh = add.filter(x => !ids.has(x.id)).slice(0, CMP_MAX - CMP.length);
      CMP = CMP.concat(fresh); cmpSave(); renderCmp(); ev.target.value = "";
      $("#cmpMsg").textContent = fresh.length ? `Loaded ${fresh.length} scenario${fresh.length > 1 ? "s" : ""}.` : "No new scenarios in that file."; });
  });
  $("#cmpImport").addEventListener("change", ev => { const f = ev.target.files && ev.target.files[0]; if(!f) return; f.text().then(txt => { $("#cmpMsg").textContent = "Calculating every site…"; ev.target.value = ""; setTimeout(() => batchImport(txt), 30); }); });
  $("#cmpTemplate").addEventListener("click", () => downloadText("chemtrace-sites-template.csv", BATCH_TEMPLATE, "text/csv"));
  $("#cmpClear").addEventListener("click", () => { if(!CMP.length) return; const n = CMP.length; CMP = []; CMP_CACHE.clear(); cmpSave(); renderCmp(); $("#cmpMsg").textContent = `Removed ${n} scenario${n > 1 ? "s" : ""}.`; });
  $("#cmpBody").addEventListener("click", ev => {
    const o = ev.target.closest("[data-cmp-open]"), r = ev.target.closest("[data-cmp-rm]");
    if(o) cmpOpen(o.dataset.cmpOpen);
    if(r){ const e = CMP.find(x => x.id === r.dataset.cmpRm); CMP = CMP.filter(x => x.id !== r.dataset.cmpRm); CMP_CACHE.delete(r.dataset.cmpRm); cmpSave(); renderCmp(); if(e) $("#cmpMsg").textContent = `Removed “${e.name}”.`; }
  });
}

/* ================= SCRIPTING API (for reproducible runs from the browser console) ================= */
window.SMP = window.CHemTrace = Object.freeze({
  _spread(){ const c = spreadSetup(); if(!c || !c.ok) return c && c.why; const f = spreadFrame(c, FRAMES[SP.frame]); const xs = []; for(let jj = 0; jj < f.ny; jj++) for(let ii = 0; ii < f.nx; ii++) if(f.best[jj * f.nx + ii]) xs.push([f.x0 + (ii + 0.5) * f.dx, -f.Wh + (jj + 0.5) * f.dy]); const [E, N] = c.world(xs.length ? xs[0][0] : 0, 0); return {dir:c.dir, n:xs.length, xmin:Math.min(...xs.map(v => v[0])), xmax:Math.max(...xs.map(v => v[0])), ymin:Math.min(...xs.map(v => v[1])), ymax:Math.max(...xs.map(v => v[1])), dx:f.dx, dy:f.dy, x0:f.x0, Y:c.Y, zB:f.zB, zP:f.zP}; },
  version:`${APP_VERSION} (${APP_DATE})`, presets:clone(PRESETS), base:clone(BASE), floods:Object.keys(FLOODS), budgetYears:BUD_T.slice(),
  // Automated code checks (verification, not validation): SMP.selfTest() in the browser console prints a table
  selfTest(){
    const out = [], ok = (check, pass, detail) => out.push({check, pass:!!pass, detail});
    const keepM = S.metal, keepI = INP, keepW = S.water;
    const setup = (metal, src) => { S.metal = metal; S.water = "base"; INP = Object.assign(freshInputs(PRESETS[src.preset] ? src.preset : "plateau"), clone(src)); if(!FORMS[metal].some(f => f.id === INP.form)) INP.form = FORMS[metal][0].id; const f = formOf(); if(src.reactive == null) INP.reactive = f.fr; return INP; };
    try{
      const ref = [[0.5, 0.5204998778], [1, 0.8427007929], [2, 0.995322265], [-1, -0.8427007929]];
      const e = Math.max(...ref.map(([x, v]) => Math.abs(erf(x) - v)));
      ok("Error function matches reference values", e < 2e-7, `largest error ${e.toExponential(1)} (method limit 1.5e-7)`);
      ok("Pb Kd follows log Kd = 1.99 + 0.42·pH", Math.abs(Math.log10(kdFn("Pb", {pH:6.5})) - (1.99 + 0.42 * 6.5)) < 1e-9, "pH 6.5");
      ok("Hg Kd equals Koc × organic carbon fraction", Math.abs(kdFn("Hg", {oc:2}) / (Math.pow(10, 5.5) * 0.02) - 1) < 1e-9, "2% organic carbon");
      const lo = kdFn("As", {fe:0.01, pH:12, drain:"perm", redox:"anoxic", sp:"III", pHigh:true}), hi = kdFn("Pb", {pH:14});
      ok("Kd stays inside the literature ranges at extreme inputs", lo >= Math.pow(10, 0.3) - 1e-9 && hi <= 1e5 + 1e-6, `As ${fmt(lo)} L/kg, Pb ${fmt(hi)} L/kg`);
      const sv = ["Cd", "Cu", "Zn", "Ni"].map(mm => { const [a, b, c0] = SAUVE[mm]; return Math.abs(Math.log10(kdFn(mm, {pH:6.5, oc:2})) - (a * 6.5 + b * Math.log10(2) + c0)); });
      const svx = ["Cd", "Cu", "Zn", "Ni"].every(mm => { const k1 = Math.log10(kdFn(mm, {pH:14, oc:50})), k0 = Math.log10(kdFn(mm, {pH:0, oc:0})); return k1 <= SAUVE[mm][4] + 1e-9 && k0 >= SAUVE[mm][3] - 1e-9; });
      ok("Cd, Cu, Zn and Ni Kd follow Sauvé et al. (2000) within the Allison & Allison range", Math.max(...sv) < 1e-9 && svx, "pH 6.5, 2% organic carbon; clamped at pH 0 and 14");
      const crO = kdFn("Cr", {sp:"VI", redox:"oxic", fe:0.5, pH:7.4}), crA = kdFn("Cr", {sp:"VI", redox:"anoxic", fe:0.5, pH:7.4}), crIII = kdFn("Cr", {sp:"III", redox:"oxic", fe:0.5, pH:7.4});
      setup("Cr", {preset:"plateau", medium:"soil", form:"cr3", pattern:"pulse", amount:1000, area:100});
      const oCr = core(INP, "Cr", ONES);
      ok("Chromium: Kd rises as Cr(VI) is reduced; dissolved Cr(III) stays below its hydroxide solubility", crO < crA && crA < crIII && oCr.cw <= crCap(INP.pH) * (1 + 1e-9), `Kd oxic Cr(VI) ${fmt(crO)}, anoxic ${fmt(crA)}, Cr(III) ${fmt(crIII)} L/kg; 1 t Cr(III) on 100 m²: ${fmt(oCr.cw)} µg/L`);
      setup("Pb", {preset:"plateau", medium:"gw", pattern:"pulse", amount:1}); const gP = core(INP, "Pb", ONES).cgw;
      setup("Pb", {preset:"plateau", medium:"gw", pattern:"continuous", amount:1}); const gC = core(INP, "Pb", ONES).cgw;
      ok("A single event applies only to soil and air releases", gP === gC && !isPulse({medium:"gw", pattern:"pulse"}) && isPulse({medium:"air", pattern:"pulse"}), `groundwater with the pattern set to single event: ${fmt(gP)} µg/L, same as continuous`);
      const miss = [];
      for(const mm of MLIST){
        if(!METALS[mm] || !W[mm] || !FORMS[mm] || !EXAMPLES[mm] || !FORM_DEF[mm] || !FORM_RULES[mm] || !MWT[mm] || !PQ_MIN[mm] || !ATLAS_PCT[mm] || !KDSS[mm] || !KD_SIG[mm] || !KDRANGE[mm] || LIM.tbdv[mm] == null || LIM.altl1[mm] == null) miss.push(mm);
        ORDER.forEach(cc => { const d = C[cc][mm]; if(!d || !d.forms || !d.risk || C[cc].base[mm] == null) miss.push(mm + "/" + cc); });
        Object.keys(PRESETS).forEach(p => { const v = PRESETS[p].v; if(v.bg[mm] == null || v.bgGw[mm] == null || v.bgRiv[mm] == null) miss.push(mm + "/" + p); });
        PATHS.forEach(([id]) => { if(!W[mm][id]) miss.push(mm + "/" + id); });
        FORMS[mm].forEach(f => { if(!AIR_SPLIT[f.id]) miss.push(mm + "/" + f.id); });
      }
      ok("Every metal has data for every compartment, pathway, form and limit", !miss.length, miss.length ? miss.slice(0, 6).join(", ") : `${MLIST.length} metals`);
      // topsoil mass balance against its analytical solution
      setup("As", {preset:"plateau", medium:"soil", form:"asV", pattern:"continuous", amount:50, duration:1000, drain:"perm", land:"agri"});
      const oA = core(INP, "As", ONES), b10 = budget(INP, "As", ONES, 10, []), an = 50 / oA.k * (1 - Math.exp(-oA.k * 10));
      ok("Topsoil follows S(t) = J/k·(1 − e^(−kt))", Math.abs(b10.B.top / an - 1) < 1e-6, `year 10: ${fmt(b10.B.top)} kg vs ${fmt(an)} kg`);
      // mass conservation everywhere
      let worst = 0, nCase = 0, worstF = 0;
      for(const m of MLIST) for(const medium of ["soil", "air", "gw", "river"]) for(const flood of ["none", "once", "rp10"]) for(const T of [1, 25, 100]){
        setup(m, {preset:"plateau", medium, pattern:medium === "soil" ? "pulse" : "continuous", amount:10, duration:50, flood, budT:T, fastShare:10, loss:1});
        const b = budget(INP, m, ONES, T, floodPlan(flood, T, null)), sum = Object.values(b.B).reduce((a, v) => a + v, 0);
        worst = Math.max(worst, Math.abs(sum / b.rel - 1)); nCase++;
        if(T === 25) formsRun(INP, m).forEach(r => { const tot = r.tot.soil + r.tot.water + r.tot.air + r.harvest; worstF = Math.max(worstF, Math.abs(tot / r.rel - 1)); });
      }
      ok("Mass budget conserves mass", worst < 1e-9, `${nCase} cases, largest error ${worst.toExponential(1)}`);
      ok("Forms by phase add up to the released mass", worstF < 1e-9, `largest error ${worstF.toExponential(1)}`);
      // Monte Carlo is reproducible
      setup("Pb", {preset:"plateau", medium:"soil", form:"pbm"});
      const r1 = monteCarlo("Pb").slice(0, 20).map(x => x.cw), r2 = monteCarlo("Pb").slice(0, 20).map(x => x.cw);
      ok("Uncertainty runs are reproducible (fixed seed)", r1.every((v, i) => v === r2[i]), "two identical runs");
      // groundwater plume behaviour
      const P = {vr:10, Y:20, Z:5, under:false, srcs:[{C0:100, t0:0}]}, Q = framePrep(P, 1000), c = (x, y) => cAt(x, y, Q, axAt(x));
      ok("Plume is symmetric across the flow", Math.abs(c(150, 6) - c(150, -6)) < 1e-9, `${fmt(c(150, 6))} vs ${fmt(c(150, -6))}`);
      ok("Plume falls with distance at steady state", c(10, 0) > c(100, 0) && c(100, 0) > c(1000, 0), `${fmt(c(10, 0))} > ${fmt(c(100, 0))} > ${fmt(c(1000, 0))}`);
      ok("Plume equals the source next to it and is zero upstream", Math.abs(c(0.5, 0) / 100 - 1) < 0.05 && c(-50, 0) === 0, `${fmt(c(0.5, 0))} next to a source of 100`);
      const early = cAt(500, 0, framePrep(P, 10), axAt(500));
      ok("Plume has not reached beyond its travel distance", early < 1e-3, `at 500 m after 10 years (front near 100 m): ${fmt(early)}`);
      // groundwater dilution factor
      const d1 = dafFn(100, 0.003, 15, 0.4, 30).daf, d2 = dafFn(1000, 0.003, 15, 0.4, 30).daf;
      ok("Dilution factor is at least 1 and grows with conductivity", d1 >= 1 && d2 > d1, `${fmt(d1)} then ${fmt(d2)}`);
      // Hg⁰ escape from lake water: mass stays closed, summer loses more than winter
      let wEv = 0; const ev = {};
      for(const hgEvas of [10, 50]) for(const T of [1, 10, 100]){
        setup("Hg", {preset:"plateau", medium:"river", form:"hg2", amount:5, budT:T, hgEvas});
        const b = budget(INP, "Hg", ONES, T, []), sum = Object.values(b.B).reduce((a, v) => a + v, 0);
        wEv = Math.max(wEv, Math.abs(sum / b.rel - 1)); if(T === 10) ev[hgEvas] = b.B.evas / b.rel;
      }
      const cyc = (5 * SEASON_EVAS.summer + 7 * SEASON_EVAS.winter) / 12;
      ok("Hg⁰ escape from lakes keeps the budget closed", wEv < 1e-9 && ev[50] > ev[10] && ev[10] > 0 && Math.abs(cyc - 1) < 1e-12, `largest error ${wEv.toExponential(1)}; year 10 escaped ${fmtPct(ev[10])} at 10%/yr, ${fmtPct(ev[50])} at 50%/yr; seasonal cycle averages ${fmt(cyc)}`);
      // air: every class of the emission is accounted for, coarse dust lands closer than fine particles, wind keeps the total
      setup("Pb", {preset:"plateau", medium:"air", form:"pbo", stackH:30});
      const prof = airProfile(INP, 1), sumErr = Math.max(...prof.map(p => Math.abs(p.dry.reduce((a, v) => a + v, 0) + p.wet.reduce((a, v) => a + v, 0) + p.M[p.M.length - 1] - 1)));
      const med = p => { const tot = p.dry.map((v, j) => v + p.wet[j]); const T = tot.reduce((a, v) => a + v, 0); let c = 0; for(let j = 1; j < tot.length; j++){ c += tot[j]; if(c >= T / 2) return AIR_R[j]; } return Infinity; };
      const mF = med(prof[2]), mC = med(prof[4]);
      const wsum = I => { let t = 0; for(let k = 0; k < 360; k++) t += windDens(I, k + 0.5) * Math.PI / 180; return t; };
      const w1 = wsum(INP), w2 = wsum(Object.assign({}, INP, {windFrom:"225", windShare:60}));
      ok("Air deposition accounts for the whole emission", sumErr < 1e-9 && Math.abs(w1 - 1) < 1e-9 && Math.abs(w2 - 1) < 1e-9, `largest error ${sumErr.toExponential(1)}; wind directions sum to ${fmt(w2)}`);
      ok("Coarse dust lands closer than fine particles", mC < mF, `half of the large dust within ${fmt(mC)} m, half of the fine particles only beyond ${fmt(mF)} m`);
      // 0.25.0: stability classes, plume rise, valleys, imported station years, air targets
      setup("Pb", {preset:"plateau", medium:"air", form:"pbo", stackH:10, stabMode:"D"});
      const pD = airProfile(INP, 1), uL = Math.max(0.3, num(INP.windU)), rainL = num(INP.precip) / 8766, fFL = landShares(INP).fF, splL = airSplit(INP);
      let legErr = 0;
      AIR_CLS.forEach((c, ci) => { const vdm = ((1 - fFL) * c.vd + fFL * c.vdF) / 100, kw = c.W * rainL / uL; let mm = 1;
        for(let j = 1; j < AIR_R.length; j++){ const a = AIR_R[j - 1], b = AIR_R[j], x = a > 0 ? Math.sqrt(a * b) : b / 2, sz = 0.06 * x / Math.sqrt(1 + 0.0015 * x), He = Math.max(0, 10 - c.vs / 100 * x / uL);
          const g = sz >= 0.8 * AIR_HMIX ? 1 / AIR_HMIX : Math.sqrt(2 / Math.PI) * Math.exp(-He * He / (2 * sz * sz)) / sz, kd = vdm * g / uL, k = kd + kw, loss = k > 0 ? mm * (1 - Math.exp(-k * (b - a))) : 0;
          if(splL[ci] > 0){ legErr = Math.max(legErr, Math.abs(pD[ci].dry[j] - (k > 0 ? loss * kd / k : 0)), Math.abs(pD[ci].wet[j] - (k > 0 ? loss * kw / k : 0))); mm -= loss; } } });
      ok("Neutral-only weather at 10 m without plume rise gives the 0.24.0 profile", legErr < 1e-12, `largest difference ${legErr.toExponential(1)}`);
      setup("Pb", {preset:"plateau", medium:"air", form:"pbo", stackH:30, windU:2.5});
      const msC = metSits(INP), fS = msC.sits.reduce((a, x) => a + x.f, 0), uS = msC.sits.reduce((a, x) => a + x.f * x.u, 0), sz1 = STAB_K.map(k => sigZk(k, 1000));
      ok("Stability climatology: class shares add up, winds average to the mean, plumes widen from F to A", msC.mode === "clim" && Math.abs(fS - 1) < 1e-12 && Math.abs(uS - 2.5) < 1e-9 && sz1.every((v, i) => i === 0 || v < sz1[i - 1]),
        `Affoltern shares ${msC.sits.map(x => x.k + " " + fmtPct(x.f)).join(", ")}; mean wind ${fmt(uS)} m/s; σz at 1 km ${sz1.map(v => fmt(v)).join(" > ")} m`);
      // course exercise 3, sector-averaged: peak where σz = H/√2, peak value ∝ 1/(u·H²); the stack-height solver finds it back
      const unif = new Array(IMP_SECT).fill(1 / IMP_SECT), clA = {cls:[{k:"A", f:1, u:2, dir:unif}]};
      setup("Hg", {preset:"plateau", medium:"air", form:"hg0", stackH:50, land:"agri", forestShare:0, amount:1000, stabMode:"imp", metClim:clA});
      const shA = airCalc(INP, "Hg", 1).sh, uA = shA.prof.sits[0].uH, aA = 0.20, Cth = H => 1000 * Math.sqrt(2 / Math.PI) * aA / (Math.PI * Math.E * uAtH(INP, 2, H) * H * H) * 1e12 / YEAR_S;
      let pkA = {c:0, x:0}; for(let j = 1; j < AIR_R.length; j++){ const p = airPointJ(INP, shA, j, true, 0), x = Math.sqrt(Math.max(AIR_R[j - 1], 1) * AIR_R[j]); if(p.cGas * 1000 > pkA.c) pkA = {c:p.cGas * 1000, x}; }
      const xA = 50 / (aA * Math.SQRT2), Lh = Cth(60), hA = airMinH(INP, "Hg", ONES, "airC", Lh);
      ok("Plume peak matches the analytic solution; the stack-height solver finds it back (course exercise 3)", Math.abs(pkA.c / Cth(50) - 1) < 0.02 && Math.abs(pkA.x / xA - 1) < 0.06 && hA.kind === "ok" && Math.abs(hA.H / 60 - 1) < 0.03,
        `peak ${fmt(pkA.c)} ng/m³ at ${fmt(pkA.x)} m, analytic ${fmt(Cth(50))} at ${fmt(xA)} m (class A, H 50 m, ${fmt(uA)} m/s); stack height for the 60 m peak: ${fmt(hA.H)} m`);
      // plume rise: cold source after the course formula (Moses & Carson), heat flux after VDI 3782 Part 3, a warm plume lowers the peak
      const cold = riseFinal({hot:false, d:1, v:10, Q:1, F:0, Fm:0, Ta:283}, "D", 3), siW = stackInfo(Object.assign({}, INP, {exitV:15, stackD:2, gasT:120}));
      const QW = 1.36e-3 * Math.PI * 15 * 273.15 / 393.15 * 110;
      setup("Hg", {preset:"plateau", medium:"air", form:"hg0", stackH:50, land:"agri", forestShare:0, amount:1000, stabMode:"imp", metClim:clA, exitV:15, stackD:2, gasT:120});
      const pR = airCalc(INP, "Hg", 1).pk.air;
      ok("Plume rise follows VDI 3782 Part 3 and Briggs; a warm plume lowers and moves the peak", Math.abs(cold - (3.5 + 84) / 3) < 1e-9 && Math.abs(siW.Q / QW - 1) < 1e-9 && siW.hot && pR.cGas * 1000 < 0.5 * pkA.c && pR.x > pkA.x,
        `cold source 1 MW, 3 m/s: ${fmt(cold)} m; 2 m stack, 15 m/s, 120 °C: ${fmt(siW.Q)} MW; peak ${fmt(pR.cGas * 1000)} ng/m³ at ${fmt(pR.x)} m instead of ${fmt(pkA.c)} at ${fmt(pkA.x)} m`);
      // valley: the same plume confined to the valley width keeps a higher concentration far away; mass is unchanged
      setup("Pb", {preset:"plateau", medium:"air", form:"pbo", stackH:30, stabMode:"D", windFrom:"225", windShare:100});
      const shF = airCalc(INP, "Pb", 1).sh, IF = INP;
      setup("Pb", {preset:"plateau", medium:"air", form:"pbo", stackH:30, stabMode:"D", terrain:"valley", valleyAz:45, valleyW:2000, valleyH:700, valleyUp:100});
      const shV = airCalc(INP, "Pb", 1).sh, jV = AIR_R.findIndex(r => r >= 20000), rV = Math.sqrt(AIR_R[jV - 1] * AIR_R[jV]);
      const cF = airPointJ(IF, shF, jV, true, 45), cV = airPointJ(INP, shV, jV, true, 45), ratV = (cV.cPM + cV.cGas) / (cF.cPM + cF.cGas), expV = Math.PI * rV / (2 * 2000);
      ok("Valley: the plume stays within the valley width, mass unchanged", Math.abs(ratV / expV - 1) < 1e-6 && Math.abs(shV.loc - shF.loc) < 1e-12 && Math.abs(shV.far - shF.far) < 1e-12,
        `at ${fmt(rV / 1000)} km the valley keeps ${fmt(ratV)}× the open-land concentration (π·r/(2·W) = ${fmt(expV)})`);
      // imported station year: the course's Pasquill table, and classes read from a column
      const q1 = pqClass(1.5, 700, null), q2 = pqClass(4, 400, null), q3 = pqClass(2.5, 0, null), q4 = pqClass(2.5, 0, 6);
      const tbl = ["Station;Datum;Ausbreitungsklasse;Windgeschwindigkeit;Windrichtung"].concat(Array.from({length:600}, (_, i) => `X;2024-01-${String(1 + Math.floor(i / 24)).padStart(2, "0")} ${String(i % 24).padStart(2, "0")}:00;${"ABCDEF"[i % 6]};${i % 6 === 5 ? 1 : 3};${i % 2 ? 225 : 45}`));
      const mcT = metClimFrom(impParse(tbl.join("\n"), "t.csv"), "t.csv"), cF6 = mcT.cls ? mcT.cls.find(c => c.k === "F") : null;
      ok("Imported station year: Pasquill table of the course, classes and winds from a column", q1.A === 1 && q2.B === 0.5 && q2.C === 0.5 && q3.E === 0.5 && q3.F === 0.5 && q4.E === 1 && mcT.cls && mcT.cls.length === 6 && mcT.cls.every(c => Math.abs(c.f - 1 / 6) < 1e-9) && cF6 && cF6.u === 1 && Math.abs(cF6.dir[2] - 1) < 1e-9 && cF6.dir[10] === 0,
        `1.5 m/s at 700 W/m²: A; 4 m/s at 400 W/m²: B/C; night 2.5 m/s: E/F (E with clouds); ${mcT.n} hours read from a stability column`);
      // remedial targets for air: linear in the release; the stack height found meets the limit
      setup("Pb", {preset:"plateau", medium:"air", form:"pbo", stackH:15, amount:3000});
      const Ra = compute(), rowD = Ra.rows.find(r => r.id === "dep"), bgD = bgAirOf(INP, "Pb").dep.v, aD = remAllow(INP, "Pb", ONES, rowD.mc.f, 100), expD = 3000 * (100 - bgD) / (rowD.v - bgD);
      const hD = airMinH(INP, "Pb", ONES, "dep", 100 - bgD), atH = hD.kind === "ok" ? airAddedAt(Object.assign({}, INP, {stackH:hD.H}), "Pb", ONES).dep : NaN, belowH = hD.kind === "ok" ? airAddedAt(Object.assign({}, INP, {stackH:hD.H * 0.9}), "Pb", ONES).dep : NaN;
      ok("Air targets: the acceptable release scales with the room under the limit; the stack height found just meets it", Math.abs(aD.a / expD - 1) < 0.005 && (hD.kind !== "ok" || (atH <= 100 - bgD + 1e-9 && belowH > 100 - bgD)),
        `acceptable ${fmt(aD.a)} kg/yr (${fmt(expD)} expected); lowest stack ${hD.kind === "ok" ? fmt(hD.H) + " m" : hD.kind}`);
      // 0.26.0: sampling plan, update with results, source search, coordinate import
      setup("Pb", {preset:"plateau", medium:"air", form:"pbo", stackH:20, amount:10000, duration:20, windFrom:"225", windShare:50, srcE:2612900, srcN:1214950});
      const Dz = depBuild(INP, "Pb", compute().MC), Tz = samYear(INP), sz = srcOf(), bgz = Dz.C.bg;
      const fpz = samFirst(Dz, INP, "Pb", sz, 6, "soil", []), czz = samCands(Dz, INP, sz); samEval(Dz, null, czz, Tz, "soil", "Pb");
      const pkz = czz.filter(c => c.r >= SAM_RMIN).reduce((a, c) => c.aC > a.aC ? c : a), fRef = fpz.pts.find(p => p.kind === "ref"), fPk = fpz.pts.find(p => p.kind === "peak");
      const q90z = p => { const g = samGeo(Dz, INP, p, sz), v = Dz.Rr.map(P => samAdd(Dz, P, g, "soil", Tz)).sort((a, b) => a - b); return v[Math.floor(v.length * 0.9)]; };
      const gapOk = fpz.pts.every((p, i) => fpz.pts.every((q, k) => k <= i || Math.hypot(p.E - q.E, p.N - q.N) >= samGap(p, q, sz) - 1));
      ok("Sampling plan: a reference point free of the release, the peak, and spaced points", fpz.pts.length === 6 && fRef && q90z(fRef) < 0.02 * bgz && fPk && czz.some(c => Math.abs(fPk.E - c.E) <= 1 && Math.abs(fPk.N - c.N) <= 1 && c.aC >= pkz.aC * (1 - 1e-6)) && gapOk,
        `${fpz.pts.map(p => p.kind).join(", ")}; reference ${fRef ? fmt(Math.round(Math.hypot(fRef.E - sz.E, fRef.N - sz.N))) + " m " + compass(Math.atan2(fRef.E - sz.E, fRef.N - sz.N) * 180 / Math.PI) : "–"} (adds ${fRef ? fmt(q90z(fRef) / bgz * 100) : "–"}% of the background in 90% of runs); peak ${fmt(pkz.tC)} mg/kg at ${fmt(Math.round(pkz.r))} m`);
      const p8 = [[300, 300], [600, 500], [150, 0], [0, 400], [-300, -200], [900, 900], [400, -100], [-100, 700]].map(([dx, dy], i) => { const p = {id:String(i + 1), E:sz.E + dx, N:sz.N + dy, med:"soil", kind:"user", nd:{}};
        p.vals = {Pb:bgz + 3 * samAdd(Dz, Dz.C, samGeo(Dz, INP, p, sz), "soil", Tz)}; return p; });
      const Kz = samCond(Dz, INP, "Pb", p8, sz), nz = samNext(Dz, Kz, INP, "Pb", sz, 4, "soil", p8);
      ok("Sampling update: results three times the model give three times the release; next points keep their distance", Math.abs(Kz.cC / 3 - 1) < 0.01 && Kz.rmse < 0.01 && nz.pts.every(p => samFree(p, p8, sz)),
        `release factor ${fmt(Kz.cC)} (80% of runs ${fmt(Kz.cLo)}–${fmt(Kz.cHi)}), misfit ${Kz.rmse.toExponential(1)} log units; ${nz.pts.length} next points${nz.settled ? " (settled)" : ""}`);
      const hid = {E:sz.E + 180, N:sz.N + 110}, truth = 2.5, grid = [];
      for(let a = -2; a <= 2; a++) for(let b = -2; b <= 2; b++){ const p = {id:"g" + grid.length, E:sz.E + a * 250, N:sz.N + b * 250, med:"soil", kind:"user", nd:{}};
        p.vals = {Pb:(bgz + truth * samAdd(Dz, Dz.C, samGeo(Dz, INP, p, hid), "soil", Tz)) * Math.pow(10, 0.08 * Math.sin(grid.length * 12.9898))}; grid.push(p); }
      const Sz = samSource(Dz, INP, "Pb", grid), dz = Sz.err ? NaN : Math.hypot(Sz.E - hid.E, Sz.N - hid.N);
      ok("Source search finds a hidden source from 25 synthetic samples with ±20% noise", !Sz.err && dz <= 150 && Sz.c / truth < 1.5 && truth / Sz.c < 1.5,
        Sz.err ? Sz.err : `found ${fmt(Math.round(dz))} m from the hidden source (grid ${fmt(Math.round(Sz.step))} m); release ${fmt(Sz.c)}× (true ${truth}×); 90% area ${samArea(Sz.A90)}; ${Sz.clear} of 25 samples clearly above background`);
      const iz95 = samImport("Punkt;E;N;Blei (mg/kg);Zink (µg/kg)\nA1;2612950;1214990;48;120000\nA2;2613400;1215300;<5;80000", "soil"), iz03 = samImport("id,x,y,Pb\nA1,612950,214990,48\nA2,613400,215300,<5", "soil");
      const wz = lv95ToWgs(2612950, 1214990), izw = samImport(`name\tlat\tlon\tPb [mg/kg]\nA1\t${wz.lat}\t${wz.lng}\t48`, "soil");
      const a95 = iz95.pts ? iz95.pts.find(p => p.id === "A2") : null, a03 = iz03.pts ? iz03.pts.find(p => p.id === "A2") : null, aw = izw.pts ? izw.pts[0] : null;
      ok("Sample import reads LV95, LV03 and lat/lon coordinates, units and detection limits", a95 && a03 && aw && a95.E === a03.E && a95.N === a03.N && a95.vals.Pb === 5 && a95.nd.Pb && Math.abs(a95.vals.Zn - 80) < 1e-9 && Math.abs(aw.E - 2612950) <= 1 && Math.abs(aw.N - 1214990) <= 1,
        `${iz95.sys}, ${iz03.sys}, ${izw.sys}; A2 at E ${a95 ? a95.E : "–"}, N ${a95 ? a95.N : "–"}, Pb ${a95 ? (a95.nd.Pb ? "<" : "") + a95.vals.Pb : "–"}, Zn ${a95 ? fmt(a95.vals.Zn) : "–"} mg/kg`);
      // the budget stays closed with snow, forests, sealed surfaces, roads and glacier melt
      let wN = 0, nN = 0;
      const cases = [["Zn", {medium:"sewer", swRoofM:500}], ["Cu", {medium:"sewer", swSys:"sep"}], ["Pb", {medium:"sewer", swSys:"inf"}], ["Hg", {medium:"air", form:"hg2", elev:1600, land:"forest", sealedShare:20}], ["Pb", {medium:"air", form:"pbo", elev:2000, sealedShare:40, windFrom:"225"}], ["Pb", {medium:"air", form:"pbo", fdep:30}],
        ["Pb", {medium:"air", form:"pbs", pattern:"pulse", elev:3300}], ["Pb", {medium:"road"}], ["Pb", {medium:"road", roadEra:"leaded"}], ["As", {medium:"glacier"}], ["Hg", {medium:"soil", form:"hg0", pattern:"pulse"}]];
      for(const [mm, src] of cases) for(const T of [1, 10, 100]){
        setup(mm, Object.assign({preset:"plateau", amount:10, duration:50, budT:T}, src)); applyDerived(INP);
        const b = budget(INP, mm, ONES, T, []), sum = Object.values(b.B).reduce((a, v) => a + v, 0);
        wN = Math.max(wN, Math.abs(sum / b.rel - 1)); nN++;
        formsRun(INP, mm).forEach(r => { const tot = r.tot.soil + r.tot.water + r.tot.air + r.harvest; wN = Math.max(wN, Math.abs(tot / r.rel - 1)); });
      }
      ok("Budget and forms stay closed with snow, forests, roads, glacier melt and urban runoff", wN < 1e-9, `${nN} cases, largest error ${wN.toExponential(1)}`);
      // urban runoff: every kilogram washed off ends up in exactly one place, in all three drainage systems
      let wS = 0; const sw = {};
      for(const sys of ["comb", "sep", "inf"]){ setup("Zn", {preset:"plateau", medium:"sewer", swSys:sys, swRoofM:800, swRoof:5000, swRoad:3000}); const f = sewerFlows(INP, "Zn"); sw[sys] = f; wS = Math.max(wS, Math.abs((f.cso + f.sludge + f.eff + f.direct + f.soil + f.gw) / f.wash - 1)); }
      const zRoof = 800 * 3.2 / 1000;
      ok("Urban runoff: the drainage split conserves mass and metal roofs release area × runoff rate", wS < 1e-12 && Math.abs(sw.comb.fromM / zRoof - 1) < 1e-12, `largest error ${wS.toExponential(1)}; 800 m² titanium-zinc roof: ${fmt(sw.comb.fromM)} kg Zn/yr`);
      // redox ladder steps down as organic carbon rises
      const ORD = ["oxic", "suboxic", "anoxic", "sulfidic"], cls = [1, 5, 10, 500].map(doc => { setup("As", {preset:"plateau", medium:"soil", rlOn:"on", docIn:doc, budT:1}); return redoxLadder(INP).cls; });
      const fuel = [0, 5, 50, 500].map(hc => { setup("As", {preset:"plateau", medium:"soil", rlOn:"on", docIn:1, orgType:"fuel", orgHc:hc, budT:1}); return redoxLadder(INP).cls; });
      setup("As", {preset:"plateau", medium:"soil", rlOn:"on", docIn:1, orgType:"leachate", orgCod:1200, budT:1}); const eCod = redoxLadder(INP).e.org;
      ok("Redox ladder steps down as electron donors rise, natural or from contamination", [cls, fuel].every(a => a.every((c, i) => i === 0 || ORD.indexOf(c) >= ORD.indexOf(a[i - 1]))) && cls[0] === "oxic" && cls[3] === "sulfidic" && fuel[0] === "oxic" && fuel[3] === "sulfidic" && Math.abs(eCod - 150) < 1e-9,
        `organic carbon 1, 5, 10, 500 mg C/L: ${cls.join(", ")}; fuel 0, 5, 50, 500 mg/L: ${fuel.join(", ")}; 1,200 mg O₂/L COD = ${fmt(eCod)} mmol e⁻/L`);
      // data import: MeteoSwiss, FOEN-style hydrology, laboratory tables (long and wide), decimal comma, detection limits
      const days = n => Array.from({length:n}, (_, i) => new Date(Date.UTC(2021, 0, 1) + i * 86400000));
      const ms = "station_abbr;reference_timestamp;tre200m0;rre150m0\n" + [2021, 2022].flatMap(y => Array.from({length:12}, (_, k) => `BER;01.${String(k + 1).padStart(2, "0")}.${y} 00:00;${k};${y === 2021 ? 100 : 50}`)).join("\n");
      const q = days(730).map((d, i) => `Aare - Bern;2135;Abfluss;Tagesmittel;m3/s;Aare;${d.toISOString().slice(0, 10)};;${i % 100 + 1};Freigegeben`);
      const foen = "Stationsname;Stationsnummer;Parameter;Zeitreihe;Parametereinheit;Gewässer;Zeitstempel;Zeitpunkt_des_Auftretens;Wert;Freigabestatus\n" + q.join("\n");
      const meta = "Station: Emme - Emmenmatt\nParameter: Abfluss\nEinheit: m3/s\n" + days(400).map((d, i) => `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()};${(i % 10 + 1) + ",5"}`).join("\n");
      const lab = "Datum;Messstelle;Parameter;Wert;Einheit\n12.03.2025;P1;Blei;<0,5;µg/l\n12.03.2025;P2;Blei;3,2;µg/l\n12.03.2025;P2;Chrom (VI);12;µg/l\n12.03.2025;P2;Zink;0,08;mg/l";
      const wide = "Date\tSite\tPb [µg/L]\tCd (ng/l)\n2025-04-01\tW1\t2.5\t40\n2025-05-01\tW1\t<1\t30";
      const a = SMP.readData(ms, "ogd-smn_ber_m.csv"), iB = SMP.readData(foen, "foen.csv"), iC = SMP.readData(meta, "emme.txt"), iD = SMP.readData(lab, "lab.csv"), iE = SMP.readData(wide, "pasted");
      const pr = a.series.find(x => x.kind === "Precipitation"), qq = iB.series[0], qm = iC.series[0];
      const sortedQ = Array.from({length:730}, (_, i) => i % 100 + 1).sort((x, y) => x - y), q347 = sortedQ[Math.round(18 / 365 * 729)];
      const pbs = iD.metals.filter(x => x.metal === "Pb"), pb = pbs.length ? {n:pbs.reduce((a, x) => a + x.n, 0), belowDetection:pbs.reduce((a, x) => a + x.belowDetection, 0), max:Math.max(...pbs.map(x => x.max || 0)), sites:pbs.length} : null, cr = iD.metals.find(x => x.metal === "Cr"), zn = iD.metals.find(x => x.metal === "Zn"), cdw = iE.metals.find(x => x.metal === "Cd");
      ok("Data import reads MeteoSwiss, FOEN-style hydrology and laboratory tables", pr && Math.abs(pr.summary.annual - 900) < 1e-9 && qq && qq.kind === "Discharge" && qq.summary.q347 === q347 && qm && qm.kind === "Discharge" && Math.abs(qm.summary.mean - 6) < 0.1
        && pb && pb.n === 2 && pb.belowDetection === 1 && pb.max === 3.2 && pb.sites === 2 && cr && cr.species === "VI" && zn && zn.unit === "mg/L" && cdw && cdw.unit === "ng/L" && iE.metals.find(x => x.metal === "Pb").belowDetection === 1,
        `precipitation ${pr ? fmt(pr.summary.annual) : "–"} mm/yr; Q347 ${qq ? fmt(qq.summary.q347) : "–"} (expected ${q347}); metadata-header series mean ${qm ? fmt(qm.summary.mean) : "–"}; lab: Pb ${pb ? pb.n : 0} values at ${pb ? pb.sites : 0} sites, Cr(VI) ${cr ? "found" : "missing"}, Zn in ${zn ? zn.unit : "–"}`);
      // screening priority: the rules give the documented category
      const P0 = {lim:10, limName:"limit", sev:3, tc:0, stress:[], meas:null, pex:0, ratio:0.1, row:{unit:"µg/L"}};
      const cat = x => prioCat(Object.assign({}, P0, x)).cat;
      const pc = [cat({meas:{n:2, max:12, allNd:false, unit:"µg/L"}}), cat({pex:0.95, ratio:2}), cat({pex:0.5, ratio:1.1}), cat({pex:0.95, ratio:2, tc:2}), cat({pex:0.95, ratio:2, tc:3, slowTiming:true}),
        cat({pex:0.95, ratio:2, meas:{n:3, max:4, allNd:false, unit:"µg/L"}}), cat({stress:["storm runoff"]}), cat({ratio:0.6}), cat({}), cat({lim:null}), cat({pex:0.95, ratio:3, sev:1}),
        cat({bgv:12, v:12.5, pex:1, ratio:1.25}), cat({bgv:12, v:15, pex:1, ratio:1.5}), cat({bgv:12, v:30, pex:1, ratio:3})];
      const want = ["act", "act", "measure", "monitor", "measure", "measure", "monitor", "monitor", "record", "record", "measure", "record", "monitor", "act"];
      ok("Screening priority follows its rules", pc.every((x, i) => x === want[i]), pc.join(", "));
      // over time: with a flat climate the monthly engine gives the annual mass balance; the average climate keeps the annual recharge
      setup("Pb", {preset:"plateau", medium:"soil", form:"pb2", pattern:"continuous", amount:10, duration:100, elev:300, wx:null});
      const oT = core(INP, "Pb", ONES), tl = tlRun(INP, "Pb", {start:TL_NOW.y - 20, amp:0}), nm = (TL_NOW.y - (TL_NOW.y - 20)) * 12 + (TL_NOW.m - 1);
      const sExp = oT.J / oT.k * (1 - Math.exp(-oT.k * nm / 12)), sTl = (tl.series.past.soil[tl.nowI - 1] - oT.bg) * oT.Ms;
      const tl2 = tlRun(INP, "Pb", {start:TL_NOW.y - 20}), yr = tl2.W.slice(24, 36).reduce((a, w) => a + w.q, 0);
      ok("Over time: the monthly engine keeps the screening mass balance and the annual recharge", Math.abs(sTl / sExp - 1) < 1e-9 && Math.abs(yr / oT.q - 1) < 1e-9,
        `topsoil after ${nm} months ${fmt(sTl / oT.Ms)} vs ${fmt(sExp / oT.Ms)} mg/kg; recharge in a year ${fmt(yr * 1000)} vs ${fmt(oT.q * 1000)} mm`);
      // Morris screening: exact effects for a linear input, zero for an unused one, spread for an interaction
      const mz = morrisEE(4, x => 3 * x[0] + 4 * x[1] * x[2] + 0 * x[3], 30, rng(7));
      ok("Global sensitivity (Morris) recovers known effects; the inverse normal matches reference values", Math.abs(mz[0].muStar - 3) < 1e-9 && mz[0].sigma < 1e-9 && mz[3].muStar === 0 && mz[1].sigma > 0.1 && mz[2].sigma > 0.1
        && Math.abs(invNorm(0.975) - 1.959963985) < 1e-6 && Math.abs(invNorm(0.01) + 2.326347874) < 1e-6,
        `linear input μ* ${fmt(mz[0].muStar)}, σ ${fmt(mz[0].sigma)}; interacting inputs σ ${fmt(mz[1].sigma)} and ${fmt(mz[2].sigma)}; unused input μ* ${fmt(mz[3].muStar)}`);
      // remedial targets: the back-calculated release reproduces the limit; background above the limit is reported as such
      setup("Pb", {preset:"plateau", medium:"soil", amount:50, land:"agri"});
      const fp = x => x.cw, Lp = LIM.altl1.Pb, ra = remAllow(INP, "Pb", ONES, fp, Lp);
      const back = ra.a ? fp(core(Object.assign({}, INP, {amount:ra.a}), "Pb", ONES)) : NaN;
      setup("Pb", {preset:"plateau", medium:"soil", amount:50, bg:{As:10, Hg:0.1, Pb:100000, Cd:0.2, Cu:20, Zn:60, Ni:25, Cr:30}});
      const rb = remAllow(INP, "Pb", ONES, fp, Lp);
      const bt = batchParse("name;metal;release;amount_kg_per_yr;soil_pH\nA;Pb;soil;10;6,5\nB;Zinc;groundwater;2;7\nC;Xx;soil;1;6");
      ok("Remedial targets: the back-calculated release gives exactly the Swiss value; a too-high background is reported; site tables are read", ra.kind === "ok" && Math.abs(back / Lp - 1) < 0.01 && rb.kind === "bg"
        && bt.sites.length === 2 && bt.sites[0].inp.pH === 6.5 && bt.sites[1].metal === "Zn" && bt.sites[1].inp.medium === "gw" && bt.skipped.length === 1,
        `seepage ${fmt(back)} µg/L at ${fmt(ra.a)} kg/yr (AltlV ${Lp}); background case: ${rb.kind}; table: ${bt.sites.length} sites read, ${bt.skipped.length} skipped`);
      // wetland and organic soils: Kd uncertainty widened (validation finding of 0.20.1)
      ok("Kd uncertainty widens by 0.5 log units in wetland or organic soils, and a measured Kd keeps its own", Math.abs(kdSigOf({drain:"perm", oc:2}, "Zn") - 1.3) < 1e-12 && Math.abs(kdSigOf({drain:"well", oc:20}, "Cd") - 1.3) < 1e-12
        && Math.abs(kdSigOf({drain:"well", oc:2}, "Pb") - 0.7) < 1e-12 && kdSigOf({drain:"perm", oc:30, kdSoil:500}, "Cu") === 0.3, "waterlogged or over 10% organic carbon: σ + 0.5");
      // unsaturated zone (0.21.0): the travel-time distribution against the inverse-Gaussian CDF and an explicit
      // finite-difference solution of the advection–dispersion equation (flux inlet, column twice as long)
      const igE = Math.abs(igCdf(1, 1, 1) - 0.6681019710), vzFD = (L, ve, al, k, Te, pulse) => {
        const Dd = al * ve, dx = 0.04, N = Math.round(2 * L / dx), dtt = 0.4 * dx * dx / Dd, c = new Float64Array(N), F = new Float64Array(N + 1), iL = Math.round(L / dx), shp = vzShape(k, Te, pulse, 1);
        let best = 0;
        for(let t = 0; t < 150; t += dtt){
          F[0] = ve * shp.val(t + dtt / 2); for(let i = 1; i < N; i++) F[i] = ve * (c[i - 1] + c[i]) / 2 - Dd * (c[i] - c[i - 1]) / dx; F[N] = ve * c[N - 1];
          for(let i = 0; i < N; i++) c[i] -= dtt * (F[i + 1] - F[i]) / dx;
          best = Math.max(best, F[iL] / ve);
        }
        return best;
      };
      const vzC = [[0.5, 5, false], [2, 0, true], [0.05, 20, false]].map(([k, Te, pl]) => { const Kz = vzKernel(40, Math.sqrt(0.2)); return [vzPeak(Kz, vzShape(k, Te, pl, 1), Te).v, vzFD(4, 0.1, 0.4, k, Te, pl)]; });
      const vzW = Math.abs(vzKernel(40, Math.sqrt(0.2)).w.reduce((a, b) => a + b, 0) - 1), vzErr = Math.max(...vzC.map(([a, b]) => Math.abs(a / b - 1)));
      ok("Unsaturated zone: travel times follow the advection–dispersion equation; peaks match a finite-difference solution", igE < 1e-6 && vzW < 1e-12 && vzErr < 0.02, `peaks ${vzC.map(([a, b]) => `${fmt(a)} vs ${fmt(b)}`).join(", ")} (4 m, dispersivity 10%)`);
      const wtRun = wt => { setup("Cd", {preset:"plateau", medium:"soil", pattern:"pulse", amount:10, area:1000, horizon:100, wt, fastShare:0}); return core(INP, "Cd", ONES); };
      const wSh = wtRun(3), wD = wtRun(12);
      setup("Cd", {preset:"plateau", medium:"soil", pattern:"continuous", amount:0.1, duration:1000, horizon:1000, area:1000, wt:1.5, pH:4.5, fastShare:0}); const wL = core(INP, "Cd", ONES);
      ok("Unsaturated zone: a deeper water table arrives later and lower; a long release arrives almost undiminished", wD.tArr > wSh.tArr && wD.vz.cwt < wSh.vz.cwt && wSh.vz.cwt < wSh.cwAdd && wL.vz.att > 0.9,
        `Cd single event: ${fmt(wSh.vz.att * 100)}% after ${fmtYr(wSh.tArr)} years at 3 m, ${fmt(wD.vz.att * 100)}% after ${fmtYr(wD.tArr)} years at 12 m; 1000-year release at pH 4.5 and 1.5 m: ${fmt(wL.vz.att * 100)}%`);
      // microbes (0.22.0): off changes nothing; on reduces chromate, adds sulfides in wet soil and DOC binding; the budget stays closed
      const mbRun = (metal, src) => { setup(metal, Object.assign({preset:"plateau", medium:"soil", pattern:"continuous", amount:1, duration:20, horizon:100, area:1000, fastShare:0}, src)); return core(INP, metal, ONES); };
      const cOff = mbRun("Cr", {form:"cr6"}), cOn = mbRun("Cr", {form:"cr6", microbes:"on"}), cOff2 = mbRun("Cr", {form:"cr6", microbes:"off", docX:50, crK:1});
      const zW = mbRun("Zn", {drain:"perm", microbes:"on", docX:0}), zW0 = mbRun("Zn", {drain:"perm"}), cuD = mbRun("Cu", {microbes:"on", docX:15}), cu0 = mbRun("Cu", {});
      setup("As", {preset:"plateau", medium:"soil", pattern:"pulse", amount:10, area:1000, horizon:100, drain:"perm", microbes:"on"}); const asB = budget(INP, "As", ONES, 10, []);
      const asErr = Math.abs(BUD.reduce((a, b) => a + asB.B[b.k], 0) / asB.rel - 1);
      ok("Microbes: off changes nothing; on reduces chromate, adds sulfides in waterlogged soil and DOC binding; the budget stays closed",
        cOff.cgw === cOff2.cgw && cOn.cw < cOff.cw && cOn.f6m < 1 && Math.abs(zW.Kd / zW0.Kd - 1 / (1 - zW.fS)) < 1e-9 && zW.fS > 0 && Math.abs(cu0.Kd / cuD.Kd - 1.9) < 1e-9 && asErr < 1e-9 && asB.B.reEm > 0,
        `Cr(VI) seepage ${fmt(cOff.cw)} → ${fmt(cOn.cw)} µg/L; Zn Kd ×${fmt(zW.Kd / zW0.Kd)} from the sulfide budget when waterlogged; Cu Kd ÷${fmt(cu0.Kd / cuD.Kd)} with 15 mg/L DOC; As budget error ${asErr.toExponential(1)}`);
      // 0.23.0: sulfide budget, temperature, colloids, lake scavenging, labile metal, new sources
      const sb = {sRed:1, bg:{Hg:0.1, Cu:20, Cd:0.2, Pb:30, Zn:60, Ni:30}};
      const sCu = sulfShare(sb, "Cu", 20), sZn = sulfShare(sb, "Zn", 60), sNi = sulfShare(sb, "Ni", 30), sNiRich = sulfShare(Object.assign({}, sb, {sRed:50}), "Ni", 30);
      const pP = mbRun("Zn", {drain:"periodic", microbes:"on", docX:0}), pP0 = mbRun("Zn", {drain:"periodic"});
      const tC = mbCrK({microbes:"on", crK:0.03, drain:"perm", oc:2, elev:0}) / mbCrK({microbes:"on", crK:0.03, drain:"perm", oc:2, elev:10 / 0.0055});
      ok("Sulfide budget: metals take sulfide in order Hg, Cu, Cd, Pb, Zn, Ni; nickel gets none when sulfate is scarce; periodically waterlogged soil keeps none; microbial rates halve per 10 °C colder",
        sCu >= 0.9 && sZn > 0 && sZn < sCu && sNi === 0 && sNiRich >= 0.9 && pP.Kd === pP0.Kd && Math.abs(tC - 2) < 1e-9,
        `1 mmol/kg sulfate: Cu ${fmtPct(sCu)}, Zn ${fmtPct(sZn)}, Ni ${fmtPct(sNi)} (with 50 mmol/kg: ${fmtPct(sNiRich)}); temperature factor ${fmt(tC)} per 10 °C`);
      const cPb = mbRun("Pb", {area:200, amount:20, pH:5}), cCd = mbRun("Cd", {area:200, amount:20, pH:5}), cPbOff = mbRun("Pb", {area:200, amount:20, pH:5, collOn:"off"});
      ok("Colloids carry strongly bound metal without retardation and are filtered on the way; switched off they add nothing",
        cPb.coll && cPb.coll.cWt > 0 && cPb.coll.c0 / cPb.cw > cCd.coll.c0 / cCd.cw && Math.abs(cPb.coll.filt - Math.exp(-2 * cPb.Lz)) < 1e-12 && cPb.coll.tC < cPb.tArr && !cPbOff.coll && cPbOff.cgw < cPb.cgw,
        `Pb colloid/dissolved ${fmt(cPb.coll.c0 / cPb.cw)}, Cd ${fmt(cCd.coll.c0 / cCd.cw)}; ${fmtPct(cPb.coll.filt)} pass ${fmt(cPb.Lz)} m in ${fmtYr(cPb.coll.tC)} years`);
      setup("Pb", {preset:"plateau", medium:"river", amount:10, lakeTau:5, lakeZ:50, lakeSSC:2, vSet:2}); const lkO = core(INP, "Pb", ONES), lkB = budget(INP, "Pb", ONES, 10, []);
      const lkErr = Math.abs(BUD.reduce((a, b) => a + lkB.B[b.k], 0) / lkB.rel - 1);
      setup("As", {preset:"plateau", medium:"river", amount:10, lakeTau:5}); const lkAs = core(INP, "As", ONES);
      ok("Lake: settling particles scavenge dissolved lead much faster than arsenic, and the budget stays closed",
        lkO.lake.tauEl < 0.5 * lkO.lake.tauW && lkAs.lake.tauEl > lkO.lake.tauEl && lkErr < 1e-9, `τ water 5 years; dissolved Pb ${fmt(lkO.lake.tauEl)}, As ${fmt(lkAs.lake.tauEl)} years; budget error ${lkErr.toExponential(1)}`);
      setup("Cu", {preset:"plateau", medium:"spoil", area:1000, spThick:3, spS:12.8, spCarb:1, spOx:2}); applyDerived(INP);
      const spA = spoilABA(INP), spRate = INP.amount, spWant = 1000 * 3 * SPOIL_RHO * INP.spRock.Cu * 0.5 * 0.02 * 1e-6, spO = core(INP, "Cu", ONES);
      setup("Ni", {preset:"plateau", medium:"rockgl", rgArea:9.4}); applyDerived(INP);
      ok("New sources: acid-generating excavated rock turns acidic and releases metal from oxidising sulfides; rock-glacier drainage = catchment × yield; copper is mostly bound to DOC, arsenic not",
        spA.NNP < 0 && spO.d === 3 && Math.abs(spRate / spWant - 1) < 1e-3 && Math.abs(INP.amount - 9.4 * 85) < 1e-6 && docBound("Cu", 15) > 0.85 && docBound("As", 15) === 0,
        `NNP ${fmt(spA.NNP)} mol H⁺/kg; Cu release ${fmt(spRate)} kg/yr; Ni from 9.4 km² ${fmt(INP.amount)} kg/yr; Cu bound to DOC at 15 mg/L ${fmtPct(docBound("Cu", 15))}`);
      // 0.24.0: course Environmental Geotechnics (ETH)
      const lay1 = [{L:7, t:300, theta:0.12, rho:1.8, Kd:10, G:0.6}], m1 = vzMoments(lay1, 0.1), vA1 = 2 * 0.7 * 300 * 300 / 7, vD1 = 2 * 0.6 * D0_W * 2.7e7 / (49 * (1 + 1.8 * 10 / 0.12));
      const slow = vzMoments([{L:7, t:1e5, theta:0.12, rho:1.8, Kd:10, G:0.6}], 0.1);
      ok("Pore diffusion adds 2·Dp·t³/(L²·R) to the spread: negligible at normal seepage, dominant when the seepage nearly stops",
        Math.abs(m1.cv - Math.sqrt(vA1 + vD1) / 300) < 1e-9 && m1.dShare < 0.01 && slow.dShare > 0.5,
        `diffusion share ${fmtPct(m1.dShare)} of the spread for 7 m of sand in 300 years, ${fmtPct(slow.dShare)} in 100,000 years`);
      const z85 = kdFn("Zn", {pH:8.5, oc:2}), z11 = kdFn("Zn", {pH:11, oc:2}), z12 = kdFn("Zn", {pH:12, oc:2}), zs = hydCap("Zn", 11), zsW = Math.pow(10, 11.12 - 22) * (1 + Math.pow(10, -8.96 + 11) + Math.pow(10, -17.82 + 22) + Math.pow(10, -28.05 + 33) + Math.pow(10, -40.41 + 44)) * 65.38e6;
      ok("Above pH 8.5 the cation Kd falls with the hydroxo complexes and zincite limits Zn; chloride complexes lower the Cd Kd",
        z11 < z85 && z12 < z11 && kdFn("Zn", {pH:9, oc:2}) <= z85 && Math.abs(zs / zsW - 1) < 1e-9 && hydCap("Zn", 12) > zs && Math.abs(clF("Cd", 250) - 0.606) < 0.01 && clF("Hg", 1000) === 1,
        `Zn Kd ${fmt(z85)}, ${fmt(z11)}, ${fmt(z12)} L/kg at pH 8.5, 11, 12; ZnO solubility ${fmt(zs)} µg/L at pH 11; Cd Kd ×${fmt(clF("Cd", 250))} at 250 mg/L chloride`);
      setup("Zn", {preset:"plateau", medium:"waste", wThick:5, wLiner:"min"}); applyDerived(INP);
      const wP = wastePhases(INP), wO = core(INP, "Zn", ONES), wQ = 1.1 * 0.4, wT2 = 20 + 2 * 0.5 * 1700 * 5 / (wQ * 1000 * 0.005);
      ok("Waste: lime phase, then carbonate phase from the buffer capacity; the most mobile phase is used; the mineral liner leaks about 43 mm a year",
        Math.abs(wP.t2 / wT2 - 1) < 1e-9 && wO.w && wO.w.best === 0 && Math.abs(LINER.min.q * 1000 - 43.4) < 0.1 && Math.abs(INP.amount - wStock(INP, "Zn")) / INP.amount < 1e-3,
        `pH 12.4 for 20 years, then pH 8 until year ${fmt(wP.t2)}; Zn most mobile at pH ${WASTE_PH[wO.w.best]}; liner ${fmt(LINER.min.q * 1000)} mm/yr`);
      setup("Cr", {preset:"plateau", medium:"soil", form:"cr6", amount:1, area:500, wt:3});
      const tOpt = {start:TL_NOW.y - 20, dur:20, ahead:30, fut:"avg"}, tA = tlRun(INP, "Cr", tOpt).series.cont.gw, tB = tlRun(INP, "Cr", Object.assign({}, tOpt, {meas:{type:"none"}})).series.cont.gw;
      const tP = tlRun(INP, "Cr", Object.assign({}, tOpt, {meas:rmMeas(Object.assign({}, RM_DEF, {eff:100}), "prb")})).series.cont.gw, tCap = tlRun(INP, "Cr", Object.assign({}, tOpt, {meas:rmMeas(RM_DEF, "cap")})).series.cont.gw;
      const tN = tlRun(INP, "Cr", tOpt).nowI, rel = Math.max(...tA.map((v, i) => Math.abs(v - tB[i]) / Math.max(v, 1e-9)));
      ok("Remediation options: the stretched-time run equals the normal run without a measure; a full barrier leaves the background; a cap lowers groundwater",
        rel < 0.1 && Math.abs(tP[tN + 1] - INP.bgGw.Cr) < 1e-9 && Math.max(...tCap.slice(tN)) < Math.max(...tB.slice(tN)),
        `largest difference ${fmtPct(rel)}; barrier ${fmt(tP[tN + 1])} µg/L; cap: highest ${fmt(Math.max(...tCap.slice(tN)))} instead of ${fmt(Math.max(...tB.slice(tN)))} µg/L`);
      const vv = [50, 51, 300, 1000, 3000].map(c => vveaClass("Pb", c).k).join("");
      ok("VVEA classes follow the limits for excavated material and landfills", vv === "utbex" && vveaClass("Zn", 150).k === "u" && vveaClass("As", 16).k === "b", `Pb 50, 51, 300, 1000, 3000 mg/kg: ${vv}`);
      // site comparison: ranking rules and no side effects on the open scenario
      setup("Pb", {preset:"plateau", medium:"soil", amount:1}); const iBefore = INP, sBefore = JSON.stringify(INP);
      const cR = cmpRun([{name:"small", metal:"Pb", inputs:{preset:"plateau", medium:"soil", amount:0.001}}, {name:"large", metal:"Pb", inputs:{preset:"plateau", medium:"soil", land:"garden", amount:400, area:2000}}, {name:"zinc runoff", metal:"Zn", inputs:{preset:"plateau", medium:"sewer"}}]);
      const ord = [{cat:"monitor", sev:3, tc:0, ratio:1}, {cat:"act", sev:1, tc:3, ratio:0.1}, {cat:"act", sev:3, tc:2, ratio:2}, {cat:"act", sev:3, tc:1, ratio:0.5}, {cat:"act", sev:3, tc:1, ratio:5}].sort(cmpOrder).map(x => `${x.cat}${x.sev}${x.tc}${x.ratio}`).join(" ");
      ok("Site comparison ranks by rating, consequence, time to impact and exceedance, and leaves the open scenario untouched", cR.length === 3 && cR[0].name === "large" && cR[0].highestRating === "Act now" && ord === "act315 act310.5 act322 act130.1 monitor301" && INP === iBefore && JSON.stringify(INP) === sBefore && S.metal === "Pb",
        cR.map(r => `${r.rank}. ${r.name}: ${r.highestRating}`).join("; "));
    }catch(err){ ok("Checks ran without errors", false, String(err)); }
    finally{ S.metal = keepM; INP = keepI; S.water = keepW; }
    const passed = out.filter(r => r.pass).length;
    if(console.table) console.table(out);
    return {version:`${APP_VERSION} (${APP_DATE})`, passed, total:out.length, checks:out};
  },
  // added deposition (µg/m²/d, open land, most exposed direction) and air concentration (ng/m³) at the given distances for a release to air
  depositionProfile(metal, inputs, xs){
    const keepM = S.metal, keepI = INP;
    try{
      S.metal = metal; INP = Object.assign(freshInputs(PRESETS[inputs && inputs.preset] ? inputs.preset : "plateau"), clone(inputs || {}), {medium:"air"});
      if(!FORMS[metal].some(f => f.id === INP.form)) INP.form = FORMS[metal][0].id;
      const sh = airCalc(INP, metal, 1).sh;
      return (xs || [100, 200, 500, 1000, 2000, 5000]).map(x => { const p = airPoint(INP, sh, x, true); return {x, dep:p.dep * INP.amount * 1e9 / 365, air:(p.cPM + p.cGas) * INP.amount}; });
    } finally { S.metal = keepM; INP = keepI; }
  },
  // 0.25.0: dispersion climatology from an hourly station table (as the Import data tab builds it), for inputs.metClim
  climatology(text, name){
    const r = impParse(String(text), name || "table"); if(r.err) return {error:r.err};
    const mc = metClimFrom(r, name); return mc.err ? {error:mc.err} : metClimSanitize(mc);
  },
  // read a data table (CSV or text) as the Import data tab does: returns the recognised series with summaries and metal values
  readData(text, name){
    const r = impParse(String(text), name || "table");
    if(r.err) return {error:r.err};
    return {rows:r.nRows, delimiter:r.delim, decimalComma:r.decComma, metadata:r.meta,
      series:r.series.map(x => ({kind:(IMP_KIND[x.kind] || {}).label || x.kind, column:x.name, unit:x.unit, summary:impStats(x)})),
      metals:impConcGroups(r).map(g => ({metal:g.metal, species:g.sp, site:g.site || null, unit:g.unit, fraction:g.frac, medium:MEAS_MED[g.med], n:g.n, belowDetection:g.n - g.nDet, median:g.median, max:g.max}))};
  },
  // text of an export file for the current Advanced inputs, or for given ones: kind = phreeqc, hydrus, modflow or json
  exportFile(kind, metal, inputs){
    if(!EXPORTS[kind]) throw new Error("kind must be " + Object.keys(EXPORTS).join(", "));
    const keepM = S.metal, keepI = INP, keepW = S.water;
    try{
      if(metal){ if(!METALS[metal]) throw new Error("metal must be one of " + MLIST.join(", ")); S.metal = metal; }
      S.water = "base";
      if(inputs){ INP = Object.assign(freshInputs(PRESETS[inputs.preset] ? inputs.preset : "plateau"), clone(inputs)); migrateOrg(inputs, INP); if(!FORMS[S.metal].some(f => f.id === INP.form)) INP.form = FORMS[S.metal][0].id; const f = formOf(); if(inputs.reactive == null) INP.reactive = f.fr; applyLadder(INP); applyDerived(INP); }
      if(!INP) throw new Error("no inputs");
      if(!exportOK(INP)[kind]) throw new Error(kind + " export does not apply to a release to " + MEDIUM_LBL[INP.medium]);
      return {name:EXPORTS[kind].file(S.metal), text:EXPORTS[kind].make()};
    } finally { S.metal = keepM; INP = keepI; S.water = keepW; }
  },
  // rank several scenarios as the Compare sites table does: compare([{name, metal, inputs}, ...])
  compare(list){ return cmpRun(list); },
  // remedial targets: acceptable release and topsoil concentration per receptor (best estimate and 90% of runs)
  // 0.24.0: compare remediation options in the monthly run. measure = {type: "cap"|"lime"|"dig"|"prb"|"imm", y, f, life, pH,
  // cut, eff, plife, imm, ilife} (percent and years as on the Over time step); returns the series with and without it
  remediation(metal, inputs, measure, quantity){
    if(!METALS[metal]) throw new Error("metal must be one of " + MLIST.join(", "));
    const keepM = S.metal, keepI = INP, keepW = S.water;
    try{
      S.metal = metal; S.water = "base"; INP = Object.assign(freshInputs(PRESETS[(inputs || {}).preset] ? inputs.preset : "plateau"), clone(inputs || {}));
      if(!FORMS[metal].some(f => f.id === INP.form)) INP.form = FORMS[metal][0].id;
      applyLadder(INP); applyDerived(INP);
      if(!soilLike(INP)) throw new Error("remediation options need a source in or on the ground");
      const r = rmSanitize(Object.assign({}, RM_DEF, measure || {})), q = quantity || "gw";
      const opt = {start:num(INP.tlStart) || TL_NOW.y - 20, dur:num(INP.tlDur) || 20, ahead:num(INP.tlAhead) || 30, fut:"avg"};
      const sc = isPulse(INP) ? "past" : (r.sc || "cont"), lim = tlLim(INP, metal, q);
      const pick = tl => { const v = tl.series[sc][q]; return {years:tl.months.map(x => x.t), values:Array.from(v), maxAhead:Math.max(...v.slice(tl.nowI)), yearsAbove:lim ? v.slice(tl.nowI).filter(x => x > lim.v).length / 12 : null}; };
      const base = pick(tlRun(INP, metal, Object.assign({}, opt, {meas:{type:"none"}}))), withM = pick(tlRun(INP, metal, Object.assign({}, opt, {meas:rmMeas(r)})));
      return {measure:r.type, scenario:sc, quantity:q, limit:lim ? lim.v : null, without:base, with:withM, fit:rmFit(INP, metal, r.type)};
    } finally { S.metal = keepM; INP = keepI; S.water = keepW; }
  },
  remedialTargets(metal, inputs){
    if(!METALS[metal]) throw new Error("metal must be one of " + MLIST.join(", "));
    const keepM = S.metal, keepI = INP, keepW = S.water;
    try{
      S.metal = metal; S.water = "base"; INP = Object.assign(freshInputs(PRESETS[(inputs || {}).preset] ? inputs.preset : "plateau"), clone(inputs || {}));
      if(!FORMS[metal].some(f => f.id === INP.form)) INP.form = FORMS[metal][0].id;
      applyLadder(INP); applyDerived(INP);
      const t = remTargets(compute()); if(!t) throw new Error("remedial targets need a release to soil, air, groundwater or a river");
      const A = r => r.kind === "ok" || r.kind === "approx" ? r.a : r.kind === "bg" ? 0 : null;
      return t.map(x => ({receptor:x.rec, result:x.rowId, unit:x.unit, limit:x.lim.v, limitName:x.lim.name, today:x.today, release:x.amount,
        acceptableBest:A(x.best), acceptable90:isFinite(x.a90) ? x.a90 : null, topsoilBest:x.soilBest, topsoil90:x.soil90, note:x.best.kind}));
    } finally { S.metal = keepM; INP = keepI; S.water = keepW; }
  },
  // 0.25.0: lowest stack height at which deposition and air at the most exposed point meet their limits (release to air)
  stackHeight(metal, inputs){
    if(!METALS[metal]) throw new Error("metal must be one of " + MLIST.join(", "));
    const keepM = S.metal, keepI = INP, keepW = S.water;
    try{
      S.metal = metal; S.water = "base"; INP = Object.assign(freshInputs(PRESETS[(inputs || {}).preset] ? inputs.preset : "plateau"), clone(inputs || {}), {medium:"air"});
      if(!FORMS[metal].some(f => f.id === INP.form)) INP.form = FORMS[metal][0].id;
      applyLadder(INP); applyDerived(INP);
      const h = airHeights(compute()); if(!h) throw new Error("stack heights need a continuing release to air");
      const H = r => r.kind === "ok" || r.kind === "any" ? r.H : null;
      return h.map(x => ({value:x.key, limit:x.lim, limitName:x.name, background:x.bg, unit:x.unit, stackNow:x.now, heightBest:H(x.best), height90:x.h90 != null && isFinite(x.h90) ? x.h90 : null, note:x.best.kind}));
    } finally { S.metal = keepM; INP = keepI; S.water = keepW; }
  },
  // 0.26.0: sampling plan for a release to air. inputs.samples = [{id, E, N, med:"soil"|"dep", kind:"ref"|"user"|…, vals:{Pb:120}, nd:{Pb:true}}],
  // inputs.srcE/srcN the release point, sampMed, sampT. Without results for the metal: the first points; with results: the update and the next points
  samplingPlan(metal, inputs, n){
    if(!METALS[metal]) throw new Error("metal must be one of " + MLIST.join(", "));
    const keepM = S.metal, keepI = INP, keepW = S.water;
    try{
      const D = samApiSetup(metal, inputs), src = srcOf(), med = INP.sampMed === "dep" && !isPulse(INP) ? "dep" : "soil", pt = p => ({E:p.E, N:p.N, medium:p.med, kind:p.kind, why:p.why});
      const K = samCond(D, INP, metal, INP.samples, src);
      if(!K){
        const r = samFirst(D, INP, metal, src, n || INP.sampN1, med, INP.samples); if(r.err) return {error:r.err};
        return {stage:"first", years:r.t, source:{E:src.E, N:src.N}, limit:r.lim ? {value:r.lim.v, name:r.lim.name} : null, peak:r.peak, points:r.pts.map(pt), notes:r.notes};
      }
      const r = samNext(D, K, INP, metal, src, n || INP.sampN2, med, INP.samples);
      return {stage:"next", years:K.T, results:K.pts.length, background:{soil:K.bg.soil, dep:K.bg.dep}, releaseFactor:K.cC, release:K.cC * INP.amount, release80:[K.cLo * INP.amount, K.cHi * INP.amount],
        misfitFactor:Math.pow(10, K.rmse), fit:K.fit.map(f => ({id:f.id, medium:f.med, measured:f.v, belowDetection:f.nd, model:f.model, updated:f.upd, flag:f.flag})), points:r.pts.map(pt), settled:r.settled, error:r.err};
    } finally { S.metal = keepM; INP = keepI; S.water = keepW; }
  },
  // 0.26.0: where the source most likely is, from at least four results (two clearly above the background)
  findSource(metal, inputs){
    if(!METALS[metal]) throw new Error("metal must be one of " + MLIST.join(", "));
    const keepM = S.metal, keepI = INP, keepW = S.water;
    try{
      const D = samApiSetup(metal, inputs), r = samSource(D, INP, metal, INP.samples);
      if(r.err) return {error:r.err === "need" ? "needs at least four results for this metal" : r.err === "clear" ? "needs at least two results clearly above the background (1.5× or more)" : "the results do not point to a source", results:r.n, clearlyAbove:r.clear};
      return {E:r.E, N:r.N, releaseFactor:r.c, release:r.release, release90:[r.cLo * INP.amount, r.cHi * INP.amount], area50:r.A50, area90:r.A90, misfitFactor:Math.pow(10, r.rmse), onEdge:r.edge, gridStep:r.step, results:r.n, clearlyAbove:r.clear};
    } finally { S.metal = keepM; INP = keepI; S.water = keepW; }
  },
  // 0.26.0: best-estimate topsoil (mg/kg) or deposition (µg/(m²·d)) at given points [{E, N, med}] for a release to air at inputs.srcE/srcN
  predictAt(metal, inputs, points){
    if(!METALS[metal]) throw new Error("metal must be one of " + MLIST.join(", "));
    const keepM = S.metal, keepI = INP, keepW = S.water;
    try{
      const D = samApiSetup(metal, inputs), src = srcOf(), t = samYear(INP);
      return (points || []).map(p => { const med = p.med === "dep" ? "dep" : "soil", a = samAdd(D, D.C, samGeo(D, INP, p, src), med, t), b = med === "dep" ? samBgDep(INP, metal) : D.C.bg;
        return {E:p.E, N:p.N, medium:med, added:a, value:b + a, background:b}; });
    } finally { S.metal = keepM; INP = keepI; S.water = keepW; }
  },
  // 0.26.0: sampling points with results from a table (coordinates LV95, LV03 or lat/lon; metals in wide or long form)
  readSamples(text, medium){ const r = samImport(String(text), medium === "dep" ? "dep" : "soil"); return r.err ? {error:r.err} : {system:r.sys, rows:r.nRows, values:r.nVal, points:r.pts}; },
  // Morris screening of one result (row id from run().results), over the Monte Carlo input ranges
  morris(metal, inputs, resultId){
    if(!METALS[metal]) throw new Error("metal must be one of " + MLIST.join(", "));
    const keepM = S.metal, keepI = INP, keepW = S.water;
    try{
      S.metal = metal; S.water = "base"; INP = Object.assign(freshInputs(PRESETS[(inputs || {}).preset] ? inputs.preset : "plateau"), clone(inputs || {}));
      if(!FORMS[metal].some(f => f.id === INP.form)) INP.form = FORMS[metal][0].id;
      applyLadder(INP); applyDerived(INP);
      const R = compute(), d = morrisFor(resultId, R);
      if(!d) throw new Error("no uncertain result with id " + resultId);
      return d.map(x => ({input:x.f.label, muStar:x.muStar, relative:x.rel, sigma:x.sigma, sigmaOverMuStar:x.ratio}));
    } finally { S.metal = keepM; INP = keepI; S.water = keepW; }
  },
  run(metal, inputs){
    if(!METALS[metal]) throw new Error("metal must be one of " + MLIST.join(", "));
    const keepM = S.metal, keepI = INP, keepW = S.water;
    try{
      S.metal = metal; S.water = "base";
      const src = inputs || {};
      INP = Object.assign(freshInputs(PRESETS[src.preset] ? src.preset : "plateau"), clone(src)); migrateOrg(src, INP);
      if(!FORMS[metal].some(f => f.id === INP.form)) INP.form = FORMS[metal][0].id;
      const f = formOf(); if(src.reactive == null) INP.reactive = f.fr;
      const lad = applyLadder(INP); applyDerived(INP);
      const R = compute(), o = core(INP, metal, ONES);
      return {
        results: R.rows.map(r => ({id:r.id, label:r.label, value:r.v, unit:r.unit, tag:r.tag, p5:r.mc ? r.mc.p5 : null, p50:r.mc ? r.mc.p50 : null, p95:r.mc ? r.mc.p95 : null})),
        budget: {years:R.bud.T, floods:R.bud.fk, releasedKg:R.bud.c.rel, kg:Object.assign({}, R.bud.c.B), share90:Object.fromEntries(BUD.map(b => [b.k, R.bud.share[b.k]]))},
        forms: R.forms.map(r => ({scenario:r.sc.label, changed:r.sc.what, sameAsToday:r.same, years:r.T, releasedKg:r.rel, harvestKg:r.harvest,
          phases:Object.fromEntries(PHASES.map(p => [p.k, {kg:r.tot[p.k], forms:Object.fromEntries(Object.entries(r.F[p.k]).map(([k, v]) => [formLabel(metal, k, r.origLabel), v]))}]))})),
        drivers: R.sens.map(it => ({id:it.id, label:it.label, ranking:sensitivity(it, R).map(x => ({input:x.f.label, rho:x.rho}))})),
        priority: R.prio.map(L => ({id:L.id, receptor:L.rec, pathway:L.path, category:PRIO_CAT[prioEff(L)].label, suggested:PRIO_CAT[L.cat].label, why:L.why, value:L.v, unit:L.row.unit, limit:L.lim, limitName:L.limName,
          shareOfRunsAbove:L.pex, measured:L.meas, timeToImpact:L.ttxt, aboveUnderStress:L.stress})),
        timeline: (() => { try{ const t = tlRun(INP, metal, {start:num(INP.tlStart) || TL_NOW.y - 20, dur:num(INP.tlDur) || 20, ahead:num(INP.tlAhead) || 30, fut:INP.tlFut || "avg", dT:INP.tlDT, dW:INP.tlDW, dS:INP.tlDS, dH:INP.tlDH});
          return {now:`${TL_NOW.y}-${String(TL_NOW.m).padStart(2, "0")}`, options:t.opt, weather:t.clim, summary:tlSummary(t, INP, metal)}; } catch(e){ return null; } })(),
        measurementPlan: R.plan.map(t => ({what:t.what, priority:PRIO_CAT[t.cat].label, why:t.why, forReceptors:t.links, where:t.where, how:t.how, when:t.when, valuesImported:t.done})),
        internals: {Kd:o.Kd, KdSigma:kdSigOf(INP, metal), KdAquifer:o.kdAq, KdSuspended:o.kdSS, kLeach:o.kL, kErosion:o.kE, kOther:o.kO, halfLife:o.half, travelToWaterTable:o.tArr, waterTable:o.vz ? {peakAdded:o.vz.cwt, peakYear:o.vz.tPk, attenuation:o.vz.att, travelCV:o.vz.cv, fastShare:o.vz.fast, cappedAtDepth:o.vz.cwtCapped, layers:o.vz.lay.map(x => ({layer:x.id, from_m:x.top, to_m:x.bot, Kd:x.Kd, waterContent:x.theta, travelYears:x.t}))} : null, DAF:o.D ? o.D.daf : null, dissolvedShareRiver:o.fd, seepage:o.cw, seepageAdded:o.cwAdd, topsoilPeak:o.Ctot, sb:o.sb || null},
        ladder: lad ? {predominantTEAP:TEAP_LBL[lad.teap], redox:lad.cls, drain:lad.drain, pe:lad.pe, electrons:lad.e, oxideStock:lad.cap, yearsToUseUpMnOxides:isFinite(lad.tMn) ? lad.tMn : null, yearsToUseUpOxides:isFinite(lad.tEx) ? lad.tEx : null} : null,
        inputs: clone(INP)
      };
    } finally { S.metal = keepM; INP = keepI; S.water = keepW; }
  }
});

/* ================= EXPORTS FOR SPECIALISED MODELS =================
   This site gives the overview. These files hand the current scenario to codes built for the detail:
   PHREEQC (speciation, sorption, 1D reactive transport), HYDRUS-1D (unsaturated flow and transport),
   MODFLOW 6 with GWT (groundwater flow and plume). Every value comes from the current inputs;
   placeholders are marked ASSUMED. */
const MWT = {As:74.92, Hg:200.59, Pb:207.2, Cd:112.41, Cu:63.546, Zn:65.39, Ni:58.69, Cr:51.996};
const SOIL_REDOX = {well:"oxic", periodic:"suboxic", perm:"anoxic"};
const PQ_MIN = {Pb:["Cerussite", "Hydrocerussite", "Anglesite", "Pb(OH)2", "Galena"], Hg:["Montroydite", "Cinnabar", "Metacinnabar", "Hgmetal(l)"], As:["Arsenolite", "Orpiment", "Realgar"],
  Cd:["Otavite", "Cd(OH)2", "Greenockite"], Cu:["Malachite", "Azurite", "Tenorite", "Cu(OH)2", "Brochantite", "Covellite", "Chalcocite"],
  Zn:["Smithsonite", "Zincite", "Zn(OH)2", "Sphalerite"], Ni:["Ni(OH)2", "NiCO3", "Bunsenite"], Cr:["Cr(OH)3(am)", "Cr2O3"]};
// how the reactive metal is added in the batch reaction
const PQ_SALT = {Pb:"PbCO3", Hg:"Hg(OH)2", Cd:"CdCO3", Cu:"CuCO3", Zn:"ZnCO3", Ni:"NiCO3"};
// pe held in PHREEQC: oxic water is left to its dissolved O₂; the others are held by adding H₂ (a stand-in for organic carbon)
const PQ_PE = {oxic:null, suboxic:4, anoxic:0, sulfidic:-3.5};
const pq = v => { if(!isFinite(v) || v === 0) return "0"; const a = Math.abs(v); return a >= 1e4 || a < 1e-2 ? v.toExponential(3) : String(Number(v.toPrecision(4))); };
const xeDisp = L => L > 1 ? 0.83 * Math.pow(Math.log10(L), 2.414) : 0.1 * L;   // Xu & Eckstein (1995) longitudinal dispersivity, m
function exportCtx(){
  const m = S.metal, I = INP, o = core(I, m, ONES), soil = soilLike(I), riv = riverLike(I);
  const site = I.preset === "custom" ? (I.siteName ? "map location LV95 " + I.siteName : "custom site") : PRESETS[I.preset].label;
  const lad = I.rlOn === "on" ? redoxLadder(I) : null;
  return {m, I, o, soil, riv, site, lad, form:formOf(), date:new Date().toISOString().slice(0, 10), tag:`CHemTrace ${APP_VERSION}`};
}
// which exports make sense for this release
const exportOK = I => ({phreeqc:true, hydrus:soilLike(I), modflow:!riverLike(I), json:true});

function phreeqcInput(){
  const c = exportCtx(), {m, I, o, soil, riv} = c, mw = MWT[m];
  const zone = soil ? SOIL_REDOX[I.drain] : riv ? "oxic" : I.redox;
  // measured water analysis (Water analysis tab): used in place of the assumed values
  const W = k => I[k] === "" || I[k] == null || !isFinite(Number(I[k])) ? null : Number(I[k]);
  const tC = W("wcT") != null ? W("wcT") : 10, eh = W("wcEh");
  const peEh = eh != null ? Math.round(eh / (0.19841 * (273.15 + tC)) * 100) / 100 : null;   // pe = F·Eh / (RT ln 10)
  const pe = peEh != null ? peEh : PQ_PE[zone], pe0txt = peEh != null ? `${peEh} from the measured Eh` : pe == null ? "set by dissolved O2" : String(pe);
  const o2 = I.o2In;
  const isDef = k => Number(I[k]) === Number(BASE[k]);
  const meas = ["wcCa", "wcMg", "wcNa", "wcK", "wcCl", "wcAlk", "wcFe", "wcMn", "wcH2S", "wcEh", "wcT"].filter(k => W(k) != null).length + ["o2In", "no3In", "so4In"].filter(k => !isDef(k)).length;
  const pH = soil ? I.pH : riv ? I.lpH : I.gwpH;
  const kgL = soil ? I.rhob / I.theta : LAD_RB / I.ne;            // kg of solids per litre of pore water
  const fe = soil ? I.fe : I.aqFe, molFe = fe * kgL / 55.847;      // Fe oxides (oxalate-extractable) per litre of pore water
  const cScr = soil ? o.cw : riv ? o.cD : o.cgw, kdScr = soil ? o.Kd : riv ? o.kdSS : o.kdAq;
  const noSurf = !soil && !riv && I.aq !== "porous";               // karst and fractured rock: the website uses no sorption (R = 1)
  const tot = soil ? (o.fr * o.dC + I.bgReactive / 100 * o.bg) * kgL / 1000 / mw : cScr * (1 + (noSurf ? 0 : kdScr * kgL)) / 1e6 / mw;
  const where = soil ? "seepage water below the topsoil" : riv ? "river water" : "groundwater at the source";
  const srcOf = k => isDef(k) ? "ASSUMED default, Water analysis tab" : "entered, Water analysis tab";
  const alkOK = W("wcAlk") != null && !(pH < 5.6 && W("wcAlk") > 30);     // alkalinity above 30 mg/L at pH < 5.6 is inconsistent
  const reag = PQ_SALT[m] && m !== "Hg" && alkOK ? "NaOH" : pH < 6.5 ? "HCl" : "CO2";
  const pe0 = {oxic:"oxic", suboxic:"suboxic", anoxic:"anoxic", sulfidic:"sulfidic"}[zone];
  const L = [];
  L.push(`DATABASE minteq.v4.dat`);
  L.push(`TITLE ${c.tag}: ${m} at ${c.site}, ${where}`);
  L.push(`# Generated ${c.date}. A starting file for a specialist, not a result: check every line.`);
  L.push(meas ? `# ${meas} value${meas > 1 ? "s" : ""} come from your water analysis (Water analysis tab). Lines marked ASSUMED are placeholders: replace them.` : `# Lines marked ASSUMED are placeholders. Enter your water analysis on the Water analysis tab, or edit them here.`);
  L.push(`# Species distributions come from the thermodynamics in this file and need measured pH and concentrations.`);
  L.push(`# The chemical forms on the website are indicative classes only, and its redox ladder only names the dominant process.`);
  L.push(`# Database: minteq.v4.dat, shipped with PHREEQC 3 (USGS). Command line: phreeqc chemtrace.pqi chemtrace.pqo minteq.v4.dat`);
  L.push(`#`);
  L.push(`# Screening values from the website, for comparison:`);
  L.push(`#   redox class ${pe0} (pe ${pe0txt})${c.lad ? `; aquifer below the source (redox ladder): ${TEAP_LBL[c.lad.teap]} predominates` : ""}, pH ${pq(pH)}`);
  L.push(`#   dissolved ${m}: ${pq(cScr)} ug/L, Kd ${pq(kdScr)} L/kg${soil ? `, topsoil ${pq(o.Ctot)} mg/kg at the peak` : ""}`);
  if(noSurf) L.push(`#   ${I.aq} aquifer: water flows in conduits or fractures with little contact, so no sorbing surface is included`);
  else if(!riv) L.push(`#   per litre of pore water: ${pq(kgL)} kg of solids, ${pq(molFe)} mol Fe as oxides, ${pq(tot)} mol reactive ${m}`);
  L.push(`#`);
  L.push(riv ? `# Question: which dissolved species and minerals control ${m} in the river water?` :
    `# Question 1 (batch, chemtrace_batch.sel): do sorption on iron oxides and mineral solubility give the same dissolved ${m} and Kd?`);
  if(!riv) L.push(`# Question 2 (column, chemtrace_column.sel): when does ${m} arrive at the ${soil ? "water table" : "receptor"}, and at what concentration?`);
  L.push(`# Not represented: binding to organic matter (large for Hg, Pb and Cu: add humic sites, e.g. SURFACE with Hum or a`);
  L.push(`#   NICA-Donnan or WHAM model), clay exchange, redox kinetics, colloids and preferential flow.`);
  if(m === "Hg") L.push(`# For Hg the website Kd comes from organic matter (Koc), so expect a much lower Kd here until humic binding is added.`);
  if(m === "Cu") L.push(`# For Cu the website Kd includes organic matter (Sauvé et al. 2000), so expect a lower Kd here until humic binding is added.`);
  if(m === "Cr") L.push(`# For Cr the website splits Cr(VI) and Cr(III) by redox class; here PHREEQC sets the split from pe (Cr(3) and Cr(6) in minteq.v4.dat).`);
  if(m === "Cd" || m === "Zn" || m === "Ni") L.push(`# Clay exchange matters for ${m} in acidic soil: add EXCHANGE with the measured CEC if you have it.`);
  L.push(``);
  L.push(`PHASES`);
  L.push(`Fix_pe          # holds pe at the chosen redox class (see EQUILIBRIUM_PHASES)`);
  L.push(`    e- = e-`);
  L.push(`    log_k 0.0`);
  L.push(`Fix_H+          # holds the measured pH (the soil or aquifer buffers it) by adding or removing ${reag}`);
  L.push(`    H+ = H+`);
  L.push(`    log_k 0.0`);
  L.push(``);
  const sol = (n, label, metal) => {
    // charge balance on the first ion that was not measured; none if all are measured
    const cand = pH < 6 ? ["wcCl", "wcNa", "wcCa"] : ["wcCa", "wcNa", "wcCl"], chg = cand.find(k => W(k) == null);
    const ion = (el, k, def) => {
      const v = W(k), c = k === chg ? " charge" : "";
      L.push(`    ${el.padEnd(10)}${v != null ? String(pq(v)) + c : String(def) + c}`.padEnd(30) + `# ${v != null ? "measured" : "ASSUMED"}${c ? ", adjusted to balance charge" : ""}`);
    };
    L.push(`SOLUTION ${n}  ${label}`);
    L.push(`    temp      ${pq(tC)}           # ${W("wcT") != null ? "measured" : "ASSUMED, typical Swiss groundwater"}`);
    L.push(`    pH        ${pq(pH)}`);
    L.push(`    pe        ${pe == null ? 8 : pe}            # ${peEh != null ? `from the measured Eh of ${pq(eh)} mV, held by Fix_pe` : `redox class ${pe0}: ${pe == null ? "dissolved O2 below sets it" : "held by Fix_pe"}; suboxic 4, anoxic 0, sulfidic -3.5 (or measured Eh/59 mV)`}`);
    L.push(`    redox     ${pe == null ? "O(0)/O(-2)     # pe from dissolved O2" : "pe"}`);
    L.push(`    units     mg/L`);
    ion("Ca", "wcCa", 40); ion("Mg", "wcMg", 8); ion("Na", "wcNa", 5); ion("K", "wcK", 1.5); ion("Cl", "wcCl", 10);
    if(!chg) L.push(`    # all major ions measured: no charge adjustment. Check "Percent error" in the output (within about 5%).`);
    L.push(`    S(6)      ${pq(I.so4In)}           # sulfate, ${srcOf("so4In")}`);
    L.push(`    N(5)      ${pq(I.no3In)} as NO3    # nitrate, ${srcOf("no3In")}`);
    if(alkOK) L.push(`    Alkalinity ${pq(W("wcAlk"))} as HCO3   # measured`);
    else {
      if(W("wcAlk") != null) L.push(`    # Alkalinity ${pq(W("wcAlk"))} as HCO3 (measured) is left out: above 30 mg/L it does not fit pH ${pq(pH)}. Check both values.`);
      L.push(`    C(4)      1 CO2(g) ${riv ? "-3.0   # ASSUMED, river water near air" : "-2.0   # ASSUMED, soil air about 1% CO2"}`);
    }
    if(W("wcFe") != null) L.push(`    Fe(2)     ${pq(W("wcFe"))}           # measured dissolved iron`);
    if(W("wcMn") != null) L.push(`    Mn(2)     ${pq(W("wcMn"))}           # measured dissolved manganese`);
    if(W("wcH2S") != null) L.push(`    S(-2)     ${pq(W("wcH2S"))} as H2S    # measured dissolved sulfide`);
    if(metal > 0) L.push(`    ${m}        ${pq(metal / 1000)}       # ${pq(metal)} ug/L from the screening model`);
    if(pe == null) L.push(`    O(0)      ${pq(o2)}            # dissolved O2, ${srcOf("o2In")}`);
    L.push(`    -water    1            # kg`);
  };
  const surf = (n, eq) => {
    if(noSurf){ L.push(`# SURFACE ${n}: none (${I.aq} aquifer). Add fracture-coating oxides here if you have measured them.`); return; }
    L.push(`SURFACE ${n}  iron oxides as hydrous ferric oxide (Dzombak & Morel 1990: 0.2 weak and 0.005 strong sites per Fe, 600 m2/g)`);
    L.push(`    -equilibrate with solution ${eq}`);
    L.push(`    Hfo_wOH   ${pq(0.2 * molFe)}   600   ${pq(89 * molFe)}    # mol sites, m2/g, g of oxide`);
    L.push(`    Hfo_sOH   ${pq(0.005 * molFe)}`);
  };
  const phases = n => {
    L.push(`EQUILIBRIUM_PHASES ${n}`);
    L.push(`    Fix_H+    ${-pH}   ${reag}   10    # holds pH ${pq(pH)}${reag === "NaOH" ? ": sorption releases acid, so a base is needed" : ""}`);
    if(pe != null) L.push(`    Fix_pe    ${-pe}   H2   1    # adds H2 (stand-in for organic carbon) until pe = ${pe}`);
    PQ_MIN[m].forEach(p => L.push(`    ${p.padEnd(15)} 0  0    # may precipitate; none present at the start`));
  };
  const siList = PQ_MIN[m].concat(["Calcite"]).join("  ");
  if(riv){
    sol(1, "river water with the screening dissolved concentration", cScr);
    L.push(`SELECTED_OUTPUT 1`);
    L.push(`    -file     chemtrace_river.sel`);
    L.push(`    -pH true`);
    L.push(`    -pe true`);
    L.push(`    -totals   ${m}`);
    L.push(`    -si       ${siList}`);
    L.push(`END`);
    L.push(`# Particles: the website uses Kd ${pq(kdScr)} L/kg on ${pq(o.ssc)} mg/L suspended matter. To model it, add a SURFACE for the`);
    L.push(`# suspended Fe and Mn oxides and organic matter of your river (analyse them on filtered particles).`);
    return L.join("\n") + "\n";
  }
  L.push(`# ---- Question 1: batch equilibrium at the source (numbered 100 so the column below does not reuse it) ----`);
  sol(100, `background ${soil ? "soil water" : "groundwater"} (no added ${m})`, 0);
  surf(100, 100);
  L.push(`END`);
  L.push(``);
  L.push(`USE solution 100`);
  if(!noSurf) L.push(`USE surface 100`);
  phases(100);
  // As(V) is added as a sodium arsenate mix matched to the pH (pKa2 6.96), so the addition itself barely shifts the pH;
  // H3AsO4 would add up to 2 mol of acid per mol of As, which the CO2 pH control cannot neutralise at high loads
  const asV = m === "As" && c.form.sp !== "III", fHA = asV ? 1 / (1 + Math.pow(10, 6.96 - pH)) : 0;
  const crS = m === "Cr" ? (c.form.sp === "VI" ? "Na2CrO4" : "Cr(OH)3") : null;
  const salt = crS ? (crS === "Na2CrO4" ? "sodium chromate Na2CrO4" : "Cr(OH)3") : PQ_SALT[m] ? PQ_SALT[m] : !asV ? "H3AsO3" : "sodium arsenate (NaH2AsO4 and Na2HAsO4 in the ratio of their species at this pH)";
  L.push(`REACTION 100  total reactive ${m} per litre of pore water (screening estimate: dissolved + sorbed), added as ${salt}`);
  if(asV){ L.push(`    NaH2AsO4   ${pq(1 - fHA)}`); L.push(`    Na2HAsO4   ${pq(fHA)}`); }
  else L.push(`    ${crS || PQ_SALT[m] || "H3AsO3"}   1`);
  L.push(`    ${pq(tot)} moles in 1 steps`);
  L.push(`SELECTED_OUTPUT 1`);
  L.push(`    -file     chemtrace_batch.sel`);
  L.push(`    -reset    false`);
  L.push(`    -pH true`);
  L.push(`    -pe true`);
  L.push(`    -si       ${siList}`);
  L.push(`USER_PUNCH 1`);
  L.push(`    -headings dissolved_ug/L  sorbed_mg/kg  precipitated_mg/kg  Kd_L/kg`);
  L.push(`    10 w = TOT("water")`);
  L.push(`    20 d = TOT("${m}") * w`);
  L.push(`    30 s = SURF("${m}", "Hfo")`);
  L.push(`    40 p = ${pq(tot)} - d - s`);
  L.push(`    50 IF p < 0 THEN p = 0`);
  L.push(`    60 PUNCH d / w * ${mw} * 1e6`);
  L.push(`    70 PUNCH s * ${mw} * 1000 / ${pq(kgL)}`);
  L.push(`    80 PUNCH p * ${mw} * 1000 / ${pq(kgL)}`);
  L.push(`    90 IF d > 0 THEN PUNCH s / (d / w) / ${pq(kgL)} ELSE PUNCH 0`);
  L.push(`END`);
  L.push(``);
  // column: topsoil to water table, or source to receptor in the aquifer
  const N = 10;
  const len = soil ? Math.max(0.1, o.Lz) : Math.max(1, I.medium === "gw" ? I.wellDist : I.rivDist);
  const vYr = soil ? o.q / I.theta : o.qAq / I.ne;                  // pore-water velocity, m/yr
  const dtYr = len / N / Math.max(vYr, 1e-9);
  let shifts = Math.ceil(I.horizon / dtYr), capped = false;
  if(shifts > 1000){ shifts = 1000; capped = true; }
  const disp = soil ? Math.max(0.01, len * o.vz.fd) : xeDisp(len);
  const cIn = soil ? o.cw : o.cgw;
  L.push(`# ---- Question 2: 1D column, ${soil ? `topsoil to the water table (${pq(len)} m of subsoil)` : `source to ${I.medium === "gw" ? "the well or spring" : "the river"} (${pq(len)} m of aquifer)`} ----`);
  L.push(`# Pore-water velocity ${pq(vYr)} m/yr, so one cell (${pq(len / N)} m) per ${pq(dtYr)} years.`);
  if(capped) L.push(`# Fast flow: ${pq(I.horizon)} years would need ${Math.ceil(I.horizon / dtYr)} shifts. Capped at 1000 shifts = ${pq(1000 * dtYr)} years; raise -shifts`, `#   (slow) or use the MODFLOW 6 download for the plume and this column for the chemistry.`);
  if(!soil && I.aq !== "porous") L.push(`# WARNING: ${I.aq} aquifer. A porous-medium column misrepresents conduit flow; use tracer tests and a dual-porosity or conduit model.`);
  L.push(`SELECTED_OUTPUT 1`);
  L.push(`    -active   false`);
  sol(0, `inflow: ${soil ? "seepage water leaving the topsoil at the peak" : "groundwater at the source"}`, cIn);
  sol(`1-${N}`, `background water in the column (no added ${m})`, 0);
  surf(`1-${N}`, 1);
  phases(`1-${N}`);
  L.push(`END`);
  L.push(``);
  L.push(`SELECTED_OUTPUT 2`);
  L.push(`    -file     chemtrace_column.sel`);
  L.push(`    -reset    false`);
  L.push(`USER_PUNCH 2`);
  L.push(`    -headings years  cell  depth_m  dissolved_ug/L  sorbed_mg/kg`);
  L.push(`    10 PUNCH TOTAL_TIME / 31557600, CELL_NO, DIST`);
  L.push(`    20 PUNCH TOT("${m}") * ${mw} * 1e6`);
  L.push(`    30 PUNCH ${noSurf ? "0" : `SURF("${m}", "Hfo") * ${mw} * 1000 / ${pq(kgL)}`}`);
  L.push(`TRANSPORT`);
  L.push(`    -cells                 ${N}`);
  L.push(`    -lengths               ${pq(len / N)}`);
  L.push(`    -shifts                ${shifts}`);
  L.push(`    -time_step             ${pq(dtYr * YEAR_S)}    # seconds`);
  L.push(`    -flow_direction        forward`);
  L.push(`    -boundary_conditions   flux flux`);
  L.push(`    -dispersivities        ${pq(disp)}    # m, ${soil ? `ASSUMED ${pq(o.vz.fd * 100)}% of the path (Groundwater tab)` : "Xu & Eckstein (1995) at this distance"}`);
  L.push(`    -diffusion_coefficient 1e-9`);
  L.push(`    -punch_cells           1-${N}       # rows for every cell: the last cell is the breakthrough, all cells show the front`);
  L.push(`    -punch_frequency       ${Math.max(1, Math.ceil(shifts / 20))}`);
  L.push(`END`);
  L.push(`# Website screening estimate: ${soil ? `arrival at the water table ${fmtYr(o.tArr)} years` : `travel time ${fmtYr(I.medium === "gw" ? o.tW : len * (I.aq === "porous" ? 1 + LAD_RB * o.kdAq / I.ne : 1) / Math.max(vYr, 1e-9))} years`} (Kd ${pq(soil ? o.kdSub : o.kdAq)} L/kg).`);
  return L.join("\n") + "\n";
}

function hydrusSheet(){
  const c = exportCtx(), {m, I, o} = c;
  const prof = Math.max(o.d + 0.1, I.wt) * 100, top = o.d * 100;      // cm
  const qcm = o.q * 100 / 365.25;                                    // cm/d
  const cTop = isPulse(I) ? 0 : (o.J > 0 && o.q > 0 ? o.fr * o.J / o.q : 0);  // reactive input per infiltrating water, continuous release (mg/m²/yr ÷ m/yr = µg/L)
  const cIni = o.cwAdd;                                               // µg/L in topsoil water at the peak
  const R = [["Section", "HYDRUS-1D field", "Value", "Unit", "Source", "Note"]];
  const add = (s, f, v, u, src, n) => R.push([s, f, v, u, src, n || ""]);
  add("About", `${c.tag}: ${m} at ${c.site}`, c.date, "", "", "Starting values for HYDRUS-1D (PC-Progress). Not a result: replace every ASSUMED value with site data.");
  add("Main processes", "Water flow / Solute transport", "on / on", "", "", "Solute transport: General solute transport, equilibrium model");
  add("Geometry", "Depth of the soil profile", pq(prof), "cm", "Groundwater tab: depth to water table", I.wt * 100 < prof ? "Raised to the topsoil mixing depth" : "");
  const sb = Math.min(prof, Math.max(top, (num(I.soilBase) || 100))), disp = pq(Math.max(1, prof * o.vz.fd));
  add("Geometry", "Number of materials", "3", "", "", "1 = topsoil (mixing layer), 2 = subsoil, 3 = loose deposits above the water table");
  add("Geometry", "Material 1 from 0 to", pq(top), "cm", "Soil tab: topsoil mixing depth", "");
  add("Geometry", "Material 2 from / to", `${pq(top)} / ${pq(sb)}`, "cm", "Soil tab: depth of the soil", sb <= top ? "No subsoil above the water table" : "");
  add("Geometry", "Material 3 from / to", `${pq(sb)} / ${pq(prof)}`, "cm", "Groundwater tab: depth to water table", sb >= prof ? "No deposits above the water table" : "");
  add("Time", "Time units / Final time", `days / ${pq(I.horizon * 365.25)}`, "d", "Release tab: assessment horizon", `${pq(I.horizon)} years`);
  add("Water flow", "Hydraulic model", "van Genuchten-Mualem, no hysteresis", "", "", "");
  ["1 topsoil", "2 subsoil"].forEach(mat => {
    add(`Water flow, material ${mat}`, "Qr / Qs / Alpha / n / Ks / l", "0.078 / 0.43 / 0.036 / 1.56 / 24.96 / 0.5", "- / - / 1/cm / - / cm/d / -", "ASSUMED: HYDRUS catalogue, loam (Carsel & Parrish 1988)", "Use Rosetta with your texture and bulk density");
  });
  add("Water flow, material 3 deposits", "Qr / Qs / Alpha / n / Ks / l", "0.045 / 0.43 / 0.145 / 2.68 / 712.8 / 0.5", "- / - / 1/cm / - / cm/d / -", "ASSUMED: HYDRUS catalogue, sand (Carsel & Parrish 1988)", "Gravel drains faster still; use site grain sizes");
  add("Water flow BC", "Upper boundary", "Atmospheric BC with daily data (best) or constant flux", "", "", "MeteoSwiss station data for precipitation and evapotranspiration");
  add("Water flow BC", "Constant flux (if used)", pq(-qcm), "cm/d", "Site tab: precipitation × infiltration share", "Negative = into the soil; mean net infiltration " + pq(o.q * 1000) + " mm/yr");
  add("Water flow BC", "Lower boundary", I.wt <= 3 ? "Constant pressure head 0 cm (water table)" : "Free drainage", "", "Groundwater tab", "");
  add("Water flow IC", "Initial condition", "Pressure head -100 cm, or run water flow alone first and use its end state", "cm", "ASSUMED", "");
  add("Solute transport", "Mass units / Number of solutes", "ug / 1", "", "", "With length in cm, 1 ug/cm3 = 1000 ug/L");
  add("Solute transport", "Time weighting / Space weighting", "Crank-Nicholson / Galerkin FE", "", "HYDRUS defaults", "Keep the Peclet and Courant numbers below 2 and 1");
  add("Solute parameters, material 1", "Bulk.d. / Disp. / Frac / ThImob", `${pq(I.rhob)} / ${disp} / 1 / 0`, "g/cm3 / cm / - / -", `Soil tab; dispersivity ${pq(o.vz.fd * 100)}% of the profile (Groundwater tab)`, "");
  add("Solute parameters, material 2", "Bulk.d. / Disp. / Frac / ThImob", `${pq(I.rhob)} / ${disp} / 1 / 0`, "g/cm3 / cm / - / -", "ASSUMED same bulk density as the topsoil", "Measure subsoil bulk density");
  add("Solute parameters, material 3", "Bulk.d. / Disp. / Frac / ThImob", `${texOf(I).rho} / ${disp} / 1 / 0`, "g/cm3 / cm / - / -", TEX[I.depTex] ? `Texture on the Groundwater tab: ${TEX[I.depTex].label.toLowerCase()}` : "ASSUMED: sand and gravel", "");
  add("Solute parameters", "Diffus. W / Diffus. G", "0.8 / 0", "cm2/d", "Free-water diffusion of metal ions", "");
  add("Reaction, material 1", "Kd / Nu / Beta", `${pq(o.Kd)} / 0 / 1`, "cm3/g / - / -", num(I.kdSoil) ? "Your measured Kd" : "Website estimate (Soil tab)", "Linear sorption; 1 L/kg = 1 cm3/g. Better: fit Freundlich (Beta) to a batch test");
  add("Reaction, material 2", "Kd / Nu / Beta", `${pq(o.kdSub)} / 0 / 1`, "cm3/g / - / -", num(I.kdSubM) ? "Your measured subsoil Kd" : `Website estimate: subsoil at pH ${pq(o.pHsub)} and ${pq(o.ocSub)}% organic carbon`, "");
  add("Reaction, material 3", "Kd / Nu / Beta", `${pq(o.kdDep)} / 0 / 1`, "cm3/g / - / -", num(I.kdAq) ? "Your measured aquifer Kd" : `Website estimate: aquifer material, oxic, pH ${pq(I.gwpH)}`, "");
  if(o.fr < 1) add("Reaction", "Non-reactive share", pq((1 - o.fr) * 100), "%", "Release tab: reactive share", "HYDRUS treats all metal as reactive: enter only the reactive part below");
  add("Solute BC", "Upper boundary", isPulse(I) ? "Concentration flux BC, cTop = 0" : "Concentration flux BC", "", "", "");
  add("Solute BC", "cTop (continuous release)", isPulse(I) ? "0" : `${pq(cTop / 1000)}`, "ug/cm3", "Release tab: deposition or load ÷ infiltration", isPulse(I) ? "Pulse release: the metal starts in the topsoil (initial condition)" : `= ${pq(cTop)} ug/L for ${pq(Math.min(I.duration, I.horizon) * 365.25)} days, then 0; reactive share only`);
  add("Solute BC", "Lower boundary", "Zero concentration gradient", "", "", "");
  add("Solute IC", "Liquid concentration in material 1", isPulse(I) ? pq(cIni / 1000) : "0", "ug/cm3", isPulse(I) ? "Website: topsoil seepage water after the release" : "", isPulse(I) ? `= ${pq(cIni)} ug/L; HYDRUS adds the sorbed part with Kd` : "Add background if you model it");
  add("Observation", "Observation node", pq(prof), "cm", "", "At the water table: compare its breakthrough with the website");
  add("Compare", "Website: arrival at the water table", fmtYr(o.tArr), "years", "Screening, slow matrix flow", "");
  add("Compare", "Website: seepage water at the peak", pq(o.cw), "ug/L", "Screening", "Includes the reactive background");
  add("Compare", "Website: added metal at the water table, highest", pq(o.vz.cwt), "ug/L", "Screening, advection–dispersion through the subsoil and deposits", isFinite(o.vz.tPk) ? `after about ${fmtYr(o.vz.tPk)} years` : "");
  add("Compare", "Website: topsoil half-life", fmtYr(o.half), "years", "Screening", "Leaching, erosion and other losses");
  add("Not in HYDRUS-1D standard", "Erosion, runoff, preferential flow", "", "", "", "Use the dual-permeability option for macropores; erosion is a separate model");
  return R.map(r => r.map(v => { const s = String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }).join(",")).join("\r\n") + "\r\n";
}

function modflowScript(){
  const c = exportCtx(), {m, I, o, soil} = c, gw = I.medium === "gw";
  const Kd = o.kdAq, R = I.aq === "porous" ? 1 + LAD_RB * Kd / I.ne : 1;
  const dist = gw ? Math.max(10, I.wellDist) : Math.max(10, I.rivDist);
  const loadKgYr = gw ? I.amount : o.leachKg;
  const srcW = gw ? I.gwWidth : Math.sqrt(o.A), srcL = gw ? 0 : Math.sqrt(o.A);
  const lim = (I.drink === "yes" ? LIM.tbdv : LIM.altl1)[m];
  const P = [];
  P.push(`"""${c.tag}: MODFLOW 6 groundwater flow and transport (GWT) starting model.`);
  P.push(``);
  P.push(`${m} at ${c.site}. Generated ${c.date} from the screening inputs.`);
  P.push(`A starting point for a specialist, not a result. Replace every value marked ASSUMED.`);
  P.push(``);
  P.push(`What it builds: an aquifer block aligned with the groundwater flow (x points downgradient),`);
  P.push(`steady flow between two fixed-head boundaries that give your hydraulic gradient, and transient`);
  P.push(`transport of ${m} with linear sorption from the source cells for the assessment horizon.`);
  P.push(`It prints the concentration at the receptor ${pq(dist)} m downgradient and writes chemtrace_receptor.csv`);
  P.push(`(and chemtrace_plume.png if matplotlib is installed).`);
  P.push(``);
  P.push(`Needs Python 3, flopy (pip install flopy) and the mf6 program from`);
  P.push(`https://github.com/MODFLOW-ORG/modflow6/releases (or: get-modflow :flopy). Set MF6_EXE if mf6 is not on the PATH.`);
  P.push(`Run: python chemtrace_modflow6.py`);
  P.push(``);
  P.push(`Real sites need more: the measured water-table map, rivers as boundaries, pumping wells, recharge,`);
  P.push(`heterogeneous K and, for karst or fractured rock, a conduit or dual-porosity model instead of this one.`);
  P.push(`"""`);
  P.push(`import os`);
  P.push(`import numpy as np`);
  P.push(`import flopy`);
  P.push(``);
  P.push(`# ---- inputs from the website (m, days, kg) ----`);
  P.push(`K = ${pq(I.K * 86400)}            # hydraulic conductivity, m/d (Groundwater tab: ${pq(I.K)} m/s)`);
  P.push(`GRADIENT = ${pq(I.grad)}         # hydraulic gradient`);
  P.push(`THICK = ${pq(I.thick)}             # saturated aquifer thickness, m`);
  P.push(`POROSITY = ${pq(I.ne)}          # effective porosity`);
  P.push(`KD = ${pq(Kd)}                # L/kg, aquifer Kd (${num(I.kdAq) ? "your value" : "website estimate"})${I.aq !== "porous" ? "; the website uses no retardation in " + I.aq + " rock" : ""}`);
  P.push(`BULK_DENSITY = 1800.0        # kg/m3, ASSUMED as in the website`);
  P.push(`LOAD = ${pq(loadKgYr)}              # kg/yr of ${m} entering the aquifer (${gw ? "Release tab" : "website leaching flux at the peak topsoil concentration"})`);
  P.push(`SRC_WIDTH = ${pq(srcW)}         # m across the flow`);
  P.push(`SRC_LENGTH = ${pq(srcL)}        # m along the flow (0 = one cell)`);
  P.push(`YEARS = ${pq(I.horizon)}             # assessment horizon`);
  P.push(`DIST = ${pq(dist)}              # m to the ${gw ? "well or spring" : "river or lake"}`);
  P.push(`BACKGROUND = ${pq(I.bgGw[m])}        # ug/L in groundwater`);
  P.push(`LIMIT = ${pq(lim)}             # ug/L, ${I.drink === "yes" ? "drinking-water limit (TBDV)" : "AltlV Annex 1 concentration value"}`);
  P.push(`NLAY = 3                     # ASSUMED layering; the source enters the top layer`);
  if(soil) P.push(`DELAY = ${pq(isFinite(o.tArr) ? o.tArr : 1e9)}            # years before the seepage reaches the water table (website estimate); the load starts then`);
  else P.push(`DELAY = 0.0`);
  P.push(``);
  P.push(`# ---- website screening values, for comparison ----`);
  P.push(gw ? `# concentration mixed over the plume section: ${pq(o.cgw)} ug/L; travel time to the receptor: ${fmtYr(o.tW)} years (retardation ${pq(R)})` :
    `# groundwater under the source (DAF ${pq(o.D.daf)}): ${pq(o.cgw)} ug/L; retardation in the aquifer ${pq(R)}`);
  P.push(``);
  P.push(`# ---- grid: x downgradient, y across ----`);
  P.push(`LX = max(1.5 * DIST, DIST + 200.0)`);
  P.push(`X0 = -max(50.0, SRC_LENGTH)        # model starts upgradient of the source`);
  P.push(`LY = max(200.0, 6.0 * SRC_WIDTH, 0.4 * LX)`);
  P.push(`DX = float(np.clip(round((LX - X0) / 120.0), 2, 25))`);
  P.push(`NCOL = int(np.ceil((LX - X0) / DX))`);
  P.push(`NROW = int(np.ceil(LY / DX)) | 1           # odd, so a row runs along the centre line`);
  P.push(`xc = X0 + (np.arange(NCOL) + 0.5) * DX`);
  P.push(`yc = (np.arange(NROW) - NROW // 2) * DX`);
  P.push(`v = K * GRADIENT / POROSITY                 # pore-water velocity, m/d`);
  P.push(`R = ${I.aq === "porous" ? "1.0 + BULK_DENSITY * KD / 1000.0 / POROSITY" : "1.0                                    # website: no retardation in " + I.aq + " rock"}`);
  P.push(`NSTP = int(np.clip(np.ceil(v / R * YEARS * 365.25 / DX), 50, 400))   # implicit scheme: more steps sharpen the front`);
  P.push(`if DELAY >= YEARS:`);
  P.push(`    print(f"Note: the website expects slow seepage to reach the water table only after {DELAY:.3g} years, beyond the horizon.")`);
  P.push(`    print("This run starts the load at once, to show the plume once it has arrived (or what fast paths would do).")`);
  P.push(`    DELAY = 0.0`);
  P.push(`# two periods when the load starts late: nothing until the seepage arrives, then the load`);
  P.push(`periods = [(YEARS * 365.25, NSTP, 1.0)] if DELAY <= 0 else [(DELAY * 365.25, max(5, NSTP // 10), 1.0), ((YEARS - DELAY) * 365.25, NSTP, 1.0)]`);
  P.push(``);
  P.push(`ws = "chemtrace_mf6"`);
  P.push(`exe = os.environ.get("MF6_EXE", "mf6")`);
  P.push(`sim = flopy.mf6.MFSimulation(sim_name="smp", sim_ws=ws, exe_name=exe)`);
  P.push(`flopy.mf6.ModflowTdis(sim, time_units="days", nper=len(periods), perioddata=periods)`);
  P.push(``);
  P.push(`# flow`);
  P.push(`gwf = flopy.mf6.ModflowGwf(sim, modelname="flow", save_flows=True)`);
  P.push(`ims_flow = flopy.mf6.ModflowIms(sim, filename="flow.ims", complexity="SIMPLE", inner_dvclose=1e-8, outer_dvclose=1e-8)`);
  P.push(`dz = THICK / NLAY`);
  P.push(`botm = [THICK - dz * (k + 1) for k in range(NLAY)]`);
  P.push(`flopy.mf6.ModflowGwfdis(gwf, nlay=NLAY, nrow=NROW, ncol=NCOL, delr=DX, delc=DX, top=THICK, botm=botm)`);
  P.push(`flopy.mf6.ModflowGwfnpf(gwf, icelltype=0, k=K, k33=K / 10.0, save_specific_discharge=True)   # k33 ASSUMED K/10`);
  P.push(`h0 = THICK + GRADIENT * (LX - X0)`);
  P.push(`flopy.mf6.ModflowGwfic(gwf, strt=h0)`);
  P.push(`chd = [[(k, i, 0), h0] for k in range(NLAY) for i in range(NROW)] + [[(k, i, NCOL - 1), THICK] for k in range(NLAY) for i in range(NROW)]`);
  P.push(`flopy.mf6.ModflowGwfchd(gwf, stress_period_data=chd)`);
  P.push(`flopy.mf6.ModflowGwfoc(gwf, budget_filerecord="flow.cbc", head_filerecord="flow.hds", saverecord=[("HEAD", "LAST"), ("BUDGET", "LAST")])`);
  P.push(``);
  P.push(`# transport (concentration in kg/m3; x 1e6 gives ug/L)`);
  P.push(`gwt = flopy.mf6.ModflowGwt(sim, modelname="trans")`);
  P.push(`ims_trans = flopy.mf6.ModflowIms(sim, filename="trans.ims", linear_acceleration="BICGSTAB", inner_dvclose=1e-10, outer_dvclose=1e-10)`);
  P.push(`sim.register_ims_package(ims_flow, ["flow"])`);
  P.push(`sim.register_ims_package(ims_trans, ["trans"])`);
  P.push(`flopy.mf6.ModflowGwtdis(gwt, nlay=NLAY, nrow=NROW, ncol=NCOL, delr=DX, delc=DX, top=THICK, botm=botm)`);
  P.push(`flopy.mf6.ModflowGwtic(gwt, strt=0.0)`);
  P.push(`flopy.mf6.ModflowGwtadv(gwt, scheme="TVD")`);
  P.push(`alh = 0.83 * np.log10(max(DIST, 10.0)) ** 2.414   # Xu & Eckstein (1995) at the receptor distance`);
  P.push(`flopy.mf6.ModflowGwtdsp(gwt, alh=alh, ath1=alh / 10.0, atv=alh / 100.0, diffc=0.0)`);
  P.push(`flopy.mf6.ModflowGwtmst(gwt, porosity=POROSITY, sorption=${I.aq === "porous" ? '"linear"' : "None"}, bulk_density=BULK_DENSITY, distcoef=KD / 1000.0)   # distcoef in m3/kg`);
  P.push(`src_cells = [(0, i, j) for i in range(NROW) for j in range(NCOL)`);
  P.push(`             if abs(yc[i]) <= max(SRC_WIDTH / 2.0, DX / 2.0) and -max(SRC_LENGTH, DX) / 2.0 <= xc[j] - SRC_LENGTH / 2.0 <= max(SRC_LENGTH, DX) / 2.0]`);
  P.push(`rate = LOAD / 365.25 / len(src_cells)          # kg/d per cell`);
  P.push(`flopy.mf6.ModflowGwtsrc(gwt, stress_period_data={len(periods) - 1: [[c, rate] for c in src_cells]})`);
  P.push(`flopy.mf6.ModflowGwtssm(gwt)   # inflow across the fixed-head boundaries carries no ${m}`);
  P.push(`flopy.mf6.ModflowGwtoc(gwt, concentration_filerecord="trans.ucn", saverecord=[("CONCENTRATION", "ALL")])`);
  P.push(`flopy.mf6.ModflowGwfgwt(sim, exgtype="GWF6-GWT6", exgmnamea="flow", exgmnameb="trans")`);
  P.push(``);
  P.push(`sim.write_simulation(silent=True)`);
  P.push(`ok, _ = sim.run_simulation(silent=True)`);
  P.push(`if not ok:`);
  P.push(`    raise SystemExit("MODFLOW 6 did not finish: see the listing files in " + ws)`);
  P.push(``);
  P.push(`# ---- results ----`);
  P.push(`ucn = gwt.output.concentration()`);
  P.push(`times = np.array(ucn.get_times())`);
  P.push(`jr = int(np.argmin(np.abs(xc - DIST)))`);
  P.push(`ir = NROW // 2`);
  P.push(`rec = np.array([ucn.get_data(totim=t)[0, ir, jr] for t in times]) * 1e6 + BACKGROUND`);
  P.push(`np.savetxt(os.path.join(ws, "chemtrace_receptor.csv"), np.c_[times / 365.25, rec], delimiter=",", header="years,${m}_ug_per_L_top_layer", comments="")`);
  P.push(`print(f"${m} at {DIST:.0f} m downgradient, top layer: {rec[-1]:.3g} ug/L after {YEARS:g} years (limit {LIMIT:g} ug/L)")`);
  P.push(`above = times[rec > LIMIT]`);
  P.push(`print("Above the limit from year", round(above[0] / 365.25, 1)) if above.size else print("Below the limit at the receptor over the horizon")`);
  P.push(`last = ucn.get_data(totim=times[-1])[0] * 1e6 + BACKGROUND`);
  P.push(`print(f"Area above the limit in the top layer: {(last > LIMIT).sum() * DX * DX:.0f} m2")`);
  P.push(`try:`);
  P.push(`    import matplotlib`);
  P.push(`    matplotlib.use("Agg")`);
  P.push(`    import matplotlib.pyplot as plt`);
  P.push(`    fig, ax = plt.subplots(figsize=(8, 4))`);
  P.push(`    cs = ax.contourf(xc, yc, np.log10(np.maximum(last, 1e-6)), levels=20, cmap="viridis")`);
  P.push(`    ax.contour(xc, yc, last, levels=[LIMIT], colors="red")`);
  P.push(`    ax.plot([DIST], [0], "k^")`);
  P.push(`    ax.set_xlabel("m downgradient"); ax.set_ylabel("m across")`);
  P.push(`    ax.set_title(f"${m}, top layer, year {YEARS:g}: log10 ug/L; red = limit")`);
  P.push(`    fig.colorbar(cs, ax=ax)`);
  P.push(`    fig.savefig(os.path.join(ws, "chemtrace_plume.png"), dpi=150, bbox_inches="tight")`);
  P.push(`except ImportError:`);
  P.push(`    pass`);
  return P.join("\n") + "\n";
}

function resultsJson(){
  const r = SMP.run(S.metal, clone(INP));
  return JSON.stringify(Object.assign({app:"chemtrace", appVersion:APP_VERSION, generated:new Date().toISOString(), metal:S.metal}, r), null, 2) + "\n";
}
const EXPORTS = {
  phreeqc:{file:m => `chemtrace_${m}_phreeqc.pqi`, type:"text/plain", make:phreeqcInput},
  hydrus:{file:m => `chemtrace_${m}_hydrus1d.csv`, type:"text/csv", make:hydrusSheet},
  modflow:{file:m => `chemtrace_${m}_modflow6.py`, type:"text/x-python", make:modflowScript},
  json:{file:m => `chemtrace_${m}_run.json`, type:"application/json", make:resultsJson}
};
function downloadText(name, text, type){
  const b = new Blob([text], {type:(type || "text/plain") + ";charset=utf-8"}), a = document.createElement("a");
  a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function renderFurther(){
  const box = $("#further"); if(!box || !INP) return;
  const ok = exportOK(INP);
  box.querySelectorAll("button[data-x]").forEach(b => {
    const k = b.dataset.x; b.disabled = !ok[k];
    const n = box.querySelector(`[data-xn="${k}"]`);
    if(n) n.textContent = ok[k] ? EXPORTS[k].file(S.metal) : (k === "hydrus" ? "For soil and air releases (there is no soil path here)." : "For releases that reach groundwater.");
  });
  const w = [];
  if(!riverLike(INP) && INP.aq !== "porous") w.push(`This is a ${INP.aq === "karst" ? "karst" : "fractured-rock"} aquifer: porous-medium codes misrepresent fast conduit flow. Use tracer tests and a conduit or dual-porosity model for the groundwater part.`);
  if(riverLike(INP)) w.push("River release: the PHREEQC file covers speciation of the river water. For lake and river mass balances, a box model such as AQUASIM (Eawag) is the next step.");
  $("#furtherNote").textContent = w.join(" ");
  $("#furtherNote").hidden = !w.length;
}

/* ================= STEPS AND HELP (0.22.0) =================
   The page is a sequence of seven steps. Each step and each input tab has a "?" box that says what its parts do
   and how the numbers are calculated, with links to the manual. */
const STEPS = [
  {id:"site", n:1, label:"Site"},
  {id:"inputs", n:2, label:"Inputs"},
  {id:"results", n:3, label:"Results"},
  {id:"act", n:4, label:"Act"},
  {id:"time", n:5, label:"Over time & map"},
  {id:"compare", n:6, label:"Compare sites"},
  {id:"export", n:7, label:"Export & reference"}
];
const M = (a, t) => `<a href="manual.html#${a}" target="_blank" rel="noopener">${t}</a>`;
const STEP_HELP = {
  site:`<p><b>What this step does.</b> Sets where the release happens. Everything that depends on the place (rain, soil, aquifer, background values) is filled from Swiss national data or a preset.</p>
<ul>
<li><b>Metal</b> (top of the page): the contaminant for every step. Changing it keeps your site and release.</li>
<li><b>Swiss site preset</b>: four typical settings (Swiss Plateau, Visp, Jura karst, Ticino). <i>Apply preset</i> overwrites the site values; <i>Load example</i> also sets a typical release for this metal.</li>
<li><b>Map</b>: click a point or enter LV95 coordinates. The panel lists climate, soil pH, organic carbon, clay, aquifer type, land use and background metal from a 1 km grid (MeteoSwiss, KOBO soil maps, geochemical soil atlas, hydrogeological map, BFS). <i>Fill inputs from this site</i> copies them into step 2.</li>
</ul>
<p>More: ${M("map", "Pick a site from the map")} · ${M("advanced", "Advanced inputs")}</p>`,
  inputs:`<p><b>What this step does.</b> Describes the release and the site. Results recalculate as you type; <i>Calculate</i> opens them.</p>
<ul>
<li><b>Tabs</b>: Release, Site &amp; climate, Air &amp; surface, Soil, Groundwater, River &amp; lake, Budget &amp; floods, Redox, Microbes, Water analysis, Exposure, Import data. Each tab has its own <b>?</b>.</li>
<li><b>Conditions from your inputs</b>: the redox and pH class the model derives (shown above the tabs).</li>
<li><b>Copy / paste inputs</b>: the whole scenario as text, to save or share it.</li>
<li>Grey placeholders show the default the model uses when a field is left empty.</li>
</ul>
<p>More: ${M("advanced", "Entering a scenario")} · <a href="assumptions.html" target="_blank" rel="noopener">every default, its source and why it was chosen</a></p>`,
  results:`<p><b>What this step shows.</b> The screening estimate for every place the metal can reach, compared with Swiss values.</p>
<ul>
<li><b>Result cards</b>: best estimate, label (red above a Swiss value, orange to check, green below, grey for information), the 90% range from 400 Monte Carlo runs and how the number was calculated.</li>
<li><b>Soil profile to the water table</b>: topsoil, subsoil, loose deposits and aquifer with pH, organic carbon, Kd, water content and travel time, and the concentration leaving the topsoil, reaching the water table and in groundwater.</li>
<li><b>Soil microbes</b>: what each microbial process changes here, with and without it.</li>
<li><b>Landscape</b>: badges on the places that are affected; hover for details. <i>River flow</i> switches base flow, snowmelt (Q ×2, sediment ×3) and storm (Q ×5, sediment ×10).</li>
<li><b>What drives the uncertainty</b>: rank correlation and Morris screening of the inputs.</li>
</ul>
<p><b>Main equations.</b> Topsoil: dS/dt = J − k·S with k = k<sub>leach</sub> + k<sub>erosion</sub> + k<sub>other</sub>, k<sub>leach</sub> = f<sub>r</sub>·q/(d·(θ + ρ<sub>b</sub>·Kd)). Seepage C<sub>w</sub> = f<sub>r</sub>·C<sub>s</sub>/(Kd + θ/ρ<sub>b</sub>). Unsaturated zone: 1D advection–dispersion with travel time t<sub>i</sub> = L<sub>i</sub>·(θ<sub>i</sub> + ρ<sub>i</sub>·Kd<sub>i</sub>)/q per layer. Groundwater C<sub>gw</sub> = C<sub>bg</sub> + C<sub>wt</sub>/DAF (US EPA dilution factor). River: load/Q × dissolved share 1/(1 + Kd<sub>ss</sub>·SSC). The full list is under <i>Screening equations and assumptions</i> at the end of this step.</p>
<p>More: ${M("results", "Reading the results")} · ${M("unsat", "From topsoil to groundwater")} · ${M("microbes", "Soil microbes")} · ${M("drivers", "What drives the uncertainty")}</p>`,
  act:`<p><b>What this step does.</b> Turns the results into a first plan: what to do first, what to measure and how much release is acceptable.</p>
<ul>
<li><b>Where to act first</b>: each link from the source to someone or something exposed is rated Act now, Measure first, Monitor or Record only, from its consequence, time to impact, the share of runs above the Swiss value, your measured values and a stress test. You can override a rating with a reason.</li>
<li><b>What to measure next</b>: measurements in order of priority, with where, how and when; the inputs that drive the uncertainty come first. Groundwater wells and sampling frequency, the number of soundings and analyses for the area, and the sample mass follow the rules taught in the course Environmental Geotechnics (ETH).</li>
<li><b>Remedial targets</b>: the model run backwards. For seepage (AltlV), groundwater (drinking-water limit) and river (GSchV) it finds the release and topsoil content that just meet the value, as a best estimate and as met in 90% of runs.</li>
</ul>
<p>Not a legal classification: under the AltlV the canton decides. More: ${M("priority", "Screening priority")} · ${M("measure", "What to measure next")} · ${M("remedial", "Remedial targets")}</p>`,
  time:`<p><b>What this step shows.</b> How the situation develops.</p>
<ul>
<li><b>Over time</b>: a monthly run with real or average weather for a release in the past that stopped now, one that continues and one that starts now; snow, recharge by temperature and rain-driven erosion. Groundwater follows the seepage through the subsoil and deposits.</li>
<li><b>Remediation options</b>: the same monthly run with a cap, liming, excavation, a reactive barrier or immobilisation from a year you choose, and a table that compares all five with their default settings and says how well each fits the site (course Environmental Geotechnics, FOEN 2014 criteria). A cap cuts the seepage, so the travel through the unsaturated zone advances with the cumulative seepage.</li>
<li><b>Spread map</b>: where topsoil and groundwater are above the chosen standard, year by year. Groundwater: Domenico (1987) plume with dispersivity from Xu &amp; Eckstein (1995); runoff follows the steepest descent on swisstopo terrain.</li>
<li><b>Where to sample, and where the source is</b> (releases to air): the first sampling points on the map; your results update the zones and give the next points; with four results or more, a search for the most likely source and release.</li>
<li><b>Mass budget</b>: where the released kilograms are after 1–100 years (topsoil, downslope, subsoil, groundwater, river, lake, air), with optional floods. The rows add up to the released mass.</li>
<li><b>Forms by phase</b>: which chemical forms the metal takes in five scenarios.</li>
</ul>
<p>More: ${M("overtime", "Over time")} · ${M("remed", "Remediation options")} · ${M("spreadmap", "The spread map")} · ${M("sampling", "Sampling plan and source search")} · ${M("budget", "The mass budget")} · ${M("forms", "Forms by phase")}</p>`,
  compare:`<p><b>What this step does.</b> Ranks many sites so you know which one to check first, what to check there and why.</p>
<ul>
<li><b>Add the open scenario</b> to the list, then change the site, metal or release and add the next one.</li>
<li><b>Import a table</b> of up to 25 sites (CSV; download the template). Columns include metal, release, amount, area, soil pH, depth to groundwater, soil depth, subsoil pH and measured values.</li>
<li>Every site is recalculated with the current model and ranked by its most urgent link, then consequence, time to impact and ratio to the Swiss value. The table and CSV give the reason and the first two checks on site.</li>
</ul>
<p>More: ${M("compare", "Priority list for many sites")}</p>`,
  export:`<p><b>What this step offers.</b> The way out to specialised models, and the reference tables behind the platform.</p>
<ul>
<li><b>PHREEQC</b> input (speciation, solubility, a 1D column), <b>HYDRUS-1D</b> sheet (three materials: topsoil, subsoil, deposits), <b>MODFLOW 6</b> script (plume in plan view) and the whole run as <b>JSON</b>.</li>
<li><b>Copy report</b>: a text summary of the run for notes or e-mail.</li>
<li><b>Reference</b>: inputs a professional run needs, Swiss reference values, Swiss datasets and the sources.</li>
</ul>
<p>More: ${M("further", "Take it further")} · <a href="validation.html" target="_blank" rel="noopener">Validation</a> · <a href="assumptions.html" target="_blank" rel="noopener">Assumptions</a></p>`
};
const TAB_HELP = {
  rel:`<b>Release.</b> Where the metal enters (soil, air, road, groundwater, river, urban runoff, glacier melt, excavated rock reused as fill, or drainage from rock glaciers), its chemical form, pattern (continuous or a single event), amount, duration, area and the assessment horizon. Excavated rock: the acid–base balance NNP = NP − AP from carbonate and sulfide sulfur sets the pH, and oxidising sulfides release the metal. Rock glaciers: catchment area × metal export per km². Waste: the waste body is the source layer; its pH follows the buffer capacity (lime, pH 12.4, for decades; carbonate, pH 8, for centuries; then acidic), a liner lets only its leakage through for 50 years, and an eluate test sets Kd. Topsoil input J = amount/area. ${M("waste", "Manual: waste")} · <a href="assumptions.html#src23" target="_blank" rel="noopener">why these values</a> · <a href="assumptions.html#geo24" target="_blank" rel="noopener">waste values</a>`,
  site:`<b>Site &amp; climate.</b> Precipitation × infiltration share = net recharge q, which drives leaching (k<sub>leach</sub> ∝ q) and the travel time to groundwater (t ∝ 1/q). Elevation sets snow; PM10 and PM2.5 give the air background. Filled from the map in step 1. ${M("map", "Manual")}`,
  air:`<b>Air &amp; surface.</b> For air and road releases: release height, wind, particle sizes, forest and sealed shares, snow and re-emission. Deposition follows a long-term Gaussian plume with dry deposition v<sub>d</sub> and washout W·P per size class; what lands in the footprint enters the topsoil. ${M("airsurf", "Manual")}`,
  soil:`<b>Soil.</b> pH, organic carbon and iron oxides set the topsoil Kd (Pb: log Kd = 1.99 + 0.42·pH; Cd, Cu, Zn, Ni: Sauvé et al. 2000; Hg: Koc × f<sub>oc</sub>; As: iron oxides and pH). The topsoil mixing depth sets the topsoil concentration. Below it: the depth of the soil and the subsoil pH, organic carbon or measured Kd, which set how long seepage takes through the subsoil. Above pH 8.5 (cement, ash, over-limed soil) the cation Kd is held at its pH 8.5 value and lowered for the hydroxo complexes; chloride complexes lower it too (enter chloride for salted roads or leachate). Erosion moves topsoil to the river. ${M("unsat", "From topsoil to groundwater")} · ${M("alkaline", "High pH and chloride")}`,
  gw:`<b>Groundwater.</b> Depth to the water table, aquifer type, conductivity K and gradient i (groundwater flow K·i), thickness, porosity, redox and background. The loose deposits between the soil and the water table take their Kd from the aquifer inputs and their texture (gravel to clay: water content, density, diffusion, sorption); an optional clay layer holds metal strongly. Dispersivity (10% of the depth) plus pore diffusion (D<sub>p</sub> = G·D<sub>0</sub>) spread the travel times. Aquifer texture fills K and the effective porosity from the course table. Colloids: strongly bound metal rides on mobile soil colloids, unretarded; the share e<sup>−k·L</sup> reaches the water table. Dilution: DAF = 1 + K·i·d<sub>m</sub>/(q·L). ${M("unsat", "Manual")} · <a href="assumptions.html#gw" target="_blank" rel="noopener">why these values</a>`,
  sw:`<b>River &amp; lake.</b> Discharge Q and suspended sediment SSC give the dissolved share 1/(1 + Kd<sub>ss</sub>·SSC); lake residence time, trapping efficiency, oxygen and trophic state set settling and, for mercury, methylation and Hg⁰ escape. ${M("lakes", "Manual")}`,
  bud:`<b>Budget &amp; floods.</b> Time span and flood scenario for the mass budget, the fast-path share of seepage (cracks, root channels, colloids; arrives within the month and skips the soil layers), distance to the river, flood parameters and the lake: water residence time, particle trapping, mean depth, suspended matter and settling velocity. Settling particles scavenge dissolved metal: 1/τ<sub>element</sub> = 1/τ<sub>water</sub> + f<sub>p</sub>·v<sub>s</sub>/z. ${M("budget", "Manual")} · <a href="assumptions.html#sw" target="_blank" rel="noopener">why these values</a>`,
  redox:`<b>Redox (optional).</b> The redox ladder works out the predominant electron acceptor (O₂, nitrate, Mn(IV), Fe(III), sulfate, methanogenesis) below the source from the oxygen, nitrate, sulfate and organic carbon you enter, and sets the soil water regime and aquifer redox. It is an electron balance, not a species calculation. ${M("lakes", "Manual")}`,
  mic:`<b>Microbes.</b> Switches microbial processes in the topsoil and subsoil on or off. On adds: Cr(VI) bioreduction (first-order, 0.011–0.11 per day without oxygen, scaled by water regime, organic carbon and temperature, halving per 10 °C colder); methylmercury (0.5–3% of soil Hg) and volatile methyl arsines; a sulfide budget in permanently waterlogged soil, where the reducible sulfate is shared in order Hg, Cu, Cd, Pb, Zn, Ni and at most 90% of a metal is held (Kd ÷ (1 − f<sub>S</sub>)); and extra dissolved organic carbon from decomposition, which divides the Kd by 1 + f<sub>DOC</sub>·DOC<sub>extra</sub>/15 mg/L. Periodically waterlogged soil gets no net sulfide retention. ${M("microbes", "Soil microbes")} · <a href="assumptions.html#mic" target="_blank" rel="noopener">why these values</a>`,
  water:`<b>Water analysis (optional).</b> Measured major ions, alkalinity, Fe²⁺, Mn²⁺, sulfide, temperature and Eh replace the assumed water in the PHREEQC file, which a speciation calculation needs. ${M("further", "Manual")}`,
  exp:`<b>Exposure.</b> Land use decides which Swiss soil values apply; drinking use decides whether groundwater is compared with the drinking-water limit (TBDV) or the AltlV value. Child soil ingestion: dose = C<sub>soil</sub> × intake × bioavailability / body weight. ${M("results", "Manual")}`,
  imp:`<b>Import data.</b> Reads FOEN hydrology, NAQUA/NADUF/NAWA, laboratory tables, NABEL and MeteoSwiss files in the browser: discharge, Q347, precipitation, groundwater levels, water temperature and measured metal values, which then feed the priority rating and the measurement plan. ${M("import", "Manual")}`
};
function stepIndex(id){ return Math.max(0, STEPS.findIndex(s => s.id === id)); }
function showStep(id, opt){
  opt = opt || {};
  const i = stepIndex(id), prev = S.step == null ? i : stepIndex(S.step), dir = i >= prev ? "fwd" : "back";
  S.step = STEPS[i].id;
  document.querySelectorAll("#stepNav [data-step]").forEach(b => { const on = b.dataset.step === S.step; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; b.classList.toggle("done", stepIndex(b.dataset.step) < i); });
  document.querySelectorAll(".step[data-step]").forEach(p => {
    const on = p.dataset.step === S.step;
    p.hidden = !on; p.classList.remove("in-fwd", "in-back");
    if(on && !opt.quiet && !reduceMotion){ void p.offsetWidth; p.classList.add(dir === "fwd" ? "in-fwd" : "in-back"); }
  });
  try{ localStorage.setItem("chemtrace-step", S.step); }catch(e){}
  if(!opt.keepHash && history.replaceState) history.replaceState(null, "", "#step-" + S.step);
  if(S.step === "site" || S.step === "time") showMapIfNeeded();
  if(S.step === "time" && S.rmDirty) renderRemed();     // 0.24.0: the remediation runs only when the step is open
  if(!opt.quiet){ const top = $("#stepNav"); if(top && top.getBoundingClientRect().top < 0) top.scrollIntoView({behavior: reduceMotion ? "auto" : "smooth", block:"start"}); }
}
function initSteps(){
  $("#stepNav").innerHTML = STEPS.map(s => `<button role="tab" type="button" data-step="${s.id}" id="stp-${s.id}" aria-controls="step-${s.id}" aria-selected="false" tabindex="-1"><span class="sn">${s.n}</span><span class="sl">${esc(s.label)}</span></button>`).join("");
  $("#stepNav").addEventListener("click", e => { const b = e.target.closest("[data-step]"); if(b) showStep(b.dataset.step); });
  $("#stepNav").addEventListener("keydown", e => {
    if(e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const i = stepIndex(S.step) + (e.key === "ArrowRight" ? 1 : -1); if(i < 0 || i >= STEPS.length) return;
    showStep(STEPS[i].id); $("#stp-" + STEPS[i].id).focus(); e.preventDefault();
  });
  document.addEventListener("click", e => {
    const g = e.target.closest("[data-go]");
    if(g){ const i = stepIndex(S.step), to = g.dataset.go === "next" ? STEPS[Math.min(STEPS.length - 1, i + 1)].id : g.dataset.go === "back" ? STEPS[Math.max(0, i - 1)].id : g.dataset.go;
      if(g.dataset.calc){ refreshAll(); saveAdv(); }
      showStep(to); return; }
    // an in-page link to something on another step opens that step first
    const a = e.target.closest('a[href^="#"]');
    if(a && a.getAttribute("href").length > 1 && !a.getAttribute("href").startsWith("#step-")){
      const t = document.querySelector(a.getAttribute("href")), st = t && t.closest(".step[data-step]");
      if(st && st.hidden){ e.preventDefault(); showStep(st.dataset.step, {quiet:true}); setTimeout(() => t.scrollIntoView({behavior: reduceMotion ? "auto" : "smooth", block:"start"}), 30); }
      return;
    }
    const q = e.target.closest(".qbtn");
    if(q){ const box = document.getElementById(q.getAttribute("aria-controls")); if(!box) return; const open = q.getAttribute("aria-expanded") !== "true"; q.setAttribute("aria-expanded", String(open)); box.hidden = !open; }
  });
  window.addEventListener("hashchange", () => { const h = location.hash.replace(/^#/, ""); if(h.startsWith("step-") && STEPS.some(s => s.id === h.slice(5)) && h.slice(5) !== S.step) showStep(h.slice(5), {keepHash:true}); });
  STEPS.forEach(s => { const b = document.getElementById("help-" + s.id); if(b) b.innerHTML = STEP_HELP[s.id]; });
  let first = null;
  const h = (location.hash || "").replace(/^#/, "");
  if(h.startsWith("step-") && STEPS.some(s => s.id === h.slice(5))) first = h.slice(5);
  else if(h === "advanced") first = "inputs";
  else { try{ const v = localStorage.getItem("chemtrace-step"); if(STEPS.some(s => s.id === v)) first = v; }catch(e){} }
  showStep(first || "site", {quiet:true, keepHash:!h.startsWith("step-")});
}

/* ================= INIT ================= */
setPlay(S.playing);
initSite();
initAdv(); setMode(true, true);
setMetal(S.metal);
initSteps();
(function(){ const sc = $(".stage-scroll"); if(sc.scrollWidth > sc.clientWidth) sc.scrollLeft = (sc.scrollWidth - sc.clientWidth) * .6; })();
requestAnimationFrame(tick);
showMapIfNeeded();
})();
