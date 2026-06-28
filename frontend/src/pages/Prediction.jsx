import Layout from "../components/Layout";

function Prediction() {
  return (
    <Layout>
      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-slate-100 shadow-[0_24px_80px_rgba(0,0,0,0.25)]">
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">Crime Forecasting</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Predictive risk surface</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
          This page is reserved for forecasting models, hotspot prediction, and forward-looking alerting.
        </p>
      </section>
    </Layout>
  );
}

export default Prediction;
