import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════════════
   HEALTHGUARD AI v2 — CFO's Health Cost Intelligence System
   
   5 MOAT FEATURES:
   1. Payroll-Integrated Sick Day Prediction (personal patterns)
   2. Real-Time P&L Impact Engine (CFO-grade cost exposure)
   3. Environmental + Cultural Risk Layer (GCC: heat, Ramadan, AQI)
   4. Department-Level Health Economics
   5. Intervention Effectiveness Scoring (what works vs what doesn't)
   
   POSITIONING: "We don't track wellness — we predict, prevent, and
   financially quantify employee health risk."
   ═══════════════════════════════════════════════════════════════════════ */

// ── Storage (localStorage for standalone deployment) ──
const SK={CHK:"hg2:chk",PRO:"hg2:pro",INT:"hg2:int"};
async function ld(k,f){try{const r=localStorage.getItem(k);return r?JSON.parse(r):f}catch{return f}}
async function sv(k,d){try{localStorage.setItem(k,JSON.stringify(d))}catch(e){console.error(e)}}

// ── Theme: CFO-Grade SaaS ──
const T={
  bg:"#F7F9FC",bg2:"#FFFFFF",bg3:"#EFF2F7",
  a:"#1B5FE3",ad:"#EDF2FF",ah:"#1248B5",
  g:"#0EAD69",gd:"#ECFDF3",gl:"#D1FAE5",
  y:"#F5A623",yd:"#FFF9EB",
  r:"#E53E3E",rd:"#FFF5F5",
  p:"#805AD5",pd:"#F3EDFF",
  t:"#111827",tm:"#4A5568",td:"#A0AEC0",
  br:"#E2E8F0",bl:"#CBD5E0",
  sh:"0 1px 3px rgba(0,0,0,.05),0 1px 2px rgba(0,0,0,.03)",
  shL:"0 4px 16px rgba(0,0,0,.07)",
};
const F=`'DM Sans',sans-serif`;const M=`'JetBrains Mono',monospace`;

// ── Symptom Options ──
const SYMS=[
  {id:"headache",l:"Headache",i:"🤕",w:2},{id:"fever",l:"Fever",i:"🌡️",w:4},
  {id:"cough",l:"Cough",i:"😷",w:2},{id:"fatigue",l:"Fatigue",i:"😴",w:3},
  {id:"body_ache",l:"Body Ache",i:"💪",w:2},{id:"nausea",l:"Nausea",i:"🤢",w:3},
  {id:"sore_throat",l:"Sore Throat",i:"🗣️",w:2},{id:"congestion",l:"Congestion",i:"🤧",w:1},
];

// ═══════════════════════════════════════════
// MOAT #3: ENVIRONMENTAL RISK LAYER
// ═══════════════════════════════════════════
function getEnvironmentalModifiers(region) {
  const month = new Date().getMonth(); // 0-11
  const mods = [];

  if (region === "UAE") {
    // Summer heat (May-Sep)
    if (month >= 4 && month <= 8) {
      mods.push({ factor: "Extreme Heat (UAE Summer)", modifier: 15, type: "seasonal", icon: "🔥", detail: `Heat index 45-52°C · Outdoor workers at 3x dehydration risk` });
    }
    // Ramadan (approximate - varies yearly)
    if (month === 2 || month === 3) {
      mods.push({ factor: "Ramadan Period", modifier: 10, type: "cultural", icon: "🌙", detail: "Fasting impacts sleep patterns, hydration, energy levels" });
    }
    // Flu season
    if (month >= 10 || month <= 1) {
      mods.push({ factor: "Flu Season (Nov-Feb)", modifier: 8, type: "seasonal", icon: "🤧", detail: "Respiratory illness risk elevated · Indoor crowding increases" });
    }
    // AQI (simulate)
    const aqi = 80 + Math.floor(Math.random() * 120);
    if (aqi > 150) {
      mods.push({ factor: `Poor Air Quality (AQI: ${aqi})`, modifier: 5, type: "environmental", icon: "🌫️", detail: "Respiratory conditions may flare · Limit outdoor exposure" });
    }
    // Sandstorm season
    if (month >= 2 && month <= 5) {
      mods.push({ factor: "Sandstorm Season", modifier: 4, type: "environmental", icon: "🏜️", detail: "Dust particles aggravate asthma, allergies, eye conditions" });
    }
  } else if (region === "India") {
    // Monsoon
    if (month >= 5 && month <= 8) {
      mods.push({ factor: "Monsoon Season", modifier: 10, type: "seasonal", icon: "🌧️", detail: "Dengue, malaria, waterborne disease risk elevated" });
    }
    // Summer heat
    if (month >= 3 && month <= 5) {
      mods.push({ factor: "Summer Heat Wave", modifier: 12, type: "seasonal", icon: "☀️", detail: "Heatstroke risk for outdoor/field workers" });
    }
    // Winter smog (North India)
    if (month >= 10 || month === 0) {
      mods.push({ factor: "Winter Smog (AQI>300)", modifier: 8, type: "environmental", icon: "🌫️", detail: "Severe respiratory risk · Delhi NCR most affected" });
    }
  }

  const totalModifier = mods.reduce((a, m) => a + m.modifier, 0);
  return { modifiers: mods, totalModifier };
}

// ═══════════════════════════════════════════
// MOAT #1: PAYROLL-INTEGRATED PREDICTION
// ═══════════════════════════════════════════
function generateEmployeeHistory(employee) {
  // Simulate historical sick leave patterns with preceding health signals
  const patterns = [];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const sickDates = [];

  // Generate 3-6 historical sick days per employee
  const numSick = 3 + Math.floor(Math.random() * 4);
  for (let i = 0; i < numSick; i++) {
    const m = Math.floor(Math.random() * 12);
    const d = 1 + Math.floor(Math.random() * 28);
    const precursors = [];
    // Generate preceding signals (what happened 2-4 days before sick leave)
    if (Math.random() > 0.3) precursors.push("Low sleep (< 5h) for 2 days");
    if (Math.random() > 0.4) precursors.push("Mood drop to 2/5");
    if (Math.random() > 0.5) precursors.push("Fatigue reported");
    if (Math.random() > 0.6) precursors.push("Energy level 1/5");
    if (Math.random() > 0.7) precursors.push("Headache symptoms");
    if (precursors.length === 0) precursors.push("No prior check-in data");

    patterns.push({ date: `${months[m]} ${d}`, precursors, duration: 1 + Math.floor(Math.random() * 3) });
  }

  return patterns;
}

function predictSickLeave(employee, currentRisk) {
  // Simulate Bayesian prediction based on historical patterns + current signals
  const history = employee.sickHistory || [];
  const matchingPatterns = history.filter(h =>
    h.precursors.some(p =>
      (currentRisk > 50 && p.includes("Low sleep")) ||
      (currentRisk > 40 && p.includes("Mood drop")) ||
      (currentRisk > 60 && p.includes("Fatigue"))
    )
  ).length;

  const baseProb = Math.min(85, currentRisk * 0.7);
  const historyBonus = matchingPatterns * 12;
  const probability = Math.min(95, Math.round(baseProb + historyBonus));
  const daysUntil = probability > 70 ? "1-3 days" : probability > 50 ? "3-5 days" : "5-7 days";

  return { probability, daysUntil, matchingPatterns };
}

// ═══════════════════════════════════════════
// MOAT #5: INTERVENTION EFFECTIVENESS
// ═══════════════════════════════════════════
const INTERVENTIONS = [
  { id: "rest_day", name: "Rest Day Suggestion", icon: "😴", effectiveness: 67, sampleSize: 34, avgRecovery: 1.2, costPerUse: 0 },
  { id: "manager_checkin", name: "Manager Check-in", icon: "👤", effectiveness: 78, sampleSize: 28, avgRecovery: 0.8, costPerUse: 0 },
  { id: "workload_reduce", name: "Workload Reduction", icon: "📉", effectiveness: 82, sampleSize: 19, avgRecovery: 1.5, costPerUse: 0 },
  { id: "hydration", name: "Hydration Reminder", icon: "💧", effectiveness: 45, sampleSize: 52, avgRecovery: 0.5, costPerUse: 0 },
  { id: "sleep_tips", name: "Sleep Hygiene Tips", icon: "🛏️", effectiveness: 23, sampleSize: 41, avgRecovery: 3.2, costPerUse: 0 },
  { id: "doctor_consult", name: "Doctor Consultation", icon: "🩺", effectiveness: 91, sampleSize: 12, avgRecovery: 2.1, costPerUse: 200 },
  { id: "mental_health", name: "Mental Health Day", icon: "🧠", effectiveness: 74, sampleSize: 15, avgRecovery: 1.0, costPerUse: 0 },
  { id: "flex_schedule", name: "Flexible Schedule", icon: "🕐", effectiveness: 71, sampleSize: 22, avgRecovery: 2.5, costPerUse: 0 },
];

// ═══════════════════════════════════════════
// DEMO DATA GENERATOR
// ═══════════════════════════════════════════
function genTeam() {
  const depts = ["Engineering", "Sales", "Marketing", "Operations", "Finance", "HR", "Product", "Support"];
  const names = [
    { n: "Aisha M.", d: "Engineering", age: 28, sal: 18000, cond: "", type: "indoor" },
    { n: "Raj P.", d: "Engineering", age: 34, sal: 22000, cond: "Migraine", type: "indoor" },
    { n: "Fatima K.", d: "Sales", age: 31, sal: 16000, cond: "", type: "outdoor" },
    { n: "David L.", d: "Engineering", age: 42, sal: 25000, cond: "Hypertension", type: "indoor" },
    { n: "Priya S.", d: "Marketing", age: 26, sal: 14000, cond: "", type: "indoor" },
    { n: "Omar H.", d: "Operations", age: 38, sal: 15000, cond: "Diabetes", type: "outdoor" },
    { n: "Sara T.", d: "Sales", age: 29, sal: 17000, cond: "", type: "outdoor" },
    { n: "Chen W.", d: "Engineering", age: 35, sal: 24000, cond: "Asthma", type: "indoor" },
    { n: "Amina B.", d: "HR", age: 33, sal: 16000, cond: "", type: "indoor" },
    { n: "Jake R.", d: "Product", age: 30, sal: 20000, cond: "", type: "indoor" },
    { n: "Neha G.", d: "Finance", age: 27, sal: 15000, cond: "", type: "indoor" },
    { n: "Ali Z.", d: "Operations", age: 45, sal: 14000, cond: "Back Pain", type: "outdoor" },
    { n: "Emma C.", d: "Marketing", age: 24, sal: 12000, cond: "", type: "indoor" },
    { n: "Vikram N.", d: "Engineering", age: 37, sal: 23000, cond: "", type: "indoor" },
    { n: "Zara A.", d: "Support", age: 25, sal: 11000, cond: "", type: "indoor" },
    { n: "Tom B.", d: "Sales", age: 32, sal: 18000, cond: "", type: "outdoor" },
    { n: "Riya J.", d: "Finance", age: 29, sal: 16000, cond: "Anxiety", type: "indoor" },
    { n: "Hassan F.", d: "Operations", age: 41, sal: 13000, cond: "Diabetes", type: "outdoor" },
    { n: "Lucy D.", d: "Product", age: 28, sal: 19000, cond: "", type: "indoor" },
    { n: "Arjun M.", d: "Engineering", age: 36, sal: 21000, cond: "Hypertension", type: "indoor" },
  ];

  return names.map((e, i) => {
    const baseRisk = Math.random() * 80;
    const condBonus = e.cond ? 15 : 0;
    const risk = Math.min(100, Math.round(baseRisk + condBonus));
    const band = risk <= 30 ? "green" : risk <= 60 ? "yellow" : "red";
    const sickHistory = generateEmployeeHistory(e);
    const mood = 1 + Math.floor(Math.random() * 5);
    const sleep = (3 + Math.random() * 6).toFixed(1);
    const trend = (Math.random() - 0.5) * 30;
    const prediction = predictSickLeave({ sickHistory }, risk);

    return { id: i + 1, ...e, risk, band, sickHistory, mood, sleep: parseFloat(sleep), trend: Math.round(trend), prediction, dailyCost: Math.round(e.sal / 22) };
  });
}

// ── Components ──
function Card({ children, style: sx, onClick }) {
  return <div onClick={onClick} style={{ background: T.bg2, borderRadius: 12, padding: 16, boxShadow: T.sh, border: `1px solid ${T.br}`, cursor: onClick ? "pointer" : "default", transition: "all .15s", ...sx }}>{children}</div>;
}
function RBadge({ band, score }) {
  const c = { green: { bg: T.gd, c: T.g, l: "LOW" }, yellow: { bg: T.yd, c: T.y, l: "MEDIUM" }, red: { bg: T.rd, c: T.r, l: "HIGH" } };
  const s = c[band] || c.green;
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 14, background: s.bg, border: `1px solid ${s.c}25` }}>
    <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.c }} />
    <span style={{ fontSize: 9, fontWeight: 700, color: s.c }}>{s.l}</span>
    {score != null && <span style={{ fontSize: 10, fontWeight: 800, color: s.c, fontFamily: M }}>{score}</span>}
  </span>;
}
function Gauge({ score, color, size = 100 }) {
  const c = 2 * Math.PI * (size * 0.37); const o = c - (score / 100) * c;
  return <div style={{ position: "relative", width: size, height: size, margin: "0 auto" }}>
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size/2} cy={size/2} r={size*0.37} fill="none" stroke={T.br} strokeWidth={size*0.07} />
      <circle cx={size/2} cy={size/2} r={size*0.37} fill="none" stroke={color} strokeWidth={size*0.07} strokeDasharray={c} strokeDashoffset={o} strokeLinecap="round" style={{ transition: "all 1s" }} />
    </svg>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontSize: size * 0.28, fontWeight: 800, color, fontFamily: M, lineHeight: 1 }}>{score}</div>
    </div>
  </div>;
}
function SubNav({ items, active, set }) {
  return <div style={{ display: "flex", gap: 3, marginBottom: 10, overflowX: "auto", flexShrink: 0, paddingBottom: 2 }}>
    {items.map(s => <button key={s.id} onClick={() => set(s.id)} style={{ flex: "0 0 auto", padding: "6px 11px", borderRadius: 8, border: "none", background: active === s.id ? T.a : T.bg3, color: active === s.id ? "#fff" : T.tm, fontSize: 10, fontWeight: 600, cursor: "pointer", fontFamily: F, whiteSpace: "nowrap", transition: "all .15s" }}>{s.label}</button>)}
  </div>;
}

// ═══════════════════════════════════════════
// EMPLOYEE APP (Lean — 30 sec check-in)
// ═══════════════════════════════════════════
function EmployeeApp({ profile, setProfile, region }) {
  const [view, setView] = useState("status");
  const [checkins, setCheckins] = useState([]);
  const [envAlerts] = useState(() => getEnvironmentalModifiers(region));

  useEffect(() => { ld(SK.CHK, []).then(setCheckins); }, []);

  const latest = checkins[0] || null;
  const todayDone = latest && new Date(latest.date).toDateString() === new Date().toDateString();

  // Risk calc
  const calcRisk = (c) => {
    if (!c) return { score: 0, band: "green", factors: [] };
    const fs = [];
    const symS = (c.symptoms || []).reduce((a, s) => a + (SYMS.find(x => x.id === s.id)?.w || 0) * s.severity, 0);
    const symN = Math.min(100, (symS / 20) * 100);
    fs.push({ l: "Symptoms", v: symN, w: 0.30 });
    const slpD = Math.max(0, 7 - (c.sleep || 7)); const slpN = Math.min(100, (slpD / 4) * 100);
    fs.push({ l: "Sleep Deficit", v: slpN, w: 0.15 });
    const enD = Math.max(0, 5 - (c.energy || 5)); fs.push({ l: "Energy Drop", v: (enD / 4) * 100, w: 0.10 });
    const moodD = Math.max(0, 5 - (c.mood || 5)); fs.push({ l: "Mood Drop", v: (moodD / 4) * 100, w: 0.10 });
    const chronic = (profile?.conditions || "").toLowerCase();
    let chrS = 0; if (chronic.includes("diabetes")) chrS += 30; if (chronic.includes("hypertension")) chrS += 25; if (chronic.includes("asthma")) chrS += 20;
    fs.push({ l: "Chronic Risk", v: Math.min(100, chrS), w: 0.15 });
    // MOAT #3: Environmental modifier
    fs.push({ l: "Environmental", v: Math.min(100, envAlerts.totalModifier * 3), w: 0.10 });
    // Trend
    let trendS = 0;
    if (checkins.length >= 2) {
      const prev = checkins.slice(1, 5).map(h => (h.symptoms || []).reduce((a2, s2) => a2 + (SYMS.find(x => x.id === s2.id)?.w || 0) * s2.severity, 0));
      const avgP = prev.reduce((a2, b) => a2 + b, 0) / (prev.length || 1);
      trendS = Math.max(0, symS - avgP) * 5;
    }
    fs.push({ l: "Trend ↑", v: Math.min(100, trendS), w: 0.10 });

    const score = Math.round(fs.reduce((a, f2) => a + f2.v * f2.w, 0));
    const band = score <= 30 ? "green" : score <= 60 ? "yellow" : "red";
    return { score, band, factors: fs };
  };

  const risk = calcRisk(latest);

  // Check-in flow
  const [step, setStep] = useState(1);
  const [symptoms, setSymptoms] = useState([]);
  const [mood, setMood] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [sleep, setSleep] = useState(7);

  const toggleSym = (id) => setSymptoms(p => p.find(s => s.id === id) ? p.filter(s => s.id !== id) : [...p, { id, severity: 2 }]);
  const setSev = (id, sev) => setSymptoms(p => p.map(s => s.id === id ? { ...s, severity: sev } : s));
  const submit = () => {
    const e = { date: new Date().toISOString(), symptoms, mood, energy, sleep };
    const u = [e, ...checkins].slice(0, 365); setCheckins(u); sv(SK.CHK, u);
    setView("status"); setStep(1); setSymptoms([]); setMood(3); setEnergy(3); setSleep(7);
  };

  const moodEmojis = ["😢", "😕", "😐", "😊", "🤩"];

  return <div>
    <SubNav items={[
      { id: "status", label: todayDone ? "✓ Today" : "📊 Status" },
      { id: "checkin", label: todayDone ? "Done ✓" : "⚡ Check-in" },
      { id: "env", label: `🌡️ Environment${envAlerts.modifiers.length ? ` (${envAlerts.modifiers.length})` : ""}` },
      { id: "profile", label: "👤 Profile" },
    ]} active={view} set={setView} />

    {view === "status" && <div>
      <div style={{ fontSize: 18, fontWeight: 700, color: T.t, marginBottom: 2 }}>
        {new Date().getHours() < 12 ? "Good morning" : "Good afternoon"}{profile?.name ? `, ${profile.name.split(" ")[0]}` : ""}
      </div>
      <div style={{ fontSize: 12, color: T.td, marginBottom: 14 }}>{new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</div>

      {/* Environmental Alert Strip */}
      {envAlerts.modifiers.length > 0 && <div style={{ marginBottom: 10 }}>
        {envAlerts.modifiers.slice(0, 2).map((m, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", borderRadius: 8, background: T.yd, border: `1px solid ${T.y}20`, marginBottom: 4, fontSize: 11 }}>
          <span>{m.icon}</span><span style={{ color: T.y, fontWeight: 600 }}>{m.factor}</span><span style={{ color: T.td }}>+{m.modifier} risk</span>
        </div>)}
      </div>}

      {!todayDone ? <Card style={{ background: T.ad, border: `2px dashed ${T.a}40`, cursor: "pointer", textAlign: "center", padding: 22 }} onClick={() => setView("checkin")}>
        <div style={{ fontSize: 24, marginBottom: 6 }}>⚡</div>
        <div style={{ fontSize: 15, fontWeight: 700, color: T.a }}>Daily Check-in</div>
        <div style={{ fontSize: 11, color: T.tm, marginTop: 3 }}>30 seconds. Protects your health score.</div>
      </Card> : <Card>
        <div style={{ textAlign: "center", marginBottom: 10 }}>
          <div style={{ fontSize: 9, color: T.td, fontWeight: 600, letterSpacing: 1.5, marginBottom: 6 }}>YOUR RISK SCORE</div>
          <Gauge score={risk.score} color={risk.band === "green" ? T.g : risk.band === "yellow" ? T.y : T.r} size={120} />
          <div style={{ marginTop: 8 }}><RBadge band={risk.band} /></div>
        </div>
        <div style={{ borderTop: `1px solid ${T.br}`, paddingTop: 12, marginTop: 12 }}>
          <div style={{ fontSize: 9, color: T.td, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>SCORE BREAKDOWN (with environmental factors)</div>
          {risk.factors.map((f, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
            <div style={{ flex: 1, fontSize: 11, color: T.tm }}>{f.l} <span style={{ color: T.td, fontFamily: M, fontSize: 9 }}>×{(f.w * 100).toFixed(0)}%</span></div>
            <div style={{ width: 70, height: 5, borderRadius: 3, background: T.br, overflow: "hidden" }}>
              <div style={{ width: `${f.v}%`, height: "100%", borderRadius: 3, background: f.v > 60 ? T.r : f.v > 30 ? T.y : T.g }} />
            </div>
            <div style={{ width: 24, fontSize: 10, fontWeight: 600, color: T.t, fontFamily: M, textAlign: "right" }}>{Math.round(f.v)}</div>
          </div>)}
        </div>
      </Card>}
    </div>}

    {view === "checkin" && <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontSize: 15, fontWeight: 700, color: T.t }}>Daily Check-in</span>
        <span style={{ fontSize: 10, color: T.td, fontFamily: M }}>Step {step}/3</span>
      </div>
      <div style={{ width: "100%", height: 3, borderRadius: 2, background: T.br, marginBottom: 14 }}>
        <div style={{ width: `${(step / 3) * 100}%`, height: 3, borderRadius: 2, background: T.a, transition: "width .3s" }} /></div>

      {step === 1 && <Card>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 10 }}>Any symptoms?</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {SYMS.map(s => { const ac = symptoms.find(x => x.id === s.id);
            return <button key={s.id} onClick={() => toggleSym(s.id)} style={{ padding: "8px 10px", borderRadius: 8, border: `1.5px solid ${ac ? T.a : T.br}`, background: ac ? T.ad : T.bg, cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 16 }}>{s.i}</span><span style={{ fontSize: 11, fontWeight: ac ? 600 : 400, color: ac ? T.a : T.tm }}>{s.l}</span>
            </button>; })}
        </div>
        {symptoms.length > 0 && <div style={{ marginTop: 10 }}>
          <div style={{ fontSize: 10, color: T.td, fontWeight: 600, marginBottom: 4 }}>SEVERITY (1=Mild 3=Severe)</div>
          {symptoms.map(s => <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
            <span style={{ fontSize: 11, color: T.tm, width: 70 }}>{SYMS.find(x => x.id === s.id)?.l}</span>
            {[1, 2, 3].map(n => <button key={n} onClick={() => setSev(s.id, n)} style={{ width: 28, height: 24, borderRadius: 5, border: `1px solid ${s.severity === n ? T.a : T.br}`, background: s.severity === n ? T.ad : "#fff", color: s.severity === n ? T.a : T.td, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>{n}</button>)}
          </div>)}
        </div>}
        <button onClick={() => setStep(2)} style={{ marginTop: 12, width: "100%", padding: "11px", borderRadius: 8, border: "none", background: T.a, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: F }}>
          {symptoms.length === 0 ? "No symptoms → Next" : "Next →"}</button>
      </Card>}

      {step === 2 && <Card>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 12 }}>How are you feeling?</div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 10, color: T.td, fontWeight: 600, marginBottom: 6 }}>MOOD</div>
          <div style={{ display: "flex", gap: 5 }}>{moodEmojis.map((e, i) =>
            <button key={i} onClick={() => setMood(i + 1)} style={{ flex: 1, padding: "8px 2px", borderRadius: 8, border: `1.5px solid ${mood === i + 1 ? T.a : T.br}`, background: mood === i + 1 ? T.ad : "#fff", cursor: "pointer", textAlign: "center" }}>
              <div style={{ fontSize: 20 }}>{e}</div></button>)}</div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 10, color: T.td, fontWeight: 600, marginBottom: 6 }}>ENERGY</div>
          <div style={{ display: "flex", gap: 5 }}>{[1, 2, 3, 4, 5].map(n =>
            <button key={n} onClick={() => setEnergy(n)} style={{ flex: 1, padding: "8px 2px", borderRadius: 8, border: `1.5px solid ${energy === n ? T.a : T.br}`, background: energy === n ? T.ad : "#fff", cursor: "pointer", fontSize: 12 }}>{"⚡".repeat(n)}</button>)}</div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={() => setStep(1)} style={{ flex: 1, padding: "10px", borderRadius: 8, border: `1px solid ${T.br}`, background: "#fff", color: T.tm, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>← Back</button>
          <button onClick={() => setStep(3)} style={{ flex: 2, padding: "10px", borderRadius: 8, border: "none", background: T.a, color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Next →</button>
        </div>
      </Card>}

      {step === 3 && <Card>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 12 }}>Sleep last night</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <input type="range" min="0" max="12" step="0.5" value={sleep} onChange={e => setSleep(parseFloat(e.target.value))} style={{ flex: 1, accentColor: T.a }} />
          <div style={{ fontSize: 20, fontWeight: 700, color: sleep < 5 ? T.r : sleep < 7 ? T.y : T.g, fontFamily: M, minWidth: 36, textAlign: "center" }}>{sleep}h</div>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
          <button onClick={() => setStep(2)} style={{ flex: 1, padding: "10px", borderRadius: 8, border: `1px solid ${T.br}`, background: "#fff", color: T.tm, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>← Back</button>
          <button onClick={submit} style={{ flex: 2, padding: "10px", borderRadius: 8, border: "none", background: T.g, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>✓ Submit</button>
        </div>
      </Card>}
    </div>}

    {view === "env" && <div>
      <div style={{ fontSize: 15, fontWeight: 700, color: T.t, marginBottom: 4 }}>🌡️ Environmental Risk Layer</div>
      <div style={{ fontSize: 11, color: T.td, marginBottom: 12 }}>Region-specific factors affecting your health score</div>
      {envAlerts.modifiers.length === 0 ? <Card style={{ textAlign: "center", padding: 24 }}>
        <div style={{ fontSize: 28, marginBottom: 6 }}>✅</div>
        <div style={{ fontSize: 13, fontWeight: 600, color: T.g }}>No environmental risks active</div>
      </Card> : envAlerts.modifiers.map((m, i) => <Card key={i} style={{ marginBottom: 8, borderLeft: `3px solid ${T.y}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{ fontSize: 22 }}>{m.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.t }}>{m.factor}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 2 }}>
              <span style={{ padding: "1px 7px", borderRadius: 10, fontSize: 9, fontWeight: 600, background: T.yd, color: T.y }}>+{m.modifier} risk points</span>
              <span style={{ padding: "1px 7px", borderRadius: 10, fontSize: 9, fontWeight: 600, background: T.bg3, color: T.td }}>{m.type}</span>
            </div>
          </div>
        </div>
        <div style={{ fontSize: 11, color: T.tm, lineHeight: 1.6 }}>{m.detail}</div>
      </Card>)}
      <div style={{ fontSize: 9, color: T.td, marginTop: 8, textAlign: "center" }}>Environmental data auto-applied to risk scoring · Updated daily</div>
    </div>}

    {view === "profile" && <ProfileView profile={profile} setProfile={setProfile} />}
  </div>;
}

function ProfileView({ profile, setProfile }) {
  const [saved, setSaved] = useState(false);
  const upd = (k, v) => { const u = { ...profile, [k]: v }; setProfile(u); sv(SK.PRO, u); };
  const doSave = () => { sv(SK.PRO, profile); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return <div>
    <div style={{ fontSize: 15, fontWeight: 700, color: T.t, marginBottom: 10 }}>Your Profile</div>
    <Card>{[
      { k: "name", l: "Name", p: "Full name" }, { k: "age", l: "Age", p: "30", t: "number" },
      { k: "dept", l: "Department", p: "Engineering" }, { k: "conditions", l: "Conditions", p: "e.g., Diabetes, Asthma" },
      { k: "medications", l: "Medications", p: "e.g., Metformin" },
    ].map(f => <div key={f.k} style={{ marginBottom: 8 }}>
      <label style={{ fontSize: 9, color: T.td, fontWeight: 600, display: "block", marginBottom: 2, letterSpacing: .5, textTransform: "uppercase" }}>{f.l}</label>
      <input type={f.t || "text"} value={profile[f.k] || ""} onChange={e => upd(f.k, e.target.value)} placeholder={f.p}
        style={{ width: "100%", padding: "9px 10px", borderRadius: 7, border: `1.5px solid ${T.br}`, background: T.bg, color: T.t, fontSize: 12, fontFamily: F, outline: "none", boxSizing: "border-box" }} />
    </div>)}
    <button onClick={doSave} style={{ width: "100%", padding: "11px", borderRadius: 8, border: "none", background: saved ? T.g : T.a, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: F, transition: "all .3s" }}>
      {saved ? "✓ Saved!" : "Save Profile"}</button>
    </Card>
  </div>;
}

// ═══════════════════════════════════════════
// EMPLOYER DASHBOARD (CFO-GRADE)
// ═══════════════════════════════════════════
function EmployerDash({ region }) {
  const [team] = useState(() => genTeam());
  const [view, setView] = useState("overview");
  const env = getEnvironmentalModifiers(region);

  const green = team.filter(e => e.band === "green").length;
  const yellow = team.filter(e => e.band === "yellow").length;
  const red = team.filter(e => e.band === "red").length;
  const avgRisk = Math.round(team.reduce((a, e) => a + e.risk, 0) / team.length);

  // Department economics
  const depts = {};
  team.forEach(e => {
    if (!depts[e.d]) depts[e.d] = { name: e.d, emps: [], totalSal: 0, totalRisk: 0 };
    depts[e.d].emps.push(e);
    depts[e.d].totalSal += e.sal;
    depts[e.d].totalRisk += e.risk;
  });

  return <div>
    <SubNav items={[
      { id: "overview", label: "📊 Overview" },
      { id: "pnl", label: "💰 P&L Impact" },
      { id: "predict", label: "🔮 Predictions" },
      { id: "dept", label: "🏢 Departments" },
      { id: "env_dash", label: "🌡️ Environmental" },
      { id: "intervene", label: "🧬 Interventions" },
      { id: "risk_map", label: "🗺️ Risk Map" },
    ]} active={view} set={setView} />

    {/* ═══ OVERVIEW ═══ */}
    {view === "overview" && <div>
      <Card style={{ textAlign: "center", marginBottom: 10 }}>
        <div style={{ fontSize: 9, color: T.td, fontWeight: 600, letterSpacing: 1.5, marginBottom: 6 }}>TEAM HEALTH SCORE</div>
        <Gauge score={100 - avgRisk} color={avgRisk <= 30 ? T.g : avgRisk <= 60 ? T.y : T.r} size={110} />
        <div style={{ fontSize: 11, color: T.tm, marginTop: 6 }}>{team.length} employees · {Object.keys(depts).length} departments</div>
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginBottom: 10 }}>
        {[{ l: "Low Risk", v: green, c: T.g, bg: T.gd }, { l: "Medium", v: yellow, c: T.y, bg: T.yd }, { l: "High Risk", v: red, c: T.r, bg: T.rd }].map((x, i) =>
          <Card key={i} style={{ textAlign: "center", padding: 12, background: x.bg, border: `1px solid ${x.c}20` }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: x.c, fontFamily: M }}>{x.v}</div>
            <div style={{ fontSize: 9, color: x.c, fontWeight: 600 }}>{x.l}</div>
          </Card>)}
      </div>
      <Card>
        <div style={{ fontSize: 9, color: T.td, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>RISK DISTRIBUTION</div>
        <div style={{ height: 8, borderRadius: 4, display: "flex", overflow: "hidden" }}>
          <div style={{ width: `${(green / team.length) * 100}%`, background: T.g }} />
          <div style={{ width: `${(yellow / team.length) * 100}%`, background: T.y }} />
          <div style={{ width: `${(red / team.length) * 100}%`, background: T.r }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, fontSize: 9, color: T.td }}>
          <span>{((green / team.length) * 100).toFixed(0)}%</span><span>{((yellow / team.length) * 100).toFixed(0)}%</span><span>{((red / team.length) * 100).toFixed(0)}%</span>
        </div>
      </Card>
      {env.modifiers.length > 0 && <Card style={{ marginTop: 10, borderLeft: `3px solid ${T.y}` }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: T.y, marginBottom: 4 }}>🌡️ Active Environmental Risks</div>
        {env.modifiers.map((m, i) => <div key={i} style={{ fontSize: 11, color: T.tm, padding: "2px 0" }}>{m.icon} {m.factor} (+{m.modifier})</div>)}
      </Card>}
    </div>}

    {/* ═══ MOAT #2: P&L IMPACT ENGINE ═══ */}
    {view === "pnl" && <div>
      <div style={{ fontSize: 15, fontWeight: 700, color: T.t, marginBottom: 2 }}>💰 Real-Time P&L Impact</div>
      <div style={{ fontSize: 10, color: T.td, marginBottom: 10 }}>CFO-grade cost exposure — not wellness scores</div>

      {(() => {
        const highRisk = team.filter(e => e.band === "red");
        const projectedSickDays = highRisk.reduce((a, e) => a + (e.prediction.probability > 60 ? 2 : 1), 0);
        const salaryCost = highRisk.reduce((a, e) => a + e.dailyCost * (e.prediction.probability > 60 ? 2 : 1), 0);
        const productivityCost = Math.round(salaryCost * 0.4);
        const replacementCost = highRisk.length * 500;
        const insuranceProb = highRisk.filter(e => e.cond).length;
        const totalExposure = salaryCost + productivityCost + replacementCost;
        const monthlyAppCost = team.length * 400;
        const netSaving = totalExposure - monthlyAppCost;

        return <>
          <Card style={{ background: T.rd, border: `1px solid ${T.r}20`, marginBottom: 10 }}>
            <div style={{ fontSize: 9, color: T.r, fontWeight: 700, letterSpacing: 1, marginBottom: 8 }}>THIS MONTH'S HEALTH COST EXPOSURE</div>
            <div style={{ fontSize: 11, color: T.t, lineHeight: 2.2 }}>
              {[{ l: `${highRisk.length} employees HIGH risk → projected ${projectedSickDays} sick days`, v: "" },
                { l: "Salary cost (sick days)", v: `₹${salaryCost.toLocaleString()}` },
                { l: "Productivity loss (40% of salary)", v: `₹${productivityCost.toLocaleString()}` },
                { l: "Temp replacement cost", v: `₹${replacementCost.toLocaleString()}` },
                { l: `Insurance claim probability`, v: `${insuranceProb} employees` },
              ].map((r, i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", borderBottom: i < 4 ? `1px solid ${T.r}15` : "none" }}>
                <span>{r.l}</span><span style={{ fontFamily: M, fontWeight: 600 }}>{r.v}</span>
              </div>)}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, padding: "8px 0 0", borderTop: `2px solid ${T.r}30` }}>
              <span style={{ fontSize: 13, fontWeight: 800 }}>TOTAL EXPOSURE</span>
              <span style={{ fontSize: 18, fontWeight: 900, color: T.r, fontFamily: M }}>₹{totalExposure.toLocaleString()}</span>
            </div>
          </Card>

          <Card style={{ background: T.gd, border: `1px solid ${T.g}20` }}>
            <div style={{ fontSize: 9, color: T.g, fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>WITH HEALTHGUARD</div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "4px 0" }}>
              <span style={{ color: T.tm }}>Monthly app cost ({team.length} × ₹400)</span>
              <span style={{ fontFamily: M, fontWeight: 600 }}>₹{monthlyAppCost.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "4px 0" }}>
              <span style={{ color: T.tm }}>Estimated monthly savings</span>
              <span style={{ fontFamily: M, fontWeight: 600, color: T.g }}>₹{totalExposure.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, paddingTop: 6, borderTop: `2px solid ${T.g}30` }}>
              <span style={{ fontSize: 13, fontWeight: 800 }}>NET VALUE</span>
              <span style={{ fontSize: 18, fontWeight: 900, color: T.g, fontFamily: M }}>₹{netSaving.toLocaleString()}/mo</span>
            </div>
          </Card>
        </>;
      })()}
    </div>}

    {/* ═══ MOAT #1: PAYROLL-INTEGRATED PREDICTIONS ═══ */}
    {view === "predict" && <div>
      <div style={{ fontSize: 15, fontWeight: 700, color: T.t, marginBottom: 2 }}>🔮 Sick Leave Predictions</div>
      <div style={{ fontSize: 10, color: T.td, marginBottom: 10 }}>Based on personal history + current signals + environmental factors</div>
      {team.filter(e => e.prediction.probability > 40).sort((a, b) => b.prediction.probability - a.prediction.probability).map(e => (
        <Card key={e.id} style={{ marginBottom: 6, padding: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.t }}>{e.n}</div>
              <div style={{ fontSize: 10, color: T.td }}>{e.d} · {e.age}y{e.cond ? ` · ${e.cond}` : ""}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: e.prediction.probability > 70 ? T.r : T.y, fontFamily: M }}>{e.prediction.probability}%</div>
              <div style={{ fontSize: 9, color: T.td }}>in {e.prediction.daysUntil}</div>
            </div>
          </div>
          {/* Historical Pattern */}
          <div style={{ background: T.bg, borderRadius: 8, padding: 8, border: `1px solid ${T.br}` }}>
            <div style={{ fontSize: 8, color: T.td, fontWeight: 600, letterSpacing: .5, marginBottom: 4 }}>HISTORICAL SICK LEAVE PATTERN</div>
            {e.sickHistory.slice(0, 2).map((h, i) => <div key={i} style={{ fontSize: 10, color: T.tm, padding: "2px 0", borderBottom: i === 0 ? `1px solid ${T.br}` : "none" }}>
              <span style={{ fontFamily: M, color: T.r, fontSize: 9 }}>{h.date}</span> · {h.duration}d leave · Preceded by: {h.precursors[0]}
            </div>)}
            {e.prediction.matchingPatterns > 0 && <div style={{ fontSize: 10, color: T.r, fontWeight: 600, marginTop: 4 }}>
              ⚠️ Current signals match {e.prediction.matchingPatterns} historical pattern(s)
            </div>}
          </div>
          <div style={{ fontSize: 10, color: T.tm, marginTop: 6 }}>
            💰 Potential cost if absent: <span style={{ fontWeight: 700, color: T.r, fontFamily: M }}>₹{(e.dailyCost * 2).toLocaleString()}</span> (2-day estimate)
          </div>
        </Card>
      ))}
    </div>}

    {/* ═══ MOAT #4: DEPARTMENT HEALTH ECONOMICS ═══ */}
    {view === "dept" && <div>
      <div style={{ fontSize: 15, fontWeight: 700, color: T.t, marginBottom: 2 }}>🏢 Department Health Economics</div>
      <div style={{ fontSize: 10, color: T.td, marginBottom: 10 }}>FP&A for Health — by department</div>
      {Object.values(depts).sort((a, b) => (b.totalRisk / b.emps.length) - (a.totalRisk / a.emps.length)).map((d, i) => {
        const avgR = Math.round(d.totalRisk / d.emps.length);
        const band = avgR <= 30 ? "green" : avgR <= 60 ? "yellow" : "red";
        const highR = d.emps.filter(e => e.band === "red").length;
        const projSick = d.emps.reduce((a, e) => a + (e.risk > 60 ? 2 : e.risk > 30 ? 0.5 : 0), 0);
        const costExposure = Math.round(d.emps.reduce((a, e) => a + (e.risk > 50 ? e.dailyCost * 1.5 : 0), 0));
        const topRisk = d.emps.filter(e => e.risk > 40).length > d.emps.length * 0.5 ? "Burnout" : d.emps.some(e => e.cond) ? "Chronic flare" : "Standard";
        const recommendation = topRisk === "Burnout" ? "Consider flexible Fridays — could reduce risk ~22%" : topRisk === "Chronic flare" ? "Schedule preventive health checks this quarter" : "Status healthy — maintain current wellness approach";

        return <Card key={i} style={{ marginBottom: 8, borderLeft: `3px solid ${band === "red" ? T.r : band === "yellow" ? T.y : T.g}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: T.t }}>{d.name}</div>
              <div style={{ fontSize: 10, color: T.td }}>{d.emps.length} employees</div>
            </div>
            <RBadge band={band} score={avgR} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginBottom: 8 }}>
            {[{ l: "Proj. Sick Days", v: projSick.toFixed(0), c: T.r },
              { l: "Cost Exposure", v: `₹${(costExposure / 1000).toFixed(0)}K`, c: T.r },
              { l: "High Risk", v: highR, c: highR > 0 ? T.r : T.g },
            ].map((x, j) => <div key={j} style={{ textAlign: "center", background: T.bg, borderRadius: 6, padding: 6 }}>
              <div style={{ fontSize: 8, color: T.td }}>{x.l}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: x.c, fontFamily: M }}>{x.v}</div>
            </div>)}
          </div>
          <div style={{ fontSize: 10, color: T.tm, marginBottom: 2 }}>Top risk: <span style={{ fontWeight: 600, color: T.y }}>{topRisk}</span></div>
          <div style={{ fontSize: 10, color: T.g, fontWeight: 600 }}>💡 {recommendation}</div>
        </Card>;
      })}
    </div>}

    {/* ═══ MOAT #3: ENVIRONMENTAL DASHBOARD ═══ */}
    {view === "env_dash" && <div>
      <div style={{ fontSize: 15, fontWeight: 700, color: T.t, marginBottom: 2 }}>🌡️ Environmental Risk Intelligence</div>
      <div style={{ fontSize: 10, color: T.td, marginBottom: 10 }}>GCC-specific · Auto-applied to all risk scores</div>

      {env.modifiers.length === 0 ? <Card style={{ textAlign: "center", padding: 20 }}>
        <div style={{ fontSize: 28, marginBottom: 6 }}>✅</div>
        <div style={{ color: T.g, fontWeight: 600, fontSize: 13 }}>No active environmental risks</div>
      </Card> : <>
        <Card style={{ marginBottom: 10, background: T.yd, border: `1px solid ${T.y}20` }}>
          <div style={{ fontSize: 9, color: T.y, fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>TOTAL ENVIRONMENTAL RISK MODIFIER</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: T.y, fontFamily: M }}>+{env.totalModifier} <span style={{ fontSize: 12, fontWeight: 400, color: T.tm }}>risk points per employee</span></div>
        </Card>
        {env.modifiers.map((m, i) => <Card key={i} style={{ marginBottom: 6, borderLeft: `3px solid ${T.y}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 20 }}>{m.icon}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700 }}>{m.factor}</div>
                <div style={{ fontSize: 10, color: T.td }}>{m.type} factor</div>
              </div>
            </div>
            <span style={{ fontSize: 16, fontWeight: 800, color: T.y, fontFamily: M }}>+{m.modifier}</span>
          </div>
          <div style={{ fontSize: 11, color: T.tm, marginTop: 6, lineHeight: 1.5 }}>{m.detail}</div>
          <div style={{ fontSize: 10, color: T.a, fontWeight: 600, marginTop: 4 }}>
            Affected: {team.filter(e => m.type === "seasonal" || (m.factor.includes("Heat") && e.type === "outdoor")).length} employees
          </div>
        </Card>)}
        <Card style={{ marginTop: 6 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: T.p, marginBottom: 4 }}>🌍 REGIONAL PROTOCOLS</div>
          {["Monitor outdoor workers every 2 hours during heat advisory", "Ensure hydration stations are accessible across all floors", "Adjust shift timing for outdoor teams (6AM-2PM vs 9AM-6PM)", "Schedule preventive health checks before high-risk seasons"].map((p, i) =>
            <div key={i} style={{ fontSize: 11, color: T.tm, padding: "3px 0" }}>📋 {p}</div>)}
        </Card>
      </>}
    </div>}

    {/* ═══ MOAT #5: INTERVENTION EFFECTIVENESS ═══ */}
    {view === "intervene" && <div>
      <div style={{ fontSize: 15, fontWeight: 700, color: T.t, marginBottom: 2 }}>🧬 Intervention Effectiveness</div>
      <div style={{ fontSize: 10, color: T.td, marginBottom: 10 }}>What actually works vs what doesn't — data-driven</div>

      <Card style={{ marginBottom: 10, background: T.gd, border: `1px solid ${T.g}20` }}>
        <div style={{ fontSize: 9, color: T.g, fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>TOP INSIGHT</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: T.t, lineHeight: 1.6 }}>
          For employees with burnout pattern in Engineering, <span style={{ color: T.g }}>workload reduction is 3.5× more effective</span> than sleep hygiene tips.
        </div>
      </Card>

      {INTERVENTIONS.sort((a, b) => b.effectiveness - a.effectiveness).map((int, i) => (
        <Card key={i} style={{ marginBottom: 6, padding: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 18 }}>{int.icon}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: T.t }}>{int.name}</div>
                <div style={{ fontSize: 9, color: T.td }}>Sample: {int.sampleSize} cases · Avg recovery: {int.avgRecovery} days</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: int.effectiveness >= 70 ? T.g : int.effectiveness >= 50 ? T.y : T.r, fontFamily: M }}>{int.effectiveness}%</div>
              <div style={{ fontSize: 8, color: T.td }}>effective</div>
            </div>
          </div>
          <div style={{ height: 6, borderRadius: 3, background: T.br, overflow: "hidden" }}>
            <div style={{ width: `${int.effectiveness}%`, height: "100%", borderRadius: 3, background: int.effectiveness >= 70 ? T.g : int.effectiveness >= 50 ? T.y : T.r, transition: "width 0.5s" }} />
          </div>
          {int.costPerUse > 0 && <div style={{ fontSize: 9, color: T.td, marginTop: 4 }}>Cost: ₹{int.costPerUse} per use</div>}
        </Card>
      ))}

      <Card style={{ marginTop: 6, background: T.pd, border: `1px solid ${T.p}20` }}>
        <div style={{ fontSize: 9, color: T.p, fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>🧠 WHY THIS IS YOUR MOAT</div>
        <div style={{ fontSize: 11, color: T.tm, lineHeight: 1.7 }}>
          Competitors can copy your UI. They can't copy 12 months of intervention-outcome data. Every action tracked → effectiveness scored → recommendations improve. <span style={{ fontWeight: 600, color: T.p }}>This gets smarter every month.</span>
        </div>
      </Card>
    </div>}

    {/* ═══ RISK MAP ═══ */}
    {view === "risk_map" && <div>
      <div style={{ fontSize: 15, fontWeight: 700, color: T.t, marginBottom: 10 }}>🗺️ Employee Risk Map</div>
      {team.sort((a, b) => b.risk - a.risk).map(e => (
        <Card key={e.id} style={{ marginBottom: 4, padding: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: T.t }}>{e.n}</div>
              <div style={{ fontSize: 9, color: T.td }}>{e.d} · {e.age}y{e.cond ? ` · ${e.cond}` : ""}{e.type === "outdoor" ? " · 🌤️ Outdoor" : ""}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <RBadge band={e.band} score={e.risk} />
              {e.prediction.probability > 50 && <div style={{ fontSize: 8, color: T.r, fontFamily: M, marginTop: 2 }}>🔮 {e.prediction.probability}% sick leave prob</div>}
            </div>
          </div>
        </Card>
      ))}
    </div>}
  </div>;
}

// ═══════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════
export default function HealthGuardV2() {
  const [role, setRole] = useState("employer");
  const [profile, setProfile] = useState({});
  const [region, setRegion] = useState("UAE");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { ld(SK.PRO, {}).then(p => { setProfile(p); setLoaded(true); }); }, []);

  if (!loaded) return <div style={{ background: T.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F }}>
    <div style={{ fontSize: 13, color: T.a, fontWeight: 600 }}>Loading HealthGuard AI...</div>
  </div>;

  return <div style={{ background: T.bg, minHeight: "100vh", fontFamily: F, maxWidth: 520, margin: "0 auto" }}>
    <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    input:focus{border-color:${T.a}!important;outline:none}
    input[type="range"]{-webkit-appearance:none;height:5px;border-radius:3px;background:${T.br}}
    input[type="range"]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:${T.a};cursor:pointer}`}</style>

    {/* Header */}
    <div style={{ padding: "12px 16px", background: T.bg2, borderBottom: `1px solid ${T.br}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: `linear-gradient(135deg, ${T.a}, #3B82F6)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 900 }}>H</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: T.t }}>HealthGuard AI</div>
          <div style={{ fontSize: 8, color: T.a, fontWeight: 600, letterSpacing: 1 }}>CFO'S HEALTH COST INTELLIGENCE</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        <select value={region} onChange={e => setRegion(e.target.value)} style={{ padding: "4px 8px", borderRadius: 6, border: `1px solid ${T.br}`, background: T.bg, fontSize: 10, fontFamily: F, color: T.tm }}>
          <option value="UAE">🇦🇪 UAE</option><option value="India">🇮🇳 India</option>
        </select>
        <div style={{ display: "flex", borderRadius: 8, background: T.bg3, overflow: "hidden", border: `1px solid ${T.br}` }}>
          {[{ id: "employee", l: "Employee" }, { id: "employer", l: "Employer" }].map(r =>
            <button key={r.id} onClick={() => setRole(r.id)} style={{ padding: "5px 10px", border: "none", background: role === r.id ? T.a : "transparent", color: role === r.id ? "#fff" : T.tm, fontSize: 10, fontWeight: 600, cursor: "pointer", fontFamily: F }}>{r.l}</button>)}
        </div>
      </div>
    </div>

    {/* Content */}
    <div style={{ padding: "14px 16px" }} key={role + region}>
      {role === "employee" && <EmployeeApp profile={profile} setProfile={setProfile} region={region} />}
      {role === "employer" && <EmployerDash region={region} />}
    </div>

    {/* Footer */}
    <div style={{ padding: "10px 16px", textAlign: "center", borderTop: `1px solid ${T.br}` }}>
      <div style={{ fontSize: 8, color: T.td }}>HealthGuard AI · Risk indication, not diagnosis · CFO-grade health cost intelligence · © 2026</div>
    </div>
  </div>;
}
