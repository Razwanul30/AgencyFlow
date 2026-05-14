import { useState, createContext, useContext } from "react";

// ── data/stats.js ─────────────────────────────────────────────
const stats = [
  { id: 1, label: "Total Projects", value: 24, change: "+3", trend: "up" },
  { id: 2, label: "Active Clients", value: 12, change: "+1", trend: "up" },
  { id: 3, label: "Pending Tasks",  value: 8,  change: "-2", trend: "down" },
  { id: 4, label: "Completed",      value: 156,change: "+14",trend: "up" },
];
const recentProjects = [
  { id:1, name:"E-commerce Redesign", client:"TechMart",   status:"active",  progress:72, due:"Jun 15" },
  { id:2, name:"Mobile App MVP",      client:"StartupXYZ", status:"active",  progress:45, due:"Jul 2" },
  { id:3, name:"Brand Identity",      client:"BlueWave",   status:"review",  progress:90, due:"May 30" },
  { id:4, name:"API Integration",     client:"DataCo",     status:"pending", progress:20, due:"Aug 10" },
];
const navItems = [
  { id:"dashboard", label:"Dashboard",  icon:"home" },
  { id:"projects",  label:"Projects",   icon:"folder" },
  { id:"clients",   label:"Clients",    icon:"users" },
  { id:"tasks",     label:"Tasks",      icon:"check" },
  { id:"reports",   label:"Reports",    icon:"bar" },
  { id:"settings",  label:"Settings",   icon:"gear" },
];

// ── context/ThemeContext ───────────────────────────────────────
const ThemeCtx = createContext(null);
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeCtx.Provider value={{ theme, toggle: () => setTheme(t => t==="light"?"dark":"light") }}>
      {children}
    </ThemeCtx.Provider>
  );
}
function useTheme() { return useContext(ThemeCtx); }

// ── Icon helper ───────────────────────────────────────────────
function Icon({ name, size=18 }) {
  const paths = {
    home:   "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z||M9 22V12h6v10",
    folder: "M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z",
    users:  "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2||M23 21v-2a4 4 0 00-3-3.87||M16 3.13a4 4 0 010 7.75||M9 7a4 4 0 100 8 4 4 0 000-8z",
    check:  "M9 11l3 3L22 4||M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11",
    bar:    "M18 20V10||M12 20V4||M6 20v-6",
    gear:   "M12 15a3 3 0 100-6 3 3 0 000 6z||M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
    bell:   "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9||M13.73 21a2 2 0 01-3.46 0",
    moon:   "M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",
    sun:    "M12 2v2||M12 20v2||M4.22 4.22l1.42 1.42||M18.36 18.36l1.42 1.42||M2 12h2||M20 12h2||M4.22 19.78l1.42-1.42||M18.36 5.64l1.42-1.42||M12 6a6 6 0 100 12A6 6 0 0012 6z",
  };
  const d = paths[name] || paths.home;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink:0 }}>
      {d.split("||").map((p,i) => <path key={i} d={p}/>)}
    </svg>
  );
}

// ── Sidebar ───────────────────────────────────────────────────
function Sidebar({ active, onNav, collapsed, onToggle, vars }) {
  return (
    <aside style={{
      width: collapsed ? "60px" : "210px",
      minHeight: "100vh",
      background: vars["--sidebar"],
      borderRight: `1px solid ${vars["--border"]}`,
      display: "flex", flexDirection: "column",
      transition: "width 0.22s ease",
      overflow: "hidden", flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? "18px 0" : "18px 18px",
        display: "flex", alignItems: "center", gap: "10px",
        borderBottom: `1px solid ${vars["--border"]}`,
        justifyContent: collapsed ? "center" : "flex-start",
      }}>
        <div style={{
          width:"32px", height:"32px", borderRadius:"9px",
          background: vars["--accent"],
          color:"#fff", display:"flex", alignItems:"center",
          justifyContent:"center", fontWeight:"800",
          fontSize:"15px", flexShrink:0,
          fontFamily:"'Syne',sans-serif",
        }}>D</div>
        {!collapsed && (
          <span style={{
            fontFamily:"'Syne',sans-serif", fontWeight:"700",
            fontSize:"17px", color: vars["--text1"], whiteSpace:"nowrap",
          }}>Dashify</span>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex:1, padding:"10px 8px" }}>
        {navItems.map(item => {
          const on = active === item.id;
          return (
            <button key={item.id} onClick={() => onNav(item.id)}
              title={collapsed ? item.label : ""}
              style={{
                width:"100%", display:"flex", alignItems:"center",
                gap:"10px",
                padding: collapsed ? "10px 0" : "10px 12px",
                justifyContent: collapsed ? "center" : "flex-start",
                borderRadius:"8px", border:"none",
                background: on ? vars["--accent"] : "transparent",
                color: on ? "#fff" : vars["--text2"],
                cursor:"pointer", marginBottom:"2px",
                transition:"all 0.13s", fontSize:"14px",
                fontWeight: on ? "600" : "400",
              }}
              onMouseEnter={e => { if(!on) e.currentTarget.style.background = vars["--hover"]; }}
              onMouseLeave={e => { if(!on) e.currentTarget.style.background = "transparent"; }}
            >
              <Icon name={item.icon} size={18}/>
              {!collapsed && <span style={{ whiteSpace:"nowrap" }}>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Collapse btn */}
      <button onClick={onToggle} style={{
        margin:"10px 8px", padding:"9px",
        borderRadius:"8px", border:`1px solid ${vars["--border"]}`,
        background:"transparent", color: vars["--text2"],
        cursor:"pointer", display:"flex", alignItems:"center",
        justifyContent:"center", fontSize:"12px",
        transition:"background 0.13s",
      }}
        onMouseEnter={e => e.currentTarget.style.background = vars["--hover"]}
        onMouseLeave={e => e.currentTarget.style.background = "transparent"}
      >
        {collapsed ? "→" : "← Collapse"}
      </button>
    </aside>
  );
}

// ── Navbar ────────────────────────────────────────────────────
function Navbar({ activePage, vars }) {
  const { theme, toggle } = useTheme();
  const titles = { dashboard:"Dashboard", projects:"Projects", clients:"Clients", tasks:"Tasks", reports:"Reports", settings:"Settings" };
  return (
    <header style={{
      height:"60px", borderBottom:`1px solid ${vars["--border"]}`,
      display:"flex", alignItems:"center", justifyContent:"space-between",
      padding:"0 28px", background: vars["--sidebar"],
      position:"sticky", top:0, zIndex:10,
    }}>
      <h1 style={{
        fontSize:"18px", fontWeight:"700",
        fontFamily:"'Syne',sans-serif",
        color: vars["--text1"], margin:0,
      }}>
        {titles[activePage] || "Dashboard"}
      </h1>
      <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
        <button onClick={toggle} style={{
          padding:"6px 14px", borderRadius:"8px",
          border:`1px solid ${vars["--border"]}`,
          background:"transparent", color: vars["--text2"],
          cursor:"pointer", fontSize:"13px",
          display:"flex", alignItems:"center", gap:"6px",
          transition:"background 0.13s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = vars["--hover"]}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        >
          <Icon name={theme==="light" ? "moon" : "sun"} size={14}/>
          {theme==="light" ? "Dark" : "Light"}
        </button>
        <button style={{
          width:"36px", height:"36px", borderRadius:"8px",
          border:`1px solid ${vars["--border"]}`,
          background:"transparent", color: vars["--text2"],
          cursor:"pointer", display:"flex", alignItems:"center",
          justifyContent:"center", position:"relative",
          transition:"background 0.13s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = vars["--hover"]}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        >
          <Icon name="bell" size={16}/>
          <span style={{
            position:"absolute", top:"7px", right:"7px",
            width:"7px", height:"7px",
            background: vars["--accent"], borderRadius:"50%",
          }}/>
        </button>
        <div style={{
          width:"36px", height:"36px", borderRadius:"50%",
          background: vars["--accent"], color:"#fff",
          display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:"12px", fontWeight:"700", cursor:"pointer",
          fontFamily:"'Syne',sans-serif",
        }}>AR</div>
      </div>
    </header>
  );
}

// ── Dashboard Page ─────────────────────────────────────────────
function StatusBadge({ status }) {
  const cfg = {
    active:  { bg:"#d1fae5", color:"#065f46", label:"Active" },
    review:  { bg:"#fef3c7", color:"#92400e", label:"In Review" },
    pending: { bg:"#e0e7ff", color:"#3730a3", label:"Pending" },
  };
  const s = cfg[status] || cfg.pending;
  return (
    <span style={{
      background:s.bg, color:s.color,
      fontSize:"11px", fontWeight:"600",
      padding:"3px 10px", borderRadius:"20px",
    }}>{s.label}</span>
  );
}

function DashboardPage({ vars }) {
  return (
    <div>
      <div style={{ marginBottom:"28px" }}>
        <p style={{ color:vars["--text2"], fontSize:"14px", margin:0 }}>Welcome back 👋</p>
        <h2 style={{
          fontSize:"24px", fontWeight:"700",
          fontFamily:"'Syne',sans-serif",
          color:vars["--text1"], margin:"4px 0 0",
        }}>Here's what's happening</h2>
      </div>

      {/* Stats */}
      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit, minmax(160px,1fr))",
        gap:"14px", marginBottom:"28px",
      }}>
        {stats.map(s => (
          <div key={s.id} style={{
            background:vars["--card"],
            border:`1px solid ${vars["--border"]}`,
            borderRadius:"12px", padding:"20px",
            cursor:"default",
          }}>
            <p style={{
              fontSize:"11px", fontWeight:"600",
              color:vars["--text2"],
              textTransform:"uppercase", letterSpacing:"0.06em",
              margin:"0 0 12px",
            }}>{s.label}</p>
            <p style={{
              fontSize:"30px", fontWeight:"800",
              fontFamily:"'Syne',sans-serif",
              color:vars["--text1"], margin:"0 0 10px", lineHeight:1,
            }}>{s.value}</p>
            <span style={{
              fontSize:"12px", fontWeight:"600",
              color:s.trend==="up" ? "#059669" : "#dc2626",
              background:s.trend==="up" ? "#d1fae5" : "#fee2e2",
              padding:"2px 9px", borderRadius:"20px",
            }}>{s.change} this week</span>
          </div>
        ))}
      </div>

      {/* Projects table */}
      <div style={{
        background:vars["--card"],
        border:`1px solid ${vars["--border"]}`,
        borderRadius:"12px", overflow:"hidden",
      }}>
        <div style={{
          padding:"18px 24px",
          borderBottom:`1px solid ${vars["--border"]}`,
          display:"flex", alignItems:"center", justifyContent:"space-between",
        }}>
          <h3 style={{
            fontSize:"15px", fontWeight:"700",
            fontFamily:"'Syne',sans-serif",
            color:vars["--text1"], margin:0,
          }}>Recent Projects</h3>
          <button style={{
            fontSize:"13px", color:vars["--accent"],
            background:"transparent", border:"none",
            cursor:"pointer", fontWeight:"500",
          }}>View all →</button>
        </div>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:vars["--hover"] }}>
              {["Project","Client","Progress","Due","Status"].map(h => (
                <th key={h} style={{
                  padding:"10px 24px", textAlign:"left",
                  fontSize:"11px", fontWeight:"600",
                  color:vars["--text2"],
                  textTransform:"uppercase", letterSpacing:"0.05em",
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentProjects.map((p,i) => (
              <tr key={p.id}
                style={{ borderTop: i > 0 ? `1px solid ${vars["--border"]}` : "none" }}
                onMouseEnter={e => e.currentTarget.style.background = vars["--hover"]}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding:"14px 24px", fontSize:"14px", fontWeight:"500", color:vars["--text1"] }}>{p.name}</td>
                <td style={{ padding:"14px 24px", fontSize:"13px", color:vars["--text2"] }}>{p.client}</td>
                <td style={{ padding:"14px 24px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                    <div style={{
                      flex:1, height:"6px",
                      background:vars["--border"],
                      borderRadius:"3px", maxWidth:"100px", overflow:"hidden",
                    }}>
                      <div style={{
                        width:`${p.progress}%`, height:"100%",
                        background:vars["--accent"], borderRadius:"3px",
                        transition:"width 0.4s ease",
                      }}/>
                    </div>
                    <span style={{ fontSize:"12px", color:vars["--text2"], minWidth:"32px" }}>{p.progress}%</span>
                  </div>
                </td>
                <td style={{ padding:"14px 24px", fontSize:"13px", color:vars["--text2"] }}>{p.due}</td>
                <td style={{ padding:"14px 24px" }}><StatusBadge status={p.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Placeholder pages ──────────────────────────────────────────
function Placeholder({ name, vars }) {
  return (
    <div style={{
      display:"flex", alignItems:"center", justifyContent:"center",
      height:"55vh", flexDirection:"column", gap:"12px",
    }}>
      <span style={{ fontSize:"44px" }}>🚧</span>
      <p style={{
        color:vars["--text2"], fontSize:"15px",
        fontFamily:"'Syne',sans-serif",
      }}>{name} — Coming soon</p>
    </div>
  );
}

// ── Root App ───────────────────────────────────────────────────
function Inner() {
  const { theme } = useTheme();
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  const light = {
    "--bg":"#f4f5f7",
    "--sidebar":"#ffffff",
    "--card":"#ffffff",
    "--text1":"#111827",
    "--text2":"#6b7280",
    "--border":"#e5e7eb",
    "--hover":"#f3f4f6",
    "--accent":"#4f46e5",
  };
  const dark = {
    "--bg":"#0d0f14",
    "--sidebar":"#141720",
    "--card":"#1c1f2b",
    "--text1":"#f0f2f8",
    "--text2":"#8892aa",
    "--border":"#262b3e",
    "--hover":"#1e2230",
    "--accent":"#6366f1",
  };
  const vars = theme === "dark" ? dark : light;

  const pages = {
    dashboard: <DashboardPage vars={vars}/>,
    projects:  <Placeholder name="Projects" vars={vars}/>,
    clients:   <Placeholder name="Clients" vars={vars}/>,
    tasks:     <Placeholder name="Tasks" vars={vars}/>,
    reports:   <Placeholder name="Reports" vars={vars}/>,
    settings:  <Placeholder name="Settings" vars={vars}/>,
  };

  return (
    <div style={{
      display:"flex", minHeight:"100vh",
      background:vars["--bg"],
      fontFamily:"'DM Sans',system-ui,sans-serif",
      transition:"background 0.2s, color 0.2s",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet"/>
      <Sidebar
        active={active} onNav={setActive}
        collapsed={collapsed} onToggle={() => setCollapsed(c => !c)}
        vars={vars}
      />
      <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0 }}>
        <Navbar activePage={active} vars={vars}/>
        <main style={{ flex:1, padding:"28px 32px", overflowY:"auto" }}>
          {pages[active] || pages.dashboard}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Inner/>
    </ThemeProvider>
  );
}
