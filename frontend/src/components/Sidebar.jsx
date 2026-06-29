import { NavLink } from "react-router-dom";
import { BarChart3, Bot, LayoutDashboard, Shield, X } from "lucide-react";

const navigation = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/assistant", label: "AI Assistant", icon: Bot },
  { to: "/network", label: "Criminal Network", icon: Shield },
  { to: "/prediction", label: "Crime Forecasting", icon: BarChart3 },
];

function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm transition xl:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-slate-950/95 px-4 py-5 text-slate-100 shadow-2xl shadow-cyan-500/5 transition-transform duration-300 xl:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full xl:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between px-2 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">CrimeMind AI</p>
            <h2 className="mt-2 text-lg font-semibold text-white">Investigations OS</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 xl:hidden"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-6 rounded-3xl border border-cyan-400/15 bg-gradient-to-br from-cyan-400/10 via-slate-900 to-indigo-500/10 p-4">
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/70">Operational status</p>
          <div className="mt-3 flex items-end justify-between">
            <div>
              <p className="text-2xl font-semibold text-white">Live</p>
              <p className="text-sm text-slate-300">12 districts monitored</p>
            </div>
            <div className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(74,222,128,0.7)]" />
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-2">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                [
                  "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "border border-cyan-400/20 bg-cyan-400/10 text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.12)]"
                    : "text-slate-300 hover:-translate-y-0.5 hover:bg-white/5 hover:text-white",
                ].join(" ")
              }
            >
              <Icon className="h-4 w-4 text-slate-400 transition group-hover:text-cyan-300" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Command Center</p>
          <p className="mt-2 leading-6">
            Palantir-grade case visibility, Stripe-level polish, and Vercel-style clarity.
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;