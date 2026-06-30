import { useEffect, useState } from "react";
import { fetchOffenderNetwork } from "../services/network";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import ChartCard from "../components/ChartCard";
import { AlertTriangle, ShieldAlert, Users, FileText, MapPin, Flame } from "lucide-react";


function Network() {
  const [networkData, setNetworkData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [offenderId, setOffenderId] = useState(2426);
  const insightItems = networkData
  ? [
      { label: "Connected Cases", value: networkData.total_cases, icon: FileText },
      { label: "Linked Suspects", value: networkData.co_accused_count, icon: Users },
      { label: "Risk Score", value: networkData.network_strength, icon: Flame },
      {
        label: "Repeat Offender",
        value: networkData.total_cases > 10 ? "Yes" : "No",
        icon: ShieldAlert,
      },
      {
        label: "Crime Pattern",
        value: networkData.crime_types?.join(", ") || "Unknown",
        icon: MapPin,
      },
    ]
  : [];

  const dynamicNodes = networkData
  ? [
      {
        id: `Offender ${networkData.offender_id}`,
        x: 50,
        y: 50,
        tone: "cyan",
      },

      ...networkData.top_connections.slice(0, 4).map((person, index) => {
        const positions = [
          { x: 22, y: 22 },
          { x: 78, y: 22 },
          { x: 22, y: 78 },
          { x: 78, y: 78 },
        ];

        return {
          id: `Accused ${person.person_id}`,
          x: positions[index].x,
          y: positions[index].y,
          tone: "blue",
        };
      }),

      ...networkData.crime_types.slice(0, 3).map((crime, index) => {
        const positions = [
          { x: 50, y: 18 },
          { x: 18, y: 50 },
          { x: 82, y: 50 },
        ];

        return {
          id: crime,
          x: positions[index].x,
          y: positions[index].y,
          tone: "amber",
        };
      }),
    ]
  : [];

  const dynamicLinks = networkData
  ? [
      ...networkData.top_connections.slice(0, 4).map((person, index) => {
        const positions = [
          { x: 22, y: 22 },
          { x: 78, y: 22 },
          { x: 22, y: 78 },
          { x: 78, y: 78 },
        ];

        return {
          from: { x: 50, y: 50 },
          to: positions[index],
        };
      }),

      ...networkData.crime_types.slice(0, 3).map((crime, index) => {
        const positions = [
          { x: 50, y: 18 },
          { x: 18, y: 50 },
          { x: 82, y: 50 },
        ];

        return {
          from: { x: 50, y: 50 },
          to: positions[index],
        };
      }),
    ]
  : [];

  async function loadNetwork(id = offenderId) {
    if (!id || id < 1) return;

    setLoading(true);

    try {
      const data = await fetchOffenderNetwork(id);
      console.log(data);
      setNetworkData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNetwork(2426);
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="flex h-[80vh] items-center justify-center text-xl text-white">
          Loading network intelligence...
        </div>
      </Layout>
    );
  }
  return (
    <Layout>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Criminal Network Analysis"
          title="Criminal Network Analysis"
          subtitle="Discover hidden relationships between suspects, victims, cases, and crime locations"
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
            onClick={() => loadNetwork(offenderId)}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-medium text-black"
          >
            Analyze
          </button>
        </div>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.85fr)]">
          <ChartCard title="Relationship Graph">
            <div className="relative min-h-[640px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[radial-gradient(circle_at_center,_rgba(34,211,238,0.12),_transparent_36%),linear-gradient(180deg,_rgba(15,23,42,0.96),_rgba(2,6,23,0.96))] p-5">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] opacity-30" />

              <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
                {dynamicLinks.map((link, index) => (
                  <line
                    key={`${index}-${link.from.x}`}
                    x1={`${link.from.x}%`}
                    y1={`${link.from.y}%`}
                    x2={`${link.to.x}%`}
                    y2={`${link.to.y}%`}
                    stroke="rgba(34,211,238,0.22)"
                    strokeWidth="2"
                    strokeDasharray="6 8"
                  />
                ))}
              </svg>

              <div className="relative z-10 h-full min-h-[600px]">
                {dynamicNodes.map((node) => {
                  const toneStyles = {
                    cyan: "border-cyan-400/25 bg-cyan-400/12 text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.12)]",
                    blue: "border-blue-400/25 bg-blue-400/12 text-blue-100 shadow-[0_0_28px_rgba(59,130,246,0.12)]",
                    violet: "border-violet-400/25 bg-violet-400/12 text-violet-100 shadow-[0_0_28px_rgba(139,92,246,0.12)]",
                    emerald: "border-emerald-400/25 bg-emerald-400/12 text-emerald-100 shadow-[0_0_28px_rgba(16,185,129,0.12)]",
                    amber: "border-amber-400/25 bg-amber-400/12 text-amber-100 shadow-[0_0_28px_rgba(245,158,11,0.12)]",
                    rose: "border-rose-400/25 bg-rose-400/12 text-rose-100 shadow-[0_0_28px_rgba(244,63,94,0.12)]",
                  };

                  return (
                    <div
                      key={node.id}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl border px-4 py-3 text-sm font-medium backdrop-blur-xl transition duration-200 hover:scale-105 ${toneStyles[node.tone]}`}
                      style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-current shadow-[0_0_16px_currentColor]" />
                        {node.id}
                      </div>
                    </div>
                  );
                })}

                {/* <div className="absolute left-[13%] top-[48%] rounded-full border border-cyan-400/15 bg-cyan-400/8 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-200/80 shadow-[0_0_40px_rgba(34,211,238,0.08)]">
                  Investigation cluster
                </div> */}
              </div>
            </div>
          </ChartCard>

          <div className="space-y-6">
            <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.25)] backdrop-blur">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">Intelligence Insights</h2>
                  <p className="mt-1 text-sm text-slate-400">Connected entity summary</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
              </div>

              <div className="grid gap-3">
                {insightItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/10 text-cyan-300">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-400">{item.label}</p>
                          <p className="mt-1 text-base font-semibold text-white">{item.value}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="rounded-3xl border border-amber-400/20 bg-gradient-to-br from-amber-400/10 via-slate-900 to-rose-500/10 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.25)] backdrop-blur">
              <div className="flex items-start gap-3">
                <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-amber-300">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-amber-200/80">Suspicious activity alert</p>
                  <p className="mt-2 text-base leading-7 text-slate-100">
                    {networkData
                      ? `Potential organized crime cluster detected for offender ${networkData.offender_id}.`
                      : "Loading..."}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    {networkData
                      ? `${networkData.co_accused_count} co-accused connections detected across ${networkData.total_cases} cases.`
                      : ""}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default Network;
