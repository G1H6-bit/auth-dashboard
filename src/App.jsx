/**
 * AuthGuard — Role-Based Access Control Dashboard
 * Built by Abdelrahman Ashraf | github.com/G1H6-bit
 *
 * This project demonstrates RBAC concepts I learned while studying
 * cybersecurity. Different roles see different parts of the app.
 * Feel free to explore by switching between accounts on the login page!
 *
 * Stack: React.js + Vite (no extra libraries — pure React)
 */

import { useState, createContext, useContext } from "react";

const PERMISSIONS = {
  admin:   ["view_dashboard","view_users","manage_users","view_reports","approve_reports","view_logs","view_settings","manage_settings"],
  manager: ["view_dashboard","view_users","view_reports","approve_reports","view_logs"],
  analyst: ["view_dashboard","view_reports","view_logs"],
  guest:   ["view_dashboard"],
};

const ROLES = {
  admin:   { label:"Admin",   emoji:"👑", color:"#c084fc", light:"rgba(192,132,252,0.12)" },
  manager: { label:"Manager", emoji:"💼", color:"#fb923c", light:"rgba(251,146,60,0.12)"  },
  analyst: { label:"Analyst", emoji:"🔍", color:"#38bdf8", light:"rgba(56,189,248,0.12)"  },
  guest:   { label:"Guest",   emoji:"👤", color:"#94a3b8", light:"rgba(148,163,184,0.1)"  },
};

const USERS = [
  { id:1, name:"Abdelrahman Ashraf", role:"admin",   avatar:"AA", dept:"Engineering", bio:"Full-stack dev & security enthusiast", joined:"Jan 2024" },
  { id:2, name:"Sara Hassan",        role:"manager", avatar:"SH", dept:"Operations",  bio:"Keeps the team running smoothly",      joined:"Mar 2024" },
  { id:3, name:"Omar Khaled",        role:"analyst", avatar:"OK", dept:"Data & BI",   bio:"Turns data into decisions",            joined:"Jun 2024" },
  { id:4, name:"Nour Ahmed",         role:"guest",   avatar:"NA", dept:"Marketing",   bio:"Just browsing for now",                joined:"Oct 2024" },
];

const REPORTS = [
  { id:1, title:"Q4 Revenue Summary",     author:"Sara Hassan",        type:"Financial", status:"approved", date:"Dec 2024" },
  { id:2, title:"User Growth — Jan 2025", author:"Omar Khaled",        type:"Analytics", status:"pending",  date:"Jan 2025" },
  { id:3, title:"Security Audit Report",  author:"Abdelrahman Ashraf", type:"Security",  status:"approved", date:"Jan 2025" },
  { id:4, title:"Q1 Marketing Brief",     author:"Nour Ahmed",         type:"Marketing", status:"draft",    date:"Feb 2025" },
  { id:5, title:"Infrastructure Review",  author:"Abdelrahman Ashraf", type:"Technical", status:"pending",  date:"Feb 2025" },
];

const LOGS = [
  { id:1, user:"Abdelrahman Ashraf", action:"Updated admin permissions",  time:"2m ago",  tag:"security" },
  { id:2, user:"Sara Hassan",        action:"Approved Q4 revenue report", time:"15m ago", tag:"report"   },
  { id:3, user:"Omar Khaled",        action:"Ran analytics export",       time:"40m ago", tag:"data"     },
  { id:4, user:"Abdelrahman Ashraf", action:"Added new user: Nour Ahmed", time:"1h ago",  tag:"security" },
  { id:5, user:"Sara Hassan",        action:"Reviewed pending reports",   time:"2h ago",  tag:"report"   },
  { id:6, user:"Nour Ahmed",         action:"Logged in as guest",         time:"3h ago",  tag:"auth"     },
  { id:7, user:"Omar Khaled",        action:"Generated monthly dashboard","time":"5h ago", tag:"data"    },
];

const AuthCtx = createContext(null);
const useAuth = () => useContext(AuthCtx);
const can = (user, perm) => PERMISSIONS[user?.role]?.includes(perm);

function Avatar({ initials, role, size = 36 }) {
  const r = ROLES[role];
  return (
    <div style={{ width:size, height:size, borderRadius:size*0.3, background:r.light, border:`1.5px solid ${r.color}55`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:size*0.34, color:r.color, flexShrink:0, letterSpacing:"-0.03em", userSelect:"none" }}>
      {initials}
    </div>
  );
}

function Badge({ role }) {
  const r = ROLES[role];
  return <span style={{ fontSize:11, fontWeight:700, padding:"2px 9px", borderRadius:99, background:r.light, color:r.color, border:`1px solid ${r.color}33` }}>{r.emoji} {r.label}</span>;
}

function Tag({ children, color="#38bdf8" }) {
  return <span style={{ fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:5, background:`${color}15`, color, border:`1px solid ${color}30`, letterSpacing:"0.04em", textTransform:"uppercase" }}>{children}</span>;
}

function Card({ children, style={}, onMouseEnter, onMouseLeave }) {
  return <div onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} style={{ background:"#0f1419", border:"1px solid #21283a", borderRadius:14, ...style }}>{children}</div>;
}

function NoAccess({ page }) {
  return (
    <div style={{ textAlign:"center", padding:"5rem 2rem" }}>
      <div style={{ fontSize:52, marginBottom:16 }}>🔒</div>
      <div style={{ fontSize:20, fontWeight:700, color:"#e2e8f0", marginBottom:8 }}>You can not view {page}</div>
      <div style={{ fontSize:14, color:"#64748b", maxWidth:320, margin:"0 auto", lineHeight:1.7 }}>Your current role does not have access to this section. Ask an Admin if you think this is a mistake.</div>
      <div style={{ marginTop:20, display:"inline-block", padding:"6px 14px", borderRadius:8, background:"rgba(248,113,113,0.1)", border:"1px solid rgba(248,113,113,0.2)", color:"#f87171", fontSize:12, fontWeight:600 }}>Insufficient permissions</div>
    </div>
  );
}

function DashboardPage() {
  const { user } = useAuth();
  const role = ROLES[user.role];
  const myPerms = PERMISSIONS[user.role];
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
      <Card style={{ padding:"1.4rem 1.6rem", background:`linear-gradient(135deg, ${role.color}10, #0f1419 60%)`, borderColor:`${role.color}30` }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
          <div>
            <div style={{ fontSize:12, fontWeight:600, color:role.color, marginBottom:5, letterSpacing:"0.05em" }}>{role.emoji} Logged in as {role.label}</div>
            <div style={{ fontSize:22, fontWeight:800, color:"#f1f5f9", marginBottom:4, letterSpacing:"-0.03em" }}>Welcome back, {user.name.split(" ")[0]}!</div>
            <div style={{ fontSize:13, color:"#64748b" }}>{user.dept} · {user.bio}</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:11, color:"#64748b", marginBottom:6, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.07em" }}>Your access ({myPerms.length})</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:5, justifyContent:"flex-end", maxWidth:300 }}>
              {myPerms.map(p => <span key={p} style={{ fontSize:10, padding:"2px 7px", borderRadius:4, background:`${role.color}18`, color:role.color, fontWeight:600 }}>{p.replace(/_/g," ")}</span>)}
            </div>
          </div>
        </div>
      </Card>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:12 }}>
        {[{ label:"Total Users", val:USERS.length, color:"#c084fc", icon:"👥" },{ label:"Reports", val:REPORTS.filter(r=>r.status!=="draft").length, color:"#38bdf8", icon:"📄" },{ label:"Pending", val:REPORTS.filter(r=>r.status==="pending").length, color:"#fbbf24", icon:"⏳" },{ label:"Log Entries", val:LOGS.length, color:"#4ade80", icon:"📋" }].map(s => (
          <Card key={s.label} style={{ padding:"1rem 1.1rem" }}>
            <div style={{ fontSize:20, marginBottom:6 }}>{s.icon}</div>
            <div style={{ fontSize:26, fontWeight:800, color:s.color, lineHeight:1, marginBottom:3 }}>{s.val}</div>
            <div style={{ fontSize:11, color:"#64748b", fontWeight:600 }}>{s.label}</div>
          </Card>
        ))}
      </div>
      <Card>
        <div style={{ padding:"1rem 1.25rem", borderBottom:"1px solid #21283a" }}><div style={{ fontSize:13, fontWeight:700, color:"#94a3b8" }}>Recent Activity</div></div>
        {LOGS.slice(0,4).map((log,i) => (
          <div key={log.id} style={{ padding:"0.75rem 1.25rem", borderBottom:i<3?"1px solid #21283a44":"none", display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ fontSize:18, width:28, textAlign:"center" }}>{{security:"🔐",report:"📊",data:"📈",auth:"🔑"}[log.tag]||"📌"}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, color:"#cbd5e1", fontWeight:500 }}>{log.action}</div>
              <div style={{ fontSize:11, color:"#475569", marginTop:1 }}>{log.user}</div>
            </div>
            <div style={{ fontSize:11, color:"#475569" }}>{log.time}</div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function UsersPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState(USERS);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name:"", role:"guest", dept:"" });
  if (!can(user,"view_users")) return <NoAccess page="Users" />;
  const filtered = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.dept.toLowerCase().includes(search.toLowerCase()));
  const addUser = () => {
    if (!form.name.trim()) return;
    setUsers(p => [...p, { id:Date.now(), name:form.name, role:form.role, avatar:form.name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase(), dept:form.dept||"General", bio:"New team member", joined:"Now" }]);
    setForm({ name:"", role:"guest", dept:"" }); setModal(false);
  };
  const inp = { width:"100%", background:"#161d29", border:"1px solid #21283a", borderRadius:8, padding:"0.6rem 0.9rem", color:"#e2e8f0", fontFamily:"inherit", fontSize:13, outline:"none" };
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
        <div style={{ fontSize:15, fontWeight:700, color:"#f1f5f9" }}>Team Members <span style={{ fontSize:12, color:"#475569", fontWeight:500 }}>({filtered.length})</span></div>
        <div style={{ display:"flex", gap:8 }}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search..." style={{ ...inp, width:180 }} />
          {can(user,"manage_users") && <button onClick={()=>setModal(true)} style={{ padding:"0.55rem 1rem", borderRadius:8, border:"none", background:"#c084fc", color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer" }}>+ Add</button>}
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:12 }}>
        {filtered.map(u => {
          const r = ROLES[u.role];
          return (
            <Card key={u.id} style={{ padding:"1.1rem", transition:"border-color 0.2s", cursor:"default" }} onMouseEnter={e=>e.currentTarget.style.borderColor=`${r.color}44`} onMouseLeave={e=>e.currentTarget.style.borderColor="#21283a"}>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
                <Avatar initials={u.avatar} role={u.role} size={40} />
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:14, fontWeight:700, color:"#f1f5f9", marginBottom:3 }}>{u.name}</div>
                  <Badge role={u.role} />
                </div>
              </div>
              <div style={{ fontSize:12, color:"#475569", marginBottom:3 }}>📁 {u.dept}</div>
              <div style={{ fontSize:12, color:"#475569" }}>💬 {u.bio}</div>
              <div style={{ fontSize:11, color:"#334155", marginTop:6 }}>Joined {u.joined}</div>
              {can(user,"manage_users") && (
                <div style={{ marginTop:10, paddingTop:10, borderTop:"1px solid #21283a" }}>
                  <button onClick={()=>setUsers(p=>p.filter(x=>x.id!==u.id))} style={{ width:"100%", padding:"4px 0", borderRadius:6, border:"1px solid rgba(248,113,113,0.25)", background:"rgba(248,113,113,0.08)", color:"#f87171", fontSize:11, fontWeight:600, cursor:"pointer" }}>Remove</button>
                </div>
              )}
            </Card>
          );
        })}
      </div>
      {modal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.65)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:999, backdropFilter:"blur(6px)" }}>
          <Card style={{ width:"100%", maxWidth:380, padding:"1.75rem", boxShadow:"0 40px 100px rgba(0,0,0,0.6)" }}>
            <div style={{ fontSize:17, fontWeight:800, color:"#f1f5f9", marginBottom:16 }}>Add Team Member</div>
            {[["Name","name","Jane Doe"],["Department","dept","Engineering"]].map(([l,k,ph])=>(
              <div key={k} style={{ marginBottom:12 }}>
                <label style={{ fontSize:11, fontWeight:600, color:"#64748b", textTransform:"uppercase", letterSpacing:"0.07em", display:"block", marginBottom:4 }}>{l}</label>
                <input value={form[k]} onChange={e=>setForm(p=>({...p,[k]:e.target.value}))} placeholder={ph} style={inp} />
              </div>
            ))}
            <div style={{ marginBottom:16 }}>
              <label style={{ fontSize:11, fontWeight:600, color:"#64748b", textTransform:"uppercase", letterSpacing:"0.07em", display:"block", marginBottom:4 }}>Role</label>
              <select value={form.role} onChange={e=>setForm(p=>({...p,role:e.target.value}))} style={{ ...inp, cursor:"pointer" }}>
                {Object.keys(ROLES).map(r=><option key={r} value={r}>{ROLES[r].emoji} {ROLES[r].label}</option>)}
              </select>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <button onClick={()=>setModal(false)} style={{ flex:1, padding:"0.65rem", borderRadius:8, border:"1px solid #21283a", background:"transparent", color:"#64748b", fontSize:13, fontWeight:600, cursor:"pointer" }}>Cancel</button>
              <button onClick={addUser} style={{ flex:1, padding:"0.65rem", borderRadius:8, border:"none", background:"#c084fc", color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer" }}>Add Member</button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

function ReportsPage() {
  const { user } = useAuth();
  const [reports, setReports] = useState(REPORTS);
  if (!can(user,"view_reports")) return <NoAccess page="Reports" />;
  const approve = (id) => { if (can(user,"approve_reports")) setReports(p=>p.map(r=>r.id===id?{...r,status:"approved"}:r)); };
  const statusStyle = { approved:{color:"#4ade80",bg:"rgba(74,222,128,0.1)",border:"rgba(74,222,128,0.25)",label:"Approved"}, pending:{color:"#fbbf24",bg:"rgba(251,191,36,0.1)",border:"rgba(251,191,36,0.25)",label:"Pending"}, draft:{color:"#94a3b8",bg:"rgba(148,163,184,0.08)",border:"rgba(148,163,184,0.2)",label:"Draft"} };
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
      <div style={{ fontSize:15, fontWeight:700, color:"#f1f5f9", marginBottom:4 }}>Reports <span style={{ fontSize:12, color:"#475569", fontWeight:500 }}>({reports.length})</span></div>
      {reports.map(r => {
        const s = statusStyle[r.status];
        return (
          <Card key={r.id} style={{ padding:"1rem 1.25rem", display:"flex", alignItems:"center", gap:12, flexWrap:"wrap", transition:"border-color 0.2s" }} onMouseEnter={e=>e.currentTarget.style.borderColor="#2d3748"} onMouseLeave={e=>e.currentTarget.style.borderColor="#21283a"}>
            <div style={{ flex:1, minWidth:200 }}>
              <div style={{ fontSize:14, fontWeight:600, color:"#f1f5f9", marginBottom:4 }}>{r.title}</div>
              <div style={{ fontSize:12, color:"#475569" }}>{r.author} · <span style={{ color:"#38bdf8" }}>{r.type}</span> · {r.date}</div>
            </div>
            <span style={{ fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:99, background:s.bg, color:s.color, border:`1px solid ${s.border}` }}>{s.label}</span>
            {can(user,"approve_reports") && r.status==="pending" && <button onClick={()=>approve(r.id)} style={{ padding:"5px 14px", borderRadius:7, border:"none", background:"rgba(74,222,128,0.15)", color:"#4ade80", fontSize:12, fontWeight:700, cursor:"pointer" }}>✓ Approve</button>}
          </Card>
        );
      })}
    </div>
  );
}

function PermissionsPage() {
  const { user } = useAuth();
  const allPerms = [...new Set(Object.values(PERMISSIONS).flat())].sort();
  return (
    <div>
      <div style={{ fontSize:15, fontWeight:700, color:"#f1f5f9", marginBottom:4 }}>Permissions Matrix</div>
      <div style={{ fontSize:13, color:"#475569", marginBottom:14 }}>A full breakdown of what each role can and cannot do.</div>
      <Card style={{ overflow:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
          <thead>
            <tr style={{ borderBottom:"1px solid #21283a" }}>
              <th style={{ padding:"0.75rem 1.1rem", textAlign:"left", fontSize:11, fontWeight:700, color:"#475569", textTransform:"uppercase", letterSpacing:"0.07em" }}>Permission</th>
              {Object.keys(ROLES).map(role => <th key={role} style={{ padding:"0.75rem 1rem", textAlign:"center" }}><Badge role={role} /></th>)}
            </tr>
          </thead>
          <tbody>
            {allPerms.map(perm => (
              <tr key={perm} style={{ borderBottom:"1px solid #21283a33" }} onMouseEnter={e=>e.currentTarget.style.background="#161d29"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <td style={{ padding:"0.65rem 1.1rem", color:"#7dd3fc", fontFamily:"monospace", fontSize:12 }}>{perm}</td>
                {Object.keys(ROLES).map(role => <td key={role} style={{ padding:"0.65rem 1rem", textAlign:"center" }}>{PERMISSIONS[role].includes(perm) ? <span style={{ color:"#4ade80", fontSize:16 }}>✓</span> : <span style={{ color:"#21283a", fontSize:16 }}>✗</span>}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <div style={{ marginTop:12, padding:"0.85rem 1.1rem", background:"rgba(56,189,248,0.06)", border:"1px solid rgba(56,189,248,0.15)", borderRadius:10, fontSize:12, color:"#64748b", lineHeight:1.7 }}>
        You are logged in as <Badge role={user.role} /> — green checkmarks show what you can access.
      </div>
    </div>
  );
}

function LogsPage() {
  const { user } = useAuth();
  if (!can(user,"view_logs")) return <NoAccess page="Activity Logs" />;
  const tagColor = { security:"#f87171", report:"#38bdf8", data:"#a78bfa", auth:"#fbbf24" };
  return (
    <div>
      <div style={{ fontSize:15, fontWeight:700, color:"#f1f5f9", marginBottom:14 }}>Activity Logs</div>
      <Card>
        {LOGS.map((log,i) => (
          <div key={log.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"0.85rem 1.25rem", borderBottom:i<LOGS.length-1?"1px solid #21283a44":"none", transition:"background 0.15s" }} onMouseEnter={e=>e.currentTarget.style.background="#0f1822"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
            <Tag color={tagColor[log.tag]||"#94a3b8"}>{log.tag}</Tag>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, color:"#cbd5e1", fontWeight:500 }}>{log.action}</div>
              <div style={{ fontSize:11, color:"#475569", marginTop:1 }}>{log.user}</div>
            </div>
            <div style={{ fontSize:11, color:"#334155", whiteSpace:"nowrap" }}>{log.time}</div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function SettingsPage() {
  const { user } = useAuth();
  if (!can(user,"view_settings")) return <NoAccess page="Settings" />;
  const editable = can(user,"manage_settings");
  const [saved, setSaved] = useState(false);
  const inp = (dis) => ({ width:"100%", background:dis?"#0a0e14":"#161d29", border:"1px solid #21283a", borderRadius:8, padding:"0.6rem 0.9rem", color:dis?"#475569":"#e2e8f0", fontFamily:"inherit", fontSize:13, outline:"none", cursor:dis?"not-allowed":"text" });
  return (
    <div>
      <div style={{ fontSize:15, fontWeight:700, color:"#f1f5f9", marginBottom:4 }}>Settings</div>
      {!editable && <div style={{ marginBottom:14, padding:"0.75rem 1rem", background:"rgba(251,191,36,0.08)", border:"1px solid rgba(251,191,36,0.2)", borderRadius:10, fontSize:12, color:"#fbbf24" }}>You have read-only access. Only Admins can change these settings.</div>}
      <Card style={{ padding:"1.5rem", display:"flex", flexDirection:"column", gap:14 }}>
        {[["App Name","AuthGuard Dashboard"],["Organization","Egyptian Chinese University"],["Contact Email","admin@authguard.app"],["Session Limit","30 minutes"],["Max Login Attempts","5"]].map(([label,val])=>(
          <div key={label}>
            <label style={{ fontSize:11, fontWeight:700, color:"#64748b", textTransform:"uppercase", letterSpacing:"0.07em", display:"block", marginBottom:5 }}>{label}</label>
            <input defaultValue={val} disabled={!editable} style={inp(!editable)} />
          </div>
        ))}
        {editable && <button onClick={()=>{setSaved(true);setTimeout(()=>setSaved(false),2000);}} style={{ padding:"0.7rem", borderRadius:10, border:"none", background:saved?"#4ade80":"#c084fc", color:saved?"#052e16":"#fff", fontSize:13, fontWeight:700, cursor:"pointer", transition:"background 0.3s" }}>{saved?"✓ Saved!":"Save Changes"}</button>}
      </Card>
    </div>
  );
}

const NAV = [
  { id:"dashboard",   label:"Dashboard",   icon:"⊞",  perm:null              },
  { id:"users",       label:"Users",       icon:"👥", perm:"view_users"      },
  { id:"reports",     label:"Reports",     icon:"📄", perm:"view_reports"    },
  { id:"permissions", label:"Permissions", icon:"🔐", perm:null              },
  { id:"logs",        label:"Logs",        icon:"📋", perm:"view_logs"       },
  { id:"settings",    label:"Settings",    icon:"⚙️", perm:"view_settings"   },
];

function LoginPage({ onLogin }) {
  const [picked, setPicked] = useState(null);
  const [loading, setLoading] = useState(false);
  const login = () => { if (!picked) return; setLoading(true); setTimeout(()=>{ setLoading(false); onLogin(picked); }, 800); };
  return (
    <div style={{ minHeight:"100vh", background:"#07090f", display:"flex", alignItems:"center", justifyContent:"center", padding:"1.5rem", fontFamily:"Inter, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'); *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; } select option { background:#161d29; } input::placeholder { color:#334155; }`}</style>
      <div style={{ position:"fixed", width:600, height:600, borderRadius:"50%", background:"#c084fc", filter:"blur(160px)", opacity:0.05, top:-200, left:-200, pointerEvents:"none" }} />
      <div style={{ position:"fixed", width:400, height:400, borderRadius:"50%", background:"#38bdf8", filter:"blur(140px)", opacity:0.05, bottom:-100, right:-100, pointerEvents:"none" }} />
      <div style={{ width:"100%", maxWidth:420, position:"relative", zIndex:1 }}>
        <div style={{ textAlign:"center", marginBottom:"1.75rem" }}>
          <div style={{ width:54, height:54, borderRadius:14, background:"rgba(192,132,252,0.12)", border:"1px solid rgba(192,132,252,0.25)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, margin:"0 auto 1rem" }}>🛡️</div>
          <h1 style={{ fontSize:24, fontWeight:800, color:"#f1f5f9", margin:"0 0 6px", letterSpacing:"-0.04em" }}>Auth<span style={{ color:"#c084fc" }}>Guard</span></h1>
          <p style={{ fontSize:13, color:"#475569" }}>Role-Based Access Control · React.js Demo</p>
        </div>
        <Card style={{ padding:"1.75rem", boxShadow:"0 24px 60px rgba(0,0,0,0.5)" }}>
          <div style={{ fontSize:11, fontWeight:700, color:"#475569", textTransform:"uppercase", letterSpacing:"0.09em", marginBottom:12 }}>Pick an account to explore</div>
          <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:16 }}>
            {USERS.map(u => {
              const r = ROLES[u.role];
              const isSelected = picked?.id === u.id;
              return (
                <div key={u.id} onClick={()=>setPicked(u)} style={{ display:"flex", alignItems:"center", gap:12, padding:"0.8rem 1rem", borderRadius:11, border:`1.5px solid ${isSelected?r.color:"#21283a"}`, background:isSelected?r.light:"#0f1419", cursor:"pointer", transition:"all 0.15s" }}>
                  <Avatar initials={u.avatar} role={u.role} size={38} />
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, fontWeight:700, color:"#f1f5f9" }}>{u.name}</div>
                    <div style={{ fontSize:11, color:"#475569", marginTop:1 }}>{u.bio}</div>
                  </div>
                  <Badge role={u.role} />
                  {isSelected && <span style={{ color:r.color, fontSize:16, flexShrink:0 }}>✓</span>}
                </div>
              );
            })}
          </div>
          <button onClick={login} disabled={!picked||loading} style={{ width:"100%", padding:"0.78rem", borderRadius:10, border:"none", background:picked?"#c084fc":"#21283a", color:picked?"#fff":"#475569", fontSize:14, fontWeight:700, cursor:picked?"pointer":"not-allowed", transition:"all 0.2s" }}>
            {loading?"Signing in...":picked?`Continue as ${picked.name.split(" ")[0]}`:"Select an account first"}
          </button>
          <div style={{ marginTop:14, padding:"0.85rem", background:"rgba(56,189,248,0.05)", border:"1px solid rgba(56,189,248,0.12)", borderRadius:9, fontSize:12, color:"#475569", lineHeight:1.65 }}>
            <strong style={{ color:"#38bdf8" }}>Try it:</strong> Log in as each role and notice which pages and buttons appear or disappear based on your permissions.
          </div>
        </Card>
        <div style={{ textAlign:"center", marginTop:"1.1rem", fontSize:12, color:"#334155" }}>
          Built by <a href="https://github.com/G1H6-bit" target="_blank" rel="noreferrer" style={{ color:"#c084fc", textDecoration:"none", fontWeight:600 }}>Abdelrahman Ashraf</a> · React.js + Vite
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  if (!user) return <LoginPage onLogin={u=>{ setUser(u); setPage("dashboard"); }} />;
  const role = ROLES[user.role];
  const PAGES = { dashboard:<DashboardPage/>, users:<UsersPage/>, reports:<ReportsPage/>, permissions:<PermissionsPage/>, logs:<LogsPage/>, settings:<SettingsPage/> };
  return (
    <AuthCtx.Provider value={{ user }}>
      <div style={{ minHeight:"100vh", background:"#07090f", display:"flex", fontFamily:"Inter, sans-serif", color:"#e2e8f0" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'); *,*::before,*::after{box-sizing:border-box;margin:0;padding:0} select option{background:#161d29} input::placeholder{color:#334155} ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:#07090f} ::-webkit-scrollbar-thumb{background:#21283a;border-radius:4px}`}</style>
        <aside style={{ width:210, background:"#0b0e16", borderRight:"1px solid #21283a", display:"flex", flexDirection:"column", padding:"1.1rem 0.75rem", flexShrink:0, position:"sticky", top:0, height:"100vh" }}>
          <div style={{ display:"flex", alignItems:"center", gap:9, padding:"0 0.35rem", marginBottom:"1.75rem" }}>
            <span style={{ fontSize:20 }}>🛡️</span>
            <span style={{ fontSize:15, fontWeight:800, color:"#f1f5f9", letterSpacing:"-0.02em" }}>Auth<span style={{ color:"#c084fc" }}>Guard</span></span>
          </div>
          <nav style={{ flex:1, display:"flex", flexDirection:"column", gap:2 }}>
            {NAV.map(item => {
              const accessible = !item.perm || can(user, item.perm);
              const active = page === item.id;
              return (
                <button key={item.id} onClick={()=>accessible&&setPage(item.id)} style={{ display:"flex", alignItems:"center", gap:9, padding:"0.58rem 0.8rem", borderRadius:9, border:"none", background:active?`${role.color}18`:"transparent", color:!accessible?"#1e2a3a":active?role.color:"#64748b", fontSize:13, fontWeight:600, cursor:accessible?"pointer":"not-allowed", textAlign:"left", width:"100%", borderLeft:active?`3px solid ${role.color}`:"3px solid transparent", transition:"all 0.15s" }} onMouseEnter={e=>{ if(accessible&&!active) e.currentTarget.style.background="#0f1419"; }} onMouseLeave={e=>{ if(!active) e.currentTarget.style.background="transparent"; }}>
                  <span style={{ fontSize:14, width:18, textAlign:"center" }}>{item.icon}</span>
                  {item.label}
                  {!accessible && <span style={{ marginLeft:"auto", fontSize:9, opacity:0.5 }}>🔒</span>}
                </button>
              );
            })}
          </nav>
          <div style={{ background:"#0f1419", border:"1px solid #21283a", borderRadius:11, padding:"0.85rem 0.9rem" }}>
            <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:10 }}>
              <Avatar initials={user.avatar} role={user.role} size={32} />
              <div style={{ minWidth:0, flex:1 }}>
                <div style={{ fontSize:12, fontWeight:700, color:"#f1f5f9", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{user.name.split(" ")[0]}</div>
                <Badge role={user.role} />
              </div>
            </div>
            <button onClick={()=>{ setUser(null); setPage("dashboard"); }} style={{ width:"100%", padding:"0.45rem", borderRadius:7, border:"1px solid #21283a", background:"transparent", color:"#475569", fontSize:11, fontWeight:600, cursor:"pointer", transition:"all 0.2s" }} onMouseEnter={e=>{ e.currentTarget.style.borderColor="#f87171"; e.currentTarget.style.color="#f87171"; }} onMouseLeave={e=>{ e.currentTarget.style.borderColor="#21283a"; e.currentTarget.style.color="#475569"; }}>
              Sign out
            </button>
          </div>
        </aside>
        <main style={{ flex:1, overflowY:"auto", padding:"1.75rem" }}>
          <div style={{ maxWidth:880, margin:"0 auto" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.5rem" }}>
              <div>
                <div style={{ fontSize:18, fontWeight:800, color:"#f1f5f9", letterSpacing:"-0.02em" }}>{NAV.find(n=>n.id===page)?.icon} {NAV.find(n=>n.id===page)?.label}</div>
                <div style={{ fontSize:12, color:"#475569", marginTop:2 }}>Viewing as <span style={{ color:role.color, fontWeight:600 }}>{role.label}</span> · {user.dept}</div>
              </div>
              <div style={{ fontSize:12, color:"#334155" }}>{new Date().toLocaleDateString("en-US",{ weekday:"short", month:"short", day:"numeric", year:"numeric" })}</div>
            </div>
            {PAGES[page]}
          </div>
        </main>
      </div>
    </AuthCtx.Provider>
  );
}