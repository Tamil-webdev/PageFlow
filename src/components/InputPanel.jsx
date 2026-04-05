const InputPanel = ({
  referenceInput,
  onReferenceChange,
  frameSize,
  onFrameSizeChange,
  error,
  isOpen,
  onToggle,
}) => {
  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={onToggle}
        className="glass-card flex items-center gap-4 px-4 py-3 text-left text-sm font-semibold text-white transition hover:border-cyan-400/60"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
          <svg
            className="h-5 w-5 text-cyan-200"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 5h16M4 12h10M4 19h7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/80">
            Inputs
          </p>
          <p className="text-xs text-slate-300/70">
            Click to open settings
          </p>
        </div>
      </button>
    )
  }

  return (
    <div className="glass-card space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Inputs</h2>
          <p className="text-sm text-slate-200/70">
            Enter your reference string and select how many memory frames are
            available.
          </p>
        </div>
        <button
          type="button"
          onClick={onToggle}
          className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-200 transition hover:border-cyan-400/60"
        >
          Close
        </button>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium text-slate-200">
          Reference String
        </span>
        <input
          type="text"
          value={referenceInput}
          onChange={(event) => onReferenceChange(event.target.value)}
          placeholder="e.g. 7, 0, 1, 2, 0, 3, 0, 4"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/40"
        />
      </label>

      <label className="block space-y-2">
        <span className="text-sm font-medium text-slate-200">Frame Size</span>
        <div className="flex items-center gap-4">
          <input
            type="number"
            min="1"
            max="10"
            value={frameSize}
            onChange={(event) => onFrameSizeChange(event.target.value)}
            className="w-32 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none transition focus:border-purple-400/70 focus:ring-2 focus:ring-purple-400/40"
          />
          <span className="text-xs text-slate-300/80">
            Max 10 frames for clarity
          </span>
        </div>
      </label>

      {error ? (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
          {error}
        </div>
      ) : null}
    </div>
  )
}

export default InputPanel
