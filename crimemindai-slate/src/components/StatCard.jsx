import { ArrowUpRight } from "lucide-react";

function StatCard({ title, value, icon: Icon, trend }) {
  return (
    <article className="group rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.25)] backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-white/[0.06] hover:shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
        </div>
        <div className="rounded-2xl border border-cyan-400/15 bg-cyan-400/10 p-3 text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.08)] transition group-hover:scale-105">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm text-emerald-300">
        <ArrowUpRight className="h-4 w-4" />
        <span>{trend}</span>
      </div>
    </article>
  );
}

export default StatCard;
