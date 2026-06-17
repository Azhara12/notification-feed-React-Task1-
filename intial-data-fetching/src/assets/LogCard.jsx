function LogCard({ log }) {
  const badgeClass =
    log.type === "success"
      ? "bg-emerald-100 text-emerald-900"
      : "bg-rose-100 text-rose-900";
  const stripeClass =
    log.type === "success"
      ? "from-emerald-400 to-teal-500"
      : "from-rose-400 to-orange-500";

  return (
    <article className="relative overflow-hidden rounded-[2rem] border border-slate-700 bg-slate-950 p-6 shadow-2xl shadow-slate-950/40 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div
        className={`absolute inset-y-0 left-0 w-2 bg-gradient-to-b ${stripeClass}`}
      />
      <div className="relative flex flex-col gap-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Log source
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-100">
              {log.source}
            </p>
          </div>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClass}`}
          >
            {log.type}
          </span>
        </header>

        <div className="rounded-[1.5rem] bg-slate-900 p-5 shadow-sm shadow-slate-950/30">
          <h3 className="text-xl font-semibold text-white">{log.message}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-400">
            This log entry is stored in a colorful card container with a visible
            accent bar for quick scanning.
          </p>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
          <span className="rounded-full bg-slate-900 px-3 py-1 text-slate-200 shadow-sm shadow-slate-950/20">
            ID {log.id}
          </span>
          <span className="rounded-full bg-slate-900 px-3 py-1 text-slate-200 shadow-sm shadow-slate-950/20">
            {log.timestamp}
          </span>
        </footer>
      </div>
    </article>
  );
}

export default LogCard;
