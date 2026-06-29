function PageHeader({ title, subtitle, eyebrow = "Executive intelligence dashboard" }) {
  return (
    <header className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-500/12 via-slate-900 to-indigo-500/15 p-6 shadow-[0_30px_120px_rgba(0,0,0,0.35)] sm:p-8">
      <div className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">{subtitle}</p>
      </div>
    </header>
  );
}

export default PageHeader;
