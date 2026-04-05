const Results = ({ totals, totalSteps }) => {
  const hitPercent = totalSteps
    ? `${Math.round(totals.hitRatio * 100)}%`
    : '—'

  return (
    <div className="glass-card space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-white">Results</h2>
        <p className="text-sm text-slate-200/70">
          Summary of hits, faults, and overall efficiency.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-300/70">
            <span>Faults</span>
            <svg
              className="h-5 w-5 text-rose-300"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 3l8 6v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9l8-6z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <p className="mt-4 text-3xl font-semibold text-white">
            {totals.faults}
          </p>
          <p className="mt-1 text-xs text-slate-300/70">Page faults</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-300/70">
            <span>Hits</span>
            <svg
              className="h-5 w-5 text-emerald-300"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 13l4 4L19 7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <p className="mt-4 text-3xl font-semibold text-white">{totals.hits}</p>
          <p className="mt-1 text-xs text-slate-300/70">Cache hits</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-300/70">
            <span>Hit Ratio</span>
            <svg
              className="h-5 w-5 text-cyan-300"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 3v18M5 12h14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="mt-4 text-3xl font-semibold text-white">{hitPercent}</p>
          <p className="mt-1 text-xs text-slate-300/70">
            {totalSteps ? `${totals.hits} / ${totalSteps}` : 'No data yet'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Results
