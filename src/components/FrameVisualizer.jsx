const FrameVisualizer = ({
  frames,
  currentPage,
  hit,
  fault,
  changedIndex,
  resetPulse,
  stepIndex,
  totalSteps,
}) => {
  return (
    <div className="glass-card">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Memory Frames</h2>
          <p className="text-sm text-slate-200/70">
            Each box represents a frame in memory.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-200">
          Step {stepIndex + 1 || 0} / {totalSteps || 0}
        </div>
      </div>

      <div
        className={`mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${
          resetPulse ? 'animate-reset' : ''
        }`}
      >
        {frames.map((frame, index) => {
          const isChanged = index === changedIndex
          const glow =
            isChanged && hit
              ? 'shadow-[0_0_25px_rgba(34,197,94,0.8)] border-emerald-400'
              : isChanged && fault
              ? 'shadow-[0_0_30px_rgba(248,113,113,0.8)] border-rose-400'
              : 'border-white/10'

          return (
            <div
              key={`frame-${index}`}
              className={`relative flex h-28 items-center justify-center rounded-2xl border bg-white/5 text-2xl font-semibold text-white transition ${
                isChanged ? 'animate-pop' : ''
              } ${glow}`}
            >
              <span className="absolute left-3 top-3 text-xs uppercase tracking-[0.3em] text-slate-300/70">
                F{index + 1}
              </span>
              <span className="font-mono">{frame ?? '—'}</span>
            </div>
          )
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">
          Current Page
        </p>
        <div className="mt-2 text-3xl font-semibold text-white">
          {currentPage ?? '—'}
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300/80">
          <span className="flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Hit
          </span>
          <span className="flex items-center gap-2 rounded-full border border-rose-400/40 bg-rose-400/10 px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            Fault
          </span>
        </div>
      </div>
    </div>
  )
}

export default FrameVisualizer
