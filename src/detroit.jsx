import { useState, useMemo } from "react";

// ════════════════════════════════════════════════════════════════════
//  THE HOLLOWING OF DETROIT, 1900–2024
//  The mirror image of Rome: where Rome's core contracted INWARD to the
//  river, Detroit's core voids OUTWARD — hollowed into "urban prairie"
//  while the population flees past 8 Mile to the suburbs. Watch the auto
//  industry build the city and then strand it: no rapid transit, freeways
//  carving through Black neighbourhoods, plants closing and moving away.
//  Population figures are US Census; jobs/income indices & racial splits
//  are illustrative/approximate.
// ════════════════════════════════════════════════════════════════════

const ASPH = "#13171b";
const ORANGE = "#e0863a";
const TEAL = "#3f9aa0";
const RUST = "#b04a2c";
const STEEL = "#7d8a93";
const PAPER = "#e7e1d4";
const PAPER_D = "#c9c2b2";
const PRAIRIE = "#5d6b3a";
const LIVED = "#d8923f";
const LIVED_HI = "#ecae5c";
const VACANT = "#3a3026";

const FLIGHT = {
  northsub: { label: "→ ROYAL OAK / WARREN", color: "#cf9", ang: -90 },
  eastsub:  { label: "→ GROSSE POINTE / MACOMB", color: "#9cf", ang: -35 },
  westsub:  { label: "→ DEARBORN / LIVONIA", color: "#fc9", ang: 180 },
  jobs:     { label: "→ SUN BELT & OVERSEAS", color: "#f99", ang: 60 },
};

const SNAPS = [
  {
    year: 1900, ad: "1900", era: "THE PARIS OF THE WEST",
    sub: "Stoves, ships & carriages — before the car",
    pop: 285704, popLabel: "285,704 · 13th-largest US city", rank: "13th-largest US city",
    jobs: 15, income: 70, builtR: 120, vacantR: 0,
    race: { White: 98.6, Black: 1.4, Other: 0 },
    transit: "A dense, well-served streetcar city. Detroit has one of the best electric trolley networks in the country — you can live anywhere and ride to work.",
    changed: "A compact, prosperous Gilded-Age city clustered along the river, known for stoves, ships, and pharmaceuticals. The car hasn't happened yet.",
    forces: "Diversified manufacturing economy. River commerce and rail make Detroit a Great Lakes hub; no single industry dominates — yet.",
    events: ["Detroit a top-15 US city built on stoves, shipbuilding & pharma", "Ransom Olds & Henry Ford experimenting with horseless carriages", "Extensive electric streetcar network in daily use"],
    note: "",
  },
  {
    year: 1920, ad: "1920", era: "THE AUTO BOOM",
    sub: "Ford's $5 day pulls the world to Detroit",
    pop: 993078, popLabel: "993,078 · 4th-largest US city", rank: "4th-largest US city",
    jobs: 70, income: 95, builtR: 270, vacantR: 0,
    race: { White: 95.5, Black: 4.1, Other: 0.4 },
    transit: "Still a streetcar metropolis, but the automobile it builds is already reshaping how people imagine getting around.",
    changed: "Explosive growth: the population more than triples in 20 years as the auto industry turns Detroit into the fastest-growing city on Earth.",
    forces: "Ford's moving assembly line (1913) and $5 day (1914) draw hundreds of thousands of workers, including the first wave of the Great Migration of Black Southerners.",
    events: ["Population triples 1910–1930 on the auto boom", "Highland Park Ford Plant mass-produces the Model T", "Great Migration brings Black workers north to the plants"],
    note: "",
  },
  {
    year: 1950, ad: "1950", era: "THE APEX",
    sub: "Arsenal of Democracy — the richest big city in America",
    pop: 1849568, popLabel: "1,849,568 — all-time peak", rank: "5th-largest US city · peak",
    jobs: 100, income: 100, builtR: 560, vacantR: 0,
    race: { White: 83.6, Black: 16.2, Other: 0.2 },
    transit: "The fateful turn: the celebrated streetcar system is being scrapped for buses (the last car runs in 1956), and the city builds no rapid transit to replace it. Mobility is bet entirely on the private car.",
    changed: "The high-water mark — 1.85 million people, the highest median income and home-ownership rate of any major US city, fresh off its WWII role as the Arsenal of Democracy.",
    forces: "Single-industry dependence is now total: as the auto industry goes, so goes Detroit. Federal mortgage policy (redlining) and new expressways quietly underwrite the coming suburban exodus.",
    events: ["Population peaks at ~1.85 million", "Wealthiest large city in the US by median income", "Streetcars dismantled by 1956 — no rapid transit ever built to replace them"],
    note: "",
  },
  {
    year: 1967, ad: "1967", era: "THE TURNING POINT",
    sub: "The uprising, the freeways, and the flight",
    pop: 1560000, popLabel: "~1.56 million (falling)", rank: "5th-largest US city",
    jobs: 85, income: 80, builtR: 560, vacantR: 60,
    race: { White: 61, Black: 38, Other: 1 },
    transit: "Freeways only. The new expressways are bulldozed straight through Black neighbourhoods — I-375 erases Black Bottom and Paradise Valley, the heart of Black business and culture.",
    changed: "The 1967 Rebellion (43 dead) becomes the accelerant for white flight that was already underway. Federal urban-renewal money funds the freeways that gut the inner city.",
    forces: "Highways + FHA-backed suburban mortgages pull white families and tax dollars past 8 Mile. Black residents, hemmed in by redlining, inherit a city losing its jobs and revenue.",
    events: ["1967 Detroit Rebellion — 43 dead, accelerating white flight", "I-375 & urban renewal destroy Black Bottom / Paradise Valley", "Suburbanisation drains the tax base across 8 Mile"],
    note: "1967",
  },
  {
    year: 1980, ad: "1980", era: "DEINDUSTRIALISATION",
    sub: "Oil shocks, layoffs, and shuttered plants",
    pop: 1203339, popLabel: "1,203,339", rank: "6th-largest US city",
    jobs: 55, income: 60, builtR: 560, vacantR: 155,
    race: { White: 34, Black: 63, Other: 3 },
    transit: "Still no regional transit. The car-dependent metro spreads ever outward while the carless urban poor are left stranded from suburban jobs.",
    changed: "The auto industry contracts hard under oil crises and foreign competition; plants close or relocate, and the inner neighbourhoods begin emptying into vacant lots.",
    forces: "Automation and offshoring shrink auto employment; the Big Three move production to the suburbs, the Sun Belt, and abroad. The Packard and Dodge Main plants are dead or dying.",
    events: ["Oil crises & Japanese competition gut Detroit auto jobs", "Plant closures spread (Packard long dead; Dodge Main closes 1980)", "Coleman Young era; tax base and services erode"],
    note: "",
  },
  {
    year: 2000, ad: "2000", era: "THE HOLLOW CITY",
    sub: "Crack, arson, and the spreading prairie",
    pop: 951270, popLabel: "951,270", rank: "10th-largest US city",
    jobs: 30, income: 45, builtR: 560, vacantR: 235,
    race: { White: 12, Black: 81, Other: 7 },
    transit: "The People Mover (1987) loops 2.9 miles around downtown — a monorail to nowhere that underlines the absence of any real regional transit.",
    changed: "A city built for two million now holds under a million. Whole blocks revert to 'urban prairie'; arson (Devil's Night) and abandonment scar the core.",
    forces: "Decades of disinvestment compound: shrinking population shrinks tax revenue, which cuts services, which drives out more residents — a vacancy spiral.",
    events: ["Population falls below 1 million", "Tens of thousands of abandoned structures; 'urban prairie' spreads", "Downtown casinos open as a revenue gamble"],
    note: "",
  },
  {
    year: 2013, ad: "2013", era: "BANKRUPTCY",
    sub: "The largest municipal bankruptcy in US history",
    pop: 700000, popLabel: "~700,000 (713,777 in 2010)", rank: "18th-largest US city",
    jobs: 12, income: 30, builtR: 560, vacantR: 295,
    race: { White: 10, Black: 83, Other: 7 },
    transit: "Still no regional rapid transit — metro Detroit is the largest US metro area without one. Bus service is cut as the city goes broke.",
    changed: "Detroit files for Chapter 9 bankruptcy on 18 July 2013 — ~$18–20 billion in debt, the largest municipal bankruptcy in American history. ~40 square miles sit vacant.",
    forces: "The tax base collapsed faster than the debt; pensions, services, and street lights all fail at once. An emergency manager takes the city's finances out of local hands.",
    events: ["Chapter 9 bankruptcy filed (18 July 2013) — ~$18–20B, largest ever", "~40 sq mi vacant; ~78,000 abandoned buildings", "Emergency manager strips local control of city finances"],
    note: "2013",
  },
  {
    year: 2024, ad: "2024", era: "FRAGILE REVIVAL",
    sub: "Downtown comes back — the neighbourhoods wait",
    pop: 633218, popLabel: "633,218 — first growth in ~70 yrs", rank: "26th-largest US city",
    jobs: 15, income: 38, builtR: 560, vacantR: 285, revive: 95,
    race: { White: 14, Black: 77, Other: 9 },
    transit: "The QLINE streetcar (2017) runs 3.3 miles up Woodward — a small return of rail, but the region still has no rapid-transit system.",
    changed: "After ~70 years of losses, Detroit's population ticks UP. Downtown and Midtown are revitalised by big private investment — but the spending and recovery are uneven, and most neighbourhoods still struggle.",
    forces: "Concentrated private capital (Gilbert, Ilitch) rebuilds the core; post-bankruptcy finances stabilise. The challenge now is spreading the revival outward into the prairie.",
    events: ["Population grows for the first time since the 1950s", "Downtown / Midtown boom; QLINE streetcar returns rail to Woodward", "Neighbourhood recovery still lags far behind the core"],
    note: "",
  },
];

// ── MAP GEOMETRY (stylised Detroit; river along the SE, 8 Mile at top) ──
const CITY_POLY = [[170, 92], [615, 92], [665, 250], [672, 410], [560, 500], [430, 560], [300, 535], [185, 470], [150, 300]];
const RIVER_PATH = "M 150 560 C 320 580, 470 575, 600 505 C 680 462, 740 470, 760 452";
const DX = 470, DY = 505; // downtown anchor on the river

const AVENUES = [
  { n: "Woodward", to: [428, 96] },
  { n: "Gratiot", to: [620, 175] },
  { n: "Grand River", to: [205, 215] },
  { n: "Michigan", to: [158, 372] },
  { n: "Jefferson", to: [665, 430] },
];

const FREEWAYS = [
  { n: "I-75", d: "M 440 540 L 415 300 L 470 110", from: 1967 },
  { n: "I-94", d: "M 200 300 L 460 270 L 660 240", from: 1967 },
  { n: "M-10 (Lodge)", d: "M 470 530 L 360 320 L 250 180", from: 1967 },
  { n: "I-375", d: "M 520 500 L 535 440", from: 1967 },
];

const PLANTS = [
  { id: "rouge", name: "River Rouge", x: 255, y: 500, built: 1917, closed: 9999 },
  { id: "hp", name: "Highland Park (Ford)", x: 420, y: 235, built: 1910, closed: 1974 },
  { id: "packard", name: "Packard Plant", x: 585, y: 305, built: 1903, closed: 1958 },
  { id: "dodge", name: "Dodge Main", x: 488, y: 258, built: 1910, closed: 1980 },
];

function pointInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function makeBlocks() {
  let seed = 13;
  const rng = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  const out = [];
  for (let gx = 150; gx <= 675; gx += 18) {
    for (let gy = 90; gy <= 560; gy += 16) {
      if (!pointInPoly(gx, gy, CITY_POLY)) continue;
      const jx = gx + (rng() - 0.5) * 11, jy = gy + (rng() - 0.5) * 10;
      const d = Math.hypot(jx - DX, jy - DY);
      out.push({ x: jx, y: jy, d, w: 7 + rng() * 6, h: 6 + rng() * 4, r: rng(), rot: (rng() - 0.5) * 14 });
    }
  }
  return out;
}

function fmt(n) { if (n >= 1000000) return (n / 1000000).toFixed(2) + "M"; if (n >= 1000) return Math.round(n / 1000) + "k"; return "" + n; }

const RACE_KEYS = ["White", "Black", "Other"];
const RACE_COLORS = { White: "#c8a23c", Black: "#7d5a9c", Other: "#3f8a8a" };

export default function HollowingOfDetroit() {
  const [i, setI] = useState(0);
  const [showFwy, setShowFwy] = useState(true);
  const [showPlants, setShowPlants] = useState(true);
  const [showFlight, setShowFlight] = useState(true);
  const s = SNAPS[i];
  const year = s.year;
  const blocks = useMemo(makeBlocks, []);

  const flights = useMemo(() => {
    const out = [];
    if (year >= 1950 && year < 2024) { out.push("northsub", "eastsub", "westsub"); }
    if (year >= 1967 && year <= 2013) out.push("jobs");
    return out;
  }, [year]);

  return (
    <div style={{ minHeight: "100%", background: "linear-gradient(160deg,#0e1115,#15191e)", padding: 0, fontFamily: "'Barlow', system-ui, sans-serif", color: PAPER }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Barlow:ital,wght@0,400;0,600;1,400&display=swap');
        .dt-slider{-webkit-appearance:none;appearance:none;width:100%;height:6px;background:linear-gradient(90deg,${TEAL},${ORANGE} 55%,${RUST});outline:none;cursor:pointer;}
        .dt-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:24px;height:24px;border-radius:3px;background:linear-gradient(135deg,${ORANGE},${RUST});border:2px solid #0e1115;box-shadow:0 0 0 2px ${ORANGE},0 3px 8px rgba(0,0,0,.6);cursor:pointer;}
        .dt-slider::-moz-range-thumb{width:22px;height:22px;border-radius:3px;background:linear-gradient(135deg,${ORANGE},${RUST});border:2px solid #0e1115;cursor:pointer;}
        .dchip{transition:all .16s ease;}.dchip:hover{transform:translateY(-1px);}
        .fadein{animation:dfade .5s ease;}@keyframes dfade{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:none;}}
        @keyframes flw{to{stroke-dashoffset:-24;}}
        .fl{stroke-dasharray:8 6;animation:flw 1s linear infinite;}
        .os{font-family:'Oswald',sans-serif;}
      `}</style>

      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "26px 20px 46px" }}>
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <div className="os" style={{ letterSpacing: 5, fontSize: 12, color: ORANGE, opacity: 0.9 }}>MOTOR CITY</div>
          <h1 className="os" style={{ fontWeight: 700, fontSize: 40, margin: "2px 0", color: "#f3ead9", letterSpacing: 1, textTransform: "uppercase" }}>The Hollowing of Detroit</h1>
          <div style={{ fontStyle: "italic", fontSize: 15, opacity: 0.8 }}>Built by the car, stranded by it — a city that emptied from the inside out · 1900–2024</div>
        </div>

        <div key={i} className="fadein" style={{ textAlign: "center", border: `1px solid ${STEEL}`, borderLeft: `4px solid ${ORANGE}`, borderRight: `4px solid ${ORANGE}`, background: "linear-gradient(180deg,rgba(40,32,24,.6),rgba(20,24,28,.6))", padding: "10px 14px", marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
            <span className="os" style={{ fontSize: 42, fontWeight: 700, color: ORANGE }}>{s.ad}</span>
            <span className="os" style={{ fontSize: 19, letterSpacing: 2, color: "#f0c98e", textTransform: "uppercase" }}>{s.era}</span>
          </div>
          <div style={{ fontStyle: "italic", fontSize: 15, opacity: 0.9 }}>{s.sub}</div>
        </div>

        <input className="dt-slider" type="range" min={0} max={SNAPS.length - 1} value={i} onChange={(e) => setI(Number(e.target.value))} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, gap: 5, flexWrap: "wrap" }}>
          {SNAPS.map((sn, idx) => (
            <button key={idx} className="dchip os" onClick={() => setI(idx)} style={{ flex: "1 1 0", minWidth: 70, cursor: "pointer", padding: "6px 3px", background: idx === i ? ORANGE : "rgba(50,46,40,.6)", color: idx === i ? "#181410" : PAPER_D, border: `1px solid ${idx === i ? ORANGE : STEEL}`, fontSize: 13, fontWeight: idx === i ? 700 : 400 }}>{sn.year}</button>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", margin: "12px 0 16px" }}>
          <button className="os" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} style={{ cursor: i === 0 ? "default" : "pointer", opacity: i === 0 ? 0.4 : 1, background: "transparent", color: ORANGE, border: `1px solid ${STEEL}`, padding: "6px 14px", fontSize: 13 }}>◀ Earlier</button>
          <button className="os" onClick={() => setI(Math.min(SNAPS.length - 1, i + 1))} disabled={i === SNAPS.length - 1} style={{ cursor: i === SNAPS.length - 1 ? "default" : "pointer", opacity: i === SNAPS.length - 1 ? 0.4 : 1, background: "transparent", color: ORANGE, border: `1px solid ${STEEL}`, padding: "6px 14px", fontSize: 13 }}>Later ▶</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)", gap: 16, alignItems: "start" }}>
          {/* MAP */}
          <div style={{ border: `2px solid ${STEEL}`, background: "#0b0e11", padding: 8, boxShadow: "0 6px 30px rgba(0,0,0,.6)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "2px 4px 7px", flexWrap: "wrap", gap: 6 }}>
              <span className="os" style={{ fontSize: 12, letterSpacing: 2, color: ORANGE }}>CITY OF DETROIT · {s.ad}</span>
              <span style={{ display: "flex", gap: 5 }}>
                <LayerBtn on={showFwy} set={setShowFwy}>Freeways</LayerBtn>
                <LayerBtn on={showPlants} set={setShowPlants}>Plants</LayerBtn>
                <LayerBtn on={showFlight} set={setShowFlight}>Flight</LayerBtn>
              </span>
            </div>

            <svg viewBox="0 0 760 600" style={{ width: "100%", display: "block", background: "radial-gradient(120% 100% at 50% 40%, #1a1f24, #0d1013)" }}>
              <defs>
                <marker id="dah" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#fff" /></marker>
              </defs>

              {/* city boundary */}
              <polygon points={CITY_POLY.map((p) => p.join(",")).join(" ")} fill="#1c2127" stroke={STEEL} strokeWidth="1.5" strokeOpacity="0.6" />

              {/* blocks */}
              <g>
                {blocks.map((b, k) => {
                  const revived = s.revive && b.d <= s.revive;
                  const lived = revived || (b.d <= s.builtR && b.d >= s.vacantR);
                  const vacant = !lived && b.d < s.builtR && b.d >= 0;
                  if (lived) {
                    const hi = revived || b.r > 0.8;
                    return <rect key={k} x={b.x - b.w / 2} y={b.y - b.h / 2} width={b.w} height={b.h} transform={`rotate(${b.rot} ${b.x} ${b.y})`} fill={hi ? LIVED_HI : LIVED} opacity={0.9} rx="1" />;
                  }
                  if (vacant) {
                    if (b.r > 0.5) return <path key={k} d={`M ${b.x - 4} ${b.y + 2} l 4 -6 l 4 6`} stroke={PRAIRIE} strokeWidth="1.3" fill="none" opacity={0.6} />;
                    return <rect key={k} x={b.x - b.w / 2} y={b.y - b.h / 2} width={b.w} height={b.h} transform={`rotate(${b.rot} ${b.x} ${b.y})`} fill={VACANT} opacity={0.5} rx="1" />;
                  }
                  return null;
                })}
              </g>

              {/* avenues */}
              <g opacity={0.45}>
                {AVENUES.map((a) => <line key={a.n} x1={DX} y1={DY} x2={a.to[0]} y2={a.to[1]} stroke="#6a6253" strokeWidth="2" />)}
              </g>

              {/* freeways */}
              {showFwy && year >= 1967 && (
                <g>
                  {FREEWAYS.map((f) => (
                    <g key={f.n}>
                      <path d={f.d} fill="none" stroke="#cfd6db" strokeWidth="4.5" strokeOpacity="0.85" strokeLinecap="round" />
                      <path d={f.d} fill="none" stroke="#2a2f34" strokeWidth="1" strokeDasharray="2 6" />
                    </g>
                  ))}
                  <text x="535" y="455" fill={RUST} fontSize="8.5" fontStyle="italic">I-375 ↯ Black Bottom</text>
                </g>
              )}

              {/* river */}
              <path d={RIVER_PATH} fill="none" stroke="#2f5a66" strokeWidth="20" strokeOpacity="0.9" strokeLinecap="round" />
              <path d={RIVER_PATH} fill="none" stroke="#4f8090" strokeWidth="4" strokeOpacity="0.5" />
              <text x="600" y="545" fill="#5f93a0" fontSize="12" fontStyle="italic">Detroit River</text>

              {/* 8 Mile */}
              <line x1="150" y1="92" x2="650" y2="92" stroke="#c8a23c" strokeWidth="2.5" strokeDasharray="2 4" />
              <text x="400" y="84" fill="#d8b75e" fontSize="11" textAnchor="middle" className="os" style={{ letterSpacing: 2 }}>8 MILE ROAD</text>

              {/* downtown marker */}
              <circle cx={DX} cy={DY} r="6" fill={ORANGE} stroke="#fff" strokeWidth="1.5" />
              <text x={DX + 9} y={DY + 3} fill="#f0c98e" fontSize="10" className="os">DOWNTOWN</text>

              {/* Black Bottom (pre-freeway) */}
              {year < 1967 && (
                <g><rect x="510" y="445" width="44" height="30" rx="2" fill="#7d5a9c" opacity="0.45" stroke="#a07cc0" strokeWidth="1" />
                  <text x="532" y="490" fill="#bda0d8" fontSize="8.5" textAnchor="middle" fontStyle="italic">Black Bottom /</text>
                  <text x="532" y="500" fill="#bda0d8" fontSize="8.5" textAnchor="middle" fontStyle="italic">Paradise Valley</text></g>
              )}

              {/* plants */}
              {showPlants && PLANTS.map((p) => {
                if (year < p.built - 4) return null;
                const closed = year >= p.closed;
                return (
                  <g key={p.id} className="fadein">
                    <rect x={p.x - 6} y={p.y - 6} width="12" height="12" transform={`rotate(45 ${p.x} ${p.y})`} fill={closed ? "#4a4038" : TEAL} stroke={closed ? "#6a5a4a" : "#7fd0d6"} strokeWidth="2" />
                    {closed && <line x1={p.x - 8} y1={p.y - 8} x2={p.x + 8} y2={p.y + 8} stroke={RUST} strokeWidth="1.5" />}
                    <text x={p.x + 10} y={p.y + 3} fill={closed ? "#8a8070" : "#9fe0e6"} fontSize="8.5" style={{ textShadow: "0 1px 2px #000" }}>{p.name}{closed ? " ✕" : ""}</text>
                  </g>
                );
              })}

              {/* flight arrows */}
              {showFlight && flights.map((k) => {
                const f = FLIGHT[k];
                const a = f.ang * Math.PI / 180;
                const x1 = DX + Math.cos(a) * 70, y1 = DY + Math.sin(a) * 70;
                const x2 = DX + Math.cos(a) * 300, y2 = DY + Math.sin(a) * 230;
                const lx = DX + Math.cos(a) * 235, ly = DY + Math.sin(a) * 180;
                return (
                  <g key={k}>
                    <line className="fl" x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeWidth="2.5" strokeOpacity="0.5" markerEnd="url(#dah)" />
                    <text x={lx} y={ly} fill="#fff" fontSize="8.5" textAnchor="middle" className="os" style={{ textShadow: "0 1px 4px #000" }}>{f.label}</text>
                  </g>
                );
              })}
            </svg>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px", padding: "8px 6px 2px", fontSize: 11, color: PAPER_D }}>
              <LG c={LIVED} sq>lived-in blocks</LG>
              <LG c={PRAIRIE} tick>urban prairie / vacant</LG>
              <LG c={TEAL} dia>active plant</LG>
              <LG c="#4a4038" dia>closed plant</LG>
              <LG c="#cfd6db" line>freeway</LG>
            </div>
          </div>

          {/* STATS */}
          <div key={"s" + i} className="fadein" style={{ display: "flex", flexDirection: "column", gap: 11 }}>
            <div style={{ border: `1px solid ${RUST}`, background: "rgba(80,40,30,.25)", padding: "9px 12px" }}>
              <div className="os" style={{ fontSize: 11, letterSpacing: 2, color: "#e9a", marginBottom: 3 }}>WHAT CHANGED</div>
              <div style={{ fontSize: 14.5, fontStyle: "italic", lineHeight: 1.4 }}>{s.changed}</div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
              <Stat label="POPULATION" big={fmt(s.pop)} sub={s.popLabel} />
              <div style={{ border: `1px solid ${STEEL}`, padding: "9px 12px", background: "rgba(30,36,42,.5)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div className="os" style={{ fontSize: 11, letterSpacing: 2, color: ORANGE }}>NATIONAL RANK</div>
                <div className="os" style={{ fontSize: 17, color: "#f3ead9", lineHeight: 1.25, marginTop: 4 }}>{s.rank}</div>
              </div>
            </div>

            <BarStat label="AUTO / MANUFACTURING JOBS" val={s.jobs} color={TEAL} note="index · peak (1950) = 100" />
            <BarStat label="RELATIVE PROSPERITY" val={s.income} color={ORANGE} note="median income index · peak = 100" />

            {/* race */}
            <div style={{ border: `1px solid ${STEEL}`, padding: "9px 12px", background: "rgba(30,36,42,.5)" }}>
              <div className="os" style={{ fontSize: 11, letterSpacing: 2, color: ORANGE, marginBottom: 7 }}>RACIAL COMPOSITION</div>
              <div style={{ display: "flex", height: 20, border: "1px solid #0e1115", overflow: "hidden" }}>
                {RACE_KEYS.map((k) => s.race[k] > 0 && <div key={k} title={`${k} ~${s.race[k]}%`} style={{ width: `${s.race[k]}%`, background: RACE_COLORS[k], transition: "width .4s ease" }} />)}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "3px 12px", marginTop: 7, fontSize: 11 }}>
                {RACE_KEYS.map((k) => s.race[k] > 0 && (
                  <span key={k} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ width: 9, height: 9, background: RACE_COLORS[k], display: "inline-block" }} />{k} <b style={{ color: "#f0c98e" }}>~{s.race[k]}%</b>
                  </span>
                ))}
              </div>
            </div>

            {/* transit */}
            <div style={{ border: `1px solid ${TEAL}`, borderLeft: `4px solid ${TEAL}`, padding: "9px 12px", background: "rgba(28,50,52,.4)" }}>
              <div className="os" style={{ fontSize: 11, letterSpacing: 2, color: "#7fd0d6", marginBottom: 3 }}>TRANSIT (THE MISSING LAYER)</div>
              <div style={{ fontSize: 13.5, lineHeight: 1.42 }}>{s.transit}</div>
            </div>

            {/* forces */}
            <div style={{ border: `1px solid ${STEEL}`, padding: "9px 12px", background: "rgba(30,36,42,.5)" }}>
              <div className="os" style={{ fontSize: 11, letterSpacing: 2, color: ORANGE, marginBottom: 4 }}>DECISIONS & FORCES</div>
              <div style={{ fontSize: 13.5, lineHeight: 1.42 }}>{s.forces}</div>
            </div>

            <ListBox title="KEY EVENTS" items={s.events} accent={RUST} />
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 24, fontSize: 11.5, opacity: 0.45, fontStyle: "italic" }}>
          Population figures are US Census; the block map is a stylised abstraction of Detroit's geography and vacancy. Jobs/prosperity indices and racial percentages are illustrative/approximate.
        </div>
      </div>
    </div>
  );
}

function LayerBtn({ on, set, children }) {
  return <button className="os" onClick={() => set((v) => !v)} style={{ cursor: "pointer", background: on ? ORANGE : "transparent", color: on ? "#181410" : PAPER_D, border: `1px solid ${on ? ORANGE : STEEL}`, padding: "3px 8px", fontSize: 10.5, letterSpacing: 0.5 }}>{children}</button>;
}
function LG({ c, children, sq, tick, dia, line }) {
  let mark;
  if (sq) mark = <span style={{ width: 11, height: 9, background: c, display: "inline-block" }} />;
  else if (tick) mark = <span style={{ color: c, fontSize: 13, lineHeight: 1 }}>⋀</span>;
  else if (dia) mark = <span style={{ width: 9, height: 9, background: c, transform: "rotate(45deg)", display: "inline-block" }} />;
  else if (line) mark = <span style={{ width: 16, height: 3, background: c, display: "inline-block" }} />;
  return <span style={{ display: "flex", alignItems: "center", gap: 5 }}>{mark}{children}</span>;
}
function Stat({ label, big, sub }) {
  return (
    <div style={{ border: `1px solid ${STEEL}`, padding: "9px 12px", background: "rgba(30,36,42,.5)" }}>
      <div className="os" style={{ fontSize: 11, letterSpacing: 2, color: ORANGE }}>{label}</div>
      <div className="os" style={{ fontSize: 26, fontWeight: 700, color: "#f3ead9", lineHeight: 1.1, marginTop: 2 }}>{big}</div>
      <div style={{ fontSize: 12, opacity: 0.75, fontStyle: "italic" }}>{sub}</div>
    </div>
  );
}
function BarStat({ label, val, color, note }) {
  return (
    <div style={{ border: `1px solid ${STEEL}`, padding: "9px 12px", background: "rgba(30,36,42,.5)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span className="os" style={{ fontSize: 11, letterSpacing: 2, color: ORANGE }}>{label}</span>
        <span className="os" style={{ fontSize: 17, color: "#f0c98e" }}>{val}<span style={{ fontSize: 11, opacity: 0.7 }}> / 100</span></span>
      </div>
      <div style={{ height: 12, background: "#15191e", border: `1px solid ${STEEL}`, marginTop: 6 }}>
        <div style={{ width: `${val}%`, height: "100%", background: color, transition: "width .4s ease" }} />
      </div>
      <div style={{ fontSize: 10.5, opacity: 0.55, fontStyle: "italic", marginTop: 4 }}>{note}</div>
    </div>
  );
}
function ListBox({ title, items, accent }) {
  return (
    <div style={{ border: `1px solid ${STEEL}`, borderTop: `3px solid ${accent}`, padding: "8px 11px", background: "rgba(30,36,42,.5)" }}>
      <div className="os" style={{ fontSize: 11, letterSpacing: 2, color: "#f0c98e", marginBottom: 6 }}>{title}</div>
      <ul style={{ margin: 0, paddingLeft: 15, fontSize: 12.5, lineHeight: 1.38 }}>
        {items.map((it, k) => <li key={k} style={{ marginBottom: 4 }}>{it}</li>)}
      </ul>
    </div>
  );
}
