import { useState } from "react";
import {
  LayoutDashboard, BookOpen, Video, Users, UserCheck, BarChart2, Settings,
  Search, Bell, Moon, Sun, ChevronRight, TrendingUp, TrendingDown,
  GraduationCap, Layers, PlayCircle, Wifi, CheckCircle, Activity,
  Filter, Download, MoreHorizontal, ChevronLeft, Eye, Edit2, Trash2,
  MapPin, Calendar, Clock, ArrowUpRight, X, Menu
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, RadialBarChart, RadialBar, PieChart, Pie, Cell
} from "recharts";

// ── Data ──────────────────────────────────────────────────────────────────────

const activityData = [
  { month: "Yan", faol: 3200, yangi: 820, tugatgan: 1400 },
  { month: "Fev", faol: 4100, yangi: 960, tugatgan: 1800 },
  { month: "Mar", faol: 3800, yangi: 740, tugatgan: 2100 },
  { month: "Apr", faol: 5200, yangi: 1200, tugatgan: 2600 },
  { month: "May", faol: 4900, yangi: 1050, tugatgan: 2400 },
  { month: "Iyn", faol: 6100, yangi: 1400, tugatgan: 3200 },
  { month: "Iyl", faol: 5800, yangi: 1280, tugatgan: 3500 },
  { month: "Avg", faol: 7200, yangi: 1650, tugatgan: 4100 },
  { month: "Sen", faol: 6800, yangi: 1500, tugatgan: 3900 },
  { month: "Okt", faol: 7900, yangi: 1820, tugatgan: 4600 },
  { month: "Noy", faol: 8400, yangi: 2000, tugatgan: 5100 },
  { month: "Dek", faol: 9100, yangi: 2200, tugatgan: 5800 },
];

const subjectData = [
  { fan: "Matematika", bajarilgan: 88, oqituvchi: 24, oquvchi: 1840 },
  { fan: "Fizika", bajarilgan: 74, oqituvchi: 18, oquvchi: 1120 },
  { fan: "Kimyo", bajarilgan: 65, oqituvchi: 15, oquvchi: 980 },
  { fan: "Biologiya", bajarilgan: 82, oqituvchi: 20, oquvchi: 1450 },
  { fan: "Tarix", bajarilgan: 70, oqituvchi: 16, oquvchi: 1200 },
  { fan: "Ingliz tili", bajarilgan: 91, oqituvchi: 28, oquvchi: 2100 },
  { fan: "Informatika", bajarilgan: 85, oqituvchi: 22, oquvchi: 1680 },
];

const regionData = [
  { viloyat: "Toshkent", value: 28, fill: "#3B82F6" },
  { viloyat: "Samarqand", value: 18, fill: "#10B981" },
  { viloyat: "Farg'ona", value: 15, fill: "#8B5CF6" },
  { viloyat: "Namangan", value: 12, fill: "#F59E0B" },
  { viloyat: "Andijon", value: 10, fill: "#EF4444" },
  { viloyat: "Boshqalar", value: 17, fill: "#94A3B8" },
];

const progressWeekly = [
  { kun: "Du", foiz: 62 }, { kun: "Se", foiz: 75 }, { kun: "Ch", foiz: 58 },
  { kun: "Pa", foiz: 84 }, { kun: "Ju", foiz: 91 }, { kun: "Sh", foiz: 48 }, { kun: "Ya", foiz: 35 },
];

const recentActivities = [
  { id: 1, user: "Aziz Karimov", action: "Matematika 3-dars topshirig'ini topshirdi", time: "2 daqiqa oldin", type: "submit", avatar: "AK" },
  { id: 2, user: "Malika Yusupova", action: "Ingliz tili kursiga yozildi", time: "8 daqiqa oldin", type: "enroll", avatar: "MY" },
  { id: 3, user: "Jasur Xoliqov", action: "Fizika testida 95/100 ball oldi", time: "15 daqiqa oldin", type: "test", avatar: "JX" },
  { id: 4, user: "Nilufar Rashidova", action: "Kimyo video darsini ko'rdi", time: "22 daqiqa oldin", type: "watch", avatar: "NR" },
  { id: 5, user: "Bobur Toshmatov", action: "Biologiya bo'limini tugatdi", time: "35 daqiqa oldin", type: "complete", avatar: "BT" },
  { id: 6, user: "Zulfiya Abdullayeva", action: "Hisobot yuklab oldi", time: "1 soat oldin", type: "download", avatar: "ZA" },
];

const students = [
  { id: 1, ism: "Aziz Karimov", sinf: "10-A", viloyat: "Toshkent", darslar: 48, foiz: 94, holat: "faol", avatar: "AK", sana: "12.01.2025" },
  { id: 2, ism: "Malika Yusupova", sinf: "9-B", viloyat: "Samarqand", darslar: 39, foiz: 81, holat: "faol", avatar: "MY", sana: "15.01.2025" },
  { id: 3, ism: "Jasur Xoliqov", sinf: "11-A", viloyat: "Farg'ona", darslar: 55, foiz: 97, holat: "faol", avatar: "JX", sana: "18.01.2025" },
  { id: 4, ism: "Nilufar Rashidova", sinf: "8-C", viloyat: "Namangan", darslar: 31, foiz: 67, holat: "nofaol", avatar: "NR", sana: "20.01.2025" },
  { id: 5, ism: "Bobur Toshmatov", sinf: "10-B", viloyat: "Andijon", darslar: 44, foiz: 88, holat: "faol", avatar: "BT", sana: "22.01.2025" },
  { id: 6, ism: "Zulfiya Abdullayeva", sinf: "9-A", viloyat: "Toshkent", darslar: 36, foiz: 74, holat: "kutilmoqda", avatar: "ZA", sana: "25.01.2025" },
  { id: 7, ism: "Sherzod Mirzayev", sinf: "11-B", viloyat: "Buxoro", darslar: 52, foiz: 91, holat: "faol", avatar: "SM", sana: "27.01.2025" },
  { id: 8, ism: "Dilnoza Ergasheva", sinf: "8-A", viloyat: "Samarqand", darslar: 28, foiz: 59, holat: "nofaol", avatar: "DE", sana: "29.01.2025" },
];

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "fanlar", label: "Fanlar", icon: BookOpen },
  { id: "darslar", label: "Darslar", icon: Video },
  { id: "oquvchilar", label: "O'quvchilar", icon: Users },
  { id: "ota-onalar", label: "Ota-onalar", icon: UserCheck },
  { id: "hisobotlar", label: "Hisobotlar", icon: BarChart2 },
  { id: "sozlamalar", label: "Sozlamalar", icon: Settings },
];

const statCards = [
  { label: "Jami O'quvchilar", value: "48,291", change: "+12.4%", up: true, icon: GraduationCap, color: "blue" },
  { label: "Jami Fanlar", value: "142", change: "+3", up: true, icon: Layers, color: "purple" },
  { label: "Jami Darslar", value: "3,840", change: "+218", up: true, icon: PlayCircle, color: "emerald" },
  { label: "Faol Foydalanuvchilar", value: "9,104", change: "+8.7%", up: true, icon: Activity, color: "amber" },
  { label: "Tugatilgan Darslar", value: "126,430", change: "+22.1%", up: true, icon: CheckCircle, color: "emerald" },
  { label: "Online Foydalanuvchilar", value: "1,847", change: "-4.2%", up: false, icon: Wifi, color: "blue" },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

const colorMap: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  purple: "bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
  amber: "bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
};

const statusStyle: Record<string, string> = {
  faol: "bg-emerald-50 text-emerald-700 border border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800",
  nofaol: "bg-slate-100 text-slate-500 border border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700",
  kutilmoqda: "bg-amber-50 text-amber-700 border border-amber-100 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800",
};

const statusLabel: Record<string, string> = {
  faol: "Faol", nofaol: "Nofaol", kutilmoqda: "Kutilmoqda",
};

const activityIcon: Record<string, { bg: string; icon: JSX.Element }> = {
  submit: { bg: "bg-blue-100 dark:bg-blue-900/30", icon: <CheckCircle size={14} className="text-blue-600 dark:text-blue-400" /> },
  enroll: { bg: "bg-emerald-100 dark:bg-emerald-900/30", icon: <GraduationCap size={14} className="text-emerald-600 dark:text-emerald-400" /> },
  test: { bg: "bg-purple-100 dark:bg-purple-900/30", icon: <BarChart2 size={14} className="text-purple-600 dark:text-purple-400" /> },
  watch: { bg: "bg-amber-100 dark:bg-amber-900/30", icon: <PlayCircle size={14} className="text-amber-600 dark:text-amber-400" /> },
  complete: { bg: "bg-emerald-100 dark:bg-emerald-900/30", icon: <CheckCircle size={14} className="text-emerald-600 dark:text-emerald-400" /> },
  download: { bg: "bg-slate-100 dark:bg-slate-800", icon: <Download size={14} className="text-slate-500" /> },
};

// ── Sub-components ─────────────────────────────────────────────────────────────

function Avatar({ initials, size = "md" }: { initials: string; size?: "sm" | "md" | "lg" }) {
  const sz = size === "sm" ? "w-7 h-7 text-xs" : size === "lg" ? "w-10 h-10 text-sm" : "w-8 h-8 text-xs";
  const colors = ["bg-blue-100 text-blue-700", "bg-purple-100 text-purple-700", "bg-emerald-100 text-emerald-700", "bg-amber-100 text-amber-700", "bg-rose-100 text-rose-700"];
  const color = colors[initials.charCodeAt(0) % colors.length];
  return (
    <div className={`${sz} ${color} rounded-full flex items-center justify-center font-semibold shrink-0 dark:opacity-90`}>
      {initials}
    </div>
  );
}

function StatCard({ card }: { card: typeof statCards[0] }) {
  const Icon = card.icon;
  return (
    <div className="bg-card border border-border rounded-[20px] p-5 flex flex-col gap-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorMap[card.color]}`}>
          <Icon size={18} />
        </div>
        <span className={`flex items-center gap-1 text-xs font-medium ${card.up ? "text-emerald-600" : "text-rose-500"}`}>
          {card.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {card.change}
        </span>
      </div>
      <div>
        <p className="text-2xl font-semibold text-foreground tracking-tight">{card.value}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{card.label}</p>
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-xl shadow-lg px-4 py-3 text-sm">
      <p className="font-medium text-foreground mb-2">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-muted-foreground">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span>{p.name}: <strong className="text-foreground">{p.value?.toLocaleString()}</strong></span>
        </div>
      ))}
    </div>
  );
}

// ── Pages ─────────────────────────────────────────────────────────────────────

function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stats grid */}
      <div className="grid grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((card) => <StatCard key={card.label} card={card} />)}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Activity chart — 2/3 width */}
        <div className="col-span-2 bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-foreground">O'quvchilar Faolligi</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Oylik dinamika ko'rsatkichlari</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" />Faol</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />Yangi</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-400" />Tugatgan</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={activityData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gPurple" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#A78BFA" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.1)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="faol" name="Faol" stroke="#3B82F6" strokeWidth={2} fill="url(#gBlue)" />
              <Area type="monotone" dataKey="yangi" name="Yangi" stroke="#10B981" strokeWidth={2} fill="url(#gGreen)" />
              <Area type="monotone" dataKey="tugatgan" name="Tugatgan" stroke="#A78BFA" strokeWidth={2} fill="url(#gPurple)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Subject performance — 1/3 */}
        <div className="bg-card border border-border rounded-[20px] p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-foreground">Fanlar Samaradorligi</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Bajarilish foizi bo'yicha</p>
          </div>
          <div className="space-y-3">
            {subjectData.map((s) => (
              <div key={s.fan}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-foreground font-medium">{s.fan}</span>
                  <span className="text-muted-foreground font-mono">{s.bajarilgan}%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${s.bajarilgan}%`, backgroundColor: s.bajarilgan > 85 ? "#10B981" : s.bajarilgan > 70 ? "#3B82F6" : "#F59E0B" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Recent activities */}
        <div className="col-span-2 bg-card border border-border rounded-[20px] p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-foreground">So'nggi Harakatlar</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Real vaqtdagi faollik lentasi</p>
            </div>
            <button className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              Barchasini ko'rish <ChevronRight size={13} />
            </button>
          </div>
          <div className="space-y-3">
            {recentActivities.map((act) => (
              <div key={act.id} className="flex items-center gap-3 py-2 hover:bg-muted/50 -mx-2 px-2 rounded-xl transition-colors">
                <Avatar initials={act.avatar} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{act.user}</p>
                  <p className="text-xs text-muted-foreground truncate">{act.action}</p>
                </div>
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${activityIcon[act.type]?.bg}`}>
                  {activityIcon[act.type]?.icon}
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{act.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly progress */}
        <div className="bg-card border border-border rounded-[20px] p-6">
          <div className="mb-5">
            <h3 className="font-semibold text-foreground">Haftalik Faollik</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Dars bajarilish foizi</p>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={progressWeekly} margin={{ top: 0, right: 0, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.1)" />
              <XAxis dataKey="kun" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="foiz" name="Foiz" fill="#3B82F6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 pt-4 border-t border-border grid grid-cols-2 gap-3">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3 text-center">
              <p className="text-xl font-semibold text-blue-700 dark:text-blue-400">84%</p>
              <p className="text-xs text-muted-foreground">O'rtacha</p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3 text-center">
              <p className="text-xl font-semibold text-emerald-700 dark:text-emerald-400">91%</p>
              <p className="text-xs text-muted-foreground">Eng yuqori</p>
            </div>
          </div>
        </div>
      </div>

      {/* Latest students */}
      <div className="bg-card border border-border rounded-[20px] p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-semibold text-foreground">Yangi Ro'yxatdan O'tganlar</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Oxirgi qo'shilgan o'quvchilar</p>
          </div>
          <button className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
            Barchasini ko'rish <ChevronRight size={13} />
          </button>
        </div>
        <StudentsTable rows={students.slice(0, 5)} compact />
      </div>
    </div>
  );
}

function StudentsTable({ rows, compact = false }: { rows: typeof students; compact?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left text-xs text-muted-foreground font-medium pb-3">O'quvchi</th>
            <th className="text-left text-xs text-muted-foreground font-medium pb-3">Sinf</th>
            <th className="text-left text-xs text-muted-foreground font-medium pb-3">Viloyat</th>
            {!compact && <th className="text-left text-xs text-muted-foreground font-medium pb-3">Sana</th>}
            <th className="text-left text-xs text-muted-foreground font-medium pb-3">Darslar</th>
            <th className="text-left text-xs text-muted-foreground font-medium pb-3">Bajarilish</th>
            <th className="text-left text-xs text-muted-foreground font-medium pb-3">Holat</th>
            {!compact && <th className="text-right text-xs text-muted-foreground font-medium pb-3">Amallar</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
              <td className="py-3 pr-4">
                <div className="flex items-center gap-2.5">
                  <Avatar initials={s.avatar} size="sm" />
                  <span className="font-medium text-foreground">{s.ism}</span>
                </div>
              </td>
              <td className="py-3 pr-4 text-muted-foreground font-mono text-xs">{s.sinf}</td>
              <td className="py-3 pr-4">
                <span className="flex items-center gap-1 text-muted-foreground text-xs">
                  <MapPin size={11} />{s.viloyat}
                </span>
              </td>
              {!compact && <td className="py-3 pr-4 text-muted-foreground text-xs font-mono">{s.sana}</td>}
              <td className="py-3 pr-4 text-muted-foreground text-xs font-mono">{s.darslar}</td>
              <td className="py-3 pr-4">
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-blue-500" style={{ width: `${s.foiz}%` }} />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{s.foiz}%</span>
                </div>
              </td>
              <td className="py-3 pr-4">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyle[s.holat]}`}>
                  {statusLabel[s.holat]}
                </span>
              </td>
              {!compact && (
                <td className="py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button className="w-7 h-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                      <Eye size={13} />
                    </button>
                    <button className="w-7 h-7 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                      <Edit2 size={13} />
                    </button>
                    <button className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center text-muted-foreground hover:text-red-500 transition-colors">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function OquvchilarPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("barchasi");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = students.filter((s) => {
    const matchSearch = s.ism.toLowerCase().includes(search.toLowerCase()) || s.viloyat.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "barchasi" || s.holat === statusFilter;
    return matchSearch && matchStatus;
  });
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-[20px] p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-semibold text-foreground text-lg">O'quvchilar Ro'yxati</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{filtered.length} ta o'quvchi topildi</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Qidirish..."
                className="pl-9 pr-4 py-2 text-sm bg-muted border border-border rounded-xl outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all w-52"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              className="text-sm bg-muted border border-border rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500/30 text-foreground"
            >
              <option value="barchasi">Barchasi</option>
              <option value="faol">Faol</option>
              <option value="nofaol">Nofaol</option>
              <option value="kutilmoqda">Kutilmoqda</option>
            </select>
            <button className="flex items-center gap-2 text-sm bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors font-medium">
              <Download size={13} /> Export
            </button>
          </div>
        </div>
        <StudentsTable rows={paginated} />
        {/* Pagination */}
        <div className="flex items-center justify-between mt-5 pt-5 border-t border-border">
          <span className="text-xs text-muted-foreground">
            {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} / {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-muted disabled:opacity-40 transition-colors"
            >
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${p === page ? "bg-blue-600 text-white" : "border border-border hover:bg-muted text-muted-foreground"}`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-muted disabled:opacity-40 transition-colors"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function HisobotlarPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        {/* Learning progress */}
        <div className="col-span-2 bg-card border border-border rounded-[20px] p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-foreground">O'quv Jarayoni Dinamikasi</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Yillik o'sish ko'rsatkichlari</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={activityData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.1)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="faol" name="Faol" stroke="#3B82F6" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="tugatgan" name="Tugatgan" stroke="#10B981" strokeWidth={2.5} dot={false} strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Regional pie */}
        <div className="bg-card border border-border rounded-[20px] p-6">
          <div className="mb-4">
            <h3 className="font-semibold text-foreground">Viloyatlar bo'yicha</h3>
            <p className="text-xs text-muted-foreground mt-0.5">O'quvchilar taqsimoti</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={regionData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {regionData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-2">
            {regionData.map((r) => (
              <div key={r.viloyat} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: r.fill }} />
                  <span className="text-muted-foreground">{r.viloyat}</span>
                </span>
                <span className="font-mono font-medium text-foreground">{r.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subject bar chart */}
      <div className="bg-card border border-border rounded-[20px] p-6">
        <div className="mb-6">
          <h3 className="font-semibold text-foreground">Fanlar bo'yicha Dars Bajarilishi</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Har bir fan uchun o'rtacha ko'rsatkich</p>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={subjectData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.1)" />
            <XAxis dataKey="fan" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="bajarilgan" name="Bajarilish %" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            <Bar dataKey="oqituvchi" name="O'qituvchilar" fill="#10B981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Umumiy o'qish soati", value: "284,920", icon: Clock, color: "blue" },
          { label: "Sertifikat olganlar", value: "12,480", icon: GraduationCap, color: "emerald" },
          { label: "O'rtacha baho", value: "78.4", icon: BarChart2, color: "purple" },
          { label: "Qayta urinishlar", value: "3,291", icon: Activity, color: "amber" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="bg-card border border-border rounded-[20px] p-5 flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${colorMap[item.color]}`}>
                <Icon size={20} />
              </div>
              <div>
                <p className="text-xl font-semibold text-foreground">{item.value}</p>
                <p className="text-xs text-muted-foreground">{item.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FanlarPage() {
  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-[20px] p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-semibold text-foreground text-lg">Fanlar Katalogi</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Jami {subjectData.length} ta fan</p>
          </div>
          <button className="flex items-center gap-2 text-sm bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors font-medium">
            + Fan qo'shish
          </button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {subjectData.map((s, i) => {
            const palette = ["blue", "purple", "emerald", "amber", "blue", "emerald", "purple"][i];
            return (
              <div key={s.fan} className="border border-border rounded-[16px] p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorMap[palette]}`}>
                    <BookOpen size={18} />
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${s.bajarilgan > 85 ? "bg-emerald-50 text-emerald-700" : s.bajarilgan > 70 ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"}`}>
                    {s.bajarilgan}%
                  </span>
                </div>
                <h4 className="font-semibold text-foreground mb-1">{s.fan}</h4>
                <p className="text-xs text-muted-foreground">{s.oqituvchi} o'qituvchi · {s.oquvchi.toLocaleString()} o'quvchi</p>
                <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${s.bajarilgan}%`, backgroundColor: s.bajarilgan > 85 ? "#10B981" : s.bajarilgan > 70 ? "#3B82F6" : "#F59E0B" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PlaceholderPage({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-card border border-border rounded-[20px] p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
      <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-4">
        <Layers size={28} className="text-blue-500" />
      </div>
      <h3 className="font-semibold text-foreground text-lg mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-xs">{desc}</p>
    </div>
  );
}

// ── App Shell ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [dark, setDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);

  const toggleDark = () => {
    setDark((d) => {
      document.documentElement.classList.toggle("dark", !d);
      return !d;
    });
  };

  const pageContent: Record<string, JSX.Element> = {
    dashboard: <DashboardPage />,
    fanlar: <FanlarPage />,
    darslar: <PlaceholderPage title="Darslar Bo'limi" desc="Video darslar, topshiriqlar va test materiallarini bu yerda boshqaring." />,
    oquvchilar: <OquvchilarPage />,
    "ota-onalar": <PlaceholderPage title="Ota-onalar Portali" desc="Ota-onalar bilan bog'lanish, xabarlar va hisobotlar." />,
    hisobotlar: <HisobotlarPage />,
    sozlamalar: <PlaceholderPage title="Sozlamalar" desc="Tizim sozlamalari, foydalanuvchi rollar va integratsiyalar." />,
  };

  const pageTitle: Record<string, string> = {
    dashboard: "Dashboard", fanlar: "Fanlar", darslar: "Darslar",
    oquvchilar: "O'quvchilar", "ota-onalar": "Ota-onalar", hisobotlar: "Hisobotlar", sozlamalar: "Sozlamalar",
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-[Inter,sans-serif]">
      {/* Sidebar */}
      <aside
        className={`${sidebarOpen ? "w-60" : "w-16"} shrink-0 bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300 ease-in-out overflow-hidden`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-sidebar-border shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
              <GraduationCap size={16} className="text-white" />
            </div>
            {sidebarOpen && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground leading-tight truncate">Elektron</p>
                <p className="text-xs text-muted-foreground leading-tight truncate">O'qituvchi</p>
              </div>
            )}
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${
                  active
                    ? "bg-sidebar-accent text-sidebar-primary font-semibold"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                }`}
              >
                <Icon size={17} className="shrink-0" />
                {sidebarOpen && <span className="truncate">{item.label}</span>}
                {sidebarOpen && active && <ChevronRight size={13} className="ml-auto text-sidebar-primary" />}
              </button>
            );
          })}
        </nav>

        {/* Admin info */}
        {sidebarOpen && (
          <div className="p-3 border-t border-sidebar-border">
            <div className="flex items-center gap-2.5 px-2 py-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold shrink-0">
                AD
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground truncate">Admin Boshqaruv</p>
                <p className="text-xs text-muted-foreground truncate">Superadmin</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Navbar */}
        <header className="h-16 bg-card border-b border-border flex items-center gap-4 px-6 shrink-0">
          <button
            onClick={() => setSidebarOpen((o) => !o)}
            className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <Menu size={16} />
          </button>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Bosh sahifa</span>
            <ChevronRight size={13} className="text-muted-foreground" />
            <span className="font-medium text-foreground">{pageTitle[activeNav]}</span>
          </div>

          {/* Search */}
          <div className="relative flex-1 max-w-sm mx-4">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Qidirish..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-muted border border-border rounded-xl outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X size={12} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Date */}
            <div className="hidden xl:flex items-center gap-1.5 text-xs text-muted-foreground border border-border rounded-xl px-3 py-2">
              <Calendar size={12} />
              <span>14 Iyul, 2025</span>
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="w-9 h-9 rounded-xl hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors relative"
              >
                <Bell size={16} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              {notifOpen && (
                <div className="absolute top-full right-0 mt-2 w-80 bg-card border border-border rounded-[16px] shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                    <span className="font-semibold text-sm text-foreground">Bildirishnomalar</span>
                    <span className="text-xs text-blue-600 cursor-pointer">Barchasini o'qildi</span>
                  </div>
                  {[
                    { text: "Yangi 48 o'quvchi ro'yxatdan o'tdi", time: "2 daq", dot: "bg-blue-500" },
                    { text: "Matematika kursi yangilandi", time: "1 soat", dot: "bg-emerald-500" },
                    { text: "Oylik hisobot tayyor", time: "3 soat", dot: "bg-purple-500" },
                  ].map((n, i) => (
                    <div key={i} className="px-4 py-3 flex items-start gap-3 hover:bg-muted/40 cursor-pointer transition-colors">
                      <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.dot}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-foreground">{n.text}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{n.time} oldin</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dark mode */}
            <button
              onClick={toggleDark}
              className="w-9 h-9 rounded-xl hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Profile */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-border ml-1">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold">
                AD
              </div>
              <div className="hidden xl:block">
                <p className="text-xs font-semibold text-foreground">Admin</p>
                <p className="text-xs text-muted-foreground">Superadmin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1280px] mx-auto">
            {/* Page header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-xl font-semibold text-foreground">{pageTitle[activeNav]}</h1>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Elektron O'qituvchi — Markaziy boshqaruv paneli
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 text-sm border border-border rounded-xl px-4 py-2 text-muted-foreground hover:bg-muted transition-colors">
                  <Filter size={13} /> Filtr
                </button>
                <button className="flex items-center gap-2 text-sm bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors font-medium">
                  <Download size={13} /> Eksport
                </button>
              </div>
            </div>
            {pageContent[activeNav]}
          </div>
        </main>
      </div>

      {/* Notification overlay close */}
      {notifOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
      )}
    </div>
  );
}
