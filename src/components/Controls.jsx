const Controls = ({
  mode,
  isPlaying,
  speed,
  onSpeedChange,
  onSimulate,
  onStepMode,
  onReset,
  onNextStep,
  onPrevStep,
  onTogglePlay,
  hasSteps,
  isAtEnd,
  isAtStart,
  compact = false,
}) => {
  return (
    <div
      className={`glass-card space-y-4 ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      <div>
        <h2 className="text-xl font-semibold text-white">Controls</h2>
        <p className="text-sm text-slate-200/70">
          Choose how you want to experience the simulation.
        </p>
      </div>

      <div className="grid gap-2">
        <button
          type="button"
          onClick={onSimulate}
          className="rounded-xl bg-cyan-500/90 px-3 py-2 text-xs font-semibold text-slate-900 transition hover:scale-[1.01] hover:bg-cyan-400"
        >
          Simulate (Auto)
        </button>
        <button
          type="button"
          onClick={onStepMode}
          className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:border-cyan-400/60 hover:text-cyan-100"
        >
          Step-by-step Mode
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={onPrevStep}
          disabled={!hasSteps || isAtStart}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:border-cyan-400/70 disabled:cursor-not-allowed disabled:opacity-40"
        >
          ◀ Prev
        </button>
        <button
          type="button"
          onClick={onTogglePlay}
          disabled={!hasSteps || isAtEnd}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:border-purple-400/70 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button
          type="button"
          onClick={onNextStep}
          disabled={!hasSteps || isAtEnd}
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:border-cyan-400/70 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next ▶
        </button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-300/80">
          <span>Speed</span>
          <span>{speed} ms</span>
        </div>
        <input
          type="range"
          min="350"
          max="1600"
          step="50"
          value={speed}
          onChange={(event) => onSpeedChange(Number(event.target.value))}
          className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-700/60 accent-cyan-400"
        />
      </div>

      <button
        type="button"
        onClick={onReset}
        className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-100 transition hover:border-rose-400/80"
      >
        Reset
      </button>

      {mode === 'step' ? (
        <p className="text-xs text-slate-300/70">
          Use Prev / Next to step through manually.
        </p>
      ) : null}
    </div>
  )
}

export default Controls
