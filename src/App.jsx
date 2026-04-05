import { useEffect, useMemo, useRef, useState } from 'react'
import Controls from './components/Controls.jsx'
import FrameVisualizer from './components/FrameVisualizer.jsx'
import InputPanel from './components/InputPanel.jsx'
import Results from './components/Results.jsx'
import StepExplanation from './components/StepExplanation.jsx'

const DEFAULT_REFERENCE = '7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2'

const parseReferenceInput = (value) => {
  const cleaned = value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

  if (cleaned.length === 0) {
    return { error: 'Enter at least one page number.', references: [] }
  }

  const references = cleaned.map((item) => {
    const numeric = Number(item)
    return Number.isNaN(numeric) ? item : String(numeric)
  })

  return { references }
}

const buildSteps = (references, frameSize) => {
  const frames = Array.from({ length: frameSize }, () => null)
  const recent = []
  const steps = []

  references.forEach((page, index) => {
    const hitIndex = frames.findIndex((slot) => slot === page)
    const isHit = hitIndex !== -1

    let replacedPage = null
    let changedIndex = hitIndex
    let reason = ''

    if (isHit) {
      const recentIndex = recent.indexOf(page)
      if (recentIndex !== -1) {
        recent.splice(recentIndex, 1)
      }
      recent.push(page)
      reason = `Page ${page} was already in memory.`
    } else {
      const emptyIndex = frames.findIndex((slot) => slot === null)
      if (emptyIndex !== -1) {
        frames[emptyIndex] = page
        changedIndex = emptyIndex
        reason = `Empty frame found, inserted page ${page}.`
      } else {
        const lruPage = recent.shift()
        const lruIndex = frames.findIndex((slot) => slot === lruPage)
        replacedPage = lruPage
        frames[lruIndex] = page
        changedIndex = lruIndex
        reason = `Replaced least recently used page ${lruPage} with ${page}.`
      }
      recent.push(page)
    }

    steps.push({
      index,
      page,
      frames: [...frames],
      hit: isHit,
      fault: !isHit,
      changedIndex,
      replacedPage,
      reason,
    })
  })

  return steps
}

const clampFrameSize = (value) => {
  if (!value) return ''
  const numeric = Number(value)
  if (Number.isNaN(numeric)) return ''
  return Math.min(Math.max(Math.floor(numeric), 1), 10)
}

function App() {
  const [referenceInput, setReferenceInput] = useState(DEFAULT_REFERENCE)
  const [frameSize, setFrameSize] = useState(3)
  const [steps, setSteps] = useState([])
  const [currentStep, setCurrentStep] = useState(-1)
  const [mode, setMode] = useState('idle')
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(850)
  const [error, setError] = useState('')
  const [resetPulse, setResetPulse] = useState(false)
  const [showInputs, setShowInputs] = useState(false)

  const timerRef = useRef(null)

  const totals = useMemo(() => {
    if (steps.length === 0) {
      return { hits: 0, faults: 0, hitRatio: 0 }
    }
    const hits = steps.filter((step) => step.hit).length
    const faults = steps.length - hits
    const hitRatio = hits / steps.length
    return { hits, faults, hitRatio }
  }, [steps])

  const currentData = useMemo(() => {
    if (currentStep < 0 || currentStep >= steps.length) {
      return {
        index: -1,
        page: null,
        frames: Array.from({ length: frameSize }, () => null),
        hit: false,
        fault: false,
        changedIndex: -1,
        replacedPage: null,
        reason: 'Start the simulation to see how LRU works.',
      }
    }
    return steps[currentStep]
  }, [currentStep, frameSize, steps])

  useEffect(() => {
    if (!isPlaying || steps.length === 0) {
      return undefined
    }

    timerRef.current = setInterval(() => {
      setCurrentStep((prev) => {
        const next = prev + 1
        if (next >= steps.length) {
          setIsPlaying(false)
          return prev
        }
        return next
      })
    }, speed)

    return () => clearInterval(timerRef.current)
  }, [isPlaying, speed, steps.length])

  useEffect(() => {
    if (currentStep >= steps.length - 1 && steps.length > 0) {
      setIsPlaying(false)
    }
  }, [currentStep, steps.length])

  const startSimulation = (nextMode) => {
    const parsed = parseReferenceInput(referenceInput)
    if (parsed.error) {
      setError(parsed.error)
      setShowInputs(true)
      return
    }
    if (!frameSize || Number(frameSize) <= 0) {
      setError('Frame size must be at least 1.')
      setShowInputs(true)
      return
    }

    setError('')
    const generated = buildSteps(parsed.references, Number(frameSize))
    setSteps(generated)
    setCurrentStep(nextMode === 'auto' ? 0 : -1)
    setMode(nextMode)
    setIsPlaying(nextMode === 'auto')
  }

  const handleNextStep = () => {
    if (steps.length === 0) return
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))
  }

  const handlePrevStep = () => {
    if (steps.length === 0) return
    setCurrentStep((prev) => Math.max(prev - 1, 0))
  }

  const handleReset = () => {
    setSteps([])
    setCurrentStep(-1)
    setMode('idle')
    setIsPlaying(false)
    setError('')
    setResetPulse(true)
    setTimeout(() => setResetPulse(false), 450)
  }

  const handleFrameSizeChange = (value) => {
    const clamped = clampFrameSize(value)
    setFrameSize(clamped)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),transparent_55%),radial-gradient(circle_at_bottom,_rgba(168,85,247,0.35),transparent_60%)]" />
        <div className="absolute inset-0 opacity-40 bg-[linear-gradient(115deg,rgba(15,23,42,0.4),rgba(30,41,59,0.8))]" />
        <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-8">
          <header className="flex flex-col gap-3 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">
              PageFlow
            </p>
            <h1 className="text-3xl font-semibold sm:text-4xl md:text-5xl">
              Paging Simulator
            </h1>
            <h2 className="text-lg font-medium text-slate-200/90 sm:text-xl">
              LRU Page Replacement Algorithm
            </h2>
            <p className="mx-auto max-w-2xl text-base text-slate-200/80 sm:text-lg">
              PageFlow is a paging simulator that demonstrates the LRU page
              replacement algorithm used in virtual memory. Watch page faults,
              hits, and frame updates as the simulator steps through each page
              reference.
            </p>
            <p className="mx-auto max-w-2xl text-sm text-slate-300/80 sm:text-base">
              This LRU simulator helps students learn OS concepts like paging,
              page replacement policies, and how memory is managed under
              pressure.
            </p>
          </header>

          <section className="grid gap-6 xl:grid-cols-[1.1fr_1.4fr_1fr]">
            <div className="flex flex-col gap-4">
              <InputPanel
                referenceInput={referenceInput}
                onReferenceChange={setReferenceInput}
                frameSize={frameSize}
                onFrameSizeChange={handleFrameSizeChange}
                error={error}
                isOpen={showInputs}
                onToggle={() => setShowInputs((prev) => !prev)}
              />
              <Controls
                mode={mode}
                isPlaying={isPlaying}
                speed={speed}
                onSpeedChange={setSpeed}
                onSimulate={() => startSimulation('auto')}
                onStepMode={() => startSimulation('step')}
                onReset={handleReset}
                onNextStep={handleNextStep}
                onPrevStep={handlePrevStep}
                onTogglePlay={() => setIsPlaying((prev) => !prev)}
                hasSteps={steps.length > 0}
                isAtEnd={currentStep >= steps.length - 1 && steps.length > 0}
                isAtStart={currentStep <= 0}
                compact
              />
            </div>
            <FrameVisualizer
              frames={currentData.frames}
              currentPage={currentData.page}
              hit={currentData.hit}
              fault={currentData.fault}
              changedIndex={currentData.changedIndex}
              resetPulse={resetPulse}
              stepIndex={currentData.index}
              totalSteps={steps.length}
            />
            <StepExplanation
              step={currentData}
              mode={mode}
              currentStep={currentStep}
              totalSteps={steps.length}
              steps={steps}
            />
          </section>

          <section>
            <Results totals={totals} totalSteps={steps.length} />
          </section>

          <footer className="mt-4 flex items-center justify-center gap-2 border-t border-slate-800/60 pt-6 text-sm text-slate-300">
            <span>Built by:</span>
            <a
              className="inline-flex items-center gap-2 font-medium text-cyan-200 transition hover:text-cyan-100"
              href="https://github.com/Tamil-webdev"
              target="_blank"
              rel="noreferrer"
            >
              <span>Tamil-webdev</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-current"
              >
                <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.48 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.39-3.37-1.39-.46-1.2-1.12-1.52-1.12-1.52-.91-.64.07-.63.07-.63 1.01.07 1.54 1.08 1.54 1.08.9 1.57 2.36 1.12 2.94.86.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05.8-.23 1.66-.34 2.51-.35.85.01 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.8-4.58 5.06.36.32.69.95.69 1.92 0 1.38-.01 2.5-.01 2.84 0 .27.18.59.69.48A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
              </svg>
              <span className="sr-only">GitHub</span>
            </a>
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App
