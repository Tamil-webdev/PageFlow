const StepExplanation = ({ step, mode, currentStep, totalSteps, steps = [] }) => {
  const status = step.hit ? 'Hit' : step.fault ? 'Fault' : 'Waiting'
  const detail = step.page
    ? `Page ${step.page} ${step.hit ? 'was found' : 'caused a fault'}.`
    : 'Start a simulation to see explanations here.'

  const history = currentStep >= 0 ? steps.slice(0, currentStep + 1) : []

  return (
    <div className="glass-card space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Step Explanation</h2>
          <p className="text-sm text-slate-200/70">
            Understand why each hit or fault happened.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-200">
          {mode === 'step' ? 'Step Mode' : mode === 'auto' ? 'Auto' : 'Idle'}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] ${
              step.hit
                ? 'border border-emerald-400/40 bg-emerald-400/10 text-emerald-100'
                : step.fault
                ? 'border border-rose-400/40 bg-rose-400/10 text-rose-100'
                : 'border border-white/10 bg-white/5 text-slate-200/70'
            }`}
          >
            {status}
          </span>
          <span className="text-xs text-slate-300/70">
            {totalSteps
              ? `Step ${currentStep + 1} of ${totalSteps}`
              : 'No steps yet'}
          </span>
        </div>
        <p className="mt-4 text-lg font-semibold text-white">{detail}</p>
        <p className="mt-2 text-sm text-slate-200/70">{step.reason}</p>
      </div>

      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">
          Step History
        </p>
        <div className="max-h-48 space-y-2 overflow-auto pr-2">
          {history.length === 0 ? (
            <p className="text-sm text-slate-300/70">No steps yet.</p>
          ) : (
            history.map((item) => (
              <div
                key={`history-${item.index}`}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200/80"
              >
                <span
                  className={`mr-2 inline-flex rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] ${
                    item.hit
                      ? 'border border-emerald-400/40 bg-emerald-400/10 text-emerald-100'
                      : 'border border-rose-400/40 bg-rose-400/10 text-rose-100'
                  }`}
                >
                  {item.hit ? 'Hit' : 'Fault'}
                </span>
                Step {item.index + 1}: {item.reason}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default StepExplanation
