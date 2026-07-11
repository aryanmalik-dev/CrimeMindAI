import { useEffect, useState } from "react";
import { fetchDashboardAnalytics } from "../services/analytics";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import ChartCard from "../components/ChartCard";
import {
  Activity,
  AlertTriangle,
  BadgeAlert,
  ShieldCheck,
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



function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const watchlist = dashboardData
  ? [
      `Arrest rate currently at ${dashboardData.arrest_rate}%`,
      `${dashboardData.total_chargesheets} chargesheets filed`,
      `${dashboardData.top_districts?.[0]?.district} showing highest crime activity`,
      `${dashboardData.top_crimes?.[0]?.crime} is most reported crime`,
    ]
  : [];
  const districtData = dashboardData?.top_districts?.map((d) => ({
    district: d.district.length > 12 ? d.district.slice(0, 12) + "..." : d.district,
    count: d.count,
  })) || [];

  const categoryData = dashboardData?.top_crimes?.map((c, index) => {
    const colors = ["#22d3ee", "#818cf8", "#fb7185", "#34d399", "#fbbf24"];

    return {
      name: c.crime,
      value: c.count,
      color: colors[index % colors.length],
    };
  }) || [];

  useEffect(() => {
    async function loadDashboard() {
      try {
        const data = await fetchDashboardAnalytics();
        console.log(data);
        setDashboardData(data);
      } catch (error) {
        console.error("Dashboard fetch failed:", error);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  return (
    <Layout>
      <div className="space-y-6">
        <PageHeader
          title="CrimeMind AI command center"
          subtitle="Monitor FIR volume, prioritize investigations, and spot emerging crime patterns with a clean operator-first interface."
        />

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {loading ? (
                <div className="text-white">Loading...</div>
                ) : (
                [
                    {
                    label: "Total Cases",
                    value: dashboardData?.total_cases ?? 0,
                    delta: `${dashboardData?.arrest_rate ?? 0}% arrest rate`,
                    icon: Activity,
                    },
                    {
                    label: "Total Accused",
                    value: dashboardData?.total_accused ?? 0,
                    delta: "Live records",
                    icon: ShieldCheck,
                    },
                    {
                    label: "Arrests",
                    value: dashboardData?.total_arrests ?? 0,
                    delta: "Total arrests",
                    icon: BadgeAlert,
                    },
                    {
                    label: "Chargesheets",
                    value: dashboardData?.total_chargesheets ?? 0,
                    delta: `${dashboardData?.chargesheet_rate ?? 0}% filing rate`,
                    icon: AlertTriangle,
                    },
                ].map((item) => (
                    <StatCard
                        key={item.label}
                        title={item.label}
                        value={item.value}
                        icon={item.icon}
                        trend={item.delta}
                    />
                ))
            )}
        </section>

        <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
          <ChartCard title="Crime Trends">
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

          <ChartCard title="Live Watchlist">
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
          <ChartCard title="Crime by District">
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

          <ChartCard title="Crime by Category">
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