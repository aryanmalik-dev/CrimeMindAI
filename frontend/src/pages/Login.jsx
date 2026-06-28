import { ArrowRight, Shield } from "lucide-react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(99,102,241,0.18),_transparent_35%)]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/15 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              <Shield className="h-4 w-4" />
              CrimeMind AI
            </div>
            <h1 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Intelligent crime analytics and investigation intelligence.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
              A secure command surface for analysts, investigators, and operations teams to monitor FIRs,
              model hotspots, and accelerate case resolution.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_24px_100px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">Access portal</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Sign in to continue</h2>
            <p className="mt-2 text-sm text-slate-400">Use the dashboard experience to enter the command center.</p>

            <form className="mt-8 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Email</span>
                <input
                  type="email"
                  placeholder="analyst@crimemind.ai"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Password</span>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
                />
              </label>

              <Link
                to="/dashboard"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
              >
                Enter Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
