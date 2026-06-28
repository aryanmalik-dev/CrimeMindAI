import Layout from "../components/Layout";

function Network() {
  return (
    <Layout>
      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-slate-100 shadow-[0_24px_80px_rgba(0,0,0,0.25)]">
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">Criminal Network Analysis</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Entity relationship graph</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
          This page will visualize associations, co-offender links, and network clusters for field analysts.
        </p>
      </section>
    </Layout>
  );
}

export default Network;
