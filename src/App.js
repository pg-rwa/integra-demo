import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ReferenceLine, ResponsiveContainer } from "recharts";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
@import url('https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;700&display=swap');

:root {
  --bg:       #FAFAF8;
  --s1:       #FFFFFF;
  --s2:       #F5F5F2;
  --white:    #FFFFFF;
  --border:   rgba(0,0,0,0.08);
  --border2:  rgba(0,0,0,0.15);
  --text:     #1A1A1F;
  --muted:    #6B7280;
  --muted2:   #6B6B76;

  --primary:  #FF6D49;
  --primary-d:#FC4E23;
  --grad:     linear-gradient(135deg,#F34499,#FF4F2E);
  --grad-full:linear-gradient(135deg,#FFAFD6,#F34499,#FC4E23,#F71227);

  --green:    #1FC16B;
  --green-bg: rgba(31,193,107,0.08);
  --green-b:  rgba(31,193,107,0.20);

  --amber:    #FA7319;
  --amber-bg: rgba(250,115,25,0.08);
  --amber-b:  rgba(250,115,25,0.20);

  --red:      #FA3748;
  --red-bg:   rgba(250,55,72,0.08);
  --red-b:    rgba(250,55,72,0.20);

  --blue:     #335CFF;
  --blue-bg:  rgba(51,92,255,0.08);
  --blue-b:   rgba(51,92,255,0.20);

  --teal:     #00A186;
  --pink:     #F34499;
  --gold:     #FFC17A;

  --font:     "Euclid Circular B", Verdana, system-ui, sans-serif;
  --mono:     "Geist Mono", ui-monospace, SFMono-Regular, monospace;
}
[data-theme="dark"] {
  --bg:       #0A0A0F;
  --s1:       rgba(23,23,28,0.9);
  --s2:       rgba(31,31,38,0.6);
  --white:    rgba(23,23,28,0.9);
  --border:   rgba(255,255,255,0.08);
  --border2:  rgba(255,255,255,0.15);
  --text:     #E6E6E6;
  --muted:    #6B7280;
  --muted2:   #A3A3A3;
  --green-bg: rgba(31,193,107,0.10);
  --green-b:  rgba(31,193,107,0.25);
  --amber-bg: rgba(250,115,25,0.10);
  --amber-b:  rgba(250,115,25,0.25);
  --red-bg:   rgba(250,55,72,0.10);
  --red-b:    rgba(250,55,72,0.25);
  --blue-bg:  rgba(51,92,255,0.10);
  --blue-b:   rgba(51,92,255,0.25);
}
body{background: var(--bg);color:var(--text);font-family: var(--font);font-size:14px;line-height:1.5}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:var(--s1)}::-webkit-scrollbar-thumb{background:var(--border2);border-radius:2px}
.fade{animation:fi .3s ease both}
@keyframes fi{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
.shell{display:flex;min-height:100vh}
.sidebar{width:216px;flex-shrink:0;background:var(--white);border-right:1px solid var(--border);display:flex;flex-direction:column;position:sticky;top:0;height:100vh;overflow-y:auto}
.main{flex:1;display:flex;flex-direction:column;min-width:0}
.topbar{height:52px;background:var(--white);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 24px;gap:16px;position:sticky;top:0;z-index:50}
.content{flex:1;padding:28px;max-width:1180px;width:100%;margin:0 auto}
.card{background:var(--white);border:1px solid var(--border);border-radius:var(--radius);padding:20px;box-shadow:var(--shadow)}
.card-flush{background:var(--white);border:1px solid var(--border);border-radius:var(--radius)}
.inset{background:var(--s1);border:1px solid var(--border);border-radius:8px;padding:14px}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.heading{font-family:var(--fh)}.mono { font-family: var(--mono); }
.label{font-size:11px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}
.badge{display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:100px;font-size:11.5px;font-weight:600}
.badge-green{background:var(--green-bg);color:var(--green);border:1px solid var(--green-b)}
.badge-red{background:var(--red-bg);color:var(--red);border:1px solid var(--red-b)}
.badge-amber{background:var(--amber-bg);color:var(--amber);border:1px solid var(--amber-b)}
.badge-blue{background:var(--blue-bg);color:var(--blue);border:1px solid var(--blue-b)}
.badge-gray{background:var(--s1);color:var(--muted2);border:1px solid var(--border)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:9px 18px;border-radius:8px;border:none;font-family:var(--fb);font-size:13.5px;font-weight:600;cursor:pointer;transition:all .18s}
.btn-primary { background: var(--grad); color:#fff; border:none; }
.btn-primary:hover { background: linear-gradient(135deg,#FC4E23,#F34499); }
.btn-secondary{background:var(--white);color:var(--text);border:1px solid var(--border2)}
.btn-secondary:hover{border-color:var(--text)}
.btn-ghost{background:transparent;color:var(--muted2);border:1px solid var(--border)}
.btn-ghost:hover{color:var(--text);border-color:var(--border2)}
.btn-green{background:var(--green-bg);color:var(--green);border:1px solid var(--green-b)}
.btn-green:hover{background:#dcfce7}
.btn-red{background:var(--red-bg);color:var(--red);border:1px solid var(--red-b)}
.btn-red:hover{background:#fee2e2}
.btn-sm{padding:6px 12px;font-size:12.5px}
.btn:disabled{opacity:.4;cursor:not-allowed;transform:none!important;box-shadow:none!important}
input[type=range]{-webkit-appearance:none;width:100%;height:3px;background:var(--border2);border-radius:2px;outline:none;border:none;padding:0;cursor:pointer}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:var(--grad);cursor:pointer;box-shadow:0 2px 6px rgba(255,110,100,.4)}
table{width:100%;border-collapse:collapse}
th{text-align:left;padding:8px 12px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border-bottom:1px solid var(--border)}
td{padding:12px;border-bottom:1px solid var(--border);vertical-align:middle}
tr:last-child td{border-bottom:none}
tr:hover td{background:var(--s1)}
.tr-amber td{background:var(--amber-bg)!important}
.tr-red td{background:var(--red-bg)!important}
.div{height:1px;background:var(--border);margin:16px 0}
.notify{padding:12px 16px;border-radius:8px;font-size:13.5px}
.notify-g{background:var(--green-bg);border:1px solid var(--green-b);color:var(--green)}
.notify-r{background:var(--red-bg);border:1px solid var(--red-b);color:var(--red)}
.notify-b{background:var(--blue-bg);border:1px solid var(--blue-b);color:var(--blue)}
.notify-a{background:var(--amber-bg);border:1px solid var(--amber-b);color:var(--amber)}
.stat-val{font-size:26px;font-weight:700;line-height:1.1;margin:4px 0 2px}
.pbar{height:5px;border-radius:3px;background:var(--s2);overflow:hidden}
.pfill{height:100%;border-radius:3px;transition:width .8s ease}
.check-item{display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px solid var(--border)}
.check-item:last-child{border-bottom:none}
.check-icon{width:20px;height:20px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:11px;margin-top:1px}
.tl-item{display:flex;gap:14px;position:relative;padding-bottom:20px}
.tl-item:last-child{padding-bottom:0}
.tl-item::after{content:'';position:absolute;left:9px;top:22px;bottom:0;width:2px;background:var(--border)}
.tl-item:last-child::after{display:none}
.tl-dot{width:20px;height:20px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:10px;border:2px solid}
.grad-text{background:var(--grad);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.nav-item{display:flex;align-items:center;gap:9px;padding:8px 16px;font-size:13px;color:var(--muted2);cursor:pointer;border-radius:6px;margin:1px 8px;transition:all .15s}
.nav-item:hover{background:var(--s1);color:var(--text)}
.nav-item.active{background:linear-gradient(135deg,rgba(255,110,199,.1),rgba(255,140,66,.1));color:var(--text);font-weight:600}
@keyframes tokenAnim0{0%{left:0;opacity:1}100%{left:calc(100% - 26px);opacity:0}}
@keyframes tokenAnim1{0%{left:28px;opacity:1}100%{left:calc(100% - 0px);opacity:0}}
@keyframes tokenAnim2{0%{left:56px;opacity:1}100%{left:calc(100% + 26px);opacity:0}}

@media (max-width: 768px) {
  .shell { flex-direction: column; }

  .sidebar {
    width: 100%;
    height: auto;
    flex-direction: row;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 0;
    border-right: none;
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 50;
    flex-wrap: nowrap;
    align-items: center;
    gap: 0;
  }

  .sidebar > div:first-child { display: none; }
  .sidebar > div:nth-child(2) { display: none; }

  .nav-item {
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 8px 12px;
    min-width: 72px;
    border-left: none;
    border-bottom: 3px solid transparent;
    border-radius: 0;
    gap: 3px;
    white-space: nowrap;
  }

  .nav-item.active {
    border-bottom: 3px solid var(--primary);
    background: var(--s2);
  }

  .nav-item > div:first-child { display: none; }
  .nav-item > div:last-child { display: none; }

  .nav-item > div:nth-child(2) {
    font-size: 11px;
    text-align: center;
  }

  .main { min-width: 0; }

  .topbar {
    padding: 10px 14px;
    flex-wrap: wrap;
    gap: 8px;
  }

  .topbar > div:first-child { font-size: 13px; }

  .content { padding: 14px; }

  .g2, .g4 {
    grid-template-columns: 1fr !important;
  }

  .card { padding: 14px; }
  .card-flush { overflow-x: auto; }

  table { font-size: 12px; min-width: 480px; }

  .heading { font-size: 22px !important; }

  .btn { font-size: 13px; padding: 9px 14px; }

  input[type="range"] { width: 100%; }

  .sidebar > div[style*="flex:1"] { display: none; }
  .sidebar > div:last-child {
    display: none;
  }
}

@media (max-width: 480px) {
  .content { padding: 10px; }
  .card { padding: 12px; }
  .topbar { padding: 8px 10px; }
  .nav-item { min-width: 60px; padding: 6px 8px; }
  .nav-item > div:nth-child(2) { font-size: 10px; }
}

`;const PROP = {
  name: "Marina Residences Tower A", location: "Dubai Marina", area: "1,850 sq ft",
  type: "Residential – 3BR", dld: "DLD/RE-2024-0087234", issuer: "Prypco Mint",
  custodian: "Emirates Digital Custody LLC", valuation: 200000, tokens: 2000,
  tokenPrice: 100, yield: 6.8, borrower: "Ahmed Al-Mansouri",
  borrowerId: "UAE-ID-784-2988-1234567-1",
};
const LOAN = {
  amount: 80000, ltv: 40, rate: 6.5, tenor: 24,
  liquidationThreshold: 60, marginCallLevel: 55, tokensCollateral: 800,
};

function genPriceHistory(drop = false) {
  const d = []; let p = 100;
  for (let i = 0; i < 30; i++) {
    if (drop && i > 22) p -= (Math.random() * 2.5 + 1);
    else p += (Math.random() - 0.46) * 1.2;
    p = Math.max(68, Math.min(115, p));
    d.push({ day: `D${i+1}`, price: +p.toFixed(2) });
  }
  return d;
}

function Logo({ size = 28 }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
      <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff6ec7"/><stop offset="50%" stopColor="#ff8c42"/><stop offset="100%" stopColor="#ff3b3b"/>
          </linearGradient>
        </defs>
        <circle cx="30" cy="30" r="7" fill="url(#lg)"/>
        <path d="M30 8 L34 23 L30 21 L26 23Z" fill="url(#lg)"/>
        <path d="M30 52 L34 37 L30 39 L26 37Z" fill="url(#lg)"/>
        <path d="M8 30 L23 26 L21 30 L23 34Z" fill="url(#lg)"/>
        <path d="M52 30 L37 26 L39 30 L37 34Z" fill="url(#lg)"/>
        <path d="M14 14 L25 22 L21 22 L23 26Z" fill="url(#lg)" opacity=".75"/>
        <path d="M46 14 L37 22 L39 26 L41 22Z" fill="url(#lg)" opacity=".75"/>
        <path d="M14 46 L25 38 L23 34 L21 38Z" fill="url(#lg)" opacity=".75"/>
        <path d="M46 46 L35 38 L37 38 L39 34Z" fill="url(#lg)" opacity=".75"/>
      </svg>
      <span style={{ fontFamily:"'Geist',sans-serif", fontWeight:700, fontSize:size*0.57, color:"#0f0e0c", letterSpacing:"-.02em" }}>
        integra<span style={{ color:"#ff8c42" }}>.</span>
      </span>
    </div>
  );
}

const aed = (n, d=0) => `AED ${(+n).toLocaleString("en-AE",{minimumFractionDigits:d,maximumFractionDigits:d})}`;

function KV({ label, value, mono, accent }) {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid var(--border)" }}>
      <span style={{ color:"var(--muted2)", fontSize:13 }}>{label}</span>
      <span style={{ fontSize:13, fontWeight:500, fontFamily:mono?"var(--fm)":"inherit", color:accent?`var(--${accent})`:"var(--text)", textAlign:"right", maxWidth:"62%" }}>{value}</span>
    </div>
  );
}

function CheckRow({ label, sub, done=true, warn=false, err=false }) {
  const bg = err?"var(--red-bg)":warn?"var(--amber-bg)":"var(--green-bg)";
  const color = err?"var(--red)":warn?"var(--amber)":"var(--green)";
  const border = err?"var(--red)":warn?"var(--amber)":"var(--green)";
  const icon = err?"!":warn?"⚠":done?"✓":"·";
  return (
    <div className="check-item">
      <div className="check-icon" style={done||warn||err?{background:bg,color,border:`1.5px solid ${border}`}:{background:"var(--s1)",color:"var(--muted2)",border:"1.5px solid var(--border2)"}}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize:13.5, fontWeight:500 }}>{label}</div>
        {sub && <div style={{ fontSize:12, color:"var(--muted2)", marginTop:1 }}>{sub}</div>}
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div className="card" style={{ padding:16 }}>
      <div className="label">{label}</div>
      <div className="stat-val" style={accent?{color:`var(--${accent})`}:{}}>{value}</div>
      {sub && <div style={{ fontSize:12, color:"var(--muted2)", marginTop:2 }}>{sub}</div>}
    </div>
  );
}

function SH({ title, sub, badge }) {
  return (
    <div style={{ marginBottom:22 }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
        <h1 className="heading" style={{ fontSize:26, fontWeight:400, fontStyle:"italic" }}>{title}</h1>
        {badge}
      </div>
      {sub && <p style={{ color:"var(--muted2)", fontSize:14 }}>{sub}</p>}
    </div>
  );
}

function S1({ onSelect }) {
  const institutions = [
    { id:"borrower", label:"Borrower Portal", sub:"Property token holder", icon:"👤" },
    { id:"lender", label:"Emirates Bank", sub:"Lender View — Credit Officer", icon:"🏦" },
    { id:"risk", label:"Bank Risk Desk", sub:"Monitoring & Surveillance", icon:"📊" },
    { id:"custodian", label:"Custodian VASP", sub:"Emirates Digital Custody LLC", icon:"🔒" },
    { id:"marketplace", label:"Marketplace / Liquidation", sub:"Prypco Mint Exchange", icon:"🏪" },
  ];
  const infra = [
    { label:"Token Issuer", value:"Prypco Mint · XRP Ledger" },
    { label:"Custodian", value:"Emirates Digital Custody LLC" },
    { label:"Payment Rails", value:"Zand Digital Bank · AED" },
    { label:"Secondary Market", value:"Prypco Marketplace · VARA" },
    { label:"Registry", value:"Dubai Land Department" },
    { label:"Regulation", value:"VARA · DFSA · UAE Central Bank" },
  ];
  return (
    <div style={{ minHeight:"100vh", background:"var(--bg)" }}>
      <div style={{ padding:"16px 32px", borderBottom:"1px solid var(--border)", background:"var(--white)", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <Logo size={30}/>
        <div style={{ display:"flex", gap:10, alignItems:"center" }}>
          <span className="badge badge-green">● System Online</span>
          <span className="badge badge-blue">Testnet · UAE</span>
        </div>
      </div>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", padding:"50px 24px" }}>
        <div style={{ width:"100%", maxWidth:960, display:"grid", gridTemplateColumns:"1fr 320px", gap:36, alignItems:"start" }}>
          <div>
            <div style={{ marginBottom:32 }}>
              <div className="label" style={{ marginBottom:10 }}>Digital Collateral Management Platform</div>
              <h1 className="heading" style={{ fontSize:44, fontWeight:400, lineHeight:1.1, marginBottom:12 }}>
                Lending Against<br/>
                <span className="grad-text" style={{ fontStyle:"italic" }}>Tokenised Property</span>
              </h1>
              <p style={{ color:"var(--muted2)", fontSize:15, maxWidth:420 }}>
                Institutional-grade infrastructure for real estate–backed digital lending. Regulated under VARA, DLD, and UAE Central Bank frameworks.
              </p>
            </div>
            <div className="label" style={{ marginBottom:12 }}>Select Institution</div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {institutions.map(inst => (
                <div key={inst.id} onClick={() => onSelect(inst.id)}
                  style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 18px", background:"var(--white)", border:"1px solid var(--border)", borderRadius:10, cursor:"pointer", transition:"all .18s", boxShadow:"var(--shadow)" }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor="#ff8c42";e.currentTarget.style.boxShadow="0 4px 16px rgba(255,140,66,.15)"}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.boxShadow="var(--shadow)"}}
                >
                  <div style={{ fontSize:22, width:40, textAlign:"center" }}>{inst.icon}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, fontSize:14.5 }}>{inst.label}</div>
                    <div style={{ fontSize:12.5, color:"var(--muted2)", marginTop:1 }}>{inst.sub}</div>
                  </div>
                  <div style={{ color:"var(--muted)", fontSize:18 }}>→</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position:"sticky", top:24 }}>
            <div className="card" style={{ marginBottom:16 }}>
              <div className="label" style={{ marginBottom:14 }}>Connected Infrastructure</div>
              {infra.map((item,i) => (
                <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", padding:"8px 0", borderBottom:i<infra.length-1?"1px solid var(--border)":"none" }}>
                  <div>
                    <div style={{ fontSize:12, fontWeight:600 }}>{item.label}</div>
                    <div style={{ fontSize:11.5, color:"var(--muted2)", marginTop:1 }}>{item.value}</div>
                  </div>
                  <span className="badge badge-green" style={{ fontSize:10, flexShrink:0 }}>● Live</span>
                </div>
              ))}
              <div className="div"/>
              <div style={{ fontSize:12, color:"var(--muted2)", textAlign:"center" }}>Networked financial infrastructure platform.<br/>Not a crypto application.</div>
            </div>
            <div className="card">
              <div className="label" style={{ marginBottom:10 }}>Demo Asset</div>
              <div style={{ fontWeight:600, marginBottom:4 }}>{PROP.name}</div>
              <div style={{ fontSize:12.5, color:"var(--muted2)", marginBottom:10 }}>{PROP.location} · {PROP.type}</div>
              {[["Value",aed(PROP.valuation)],["DLD Ref",PROP.dld.split("/")[1]]].map(([k,v]) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:12.5, padding:"4px 0" }}>
                  <span style={{ color:"var(--muted2)" }}>{k}</span>
                  <span className="mono" style={{ fontWeight:500 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function S2({ onNext }) {
  const [walletOpen, setWalletOpen] = useState(false);
  return (
    <div className="fade">
      <SH title="My Real Estate Holdings" sub={`${PROP.borrower} · Emirates ID verified`} badge={<span className="badge badge-green">● KYC Verified</span>}/>
      <div className="g2" style={{ alignItems:"start" }}>
        <div>
          <div className="card-flush" style={{ overflow:"hidden", marginBottom:16 }}>
            <table>
              <thead><tr><th>Property</th><th>Location</th><th>Tokens</th><th>Value</th><th>Status</th></tr></thead>
              <tbody>
                <tr>
                  <td><div style={{ fontWeight:600 }}>{PROP.name}</div><div style={{ fontSize:11.5, color:"var(--muted2)" }}>{PROP.type} · {PROP.area}</div></td>
                  <td>{PROP.location}</td>
                  <td><div style={{ fontWeight:600 }}>{PROP.tokens.toLocaleString()}</div><div style={{ fontSize:11.5, color:"var(--muted2)" }}>@ AED {PROP.tokenPrice}</div></td>
                  <td><strong>{aed(PROP.valuation)}</strong></td>
                  <td><span className="badge badge-green">Active</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="g3" style={{ marginBottom:16 }}>
            <StatCard label="Total Holdings" value={aed(PROP.valuation)} sub="DLD certified"/>
            <StatCard label="Token Balance" value={`${PROP.tokens.toLocaleString()} tokens`} sub={PROP.dld}/>
            <StatCard label="Gross Yield" value={`${PROP.yield}%`} sub="p.a. rental" accent="green"/>
          </div>
          <div className="inset" style={{ marginBottom:14 }}>
            <div className="label" style={{ marginBottom:8 }}>DLD Token Ownership Certificate</div>
            <div style={{ display:"flex", gap:24, flexWrap:"wrap" }}>
              {[["Certificate",PROP.dld],["Issuer",PROP.issuer],["Blockchain","XRP Ledger"],["Custodian",PROP.custodian]].map(([k,v]) => (
                <div key={k}>
                  <div style={{ fontSize:11, color:"var(--muted2)" }}>{k}</div>
                  <div className="mono" style={{ fontSize:12, fontWeight:500, marginTop:1 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => setWalletOpen(w=>!w)}>{walletOpen?"▾":"▸"} Wallet Address</button>
          {walletOpen && <div className="mono" style={{ marginTop:8, padding:"8px 12px", background:"var(--s1)", borderRadius:6, fontSize:12, color:"var(--muted2)" }}>0x3f4a2b8cd9e1f29047ab12c8d4e5f6a7b8c9d0e1f2a3b4c5</div>}
        </div>
        <div className="card" style={{ position:"sticky", top:24 }}>
          <div className="label" style={{ marginBottom:6 }}>Available Credit</div>
          <div className="heading" style={{ fontSize:42, fontWeight:400, lineHeight:1, marginBottom:6 }}>AED 80,000</div>
          <span className="badge badge-green" style={{ marginBottom:14, display:"inline-block" }}>Eligible for financing</span>
          <div style={{ fontSize:13, color:"var(--muted2)", marginBottom:18 }}>Based on 40% LTV against your {aed(PROP.valuation)} property holding.</div>
          <div className="pbar" style={{ marginBottom:8 }}><div className="pfill" style={{ width:`${LOAN.ltv}%`, background:"var(--grad)" }}/></div>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"var(--muted2)", marginBottom:22 }}>
            <span>0%</span><span>LTV 40%</span><span>Max 75%</span>
          </div>
          <button className="btn btn-primary" style={{ width:"100%" }} onClick={onNext}>Use as Loan Collateral →</button>
          <div style={{ marginTop:10, fontSize:12, color:"var(--muted2)", textAlign:"center" }}>Property appears as asset. Tokens are secondary.</div>
        </div>
      </div>
    </div>
  );
}

function S3({ onNext }) {
  const [loanAmt, setLoanAmt] = useState(80000);
  const [tokensToUse, setTokensToUse] = useState(800);
  const collateralValue = tokensToUse * PROP.tokenPrice;
  const maxLoan = Math.round(collateralValue * 0.40);
  const loanCapped = Math.min(loanAmt, maxLoan);
  const ltv = collateralValue > 0 ? Math.round((loanCapped / collateralValue) * 100) : 0;
  const monthlyInt = Math.round(loanCapped * LOAN.rate / 100 / 12);
  const marginCallPrice = Math.round((loanCapped / (LOAN.marginCallLevel / 100)) / tokensToUse * 100) / 100;
  const liquidationPrice = Math.round((loanCapped / (LOAN.liquidationThreshold / 100)) / tokensToUse * 100) / 100;

  return (
    <div className="fade">
      <SH title="Loan Application" sub="Submit a financing request against your tokenised property" badge={<span className="badge badge-blue">Mortgage-style Interface</span>}/>
      <div className="g2" style={{ alignItems:"start" }}>
        <div>
          <div className="card" style={{ marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:16, marginBottom:16 }}>Collateral Selection</div>
            <div style={{ marginBottom:16 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ fontWeight:600 }}>Tokens to Pledge</span>
                <span className="heading" style={{ fontSize:22, fontWeight:400 }}>{tokensToUse.toLocaleString()} tokens</span>
              </div>
              <input type="range" min={100} max={PROP.tokens} step={100} value={tokensToUse} onChange={e => { setTokensToUse(+e.target.value); setLoanAmt(Math.round(+e.target.value * PROP.tokenPrice * 0.40)); }}/>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"var(--muted2)", marginTop:4 }}>
                <span>100 tokens</span><span>Max {PROP.tokens.toLocaleString()} tokens</span>
              </div>
            </div>
            {[["Tokens Available",`${PROP.tokens.toLocaleString()} IRL`],["Tokens to Pledge",`${tokensToUse.toLocaleString()} IRL`],["Collateral Value",aed(collateralValue)],["Max Loan (40% LTV)",aed(maxLoan)]].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          </div>

          <div className="card" style={{ marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:16, marginBottom:16 }}>Loan Amount</div>
            <div style={{ marginBottom:16 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ fontWeight:600 }}>Requested Amount</span>
                <span className="heading" style={{ fontSize:22, fontWeight:400 }}>{aed(loanCapped)}</span>
              </div>
              <input type="range" min={Math.round(maxLoan * 0.1)} max={maxLoan} step={1000} value={loanCapped} onChange={e => setLoanAmt(+e.target.value)}/>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"var(--muted2)", marginTop:4 }}>
                <span>{aed(Math.round(maxLoan * 0.1))}</span><span>Max {aed(maxLoan)}</span>
              </div>
            </div>
            {[
              ["LTV Ratio",`${ltv}%`],
              ["Interest Rate",`${LOAN.rate}% p.a.`],
              ["Tenor",`${LOAN.tenor} months`],
              ["Monthly Interest",aed(monthlyInt)],
              ["Margin Call at",`AED ${marginCallPrice} / token`],
              ["Liquidation at",`AED ${liquidationPrice} / token`],
            ].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          </div>
          <button className="btn btn-primary" style={{ width:"100%" }} onClick={onNext}>Submit Financing Request →</button>
        </div>

        <div className="card" style={{ position:"sticky", top:24 }}>
          <div className="label" style={{ marginBottom:12 }}>Collateral Summary</div>
          <div style={{ height:130, background:"linear-gradient(135deg,#1a2a4a,#0f1a2e)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16, position:"relative" }}>
            <div style={{ textAlign:"center" }}>
              <div style={{ fontSize:36 }}>🏙️</div>
              <div className="mono" style={{ fontSize:10, color:"#ff8c42", marginTop:6, letterSpacing:".06em" }}>TOKENISED · {PROP.dld}</div>
            </div>
            <div style={{ position:"absolute", top:8, right:8 }}><span className="badge badge-green">● DLD Verified</span></div>
          </div>
          <div style={{ fontWeight:700, fontSize:15, marginBottom:4 }}>{PROP.name}</div>
          <div style={{ fontSize:13, color:"var(--muted2)", marginBottom:14 }}>{PROP.location} · {PROP.type}</div>
          {[
            ["Total Tokens",`${PROP.tokens.toLocaleString()}`],
            ["Pledging",`${tokensToUse.toLocaleString()} tokens`],
            ["Collateral Value",aed(collateralValue)],
            ["You Borrow",aed(loanCapped)],
            ["Equity Buffer",aed(collateralValue - loanCapped)],
          ].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          <div style={{ marginTop:14 }}>
            <div className="label" style={{ marginBottom:6 }}>Collateral Coverage</div>
            <div className="pbar"><div className="pfill" style={{ width:`${ltv}%`, background:"var(--grad)" }}/></div>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"var(--muted2)", marginTop:4 }}>
              <span>Loan {ltv}%</span><span>Buffer {100-ltv}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function S4({ onNext }) {
  const [agreed, setAgreed] = useState(false);
  const [stage, setStage] = useState(0);
  const [pledging, setPledging] = useState(false);
  function handlePledge() {
    setPledging(true); setStage(1);
    setTimeout(() => setStage(2), 2000);
    setTimeout(() => setPledging(false), 2500);
  }
  return (
    <div className="fade">
      <SH title="Secure Collateral Transfer" sub="Your property tokens will be moved into a regulated custody vault" badge={<span className="badge badge-amber">⚠ Requires Confirmation</span>}/>
      <div className="card" style={{ marginBottom:20, padding:32 }}>
        <div style={{ textAlign:"center", marginBottom:20, color:"var(--muted2)", fontSize:13 }}>Collateral Transfer Visualization</div>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:0 }}>
          <div style={{ textAlign:"center", width:160 }}>
            <div style={{ width:72, height:72, borderRadius:16, background:stage===2?"var(--s2)":"var(--grad)", margin:"0 auto 10px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, transition:"background .6s", boxShadow:"0 4px 14px rgba(255,110,100,.25)" }}>👤</div>
            <div style={{ fontWeight:600, fontSize:13 }}>Borrower Wallet</div>
            <div style={{ fontSize:12, color:stage===2?"var(--red)":"var(--muted2)", marginTop:2 }}>{stage===2?"0 tokens pledged":`${PROP.tokens.toLocaleString()} tokens`}</div>
          </div>
          <div style={{ flex:1, position:"relative", height:60, display:"flex", alignItems:"center", overflow:"hidden" }}>
            <div style={{ height:3, background:"var(--border)", width:"100%", borderRadius:2 }}/>
            {stage===1 && [0,1,2].map(i => (
              <div key={i} style={{
                position:"absolute", left:i*28,
                width:26, height:26, borderRadius:"50%", background:"var(--grad)",
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, color:"white", fontWeight:700,
                animation:`tokenAnim${i} 1.6s ${i*0.18}s ease forwards`,
              }}>IRL</div>
            ))}
            <div style={{ position:"absolute", right:0, fontSize:20, color:"var(--muted2)" }}>→</div>
          </div>
          <div style={{ textAlign:"center", width:160 }}>
            <div style={{ width:72, height:72, borderRadius:16, background:stage===2?"var(--grad)":"var(--s1)", border:"2px solid var(--border)", margin:"0 auto 10px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, transition:"background .6s", boxShadow:stage===2?"0 4px 14px rgba(255,110,100,.25)":"none" }}>🔒</div>
            <div style={{ fontWeight:600, fontSize:13 }}>Custodian Vault</div>
            <div style={{ fontSize:12, color:stage===2?"var(--green)":"var(--muted2)", marginTop:2 }}>{stage===2?`${LOAN.tokensCollateral} tokens secured`:"Awaiting transfer"}</div>
          </div>
        </div>
        {stage===2 && <div className="notify notify-g" style={{ marginTop:20, textAlign:"center" }}>✓ Collateral Secured — Recorded on XRP Ledger · Block confirmed</div>}
      </div>
      <div className="g2" style={{ alignItems:"start" }}>
        <div>
          <div className="card" style={{ marginBottom:16 }}>
            <div style={{ fontWeight:600, fontSize:15, marginBottom:12 }}>Transfer Details</div>
            <div className="notify notify-b" style={{ marginBottom:14, fontSize:13 }}>Your property tokens will be transferred into a regulated collateral custody account. You cannot transfer or sell them until loan repayment.</div>
            {[["Tokens to Pledge",`${LOAN.tokensCollateral.toLocaleString()} IRL tokens`],["Destination",PROP.custodian],["Control","Transfer restricted until repayment"],["Encumbrance","Registered with DLD"]].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          </div>
          <div className="card" style={{ marginBottom:16 }}>
            <label style={{ display:"flex", alignItems:"flex-start", gap:12, cursor:"pointer" }}>
              <input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)} style={{ width:18, height:18, marginTop:2, accentColor:"#ff8c42" }}/>
              <div>
                <div style={{ fontWeight:600, fontSize:13.5 }}>I understand collateral control</div>
                <div style={{ fontSize:12.5, color:"var(--muted2)", marginTop:3, lineHeight:1.5 }}>I authorise transfer of {LOAN.tokensCollateral.toLocaleString()} property tokens to {PROP.custodian}. These tokens will remain locked until full repayment. In case of default, they may be liquidated under the Collateral Control Agreement.</div>
              </div>
            </label>
          </div>
          {stage<2 ? (
            <button className="btn btn-primary" style={{ width:"100%" }} disabled={!agreed||pledging} onClick={handlePledge}>{pledging?"Transferring…":"🔒 Pledge Collateral"}</button>
          ) : (
            <div>
              <div className="notify notify-g" style={{ marginBottom:12, fontWeight:600, textAlign:"center" }}>✅ Collateral Secured — Loan request submitted to bank</div>
              <button className="btn btn-primary" style={{ width:"100%" }} onClick={onNext}>View Loan Status →</button>
            </div>
          )}
        </div>
        <div className="card" style={{ position:"sticky", top:24 }}>
          <div className="label" style={{ marginBottom:12 }}>Collateral Summary</div>
          {[["Property",PROP.name],["Tokens Pledged",`${LOAN.tokensCollateral} / ${PROP.tokens}`],["Collateral Value",aed(LOAN.tokensCollateral*PROP.tokenPrice)],["Loan Amount",aed(LOAN.amount)],["LTV",`${LOAN.ltv}%`]].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          <div className="div"/>
          {stage===2 ? (
            <>
              <CheckRow label="Collateral Transferred" sub="XRP Ledger · Block confirmed" done/>
              <CheckRow label="Transfer Restrictions Active" sub="Sell/transfer disabled" done/>
              <CheckRow label="Encumbrance Registered" sub="DLD registry updated" done/>
            </>
          ) : (
            <>
              <CheckRow label="Custody Account Ready" sub={PROP.custodian} done/>
              <CheckRow label="DLD Verified" sub={PROP.dld} done/>
              <CheckRow label="Awaiting Transfer" done={false}/>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function S5({ onNext }) {
  const loans = [
    { borrower:"Ahmed Al-Mansouri", collateral:"Marina Residences Tower A", value:"200k", requested:"80k", ltv:"40%", grade:"A-", status:"pending" },
    { borrower:"Sara Al-Rashidi", collateral:"Damac Prive, Business Bay", value:"2,400k", requested:"960k", ltv:"40%", grade:"A", status:"approved" },
    { borrower:"James Morrison", collateral:"DIFC Office Unit", value:"1,800k", requested:"650k", ltv:"36%", grade:"B+", status:"approved" },
  ];
  return (
    <div className="fade">
      <SH title="Credit Officer Dashboard" sub="Emirates Bank — Real Estate Collateral Lending" badge={<span className="badge badge-blue">Lender View</span>}/>
      <div className="g4" style={{ marginBottom:20 }}>
        <StatCard label="Pending Reviews" value="3" sub="Require action" accent="amber"/>
        <StatCard label="Active Loans" value="17" sub="AED 42.8M deployed"/>
        <StatCard label="Portfolio LTV" value="41%" sub="Below 50% target" accent="green"/>
        <StatCard label="Default Rate" value="0.00%" sub="Zero defaults" accent="green"/>
      </div>
      <div className="g2" style={{ alignItems:"start" }}>
        <div>
          <div style={{ fontWeight:700, fontSize:15, marginBottom:12 }}>Active Loan Requests</div>
          <div className="card-flush" style={{ marginBottom:12, overflow:"hidden" }}>
            <table>
              <thead><tr><th>Borrower</th><th>Collateral</th><th>Value</th><th>Requested</th><th>LTV</th><th>Grade</th><th>Status</th></tr></thead>
              <tbody>
                {loans.map((l,i) => (
                  <tr key={i} style={{ cursor:"pointer" }} onClick={() => i===0 && onNext()}>
                    <td><span style={{ fontWeight:600 }}>{l.borrower}</span></td>
                    <td style={{ fontSize:13 }}>{l.collateral}</td>
                    <td>AED {l.value}</td>
                    <td><strong>AED {l.requested}</strong></td>
                    <td>{l.ltv}</td>
                    <td><span className="mono" style={{ fontWeight:700, color:l.grade.startsWith("A")?"var(--green)":"var(--amber)" }}>{l.grade}</span></td>
                    <td><span className={`badge badge-${l.status==="pending"?"amber":"green"}`}>{l.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ fontSize:12.5, color:"var(--muted2)" }}>Click Ahmed Al-Mansouri to view collateral detail</div>
        </div>
        <div className="card" style={{ position:"sticky", top:24 }}>
          <div style={{ fontWeight:700, fontSize:15, marginBottom:14 }}>Collateral Verification</div>
          <CheckRow label="Custody Confirmed" sub="Emirates Digital Custody LLC" done/>
          <CheckRow label="Token Authenticity Verified" sub={`${PROP.dld} · XRP Ledger`} done/>
          <CheckRow label="Transfer Restrictions Active" sub="Borrower cannot move tokens" done/>
          <CheckRow label="DLD Title Verified" sub="Dubai Land Department registry" done/>
          <CheckRow label="Valuation Current" sub="JLL · 90-day validity" done/>
          <div className="div"/>
          <div style={{ display:"flex", gap:10 }}>
            <button className="btn btn-green" style={{ flex:1 }} onClick={onNext}>✓ Approve</button>
            <button className="btn btn-red" style={{ flex:1 }}>✗ Reject</button>
          </div>
          <div className="div"/>
          <div style={{ fontSize:12, color:"var(--muted2)", fontStyle:"italic" }}>This screen alone removes 70% of bank hesitation on tokenised assets.</div>
        </div>
      </div>
    </div>
  );
}

function S6({ onNext }) {
  return (
    <div className="fade">
      <SH title="Collateral Detail" sub={`${PROP.borrower} · ${PROP.dld}`} badge={<span className="badge badge-green">✓ Collateral Secured</span>}/>
      <div className="g3" style={{ marginBottom:20 }}>
        <div className="card">
          <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Asset Information</div>
          {[["Property Name",PROP.name],["Type",PROP.type],["Location",PROP.location],["DLD Reference",PROP.dld],["Token Issuer",PROP.issuer],["Custodian",PROP.custodian],["Blockchain","XRP Ledger"]].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
        </div>
        <div className="card">
          <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Collateral Controls</div>
          {[{label:"Transfer Status",value:"DISABLED",c:"red"},{label:"Encumbrance",value:"REGISTERED",c:"amber"},{label:"Custody Type",value:"SEGREGATED WALLET",c:"blue"},{label:"Token Lock",value:"ACTIVE — ON-CHAIN",c:"green"},{label:"Sell Restriction",value:"ACTIVE",c:"red"}].map(({label,value,c}) => (
            <div key={label} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid var(--border)" }}>
              <span style={{ fontSize:13, color:"var(--muted2)" }}>{label}</span>
              <span className={`badge badge-${c}`} style={{ fontSize:10.5, fontFamily:"var(--fm)" }}>{value}</span>
            </div>
          ))}
          <div className="notify notify-r" style={{ marginTop:14, fontSize:13 }}>
            <strong>Borrower cannot withdraw collateral.</strong><br/>Tokens held in regulated custody until full repayment.
          </div>
        </div>
        <div className="card">
          <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Valuation</div>
          {[["Current Token Price","AED 100.00"],["Oracle Source","Prypco Mint · Real-time"],["Last Trade","AED 99.80 · 2 hrs ago"],["Property Valuation",aed(PROP.valuation)],["Valuation Date","14 Feb 2026"],["Valuer","Jones Lang LaSalle"],["Methodology","RICS Red Book"]].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          <div className="div"/>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:10 }}>Loan Position</div>
          {[["Collateral Value",aed(LOAN.tokensCollateral*PROP.tokenPrice)],["Loan Outstanding",aed(LOAN.amount)],["Current LTV",`${LOAN.ltv}%`],["Margin Call at",`${LOAN.marginCallLevel}% LTV`],["Liquidation at",`${LOAN.liquidationThreshold}% LTV`]].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          <button className="btn btn-primary" style={{ width:"100%", marginTop:16 }} onClick={onNext}>Proceed to Disbursement →</button>
        </div>
      </div>
    </div>
  );
}

function S7({ onNext }) {
  const [method, setMethod] = useState(null);
  const [disbursed, setDisbursed] = useState(false);
  function handleDisburse(m) { setMethod(m); setTimeout(() => setDisbursed(true), 1000); }
  return (
    <div className="fade">
      <SH title="Loan Disbursement" sub="Approved · Ready to disburse" badge={<span className="badge badge-green">✓ Credit Approved</span>}/>
      <div className="g2" style={{ alignItems:"start" }}>
        <div>
          <div className="card" style={{ marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:15, marginBottom:14 }}>Disbursement Details</div>
            {[["Loan Amount",aed(LOAN.amount)],["Borrower",PROP.borrower],["Interest Rate",`${LOAN.rate}% p.a.`],["Tenor",`${LOAN.tenor} months`],["First Payment Date","1 Apr 2026"],["Collateral",`${LOAN.tokensCollateral} tokens locked`]].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          </div>
          {!disbursed ? (
            <div className="card">
              <div style={{ fontWeight:600, fontSize:14, marginBottom:14 }}>Disburse via</div>
              {[{id:"bank",label:"Bank Transfer (AED)",sub:"Emirates NBD · Account ending 4521",icon:"🏦"},{id:"digital",label:"Digital AED",sub:"UAE Central Bank CBDC · Instant settlement",icon:"💳"}].map(m => (
                <div key={m.id} onClick={() => handleDisburse(m.id)}
                  style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", border:`2px solid ${method===m.id?"#ff8c42":"var(--border)"}`, borderRadius:10, cursor:"pointer", transition:"all .18s", background:method===m.id?"rgba(255,140,66,.04)":"var(--white)", marginBottom:10 }}>
                  <span style={{ fontSize:22 }}>{m.icon}</span>
                  <div><div style={{ fontWeight:600 }}>{m.label}</div><div style={{ fontSize:12, color:"var(--muted2)" }}>{m.sub}</div></div>
                  {method===m.id && <span style={{ marginLeft:"auto", color:"#ff8c42" }}>✓</span>}
                </div>
              ))}
            </div>
          ) : (
            <div>
              <div className="notify notify-g" style={{ marginBottom:16, textAlign:"center", padding:20 }}>
                <div style={{ fontSize:26, marginBottom:6 }}>✅</div>
                <div style={{ fontWeight:700, fontSize:16 }}>Loan Disbursed</div>
                <div style={{ fontSize:13, marginTop:4 }}>{aed(LOAN.amount)} sent via {method==="bank"?"Bank Transfer":"Digital AED"}</div>
                <div className="mono" style={{ fontSize:11, color:"var(--green)", marginTop:6, opacity:.7 }}>TX: 0xf6a7b8c9d0e1f2a3 · Block 4,219,847</div>
              </div>
              <div className="notify notify-b" style={{ marginBottom:16, fontSize:13 }}>📊 Loan moves to Risk Monitoring. LTV tracked in real-time.</div>
              <button className="btn btn-primary" style={{ width:"100%" }} onClick={onNext}>View Risk Monitoring →</button>
            </div>
          )}
        </div>
        <div className="card" style={{ position:"sticky", top:24 }}>
          <div className="label" style={{ marginBottom:12 }}>Pre-Disbursement Checklist</div>
          <CheckRow label="Credit Committee Approved" sub="Emirates Bank · 19 Feb 2026" done/>
          <CheckRow label="Collateral Locked" sub={`${LOAN.tokensCollateral} IRL · XRP Ledger`} done/>
          <CheckRow label="Legal Documentation" sub="Signed · DocuSign · DIFC Law" done/>
          <CheckRow label="AML Clearance" sub="UAE FIU · Cleared" done/>
          <CheckRow label="Custody Confirmation" sub={PROP.custodian} done/>
          <CheckRow label="DLD Encumbrance" sub="Registered · 19 Feb 2026" done/>
        </div>
      </div>
    </div>
  );
}function S8({ onNext }) {
  const [dropping, setDropping] = useState(false);
  const [collVal, setCollVal] = useState(LOAN.tokensCollateral * PROP.tokenPrice);
  const [tokPrice, setTokPrice] = useState(100);
  const [priceData, setPriceData] = useState(() => genPriceHistory(false));
  const ltv = Math.round((LOAN.amount / collVal) * 100);
  const status = ltv >= LOAN.liquidationThreshold ? "red" : ltv >= LOAN.marginCallLevel ? "amber" : "green";
  const statusLabel = ltv >= LOAN.liquidationThreshold ? "🔴 Liquidation" : ltv >= LOAN.marginCallLevel ? "⚠ Margin Call" : "● Healthy";
  function simulateDrop() {
    setDropping(true); setPriceData(genPriceHistory(true));
    let step = 0;
    const iv = setInterval(() => {
      step++;
      const np = Math.max(71, 100 - step * 4.1);
      setTokPrice(+np.toFixed(2)); setCollVal(Math.round(LOAN.tokensCollateral * np));
      if (step >= 7) { clearInterval(iv); setTimeout(() => onNext(), 900); }
    }, 320);
  }
  return (
    <div className="fade">
      <SH title="Bank Risk Desk — Live Monitoring" sub="Real-time collateral surveillance · Bloomberg-grade monitoring" badge={<span className={`badge badge-${status}`}>{statusLabel}</span>}/>
      <div className="g4" style={{ marginBottom:20 }}>
        <StatCard label="Collateral Value" value={aed(collVal)} sub={`Token @ AED ${tokPrice.toFixed(2)}`}/>
        <StatCard label="Loan Outstanding" value={aed(LOAN.amount)} sub="Interest-only"/>
        <StatCard label="Current LTV" value={`${ltv}%`} sub={`Threshold: ${LOAN.marginCallLevel}%`} accent={status}/>
        <StatCard label="Position Status" value={ltv>=LOAN.liquidationThreshold?"In Liquidation":ltv>=LOAN.marginCallLevel?"Margin Call":"Healthy"} accent={status}/>
      </div>
      <div className="g2" style={{ alignItems:"start" }}>
        <div>
          <div style={{ fontWeight:700, fontSize:15, marginBottom:12 }}>Active Collateral Positions</div>
          <div className="card-flush" style={{ marginBottom:16, overflow:"hidden" }}>
            <table>
              <thead><tr><th>Borrower</th><th>Collateral Value</th><th>Loan</th><th>LTV</th><th>Status</th></tr></thead>
              <tbody>
                <tr className={status==="amber"?"tr-amber":status==="red"?"tr-red":""}>
                  <td><strong>{PROP.borrower}</strong></td>
                  <td>{aed(collVal)}</td>
                  <td>{aed(LOAN.amount)}</td>
                  <td><span style={{ fontWeight:700, color:`var(--${status})` }}>{ltv}%</span></td>
                  <td><span className={`badge badge-${status}`}>{statusLabel}</span></td>
                </tr>
                <tr><td>Sara Al-Rashidi</td><td>AED 2,400,000</td><td>AED 960,000</td><td style={{ color:"var(--green)", fontWeight:700 }}>40%</td><td><span className="badge badge-green">● Healthy</span></td></tr>
                <tr><td>James Morrison</td><td>AED 1,800,000</td><td>AED 650,000</td><td style={{ color:"var(--green)", fontWeight:700 }}>36%</td><td><span className="badge badge-green">● Healthy</span></td></tr>
              </tbody>
            </table>
          </div>
          <div className="card">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
              <div>
                <div style={{ fontWeight:700, fontSize:14 }}>Token Price — {PROP.name}</div>
                <div style={{ fontSize:12, color:"var(--muted2)" }}>Live · AED per IRL token</div>
              </div>
              <div className="heading" style={{ fontSize:28, fontWeight:400, color:status!=="green"?`var(--${status})`:"var(--text)" }}>AED {tokPrice.toFixed(2)}</div>
            </div>
            <ResponsiveContainer width="100%" height={175}>
              <LineChart data={priceData} margin={{ top:4, right:8, bottom:0, left:-20 }}>
                <XAxis dataKey="day" tick={{ fontSize:10, fill:"#8a8880" }} tickLine={false} axisLine={false} interval={6}/>
                <YAxis domain={[65,110]} tick={{ fontSize:10, fill:"#8a8880" }} tickLine={false} axisLine={false}/>
                <Tooltip contentStyle={{ background:"var(--white)", border:"1px solid var(--border)", borderRadius:6, fontSize:12 }} formatter={v=>[`AED ${v}`,"Price"]}/>
                <ReferenceLine y={80} stroke="#dc2626" strokeDasharray="4 2" label={{ value:"Liquidation", fill:"#dc2626", fontSize:10, position:"insideTopRight" }}/>
                <ReferenceLine y={87.3} stroke="#d97706" strokeDasharray="4 2" label={{ value:"Margin Call", fill:"#d97706", fontSize:10, position:"insideTopRight" }}/>
                <Line type="monotone" dataKey="price" stroke={dropping?"#dc2626":"#ff8c42"} strokeWidth={2} dot={false}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Simulate Market Scenario</div>
            <div style={{ fontSize:13, color:"var(--muted2)", marginBottom:14 }}>Trigger a 27% price drop to demonstrate automated margin call.</div>
            {!dropping ? (
              <button className="btn btn-red" style={{ width:"100%" }} onClick={simulateDrop}>📉 Simulate Price Drop</button>
            ) : (
              <div className="notify notify-r">Price dropping… LTV rising… Margin call triggered automatically</div>
            )}
          </div>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Threshold Levels</div>
            {[{l:"Healthy Zone",r:"< 55% LTV",c:"green"},{l:"Margin Call",r:"55–60% LTV",c:"amber"},{l:"Liquidation",r:"> 60% LTV",c:"red"}].map(({l,r,c}) => (
              <div key={l} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 0", borderBottom:"1px solid var(--border)" }}>
                <div style={{ width:10, height:10, borderRadius:"50%", background:`var(--${c})`, flexShrink:0 }}/>
                <div style={{ flex:1, fontSize:13 }}>{l}</div>
                <span className="mono" style={{ fontSize:12, color:"var(--muted2)" }}>{r}</span>
              </div>
            ))}
          </div>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:10 }}>Automated Actions</div>
            <CheckRow label="Price Oracle Active" sub="Prypco Mint · Real-time" done/>
            <CheckRow label="LTV Monitoring" sub="Every 60 seconds" done/>
            <CheckRow label="Auto Margin Call" sub="SMS + Email + In-app" done/>
            <CheckRow label="Auto Liquidation" sub="After 48hr countdown" done/>
          </div>
        </div>
      </div>
    </div>
  );
}

function S9({ onNext }) {
  const [h,setH] = useState(47); const [m,setM] = useState(58); const [s,setS] = useState(12);
  const [action,setAction] = useState(null);
  useEffect(() => {
    const t = setInterval(() => {
      setS(prev => {
        if (prev > 0) return prev - 1;
        setM(pm => { if (pm > 0) { setS(59); return pm-1; } setH(ph=>Math.max(0,ph-1)); setS(59); return 59; });
        return 0;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const pad = n => String(n).padStart(2,"0");
  const urgent = h < 24;
  return (
    <div className="fade">
      <SH title="Margin Call Issued" sub="Automated system alert — Borrower notification sent" badge={<span className="badge badge-amber">⚠ Margin Call Active</span>}/>
      <div className="notify notify-a" style={{ marginBottom:20, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div><strong>Margin call issued automatically</strong> — Token price fell to AED 72.40 (LTV: 55%)</div>
        <span className="mono" style={{ fontSize:11 }}>19 Feb 2026 · 14:22:08</span>
      </div>
      <div className="g2" style={{ alignItems:"start" }}>
        <div>
          <div className="card" style={{ marginBottom:16, textAlign:"center", padding:32, border:`2px solid ${urgent?"var(--red-b)":"var(--amber-b)"}`, background:urgent?"var(--red-bg)":"var(--amber-bg)" }}>
            <div className="label" style={{ marginBottom:12, color:urgent?"var(--red)":"var(--amber)" }}>Time Remaining to Respond</div>
            <div className="mono" style={{ fontSize:52, fontWeight:700, letterSpacing:".05em", color:urgent?"var(--red)":"var(--amber)", lineHeight:1, marginBottom:8 }}>{pad(h)}:{pad(m)}:{pad(s)}</div>
            <div style={{ fontSize:13, color:urgent?"var(--red)":"var(--amber)", marginBottom:16 }}>Deadline: 21 Feb 2026 · 14:22:08</div>
            <div style={{ fontSize:13, color:"var(--muted2)" }}>Failure to respond will trigger automatic liquidation.</div>
          </div>
          <div className="card" style={{ marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Borrower Notification Panel</div>
            {[{ch:"📱 SMS",msg:"URGENT: Margin call on loan #LN-2026-0042. AED 80,000 outstanding. Respond within 48hrs.",sent:"14:22:08"},{ch:"📧 Email",msg:"Margin call notification — Marina Residences Tower A collateral",sent:"14:22:08"},{ch:"🔔 In-App",msg:"Your collateral value has fallen below the margin call threshold.",sent:"14:22:08"}].map((n,i) => (
              <div key={i} style={{ padding:"10px 12px", background:"var(--s1)", borderRadius:8, border:"1px solid var(--border)", marginBottom:8 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                  <span style={{ fontWeight:600, fontSize:13 }}>{n.ch}</span>
                  <span className="mono" style={{ fontSize:11, color:"var(--muted2)" }}>{n.sent}</span>
                </div>
                <div style={{ fontSize:12.5, color:"var(--muted2)" }}>{n.msg}</div>
              </div>
            ))}
          </div>
          <div style={{ fontWeight:700, fontSize:14, marginBottom:10 }}>Borrower Response Options</div>
          <div style={{ display:"flex", gap:10, marginBottom:14 }}>
            <button className="btn btn-green" style={{ flex:1 }} onClick={() => setAction("collateral")}>+ Add Collateral</button>
            <button className="btn btn-secondary" style={{ flex:1 }} onClick={() => setAction("repay")}>↩ Repay Loan</button>
          </div>
          {action==="collateral" && <div className="notify notify-g">✓ 200 additional tokens pledged — LTV reduced to 38%</div>}
          {action==="repay" && <div className="notify notify-g">✓ AED 80,000 repayment initiated — Collateral will be released</div>}
          <div style={{ marginTop:14 }}><div className="notify notify-b" style={{ fontSize:13 }}>💡 This is where banks realize: no manual collections team required. The system handles it automatically.</div></div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Position at Margin Call</div>
            {[["Collateral Value",aed(LOAN.tokensCollateral*72.40),"red"],["Loan Outstanding",aed(LOAN.amount),null],["Current LTV","55%","amber"],["Token Price","AED 72.40","red"],["Original Price","AED 100.00",null],["Price Fall","–27.6%","red"],["Margin Call Level","55% LTV",null],["Liquidation Level","60% LTV",null]].map(([k,v,c]) => <KV key={k} label={k} value={v} accent={c}/>)}
          </div>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:10 }}>If No Response…</div>
            <div style={{ fontSize:13, color:"var(--muted2)", marginBottom:14, lineHeight:1.6 }}>After 48 hours, automatic liquidation is triggered under the Collateral Control Agreement signed at origination. No further borrower consent required.</div>
            <button className="btn btn-red" style={{ width:"100%" }} onClick={onNext}>Simulate Timer Expiry → Liquidation</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function S10({ onNext }) {
  const [authorized, setAuthorized] = useState(false);
  return (
    <div className="fade">
      <SH title="Liquidation Initiated" sub="48-hour cure period expired without borrower response" badge={<span className="badge badge-red">🔴 Liquidation Active</span>}/>
      <div className="notify notify-r" style={{ marginBottom:20 }}>
        <div style={{ fontWeight:700, fontSize:15, marginBottom:6 }}>Collateral liquidation authorized under collateral control agreement.</div>
        <div style={{ fontSize:13 }}>This answers legal enforceability concerns. The CCA signed at origination (DIFC Law) authorises automatic liquidation without further borrower consent.</div>
      </div>
      <div className="g2" style={{ alignItems:"start" }}>
        <div className="card">
          <div style={{ fontWeight:700, fontSize:15, marginBottom:14 }}>Liquidation Authority</div>
          {[["Legal Basis","Collateral Control Agreement · DIFC Law"],["Agreement Signed",`${PROP.borrower} · 19 Feb 2026`],["Authorising Party","Emirates Digital Custody LLC"],["Liquidation Agent","Prypco Mint Exchange"],["Collateral to Sell",`${LOAN.tokensCollateral.toLocaleString()} IRL tokens`],["Target Recovery",aed(LOAN.amount+3500)],["Method","Orderbook · Market + Limit Orders"]].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          <div className="div"/>
          <div style={{ padding:14, background:"var(--red-bg)", border:"1px solid var(--red-b)", borderRadius:8, marginBottom:16 }}>
            <div style={{ fontSize:13.5, fontWeight:600, color:"var(--red)", marginBottom:6 }}>Legal Enforceability Confirmed</div>
            <div style={{ fontSize:12.5, color:"var(--red)", lineHeight:1.6 }}>The CCA grants irrevocable authority to the Custodian to liquidate pledged tokens upon event of default. No court order or further consent required under DIFC Law.</div>
          </div>
          {!authorized ? (
            <button className="btn btn-red" style={{ width:"100%" }} onClick={() => setAuthorized(true)}>🔴 Authorise Liquidation</button>
          ) : (
            <div>
              <div className="notify notify-r" style={{ marginBottom:12, fontWeight:600, textAlign:"center" }}>✓ Liquidation Authorized · Sending to marketplace</div>
              <button className="btn btn-primary" style={{ width:"100%" }} onClick={onNext}>View Marketplace Liquidation →</button>
            </div>
          )}
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Liquidation Timeline</div>
            {[{label:"Loan Originated",date:"19 Feb 2026",ok:true},{label:"Margin Call Triggered",date:"19 Feb · LTV 55%",warn:true},{label:"48hr Notice Period",date:"19–21 Feb 2026",warn:true},{label:"No Response Received",date:"21 Feb · 14:22",err:true},{label:"Liquidation Initiated",date:"21 Feb · 14:22",err:true}].map((item,i) => {
              const bg=item.err?"var(--red-bg)":item.warn?"var(--amber-bg)":"var(--green-bg)";
              const col=item.err?"var(--red)":item.warn?"var(--amber)":"var(--green)";
              return (
                <div key={i} className="check-item">
                  <div className="check-icon" style={{ background:bg, color:col, border:`1.5px solid ${col}` }}>{item.err?"!":item.warn?"⚠":"✓"}</div>
                  <div>
                    <div style={{ fontSize:13.5, fontWeight:500 }}>{item.label}</div>
                    <div style={{ fontSize:12, color:"var(--muted2)", marginTop:1 }}>{item.date}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:10 }}>Expected Recovery</div>
            {[["Tokens to Sell",`${LOAN.tokensCollateral}`],["Estimated Price","AED 72–75"],["Expected Proceeds","AED 57,600–60,000"],["Loan Outstanding",aed(LOAN.amount)],["Interest Due","AED 3,500"]].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          </div>
        </div>
      </div>
    </div>
  );
}

function S11({ onNext }) {
  const [trades, setTrades] = useState([
    {qty:20,price:74.00,status:"executed",time:"14:22:09"},
    {qty:30,price:73.50,status:"executed",time:"14:22:11"},
    {qty:50,price:73.00,status:"executed",time:"14:22:14"},
  ]);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  function runLive() {
    setRunning(true);
    const newTrades = [{qty:80,price:72.80,status:"pending",time:"14:22:16"},{qty:120,price:72.50,status:"pending",time:"14:22:19"},{qty:500,price:72.40,status:"pending",time:"14:22:22"}];
    newTrades.forEach((t,i) => {
      setTimeout(() => {
        setTrades(prev => [...prev,{...t,status:"executed"}]);
        if (i===newTrades.length-1) { setRunning(false); setDone(true); }
      }, (i+1)*1400);
    });
  }
  const executed = trades.filter(t=>t.status==="executed");
  const totalQty = executed.reduce((s,t)=>s+t.qty,0);
  const totalProceeds = executed.reduce((s,t)=>s+t.qty*t.price,0);
  return (
    <div className="fade">
      <SH title="Marketplace Liquidation" sub="Prypco Mint Exchange — Automated sell order execution" badge={<span className="badge badge-red">🔴 Liquidation In Progress</span>}/>
      <div className="g2" style={{ alignItems:"start" }}>
        <div>
          <div className="card-flush" style={{ marginBottom:16, overflow:"hidden" }}>
            <div style={{ padding:"12px 16px", borderBottom:"1px solid var(--border)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ fontWeight:700, fontSize:14 }}>Sell Orders — Marina Residences IRL tokens</div>
              <div style={{ display:"flex", gap:8 }}>
                {!done && !running && <button className="btn btn-red btn-sm" onClick={runLive}>▶ Execute Live</button>}
                {running && <span className="badge badge-amber">● Executing…</span>}
                {done && <span className="badge badge-green">✓ Complete</span>}
              </div>
            </div>
            <table>
              <thead><tr><th>Time</th><th>Qty</th><th>Price (AED)</th><th>Proceeds</th><th>Status</th></tr></thead>
              <tbody>
                {trades.map((t,i) => (
                  <tr key={i}>
                    <td className="mono" style={{ fontSize:12 }}>{t.time}</td>
                    <td style={{ fontWeight:600 }}>{t.qty}</td>
                    <td style={{ fontWeight:600 }}>AED {t.price.toFixed(2)}</td>
                    <td>AED {(t.qty*t.price).toLocaleString(undefined,{minimumFractionDigits:2})}</td>
                    <td><span className={`badge badge-${t.status==="executed"?"green":"amber"}`}>{t.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ padding:"12px 16px", background:"var(--s1)", borderTop:"1px solid var(--border)", display:"flex", justifyContent:"space-between" }}>
              <span style={{ fontWeight:700 }}>Total Executed</span>
              <span style={{ fontWeight:700 }}>{totalQty} tokens · AED {totalProceeds.toLocaleString(undefined,{minimumFractionDigits:2})}</span>
            </div>
          </div>
          {done && (
            <div>
              <div className="notify notify-g" style={{ marginBottom:12 }}>✓ All tokens sold · Liquidity proven · AED {totalProceeds.toLocaleString()} recovered</div>
              <button className="btn btn-primary" style={{ width:"100%" }} onClick={onNext}>View Settlement Waterfall →</button>
            </div>
          )}
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Orderbook Depth</div>
            <div className="g2" style={{ gap:8 }}>
              <div>
                <div style={{ fontSize:11, color:"var(--green)", fontWeight:700, marginBottom:6, textAlign:"center" }}>BIDS</div>
                {[["74.20","800"],["74.00","1,200"],["73.80","2,400"],["73.50","3,800"]].map(([p,q]) => (
                  <div key={p} style={{ display:"flex", justifyContent:"space-between", padding:"3px 6px", borderRadius:4, background:"rgba(22,163,74,.05)", marginBottom:3 }}>
                    <span className="mono" style={{ fontSize:11.5, color:"var(--green)" }}>AED {p}</span>
                    <span className="mono" style={{ fontSize:11, color:"var(--muted2)" }}>{q}</span>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontSize:11, color:"var(--red)", fontWeight:700, marginBottom:6, textAlign:"center" }}>ASKS</div>
                {[["74.50","400"],["74.80","900"],["75.00","1,600"],["75.50","2,200"]].map(([p,q]) => (
                  <div key={p} style={{ display:"flex", justifyContent:"space-between", padding:"3px 6px", borderRadius:4, background:"rgba(220,38,38,.05)", marginBottom:3 }}>
                    <span className="mono" style={{ fontSize:11.5, color:"var(--red)" }}>AED {p}</span>
                    <span className="mono" style={{ fontSize:11, color:"var(--muted2)" }}>{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:10 }}>Liquidity Proof</div>
            <CheckRow label="Market Orders Supported" sub="Immediate execution" done/>
            <CheckRow label="Limit Orders Supported" sub="Price optimization" done/>
            <CheckRow label="Partial Fills" sub="Sell incrementally" done/>
            <CheckRow label="On-chain Settlement" sub="XRP Ledger · ~3s" done/>
          </div>
        </div>
      </div>
    </div>
  );
}

function S12({ onNext }) {
  const [anim, setAnim] = useState(false);
  useEffect(() => { setTimeout(() => setAnim(true), 300); }, []);
  const proceeds=57630, fee=2000, interest=3500, principal=80000;
  const surplus=proceeds-fee-interest-principal;
  const wf=[
    {label:"Marketplace Fee (0.5%)",amt:fee,color:"#8a8880",pct:Math.round(fee/proceeds*100)},
    {label:"Accrued Interest",amt:interest,color:"#d97706",pct:Math.round(interest/proceeds*100)},
    {label:"Loan Principal",amt:principal,color:"#dc2626",pct:Math.round(principal/proceeds*100)},
    {label:surplus>0?"Surplus → Borrower":"Shortfall (bank absorbs)",amt:Math.abs(surplus),color:surplus>0?"#16a34a":"#9ca3af",pct:surplus>0?Math.round(surplus/proceeds*100):0},
  ];
  return (
    <div className="fade">
      <SH title="Settlement Waterfall" sub="Liquidation proceeds distribution" badge={<span className="badge badge-green">✓ Loan Recovered</span>}/>
      <div className="g2" style={{ alignItems:"start" }}>
        <div>
          <div className="card" style={{ marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:15, marginBottom:16 }}>Proceeds: AED {proceeds.toLocaleString()}</div>
            {wf.map((seg,i) => (
              <div key={i} style={{ marginBottom:10 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3, fontSize:12 }}>
                  <span style={{ color:"var(--muted2)" }}>{seg.label}</span>
                  <span style={{ fontWeight:700, color:seg.color }}>AED {seg.amt.toLocaleString()}</span>
                </div>
                <div className="pbar"><div className="pfill" style={{ width:anim?`${Math.max(seg.pct,2)}%`:"0%", background:seg.color, transitionDelay:`${i*0.22}s` }}/></div>
              </div>
            ))}
            <div className="div"/>
            {[["Total Proceeds",`AED ${proceeds.toLocaleString()}`],["Marketplace Fee","AED 2,000"],["Interest Recovered","AED 3,500"],["Principal Recovered","AED 80,000"],[surplus>0?"Surplus to Borrower":"Shortfall",surplus>0?`AED ${surplus.toLocaleString()}`:`AED ${Math.abs(surplus).toLocaleString()}`]].map(([k,v]) => (
              <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", borderBottom:"1px solid var(--border)" }}>
                <span style={{ fontSize:13, color:"var(--muted2)" }}>{k}</span>
                <span style={{ fontSize:13, fontWeight:600 }}>{v}</span>
              </div>
            ))}
          </div>
          <div className="notify notify-g" style={{ marginBottom:16, textAlign:"center", padding:20 }}>
            <div style={{ fontSize:22, marginBottom:6 }}>✅</div>
            <div style={{ fontWeight:700, fontSize:16 }}>Loan Fully Recovered</div>
            <div style={{ fontSize:13, marginTop:4 }}>Principal + Interest collected. Encumbrance removed from DLD registry.</div>
          </div>
          <button className="btn btn-primary" style={{ width:"100%" }} onClick={onNext}>View Custody Vault →</button>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Bank Recovery Summary</div>
            {[["Principal","AED 80,000","green"],["Interest","AED 3,500","green"],["Total Bank Recovery","AED 83,500","green"],["Recovery Rate","100%","green"],["Days to Settlement","3 days",null],["Manual Intervention","None required",null]].map(([k,v,c]) => <KV key={k} label={k} value={v} accent={c}/>)}
          </div>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Settlement Steps</div>
            <CheckRow label="Tokens Sold on Prypco Mint" done/>
            <CheckRow label="Proceeds to Custodian Account" done/>
            <CheckRow label="Fee Distribution Executed" done/>
            <CheckRow label="Interest to Lender" done/>
            <CheckRow label="Principal Repaid to Emirates Bank" done/>
            <CheckRow label={surplus>0?"Surplus Returned to Borrower":"Shortfall Noted"} done={surplus>0} warn={surplus<=0}/>
            <CheckRow label="Encumbrance Removed from DLD" done/>
          </div>
        </div>
      </div>
    </div>
  );
}

function S13({ onNext }) {
  return (
    <div className="fade">
      <SH title="Custody Vault" sub="Emirates Digital Custody LLC — Post-Liquidation State" badge={<span className="badge badge-gray">Closed</span>}/>
      <div className="g2" style={{ alignItems:"start" }}>
        <div>
          <div className="card" style={{ marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:15, marginBottom:14 }}>Collateral Wallet — Final State</div>
            <div style={{ background:"var(--s1)", border:"1px solid var(--border)", borderRadius:10, padding:20, marginBottom:16, display:"flex", gap:16, alignItems:"center" }}>
              <div style={{ width:64, height:64, borderRadius:16, background:"var(--s2)", border:"2px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28 }}>🔓</div>
              <div>
                <div style={{ fontWeight:700, fontSize:16, marginBottom:4 }}>{PROP.borrower}</div>
                <div style={{ fontSize:13, color:"var(--muted2)" }}>Emirates ID: {PROP.borrowerId}</div>
                <div style={{ marginTop:8, display:"flex", gap:8 }}>
                  <span className="badge badge-gray">Loan Closed</span>
                  <span className="badge badge-green">✓ Settled</span>
                </div>
              </div>
            </div>
            <div className="g2" style={{ gap:10, marginBottom:16 }}>
              <div className="inset" style={{ textAlign:"center" }}>
                <div className="label" style={{ marginBottom:4 }}>Tokens Held</div>
                <div className="heading" style={{ fontSize:32, fontWeight:400, color:"var(--muted2)" }}>0</div>
                <div style={{ fontSize:11, color:"var(--muted2)" }}>All liquidated</div>
              </div>
              <div className="inset" style={{ textAlign:"center" }}>
                <div className="label" style={{ marginBottom:4 }}>Restrictions</div>
                <div style={{ fontSize:14, fontWeight:700, color:"var(--green)", marginTop:4 }}>REMOVED</div>
                <div style={{ fontSize:11, color:"var(--muted2)" }}>Loan fully settled</div>
              </div>
            </div>
            {[["Status","Closed — Fully Liquidated"],["Original Tokens Pledged",`${LOAN.tokensCollateral} IRL`],["Tokens Remaining","0"],["Liquidation Date","21 Feb 2026"],["Transfer Restrictions","REMOVED"],["DLD Encumbrance","DISCHARGED"]].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          </div>
          <button className="btn btn-primary" style={{ width:"100%" }} onClick={onNext}>View Audit Record →</button>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Custody Audit Log</div>
            {[["19 Feb · 10:14","Collateral received from borrower","+800"],["19 Feb · 10:15","Transfer restrictions activated","Lock"],["19 Feb · 10:16","DLD encumbrance registered","DLD"],["19 Feb · 14:22","Margin call triggered — LTV 55%","Alert"],["21 Feb · 14:22","Liquidation authorized","Auth"],["21 Feb · 14:22","800 tokens sent to marketplace","–800"],["21 Feb · 14:22","Proceeds to settlement","AED 57,630"],["21 Feb · 14:24","Encumbrance discharged","DLD"],["21 Feb · 14:24","Custody account closed","0"]].map(([time,event,qty],i) => (
              <div key={i} style={{ display:"flex", gap:10, padding:"7px 0", borderBottom:i<8?"1px solid var(--border)":"none" }}>
                <span className="mono" style={{ fontSize:10.5, color:"var(--muted2)", flexShrink:0, width:88 }}>{time}</span>
                <span style={{ fontSize:12.5, flex:1 }}>{event}</span>
                <span className="mono" style={{ fontSize:11, color:"var(--muted2)", flexShrink:0 }}>{qty}</span>
              </div>
            ))}
          </div>
          <div className="notify notify-b" style={{ fontSize:13 }}>Full audit log satisfies compliance teams. Every custody event immutably recorded on-chain and exportable.</div>
        </div>
      </div>
    </div>
  );
}

function S14({ onReset }) {
  const events = [
    {label:"Pledge",detail:`${LOAN.tokensCollateral} tokens locked · XRP Ledger`,time:"19 Feb · 10:14",c:"#2563eb",icon:"🔒"},
    {label:"Approval",detail:"Emirates Bank · Credit Committee",time:"19 Feb · 10:30",c:"#16a34a",icon:"✓"},
    {label:"Disbursement",detail:`${aed(LOAN.amount)} via Bank Transfer`,time:"19 Feb · 11:05",c:"#16a34a",icon:"💰"},
    {label:"Margin Call",detail:"LTV 55% · Token @ AED 72.40",time:"19 Feb · 14:22",c:"#d97706",icon:"⚠"},
    {label:"Liquidation",detail:"800 tokens sold · AED 57,630 proceeds",time:"21 Feb · 14:22",c:"#dc2626",icon:"📉"},
    {label:"Settlement",detail:"Principal + Interest recovered · 100%",time:"21 Feb · 14:24",c:"#16a34a",icon:"🏁"},
  ];
  return (
    <div className="fade">
      <SH title="Immutable Audit Record" sub="Complete lifecycle recorded on Integra Chain · DIFC Law compliant" badge={<span className="badge badge-green">✓ Loan Fully Settled</span>}/>
      <div className="g2" style={{ alignItems:"start" }}>
        <div>
          <div className="card" style={{ marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:15, marginBottom:18 }}>Loan Lifecycle Timeline</div>
            {events.map((ev,i) => (
              <div key={i} className="tl-item">
                <div className="tl-dot" style={{ background:`${ev.c}18`, color:ev.c, borderColor:ev.c, fontSize:12 }}>{ev.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:2 }}>
                    <span style={{ fontWeight:700, fontSize:14 }}>{ev.label}</span>
                    <span className="mono" style={{ fontSize:11, color:"var(--muted2)" }}>{ev.time}</span>
                  </div>
                  <div style={{ fontSize:13, color:"var(--muted2)" }}>{ev.detail}</div>
                  {i < events.length-1 && <div className="mono" style={{ fontSize:10, color:"var(--border2)", marginTop:4 }}>TX: 0x{Math.random().toString(16).slice(2,18)}…</div>}
                </div>
              </div>
            ))}
          </div>
          <div className="card" style={{ marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Loan Summary</div>
            {[["Borrower",PROP.borrower],["Property",PROP.name],["Loan Amount",aed(LOAN.amount)],["Interest Rate",`${LOAN.rate}% p.a.`],["Outcome","Default → Full Recovery"],["Recovery Rate","100%"],["Bank Loss","AED 0.00"],["Duration","3 days (origination to settlement)"]].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button className="btn btn-primary" style={{ flex:2 }}>📥 Download Audit Report (PDF)</button>
            <button className="btn btn-secondary" style={{ flex:1 }} onClick={onReset}>↩ Restart Demo</button>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>On-Chain Evidence</div>
            {[["Chain","Integra Chain · Cosmos SDK"],["Consensus","Tendermint BFT"],["Finality","Instant (~1s)"],["Block Range","#4,219,847 – #4,220,103"],["TX Count","6 transactions"],["Hash (Genesis)","0x3f4a2b8cd9e1f290…"],["Hash (Final)","0xa8f9c2b1e4d7f063…"]].map(([k,v]) => <KV key={k} label={k} value={v}/>)}
          </div>
          <div className="card">
            <div style={{ fontWeight:700, fontSize:14, marginBottom:10 }}>Regulatory Compliance</div>
            <CheckRow label="DLD Registry Updated" sub="Title deed lien discharged" done/>
            <CheckRow label="VARA Reporting Complete" sub="Virtual asset transaction filed" done/>
            <CheckRow label="AML/CFT Cleared" sub="UAE FIU · Full chain of custody" done/>
            <CheckRow label="DIFC Law Compliant" sub="Collateral Control Agreement" done/>
            <CheckRow label="Audit Trail Complete" sub="DFSA-grade record keeping" done/>
          </div>
        </div>
      </div>
    </div>
  );
}

const SCREENS = [
  {id:1,role:"borrower",label:"Portfolio",sub:"My holdings"},
  {id:2,role:"borrower",label:"Loan Application",sub:"Terms"},
  {id:3,role:"borrower",label:"Pledge Collateral",sub:"Transfer"},
  {id:4,role:"lender",label:"Credit Dashboard",sub:"Review"},
  {id:5,role:"lender",label:"Collateral Detail",sub:"Deep dive"},
  {id:6,role:"lender",label:"Disbursement",sub:"Fund"},
  {id:7,role:"risk",label:"Risk Monitoring",sub:"Bloomberg"},
  {id:8,role:"risk",label:"Margin Call",sub:"48hr timer"},
  {id:9,role:"risk",label:"Liquidation Trigger",sub:"Enforcement"},
  {id:10,role:"marketplace",label:"Marketplace Liquidation",sub:"Orderbook"},
  {id:11,role:"marketplace",label:"Settlement Waterfall",sub:"Distribution"},
  {id:12,role:"custodian",label:"Custody Vault",sub:"Post-close"},
  {id:13,role:"lender",label:"Audit Record",sub:"Export"},
];
const ROLES = {
  borrower:{label:"Borrower Portal",icon:"👤",color:"#ff6ec7"},
  lender:{label:"Emirates Bank",icon:"🏦",color:"#2563eb"},
  risk:{label:"Bank Risk Desk",icon:"📊",color:"#d97706"},
  custodian:{label:"Custodian VASP",icon:"🔒",color:"#7c3aed"},
  marketplace:{label:"Prypco Marketplace",icon:"🏪",color:"#16a34a"},
};

function Sidebar({ screen, onNav }) {
  const roleGroups = [...new Set(SCREENS.map(s=>s.role))];
  return (
    <div className="sidebar">
      <div style={{ padding:"16px 16px 8px" }}><Logo size={26}/></div>
      <div style={{ padding:"4px 8px 6px" }}>
        <div className="label" style={{ padding:"4px 8px" }}>Digital Collateral Platform</div>
      </div>
      {roleGroups.map(role => {
        const cfg = ROLES[role];
        return (
          <div key={role}>
            <div style={{ padding:"8px 16px 3px", display:"flex", alignItems:"center", gap:6 }}>
              <span style={{ fontSize:12 }}>{cfg.icon}</span>
              <span style={{ fontSize:10.5, fontWeight:700, letterSpacing:".06em", textTransform:"uppercase", color:cfg.color }}>{cfg.label}</span>
            </div>
            {SCREENS.filter(s=>s.role===role).map(s => (
              <div key={s.id} className={`nav-item ${screen===s.id?"active":""}`} onClick={() => onNav(s.id)}>
                <div style={{ width:6, height:6, borderRadius:"50%", flexShrink:0, background:screen===s.id?cfg.color:"var(--border2)" }}/>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, lineHeight:1.2 }}>{s.label}</div>
                  <div style={{ fontSize:10.5, color:"var(--muted)", marginTop:1 }}>{s.sub}</div>
                </div>
                {screen===s.id && <div style={{ width:3, height:16, borderRadius:2, background:cfg.color }}/>}
              </div>
            ))}
          </div>
        );
      })}
      <div style={{ flex:1 }}/>
      <div style={{ padding:"12px 12px 16px", borderTop:"1px solid var(--border)" }}>
        <div style={{ fontSize:10.5, color:"var(--muted2)", lineHeight:1.5 }}>Regulated by VARA · DLD<br/>UAE Central Bank · DFSA</div>
        <div style={{ marginTop:8, display:"flex", gap:6 }}>
          <span className="badge badge-green" style={{ fontSize:9.5 }}>● Testnet</span>
          <span className="badge badge-blue" style={{ fontSize:9.5 }}>UAE</span>
        </div>
      </div>
    </div>
  );
}

function TopBar({ screen, theme, onToggleTheme }) {
  const scr = SCREENS.find(s=>s.id===screen);
  const role = scr?.role || "borrower";
  const cfg = ROLES[role];
  return (
    <div className="topbar">
      <div style={{ flex:1 }}>
        <span style={{ fontWeight:600, fontSize:14 }}>{scr?.label}</span>
        <span style={{ fontSize:12, color:"var(--muted2)", marginLeft:8 }}>{scr?.sub}</span>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
        <span style={{ fontSize:12 }}>{cfg.icon}</span>
        <span style={{ fontSize:13, fontWeight:600, color:cfg.color }}>{cfg.label}</span>
        <span className="badge badge-green">● System Online</span>
        <button
          onClick={onToggleTheme}
          style={{
            background:"var(--s2)", border:"1px solid var(--border2)",
            borderRadius:20, padding:"4px 12px", cursor:"pointer",
            fontSize:12, color:"var(--text)", display:"flex", alignItems:"center", gap:6
          }}
        >
          {theme==="dark" ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("login");
  const [screen, setScreen] = useState(1);
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next === "dark" ? "dark" : "");
  }

  function handleSelect(role) {
    const first = SCREENS.find(s=>s.role===role);
    setScreen(first ? first.id : 1);
    setView("app");
  }

  function next() {
    const idx = SCREENS.findIndex(s=>s.id===screen);
    if (idx < SCREENS.length-1) setScreen(SCREENS[idx+1].id);
  }

  if (view === "login") {
    return (
      <>
        <style>{CSS}</style>
        <div style={{ position:"fixed", top:16, right:16, zIndex:100 }}>
          <button
            onClick={toggleTheme}
            style={{
              background:"var(--s1)", border:"1px solid var(--border2)",
              borderRadius:20, padding:"6px 14px", cursor:"pointer",
              fontSize:12, color:"var(--text)", display:"flex", alignItems:"center", gap:6,
              boxShadow:"0 2px 8px rgba(0,0,0,0.1)"
            }}
          >
            {theme==="dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
        <S1 onSelect={handleSelect}/>
      </>
    );
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="shell">
        <Sidebar screen={screen} onNav={setScreen}/>
        <div className="main">
          <TopBar screen={screen} theme={theme} onToggleTheme={toggleTheme}/>
          <div className="content">
            {screen===1 && <S2 onNext={next}/>}
            {screen===2 && <S3 onNext={next}/>}
            {screen===3 && <S4 onNext={next}/>}
            {screen===4 && <S5 onNext={next}/>}
            {screen===5 && <S6 onNext={next}/>}
            {screen===6 && <S7 onNext={next}/>}
            {screen===7 && <S8 onNext={next}/>}
            {screen===8 && <S9 onNext={next}/>}
            {screen===9 && <S10 onNext={next}/>}
            {screen===10 && <S11 onNext={next}/>}
            {screen===11 && <S12 onNext={next}/>}
            {screen===12 && <S13 onNext={next}/>}
            {screen===13 && <S14 onReset={() => setView("login")}/>}
          </div>
        </div>
      </div>
    </>
  );
}