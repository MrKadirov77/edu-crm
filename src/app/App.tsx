import { useState } from "react";
import {
  LayoutDashboard, BookOpen, FlaskConical, Leaf, ScrollText, Globe,
  Calculator, Atom, Users, Bell, Search, ChevronRight, ChevronLeft,
  ChevronDown, Moon, Sun, Menu, X, Download, FileText, TrendingUp,
  TrendingDown, CheckCircle, Clock, Star, Award, AlertCircle,
  MessageCircle, Calendar, Target, Activity, GraduationCap,
  BarChart2, Zap, PlayCircle, User, Settings, Filter,
  ArrowUpRight, Paperclip, Shield, Info, Circle
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Child = { id: number; name: string; grade: string; school: string; avatar: string };
type NavId = "dashboard" | "progress" | "subjects" | "attendance" | "tests" | "notifications" | "reports" | "profile";

// ─── Data ─────────────────────────────────────────────────────────────────────

const children: Child[] = [
  { id: 1, name: "Aziz Karimov",   grade: "10-A sinf", school: "1-son maktab, Toshkent", avatar: "AK" },
  { id: 2, name: "Sarvinoz Karimova", grade: "7-B sinf", school: "1-son maktab, Toshkent", avatar: "SK" },
];

const subjects = [
  { id: 1, nom: "Matematika",  icon: Calculator, color: "blue",    foiz: 78, ball: 88, darslar: 37, jami: 48, holat: "faol"  },
  { id: 2, nom: "Fizika",      icon: Atom,       color: "purple",  foiz: 54, ball: 72, darslar: 19, jami: 36, holat: "orta"  },
  { id: 3, nom: "Kimyo",       icon: FlaskConical,color:"emerald", foiz: 41, ball: 65, darslar: 12, jami: 30, holat: "past"  },
  { id: 4, nom: "Biologiya",   icon: Leaf,       color: "green",   foiz: 66, ball: 80, darslar: 26, jami: 40, holat: "faol"  },
  { id: 5, nom: "Tarix",       icon: ScrollText, color: "amber",   foiz: 88, ball: 92, darslar: 28, jami: 32, holat: "yuqori"},
  { id: 6, nom: "Ona tili",    icon: BookOpen,   color: "rose",    foiz: 95, ball: 96, darslar: 26, jami: 28, holat: "yuqori"},
  { id: 7, nom: "Ingliz tili", icon: Globe,      color: "sky",     foiz: 62, ball: 75, darslar: 27, jami: 44, holat: "faol"  },
];

const weeklyHours = [
  { kun: "Du", soat: 1.8 }, { kun: "Se", soat: 3.2 }, { kun: "Ch", soat: 2.1 },
  { kun: "Pa", soat: 4.0 }, { kun: "Ju", soat: 2.8 }, { kun: "Sh", soat: 0.9 }, { kun: "Ya", soat: 0.3 },
];

const monthlyProgress = [
  { hafta: "1-hafta", tugatdi: 12, maqsad: 15 },
  { hafta: "2-hafta", tugatdi: 14, maqsad: 15 },
  { hafta: "3-hafta", tugatdi: 11, maqsad: 15 },
  { hafta: "4-hafta", tugatdi: 16, maqsad: 15 },
];

const attendanceDays: Record<number, "present" | "absent" | "late" | "holiday"> = {
  1:"present",2:"present",3:"present",4:"holiday",5:"holiday",
  6:"holiday",7:"present",8:"present",9:"absent",10:"present",
  11:"present",12:"holiday",13:"holiday",14:"present",15:"present",
  16:"late",17:"present",18:"present",19:"holiday",20:"holiday",
  21:"present",22:"present",23:"present",24:"present",25:"late",
  26:"holiday",27:"holiday",28:"present",29:"present",30:"present",
  31:"present",
};

const recentActivities = [
  { id:1, tur:"lesson",  matn:"Matematika: Kvadrat tenglamalar — 5-dars", vaqt:"Bugun, 14:32", ball:null    },
  { id:2, tur:"test",    matn:"Fizika testi: Mexanika bo'limi",          vaqt:"Bugun, 11:15", ball:88      },
  { id:3, tur:"homework",matn:"Kimyo uy vazifasi topshirildi",           vaqt:"Kecha, 19:20", ball:null    },
  { id:4, tur:"achieve", matn:"Yutuq: 5 kun ketma-ket o'qish",          vaqt:"Kecha, 08:00", ball:null    },
  { id:5, tur:"test",    matn:"Biologiya testi: Hujayra tuzilishi",      vaqt:"3 kun oldin",  ball:74      },
  { id:6, tur:"lesson",  matn:"Tarix: Amir Temur davri — 4-dars",       vaqt:"3 kun oldin",  ball:null    },
];

const teacherFeedback = [
  { id:1, fan:"Matematika", teacher:"Bobur Nazarov", avatar:"BN", rang:"blue",
    text:"Aziz kvadrat tenglamalar mavzusida juda yaxshi taraqqiyot qilmoqda. Uy vazifalarini o'z vaqtida topshirmoqda. Bir oz ko'proq amaliy mashqlar qilish tavsiya etiladi.",
    sana:"12 Iyul, 2025", baho:"A'lo" },
  { id:2, fan:"Kimyo", teacher:"Dilnoza Yusupova", avatar:"DY", rang:"emerald",
    text:"Kimyo bo'yicha natijalar biroz pastroq. Organik birikmalar mavzusiga ko'proq e'tibor berish kerak. Qo'shimcha darslar tavsiya qilinadi.",
    sana:"10 Iyul, 2025", baho:"O'rta" },
];

const notifications = [
  { id:1, tur:"homework", matn:"Matematika uy vazifasi: muddati 20-iyul",      vaqt:"2 soat oldin",  urgent:true  },
  { id:2, tur:"alert",    matn:"Kimyo bo'yicha natijalar pastlashmoqda",        vaqt:"Bugun, 09:00",  urgent:true  },
  { id:3, tur:"lesson",   matn:"Yangi Fizika darsi: Elektrmagnitizm qo'shildi", vaqt:"Kecha",         urgent:false },
  { id:4, tur:"test",     matn:"Tarix testi ertaga — 15:00da",                  vaqt:"Kecha",         urgent:false },
  { id:5, tur:"achieve",  matn:"Aziz yangi yutuqqa erishdi: 10 dars!",         vaqt:"2 kun oldin",   urgent:false },
];

const navItems = [
  { id:"dashboard",     label:"Dashboard",       icon:LayoutDashboard },
  { id:"progress",      label:"Farzand Progressi",icon:TrendingUp      },
  { id:"subjects",      label:"Fanlar",           icon:BookOpen        },
  { id:"attendance",    label:"Davomat",          icon:Calendar        },
  { id:"tests",         label:"Test Natijalari",  icon:FileText        },
  { id:"notifications", label:"Bildirishnomalar", icon:Bell            },
  { id:"reports",       label:"Hisobotlar",       icon:BarChart2       },
  { id:"profile",       label:"Profil",           icon:User            },
] as const;

// ─── Color maps ───────────────────────────────────────────────────────────────

const colorBg: Record<string,string> = {
  blue:    "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  purple:  "bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
  green:   "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400",
  amber:   "bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
  rose:    "bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
  sky:     "bg-sky-50 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400",
};

const colorHex: Record<string,string> = {
  blue:"#3B82F6", purple:"#8B5CF6", emerald:"#10B981",
  green:"#22C55E", amber:"#F59E0B", rose:"#F43F5E", sky:"#0EA5E9",
};

// ─── Shared UI ────────────────────────────────────────────────────────────────

function ProgressRing({ pct, size=52, stroke=4, color="#3B82F6" }:
  { pct:number; size?:number; stroke?:number; color?:string }) {
  const r = (size - stroke*2)/2, circ = 2*Math.PI*r;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="currentColor"
        strokeWidth={stroke} className="text-slate-100 dark:text-slate-700"/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color}
        strokeWidth={stroke} strokeDasharray={circ}
        strokeDashoffset={circ-(pct/100)*circ} strokeLinecap="round"
        style={{transition:"stroke-dashoffset 0.6s ease"}}/>
    </svg>
  );
}

function CssBarChart({ data, maxVal, color="#3B82F6", height=100 }:
  { data:{label:string;val:number}[]; maxVal:number; color?:string; height?:number }) {
  return (
    <div className="flex items-end gap-1.5 w-full" style={{height}}>
      {data.map(d => (
        <div key={d.label} className="flex flex-col items-center gap-1 flex-1">
          <div className="w-full flex items-end" style={{height:height-18}}>
            <div className="w-full rounded-t-md transition-all duration-500"
              style={{height:`${Math.max((d.val/maxVal)*100,3)}%`,backgroundColor:color,minHeight:3}}
              title={`${d.val}`}/>
          </div>
          <span className="text-[9px] text-muted-foreground leading-none">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

function SvgLineChart({ data }:
  { data:{hafta:string;tugatdi:number;maqsad:number}[] }) {
  const W=440, H=140, pL=28, pR=12, pT=10, pB=24;
  const w=W-pL-pR, h=H-pT-pB, maxV=20;
  const xPos=(i:number)=>pL+(i/(data.length-1))*w;
  const yPos=(v:number)=>pT+h-(v/maxV)*h;
  const pathD=(key:"tugatdi"|"maqsad")=>
    data.map((d,i)=>`${i===0?"M":"L"}${xPos(i).toFixed(1)},${yPos(d[key]).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
      {[5,10,15,20].map(v=>(
        <g key={v}>
          <line x1={pL} y1={yPos(v)} x2={W-pR} y2={yPos(v)}
            stroke="rgba(100,116,139,0.1)" strokeWidth="1"/>
          <text x={pL-4} y={yPos(v)} textAnchor="end" dominantBaseline="middle"
            fontSize="8" fill="#94A3B8">{v}</text>
        </g>
      ))}
      {data.map((d,i)=>(
        <text key={i} x={xPos(i)} y={H-4} textAnchor="middle" fontSize="9" fill="#94A3B8">{d.hafta}</text>
      ))}
      <path d={pathD("maqsad")} fill="none" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="5 3"/>
      <path d={pathD("tugatdi")} fill="none" stroke="#3B82F6" strokeWidth="2.5"/>
      {data.map((d,i)=>(
        <circle key={i} cx={xPos(i)} cy={yPos(d.tugatdi)} r="3.5" fill="#3B82F6"/>
      ))}
    </svg>
  );
}

// ─── Pages ────────────────────────────────────────────────────────────────────

function DashboardPage({ child }: { child: Child }) {
  const avgScore = Math.round(subjects.reduce((a,s)=>a+s.ball,0)/subjects.length);
  const completedLessons = subjects.reduce((a,s)=>a+s.darslar,0);
  const weekHours = weeklyHours.reduce((a,d)=>a+d.soat,0).toFixed(1);
  const overallPct = Math.round(subjects.reduce((a,s)=>a+s.foiz,0)/subjects.length);

  return (
    <div className="space-y-5">

      {/* ── Welcome Hero ── */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 relative overflow-hidden bg-gradient-to-br from-blue-600 to-blue-700 rounded-[20px] p-7 flex flex-col justify-between min-h-[168px]">
          <div className="absolute -top-8 -right-8 w-44 h-44 rounded-full bg-white/8 pointer-events-none"/>
          <div className="absolute -bottom-12 right-8 w-52 h-52 rounded-full bg-white/5 pointer-events-none"/>
          <div>
            <p className="text-blue-200 text-sm font-medium mb-1">Xush kelibsiz! 👋</p>
            <h2 className="text-white text-2xl font-semibold">{child.name}</h2>
            <p className="text-blue-200 text-sm mt-0.5">{child.grade} · {child.school}</p>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-blue-200 text-xs mb-1.5">Umumiy o'quv progressi</p>
              <div className="flex items-center gap-3">
                <div className="w-40 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full" style={{width:`${overallPct}%`}}/>
                </div>
                <span className="text-white font-bold text-xl">{overallPct}%</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2.5">
              <PlayCircle size={16} className="text-blue-200"/>
              <div>
                <p className="text-white text-xs font-semibold">Matematika</p>
                <p className="text-blue-200 text-xs">5-dars davom etmoqda</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats column */}
        <div className="flex flex-col gap-3">
          {[
            { label:"Umumiy progress", value:`${overallPct}%`, icon:Target,       color:"blue",    trend:"+4.2%" },
            { label:"Tugatilgan darslar", value:`${completedLessons}`, icon:CheckCircle, color:"emerald", trend:"+12" },
            { label:"O'rtacha test bali", value:`${avgScore}`,  icon:BarChart2,   color:"purple",  trend:"+3.1" },
            { label:"Haftalik o'quv soat", value:`${weekHours}`, icon:Clock,      color:"amber",   trend:"+2.4" },
          ].map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="bg-card border border-border rounded-[16px] px-4 py-3 flex items-center gap-3 hover:shadow-sm transition-shadow">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${colorBg[s.color]}`}>
                  <Icon size={16}/>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground truncate">{s.label}</p>
                  <p className="text-lg font-semibold text-foreground leading-tight">{s.value}</p>
                </div>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium shrink-0">{s.trend}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Charts row ── */}
      <div className="grid grid-cols-3 gap-4">
        {/* Monthly line */}
        <div className="col-span-2 bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-foreground">Oylik O'quv Dinamikasi</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Bajarilgan darslar vs. haftalik maqsad</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-blue-500 inline-block rounded"/>Bajarildi</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-slate-300 inline-block rounded" style={{borderTop:"2px dashed #CBD5E1"}}/>Maqsad</span>
            </div>
          </div>
          <div className="h-[140px]"><SvgLineChart data={monthlyProgress}/></div>
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-border">
            {monthlyProgress.map(m=>(
              <div key={m.hafta} className="text-center">
                <p className="text-base font-semibold text-foreground">{m.tugatdi}</p>
                <p className="text-xs text-muted-foreground">{m.hafta}</p>
                <div className="flex items-center justify-center mt-1">
                  {m.tugatdi>=m.maqsad
                    ? <span className="text-xs text-emerald-600 flex items-center gap-0.5"><CheckCircle size={10}/>Maqsad</span>
                    : <span className="text-xs text-amber-500">{m.maqsad-m.tugatdi} qoldi</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly bars */}
        <div className="bg-card border border-border rounded-[20px] p-6">
          <div className="mb-5">
            <h3 className="font-semibold text-foreground">Haftalik Faollik</h3>
            <p className="text-xs text-muted-foreground mt-0.5">O'quv soatlari</p>
          </div>
          <CssBarChart
            data={weeklyHours.map(d=>({label:d.kun,val:d.soat}))}
            maxVal={4} color="#3B82F6" height={120}/>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3 text-center">
              <p className="text-lg font-semibold text-blue-700 dark:text-blue-400">{weekHours}</p>
              <p className="text-xs text-muted-foreground">bu hafta</p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3 text-center">
              <p className="text-lg font-semibold text-emerald-700 dark:text-emerald-400">+18%</p>
              <p className="text-xs text-muted-foreground">o'tgan haftaga</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Subjects grid ── */}
      <div className="bg-card border border-border rounded-[20px] p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-semibold text-foreground">Fanlar bo'yicha Natijalar</h3>
            <p className="text-xs text-muted-foreground mt-0.5">7 ta faol fan</p>
          </div>
          <button className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
            Batafsil <ChevronRight size={13}/>
          </button>
        </div>
        <div className="grid grid-cols-7 gap-3">
          {subjects.map(s=>{
            const Icon=s.icon;
            const holatColor = s.holat==="yuqori"?"text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/20"
              : s.holat==="past"?"text-rose-600 bg-rose-50 dark:text-rose-400 dark:bg-rose-900/20"
              : "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20";
            return (
              <div key={s.id} className="border border-border rounded-[16px] p-4 hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all cursor-pointer">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${colorBg[s.color]}`}>
                    <Icon size={16}/>
                  </div>
                  <div className="relative">
                    <ProgressRing pct={s.foiz} size={36} stroke={3} color={colorHex[s.color]}/>
                    <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-foreground rotate-90">{s.foiz}</span>
                  </div>
                </div>
                <h4 className="text-xs font-semibold text-foreground mb-1 leading-tight">{s.nom}</h4>
                <p className="text-xs text-muted-foreground mb-2">{s.darslar}/{s.jami} dars</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold" style={{color:colorHex[s.color]}}>{s.ball}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${holatColor}`}>
                    {s.holat==="yuqori"?"A'lo":s.holat==="past"?"Past":"Faol"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Bottom row ── */}
      <div className="grid grid-cols-3 gap-4">
        {/* Recent activities */}
        <div className="col-span-2 bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-foreground">So'nggi Faollik</h3>
            <button className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              Barchasini ko'rish <ChevronRight size={13}/>
            </button>
          </div>
          <div className="relative">
            <div className="absolute left-3.5 top-0 bottom-0 w-px bg-border"/>
            <div className="space-y-4">
              {recentActivities.map(a=>{
                const cfg = a.tur==="test"
                  ? {bg:"bg-purple-100 dark:bg-purple-900/30",icon:<FileText size={12} className="text-purple-600 dark:text-purple-400"/>}
                  : a.tur==="homework"
                    ? {bg:"bg-amber-100 dark:bg-amber-900/30",icon:<Paperclip size={12} className="text-amber-600 dark:text-amber-400"/>}
                    : a.tur==="achieve"
                      ? {bg:"bg-emerald-100 dark:bg-emerald-900/30",icon:<Award size={12} className="text-emerald-600 dark:text-emerald-400"/>}
                      : {bg:"bg-blue-100 dark:bg-blue-900/30",icon:<PlayCircle size={12} className="text-blue-600 dark:text-blue-400"/>};
                return (
                  <div key={a.id} className="flex gap-3 relative pl-8">
                    <div className={`absolute left-0 w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${cfg.bg}`}>
                      {cfg.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-foreground leading-snug">{a.matn}</p>
                      <div className="flex items-center justify-between mt-0.5">
                        <p className="text-xs text-muted-foreground">{a.vaqt}</p>
                        {a.ball!==null && (
                          <span className={`text-xs font-mono font-semibold ${a.ball>=80?"text-emerald-600":"text-amber-600"}`}>
                            {a.ball}/100
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-foreground">Bildirishnomalar</h3>
            <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full font-semibold">
              {notifications.filter(n=>n.urgent).length}
            </span>
          </div>
          <div className="space-y-3">
            {notifications.map(n=>{
              const cfg = n.tur==="homework"
                ? {icon:<Paperclip size={13}/>,bg:"bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400"}
                : n.tur==="alert"
                  ? {icon:<AlertCircle size={13}/>,bg:"bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400"}
                  : n.tur==="achieve"
                    ? {icon:<Award size={13}/>,bg:"bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"}
                    : {icon:<Bell size={13}/>,bg:"bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"};
              return (
                <div key={n.id} className={`flex items-start gap-2.5 p-3 rounded-xl ${n.urgent?"bg-rose-50/50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-900":"hover:bg-muted/40"} transition-colors`}>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${cfg.bg}`}>
                    {cfg.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground leading-snug">{n.matn}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.vaqt}</p>
                  </div>
                  {n.urgent && <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 mt-1.5"/>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Teacher Feedback ── */}
      <div className="bg-card border border-border rounded-[20px] p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-foreground">O'qituvchi Izohlari</h3>
          <span className="text-xs text-muted-foreground">{teacherFeedback.length} ta izoh</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {teacherFeedback.map(f=>(
            <div key={f.id} className="border border-border rounded-[16px] p-5 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${colorBg[f.rang]}`}>
                    {f.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{f.teacher}</p>
                    <p className="text-xs text-muted-foreground">{f.fan} o'qituvchisi</p>
                  </div>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  f.baho==="A'lo"?"bg-emerald-50 text-emerald-700 border border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400"
                  :"bg-amber-50 text-amber-700 border border-amber-100 dark:bg-amber-900/20 dark:text-amber-400"}`}>
                  {f.baho}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.text}</p>
              <p className="text-xs text-muted-foreground/60 mt-3">{f.sana}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AttendancePage() {
  const month = "Iyul 2025";
  const daysInMonth = 31;
  const firstDay = 2; // Tuesday
  const presentCount = Object.values(attendanceDays).filter(v=>v==="present").length;
  const absentCount  = Object.values(attendanceDays).filter(v=>v==="absent").length;
  const lateCount    = Object.values(attendanceDays).filter(v=>v==="late").length;

  const dayStyle: Record<string,string> = {
    present: "bg-emerald-500 text-white",
    absent:  "bg-rose-500 text-white",
    late:    "bg-amber-400 text-white",
    holiday: "bg-muted text-muted-foreground",
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-4">
        {[
          {label:"Ishtirok etdi",  val:presentCount, color:"emerald", icon:CheckCircle},
          {label:"Qatnashmadi",    val:absentCount,  color:"rose",    icon:X},
          {label:"Kech keldi",     val:lateCount,    color:"amber",   icon:Clock},
          {label:"Davomat foizi",  val:`${Math.round((presentCount/(presentCount+absentCount+lateCount))*100)}%`, color:"blue", icon:Target},
        ].map(s=>{
          const Icon=s.icon;
          return (
            <div key={s.label} className="bg-card border border-border rounded-[20px] p-5 flex items-center gap-3">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${colorBg[s.color]}`}>
                <Icon size={20}/>
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">{s.val}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-card border border-border rounded-[20px] p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-foreground">{month} — Davomat Taqvimi</h3>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            {[["bg-emerald-500","Keldi"],["bg-rose-500","Kelmadi"],["bg-amber-400","Kech"],["bg-muted","Dam olish"]].map(([bg,l])=>(
              <span key={l} className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${bg}`}/>{l}
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1.5 mb-2">
          {["Du","Se","Ch","Pa","Ju","Sh","Ya"].map(d=>(
            <div key={d} className="text-center text-xs font-semibold text-muted-foreground py-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({length:firstDay-1},(_,i)=>(
            <div key={`empty-${i}`}/>
          ))}
          {Array.from({length:daysInMonth},(_,i)=>{
            const day=i+1;
            const status=attendanceDays[day]||"holiday";
            return (
              <div key={day}
                className={`aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all hover:scale-105 cursor-pointer ${dayStyle[status]}`}
                title={status}>
                {day}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SubjectsPage() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {subjects.map(s=>{
        const Icon=s.icon;
        return (
          <div key={s.id} className="bg-card border border-border rounded-[20px] p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-5">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colorBg[s.color]}`}>
                <Icon size={22}/>
              </div>
              <div className="relative">
                <ProgressRing pct={s.foiz} size={48} stroke={4} color={colorHex[s.color]}/>
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-foreground rotate-90">{s.foiz}</span>
              </div>
            </div>
            <h3 className="font-semibold text-foreground mb-1">{s.nom}</h3>
            <p className="text-xs text-muted-foreground mb-3">{s.darslar}/{s.jami} dars tugatildi</p>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-4">
              <div className="h-full rounded-full transition-all" style={{width:`${s.foiz}%`,backgroundColor:colorHex[s.color]}}/>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">So'nggi ball</p>
                <p className="text-xl font-semibold text-foreground">{s.ball}<span className="text-xs text-muted-foreground font-normal">/100</span></p>
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                s.holat==="yuqori"?"bg-emerald-50 text-emerald-700 border border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400"
                :s.holat==="past"?"bg-rose-50 text-rose-700 border border-rose-100 dark:bg-rose-900/20 dark:text-rose-400"
                :"bg-blue-50 text-blue-700 border border-blue-100 dark:bg-blue-900/20 dark:text-blue-400"}`}>
                {s.holat==="yuqori"?"A'lo":s.holat==="past"?"Past":"Faol"}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TestsPage() {
  const tests = [
    {id:1,fan:"Matematika",sarlavha:"Kvadrat tenglamalar",sana:"10.07.2025",ball:88,jami:100,holat:"o'tdi"},
    {id:2,fan:"Fizika",sarlavha:"Mexanika bo'limi",sana:"08.07.2025",ball:72,jami:100,holat:"o'tdi"},
    {id:3,fan:"Kimyo",sarlavha:"Organik birikmalar",sana:"05.07.2025",ball:58,jami:100,holat:"past"},
    {id:4,fan:"Biologiya",sarlavha:"Hujayra tuzilishi",sana:"03.07.2025",ball:80,jami:100,holat:"o'tdi"},
    {id:5,fan:"Tarix",sarlavha:"O'rta asrlar tarixi",sana:"01.07.2025",ball:92,jami:100,holat:"a'lo"},
    {id:6,fan:"Ingliz tili",sarlavha:"Grammar: Tenses",sana:"28.06.2025",ball:75,jami:100,holat:"o'tdi"},
  ];
  return (
    <div className="bg-card border border-border rounded-[20px] p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-foreground text-lg">Test Natijalari</h3>
        <button className="flex items-center gap-2 text-sm bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors font-medium">
          <Download size={13}/> Hisobotni yuklab olish
        </button>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {["Fan","Test nomi","Sana","Ball","Holat"].map(h=>(
              <th key={h} className="text-left text-xs text-muted-foreground font-medium pb-3 pr-4">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tests.map(t=>(
            <tr key={t.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
              <td className="py-3 pr-4 font-medium text-foreground">{t.fan}</td>
              <td className="py-3 pr-4 text-muted-foreground">{t.sarlavha}</td>
              <td className="py-3 pr-4 text-muted-foreground text-xs font-mono">{t.sana}</td>
              <td className="py-3 pr-4">
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{width:`${t.ball}%`,backgroundColor:t.ball>=80?"#10B981":t.ball>=60?"#3B82F6":"#EF4444"}}/>
                  </div>
                  <span className="text-xs font-mono font-semibold text-foreground">{t.ball}/100</span>
                </div>
              </td>
              <td className="py-3">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  t.holat==="a'lo"?"bg-emerald-50 text-emerald-700 border border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400"
                  :t.holat==="past"?"bg-rose-50 text-rose-700 border border-rose-100 dark:bg-rose-900/20 dark:text-rose-400"
                  :"bg-blue-50 text-blue-700 border border-blue-100 dark:bg-blue-900/20 dark:text-blue-400"}`}>
                  {t.holat==="a'lo"?"A'lo":t.holat==="past"?"Past":"O'tdi"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ReportsPage() {
  const reports = [
    {id:1,nom:"Oylik Hisobot — Iyul 2025",tavsif:"Barcha fanlar bo'yicha to'liq statistika",hajm:"2.4 MB",tur:"pdf",rang:"blue"},
    {id:2,nom:"O'quv Progress Hisoboti",  tavsif:"Haftalik va oylik progress ko'rsatkichlari",hajm:"1.8 MB",tur:"pdf",rang:"purple"},
    {id:3,nom:"Test Natijalari — 2025",   tavsif:"Barcha testlar va balllar ro'yxati",hajm:"980 KB",tur:"pdf",rang:"emerald"},
    {id:4,nom:"Davomat Hisoboti",          tavsif:"Iyul oyi davomatligi",hajm:"640 KB",tur:"pdf",rang:"amber"},
  ];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {reports.map(r=>(
          <div key={r.id} className="bg-card border border-border rounded-[20px] p-6 flex items-center gap-4 hover:shadow-md transition-shadow group">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${colorBg[r.rang]}`}>
              <FileText size={24}/>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-foreground mb-0.5">{r.nom}</h4>
              <p className="text-xs text-muted-foreground mb-1">{r.tavsif}</p>
              <p className="text-xs text-muted-foreground/60 font-mono">{r.hajm} · PDF</p>
            </div>
            <button className="w-10 h-10 rounded-xl border border-border hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-all group-hover:border-blue-200 group-hover:text-blue-600 shrink-0">
              <Download size={16}/>
            </button>
          </div>
        ))}
      </div>
      <div className="bg-card border border-border rounded-[20px] p-6">
        <h3 className="font-semibold text-foreground mb-4">Hisobot Sozlamalari</h3>
        <div className="grid grid-cols-3 gap-4">
          {[
            {label:"Hisobot davri",options:["Iyul 2025","Iyun 2025","May 2025"]},
            {label:"Fan tanlash",options:["Barcha fanlar","Matematika","Fizika"]},
            {label:"Format",options:["PDF","Excel","Word"]},
          ].map(s=>(
            <div key={s.label}>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{s.label}</label>
              <select className="w-full text-sm bg-muted border border-border rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/30 text-foreground">
                {s.options.map(o=><option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>
        <button className="mt-4 flex items-center gap-2 text-sm bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 transition-colors font-medium">
          <Download size={14}/> Maxsus hisobot yaratish
        </button>
      </div>
    </div>
  );
}

function Placeholder({ title, desc, icon: Icon }: { title:string; desc:string; icon:any }) {
  return (
    <div className="bg-card border border-border rounded-[20px] p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
      <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-4">
        <Icon size={28} className="text-blue-500"/>
      </div>
      <h3 className="font-semibold text-foreground text-lg mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-xs">{desc}</p>
    </div>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────

export default function App() {
  const [activeNav, setActiveNav] = useState<NavId>("dashboard");
  const [dark, setDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeChild, setActiveChild] = useState<Child>(children[0]);
  const [childDropOpen, setChildDropOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);

  const toggleDark = () => {
    setDark(d=>{document.documentElement.classList.toggle("dark",!d);return !d;});
  };

  const pageTitle: Record<NavId,string> = {
    dashboard:"Dashboard", progress:"Farzand Progressi", subjects:"Fanlar",
    attendance:"Davomat", tests:"Test Natijalari", notifications:"Bildirishnomalar",
    reports:"Hisobotlar", profile:"Profil",
  };

  const unreadCount = notifications.filter(n=>n.urgent).length;

  function renderPage() {
    switch(activeNav) {
      case "dashboard":     return <DashboardPage child={activeChild}/>;
      case "subjects":      return <SubjectsPage/>;
      case "attendance":    return <AttendancePage/>;
      case "tests":         return <TestsPage/>;
      case "reports":       return <ReportsPage/>;
      case "notifications": return (
        <div className="bg-card border border-border rounded-[20px] p-6">
          <h3 className="font-semibold text-foreground text-lg mb-5">Barcha Bildirishnomalar</h3>
          <div className="space-y-3">
            {notifications.map(n=>{
              const cfg = n.tur==="homework"
                ? {icon:<Paperclip size={15}/>,bg:"bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400"}
                : n.tur==="alert"
                  ? {icon:<AlertCircle size={15}/>,bg:"bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400"}
                  : n.tur==="achieve"
                    ? {icon:<Award size={15}/>,bg:"bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"}
                    : {icon:<Bell size={15}/>,bg:"bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"};
              return (
                <div key={n.id} className={`flex items-start gap-3 p-4 rounded-[16px] border ${n.urgent?"border-rose-200 bg-rose-50/40 dark:border-rose-800 dark:bg-rose-900/10":"border-border hover:bg-muted/30"} transition-colors`}>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${cfg.bg}`}>{cfg.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{n.matn}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.vaqt}</p>
                  </div>
                  {n.urgent && <span className="text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 px-2 py-0.5 rounded-full shrink-0">Muhim</span>}
                </div>
              );
            })}
          </div>
        </div>
      );
      case "progress":      return <Placeholder title="Farzand Progressi" desc="Batafsil progress tahlili va o'sish grafiklari." icon={TrendingUp}/>;
      case "profile":       return <Placeholder title="Profil Sozlamalari" desc="Shaxsiy ma'lumotlar va hisob sozlamalari." icon={User}/>;
      default:              return null;
    }
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden" style={{fontFamily:"'Inter', sans-serif"}}>

      {/* ── SIDEBAR ── */}
      <aside className={`${sidebarOpen?"w-60":"w-16"} shrink-0 bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300 ease-in-out overflow-hidden`}>
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-sidebar-border shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
              <GraduationCap size={16} className="text-white"/>
            </div>
            {sidebarOpen && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground leading-tight">Elektron</p>
                <p className="text-xs text-muted-foreground leading-tight">O'qituvchi</p>
              </div>
            )}
          </div>
        </div>

        {/* Child indicator */}
        {sidebarOpen && (
          <div className="mx-3 mt-3 mb-1 p-2.5 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-[14px]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-blue-200 dark:bg-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-300 text-xs font-semibold shrink-0">
                {activeChild.avatar}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground truncate">{activeChild.name}</p>
                <p className="text-xs text-blue-600 dark:text-blue-400">{activeChild.grade}</p>
              </div>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
          {navItems.map(item=>{
            const Icon=item.icon;
            const active=activeNav===item.id;
            const badge = item.id==="notifications" ? unreadCount : 0;
            return (
              <button key={item.id} onClick={()=>setActiveNav(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${active?"bg-sidebar-accent text-sidebar-primary font-semibold":"text-muted-foreground hover:bg-muted/60 hover:text-foreground"}`}>
                <Icon size={17} className="shrink-0"/>
                {sidebarOpen && <span className="truncate flex-1 text-left">{item.label}</span>}
                {sidebarOpen && badge>0 && (
                  <span className="ml-auto w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{badge}</span>
                )}
                {sidebarOpen && active && badge===0 && <ChevronRight size={13} className="ml-auto text-sidebar-primary"/>}
              </button>
            );
          })}
        </nav>

        {/* Parent info */}
        {sidebarOpen && (
          <div className="p-3 border-t border-sidebar-border">
            <div className="flex items-center gap-2.5 px-2 py-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-xs font-semibold shrink-0">OK</div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground truncate">Otabek Karimov</p>
                <p className="text-xs text-muted-foreground truncate">Ota-ona</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* ── MAIN ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* ── NAVBAR ── */}
        <header className="h-16 bg-card border-b border-border flex items-center gap-4 px-6 shrink-0">
          <button onClick={()=>setSidebarOpen(o=>!o)}
            className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
            <Menu size={16}/>
          </button>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Ota-ona</span>
            <ChevronRight size={13} className="text-muted-foreground"/>
            <span className="font-medium text-foreground">{pageTitle[activeNav]}</span>
          </div>

          {/* Child selector */}
          <div className="relative ml-2">
            <button onClick={()=>setChildDropOpen(o=>!o)}
              className="flex items-center gap-2.5 border border-border rounded-xl px-3 py-2 hover:bg-muted transition-colors">
              <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-700 dark:text-blue-400 text-xs font-semibold">
                {activeChild.avatar}
              </div>
              <span className="text-sm font-medium text-foreground">{activeChild.name}</span>
              <ChevronDown size={13} className="text-muted-foreground"/>
            </button>
            {childDropOpen && (
              <div className="absolute top-full left-0 mt-1.5 w-64 bg-card border border-border rounded-[16px] shadow-xl z-50 overflow-hidden">
                <p className="text-xs font-semibold text-muted-foreground px-4 pt-3 pb-2">Farzandni tanlang</p>
                {children.map(c=>(
                  <button key={c.id} onClick={()=>{setActiveChild(c);setChildDropOpen(false);}}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors ${activeChild.id===c.id?"bg-blue-50 dark:bg-blue-900/20":""}`}>
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-700 dark:text-blue-400 text-xs font-semibold shrink-0">{c.avatar}</div>
                    <div className="text-left min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{c.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{c.grade}</p>
                    </div>
                    {activeChild.id===c.id && <CheckCircle size={14} className="text-blue-600 ml-auto shrink-0"/>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search */}
          <div className="relative flex-1 max-w-sm mx-3">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Qidirish..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-muted border border-border rounded-xl outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"/>
            {search && <button onClick={()=>setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"><X size={12}/></button>}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Notifications */}
            <div className="relative">
              <button onClick={()=>setNotifOpen(o=>!o)}
                className="w-9 h-9 rounded-xl hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors relative">
                <Bell size={16}/>
                {unreadCount>0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"/>}
              </button>
              {notifOpen && (
                <div className="absolute top-full right-0 mt-2 w-80 bg-card border border-border rounded-[16px] shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                    <span className="font-semibold text-sm text-foreground">Bildirishnomalar</span>
                    <span className="text-xs text-blue-600 cursor-pointer">Barchasini o'qish</span>
                  </div>
                  {notifications.slice(0,4).map(n=>(
                    <div key={n.id} className={`px-4 py-3 flex items-start gap-3 hover:bg-muted/40 cursor-pointer transition-colors ${n.urgent?"bg-rose-50/40 dark:bg-rose-900/10":""}`}>
                      <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.urgent?"bg-red-500":"bg-blue-400"}`}/>
                      <div className="flex-1">
                        <p className="text-sm text-foreground">{n.matn}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{n.vaqt}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dark mode */}
            <button onClick={toggleDark}
              className="w-9 h-9 rounded-xl hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              {dark?<Sun size={16}/>:<Moon size={16}/>}
            </button>

            {/* Profile */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-border ml-1">
              <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-xs font-semibold">OK</div>
              <div className="hidden xl:block">
                <p className="text-xs font-semibold text-foreground">Otabek Karimov</p>
                <p className="text-xs text-muted-foreground">Ota-ona</p>
              </div>
            </div>
          </div>
        </header>

        {/* ── PAGE ── */}
        <main className="flex-1 overflow-y-auto p-6" style={{scrollbarWidth:"none"}}>
          <div className="max-w-[1280px] mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-xl font-semibold text-foreground">{pageTitle[activeNav]}</h1>
                <p className="text-sm text-muted-foreground mt-0.5">Elektron O'qituvchi — Ota-onalar paneli</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 text-sm border border-border rounded-xl px-4 py-2 text-muted-foreground hover:bg-muted transition-colors">
                  <Filter size={13}/> Filtr
                </button>
                <button className="flex items-center gap-2 text-sm bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors font-medium">
                  <Download size={13}/> Hisobot
                </button>
              </div>
            </div>
            {renderPage()}
          </div>
        </main>
      </div>

      {/* Overlay closes */}
      {(childDropOpen||notifOpen) && (
        <div className="fixed inset-0 z-40" onClick={()=>{setChildDropOpen(false);setNotifOpen(false);}}/>
      )}
    </div>
  );
}
