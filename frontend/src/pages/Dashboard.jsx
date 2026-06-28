import Layout from "../components/Layout";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BadgeAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const kpis = [
  { label: "Total FIRs", value: "24,521", delta: "+12.4%", icon: Activity },
  { label: "Active Cases", value: "3,284", delta: "+4.8%", icon: ShieldCheck },
  { label: "Repeat Offenders", value: "1,245", delta: "+8.1%", icon: BadgeAlert },
  { label: "Hotspot Districts", value: "18", delta: "+2", icon: AlertTriangle },
];

const crimeTrends = [
  { month: "Jan", incidents: 180 },
  { month: "Feb", incidents: 220 },
  { month: "Mar", incidents: 205 },
  { month: "Apr", incidents: 260 },
  { month: "May", incidents: 315 },
  { month: "Jun", incidents: 290 },
  { month: "Jul", incidents: 360 },
];

const districtData = [
  { district: "North", count: 92 },
  { district: "Central", count: 128 },
  { district: "South", count: 74 },
  { district: "East", count: 143 },
  { district: "West", count: 108 },
];

const categoryData = [
  { name: "Fraud", value: 28, color: "#22d3ee" },
  { name: "Theft", value: 22, color: "#818cf8" },
  { name: "Violence", value: 18, color: "#fb7185" },
  { name: "Cyber", value: 17, color: "#34d399" },
  { name: "Narcotics", value: 15, color: "#fbbf24" },
];

const watchlist = [
  "Suspicious activity cluster detected in Central district",
  "Repeat offender linked to 3 active case files",
  "Spike in vehicle thefts observed during late-night hours",
  "Forensic review queued for high-priority fraud case",
];

function StatCard({ label, value, delta, icon: Icon }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.25)] backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
        </div>
        <div className="rounded-2xl border border-cyan-400/15 bg-cyan-400/10 p-3 text-cyan-300">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm text-emerald-300">
        <ArrowUpRight className="h-4 w-4" />
        <span>{delta} from last month</span>
      </div>
    </article>
  );
}

function ChartCard({ title, subtitle, children, className = "" }) {
  return (
    <section className={`rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.25)] ${className}`}>
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
        </div>
        <Sparkles className="h-5 w-5 text-cyan-300" />
      </div>
      <div className="h-80">{children}</div>
    </section>
  );
}

function Dashboard() {
  return (
    <Layout>
      <div className="space-y-6">
        <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-500/12 via-slate-900 to-indigo-500/15 p-6 shadow-[0_30px_120px_rgba(0,0,0,0.35)] sm:p-8">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">Executive intelligence dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              CrimeMind AI command center
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Monitor FIR volume, prioritize investigations, and spot emerging crime patterns with a clean
              operator-first interface.
            </p>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
          <ChartCard title="Crime Trends" subtitle="Monthly incident volume and escalation velocity">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={crimeTrends}>
                <defs>
                  <linearGradient id="crimeTrend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "#0f172a",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "16px",
                    color: "#e2e8f0",
                  }}
                />
                <Area type="monotone" dataKey="incidents" stroke="#22d3ee" fill="url(#crimeTrend)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Live Watchlist" subtitle="Priority intelligence signals">
            <div className="space-y-3">
              {watchlist.map((item, index) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/8 bg-slate-900/70 p-4">
                  <div className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.7)]" />
                  <div>
                    <p className="text-sm text-slate-200">{item}</p>
                    <p className="mt-1 text-xs text-slate-500">Signal {index + 1} • active monitoring</p>
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <ChartCard title="Crime by District" subtitle="Case density across monitored districts">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtData}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="district" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "#0f172a",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "16px",
                    color: "#e2e8f0",
                  }}
                />
                <Bar dataKey="count" radius={[12, 12, 0, 0]} fill="#818cf8" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Crime by Category" subtitle="Distribution of incident types">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip
                  contentStyle={{
                    background: "#0f172a",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "16px",
                    color: "#e2e8f0",
                  }}
                />
                <Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={72} outerRadius={108} paddingAngle={4}>
                  {categoryData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {categoryData.map((entry) => (
                <div key={entry.name} className="rounded-2xl border border-white/10 bg-slate-900/80 p-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                    <p className="text-sm text-slate-300">{entry.name}</p>
                  </div>
                  <p className="mt-2 text-xl font-semibold text-white">{entry.value}%</p>
                </div>
              ))}
            </div>
          </ChartCard>
        </section>
      </div>
    </Layout>
  );
}

export default Dashboard;