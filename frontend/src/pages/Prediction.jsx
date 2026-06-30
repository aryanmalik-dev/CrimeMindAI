import { useEffect, useState } from "react";
import { fetchPrediction } from "../services/predict";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import ChartCard from "../components/ChartCard";
import { AlertTriangle, BadgeAlert, Flame, ShieldAlert, Radar, MapPinned } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const hotspots = [
  { name: "Bangalore East", level: "critical", top: "18%", left: "62%" },
  { name: "Mysore South", level: "high", top: "72%", left: "28%" },
  { name: "Whitefield", level: "critical", top: "34%", left: "78%" },
  { name: "Electronic City", level: "medium", top: "58%", left: "52%" },
];

const forecastData = [
  { month: "Jul", Theft: 94, Robbery: 52, Assault: 39 },
  { month: "Aug", Theft: 102, Robbery: 58, Assault: 40 },
  { month: "Sep", Theft: 114, Robbery: 66, Assault: 42 },
  { month: "Oct", Theft: 125, Robbery: 73, Assault: 43 },
  { month: "Nov", Theft: 132, Robbery: 79, Assault: 44 },
  { month: "Dec", Theft: 141, Robbery: 84, Assault: 45 },
];

const alertCards = [
  {
    title: "Early Warning Alert",
    severity: "High",
    description:
      "Potential rise in organized vehicle theft in Whitefield over next 30 days.",
  },
  {
    title: "Pattern Alert",
    severity: "Medium",
    description:
      "Moderate increase in robbery patterns detected in Bangalore East.",
  },
];

function SeverityBadge({ label }) {
  const styles = {
    High: "border-rose-400/20 bg-rose-400/10 text-rose-200",
    Medium: "border-amber-400/20 bg-amber-400/10 text-amber-200",
    Low: "border-emerald-400/20 bg-emerald-400/10 text-emerald-200",
  };

  return <span className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.28em] ${styles[label]}`}>{label}</span>;
}

function Prediction() {
  const [predictionData, setPredictionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [offenderId, setOffenderId] = useState(2426);
  const intelligenceItems = predictionData
    ? predictionData.reasons.map((reason) => ({
        label: reason,
        severity:
          predictionData.risk_level === "HIGH"
            ? "High"
            : predictionData.risk_level === "MEDIUM"
            ? "Medium"
            : "Low",
      }))
    : [];
  async function loadPrediction(id = offenderId) {
    setLoading(true);

    try {
      const data = await fetchPrediction(id);
      console.log(data);
      setPredictionData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPrediction(2426);
  }, []);
  return (
    <Layout>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Crime Forecasting"
          title="Crime Forecasting & Risk Intelligence"
          subtitle="Predict crime hotspots and emerging threats using AI-powered analytics"
        />

        <div className="flex gap-3">
          <input
            type="number"
            value={offenderId}
            onChange={(e) => setOffenderId(Number(e.target.value))}
            placeholder="Enter offender ID"
            className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white"
          />

          <button
            onClick={() => loadPrediction(offenderId)}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-medium text-black"
          >
            Predict
          </button>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {loading ? (
            <div className="text-white">Loading...</div>
          ) : (
            [
              {
                title: "Risk Score",
                value: predictionData?.risk_score ?? 0,
                trend: "Calculated from network intelligence",
                icon: Radar,
              },
              {
                title: "Risk Level",
                value: predictionData?.risk_level ?? "Unknown",
                trend: "Threat classification",
                icon: ShieldAlert,
              },
              {
                title: "Reoffend %",
                value: `${predictionData?.reoffend_probability ?? 0}%`,
                trend: "Future risk probability",
                icon: Flame,
              },
              {
                title: "Offender ID",
                value: predictionData?.offender_id ?? 0,
                trend: "Currently analyzed",
                icon: AlertTriangle,
              },
            ].map((item) => (
              <StatCard
                key={item.title}
                title={item.title}
                value={item.value}
                icon={item.icon}
                trend={item.trend}
              />
            ))
          )}
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(340px,0.85fr)]">
          <ChartCard title="Crime Hotspot Map Placeholder">
            <div className="relative min-h-[520px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.16),transparent_22%),radial-gradient(circle_at_76%_30%,rgba(168,85,247,0.14),transparent_24%),radial-gradient(circle_at_65%_72%,rgba(244,63,94,0.14),transparent_22%),linear-gradient(180deg,rgba(15,23,42,0.95),rgba(2,6,23,0.96))] p-5">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] opacity-25" />
              <div className="relative z-10 flex h-full min-h-[480px] flex-col justify-between">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.32em] text-cyan-300/70">Regional heat surface</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Active hotspots by district</h3>
                  </div>
                  <div className="rounded-full border border-cyan-400/15 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-200">
                    Predictive map
                  </div>
                </div>

                <div className="relative mx-auto flex h-[360px] w-full max-w-4xl items-center justify-center">
                  <div className="absolute h-64 w-64 rounded-full border border-cyan-400/20 bg-cyan-400/8 blur-2xl" />
                  <div className="absolute h-80 w-80 rounded-full border border-violet-400/15 bg-violet-400/8 blur-3xl" />
                  <div className="absolute inset-x-8 inset-y-10 rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-[inset_0_0_60px_rgba(34,211,238,0.05)]" />

                  {hotspots.map((hotspot) => (
                    <div
                      key={hotspot.name}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ top: hotspot.top, left: hotspot.left }}
                    >
                      <div
                        className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-medium backdrop-blur-xl transition duration-200 hover:scale-105 ${
                          hotspot.level === "critical"
                            ? "border-rose-400/20 bg-rose-400/12 text-rose-100 shadow-[0_0_30px_rgba(244,63,94,0.12)]"
                            : hotspot.level === "high"
                              ? "border-amber-400/20 bg-amber-400/12 text-amber-100 shadow-[0_0_30px_rgba(245,158,11,0.12)]"
                              : "border-emerald-400/20 bg-emerald-400/12 text-emerald-100 shadow-[0_0_30px_rgba(16,185,129,0.12)]"
                        }`}
                      >
                        <MapPinned className="h-4 w-4" />
                        {hotspot.name}
                      </div>
                      <div className="mx-auto mt-2 h-10 w-px bg-gradient-to-b from-current to-transparent opacity-60" />
                      <div className={`mx-auto h-3 w-3 rounded-full ${hotspot.level === "critical" ? "bg-rose-300" : hotspot.level === "high" ? "bg-amber-300" : "bg-emerald-300"} shadow-[0_0_18px_currentColor]`} />
                    </div>
                  ))}
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {hotspots.map((hotspot) => (
                    <div key={`${hotspot.name}-card`} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                      <p className="text-sm text-slate-300">{hotspot.name}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <SeverityBadge label={hotspot.level === "critical" ? "High" : hotspot.level === "high" ? "High" : "Medium"} />
                        <span className="text-xs uppercase tracking-[0.28em] text-slate-500">heat node</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ChartCard>

          <div className="space-y-6">
            <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.25)] backdrop-blur">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">Risk Intelligence Panel</h2>
                  <p className="mt-1 text-sm text-slate-400">Forecast insights and severity</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
              </div>

              <div className="space-y-3">
                {intelligenceItems.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm leading-6 text-slate-100">{item.label}</p>
                      <SeverityBadge label={item.severity} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-rose-400/20 bg-gradient-to-br from-rose-400/10 via-slate-900 to-amber-500/10 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.25)] backdrop-blur">
              <div className="flex items-start gap-3">
                <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 p-3 text-rose-300">
                  <BadgeAlert className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-rose-200/80">Alert section</p>
                  <p className="mt-2 text-base leading-7 text-slate-100">
                    Early Warning Alert: Potential rise in organized vehicle theft in Whitefield over next 30 days.
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Moderate increase in robbery patterns detected in Bangalore East.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.75fr)]">
          <ChartCard title="Crime Forecast Chart">
            <div className="h-[380px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData}>
                  <defs>
                    <linearGradient id="theftGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="robberyGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#818cf8" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#818cf8" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="assaultGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fb7185" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#fb7185" stopOpacity={0.02} />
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
                  <Legend />
                  <Area type="monotone" dataKey="Theft" stroke="#22d3ee" fill="url(#theftGradient)" strokeWidth={3} />
                  <Area type="monotone" dataKey="Robbery" stroke="#818cf8" fill="url(#robberyGradient)" strokeWidth={3} />
                  <Area type="monotone" dataKey="Assault" stroke="#fb7185" fill="url(#assaultGradient)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.25)] backdrop-blur">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-white">Risk Intelligence Panel</h2>
                <p className="mt-1 text-sm text-slate-400">Operational interpretation</p>
              </div>
              <div className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
            </div>

            <div className="space-y-3">
              {[
                { label: "Vehicle theft expected to rise in Whitefield", severity: "High" },
                { label: "Robbery cases increasing in Bangalore East", severity: "High" },
                { label: "Assault incidents stable in Mysore", severity: "Low" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm leading-6 text-slate-100">{item.label}</p>
                    <SeverityBadge label={item.severity} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {alertCards.map((alert) => (
            <div
              key={alert.title}
              className="rounded-3xl border border-amber-400/20 bg-gradient-to-br from-amber-400/10 via-slate-900 to-rose-500/10 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.25)] backdrop-blur"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-amber-200/80">{alert.title}</p>
                  <p className="mt-3 text-base leading-7 text-slate-100">{alert.description}</p>
                </div>
                <SeverityBadge label={alert.severity} />
              </div>
            </div>
          ))}
        </section>
      </div>
    </Layout>
  );
}

export default Prediction;
