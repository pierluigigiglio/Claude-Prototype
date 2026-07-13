import { useEffect, useRef, useState } from 'react'
import IntakeLayout from './intake/IntakeLayout.jsx'
import IntakeFooter from './intake/IntakeFooter.jsx'
import Logo from './Logo.jsx'

/* ---------- icons ---------- */
const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}
const CheckIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}><path d="m5 12 5 5 9-11" /></svg>
)
const CloseIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}><path d="M6 6l12 12M18 6 6 18" /></svg>
)

/* ---------- demo data (hardcoded for the prototype) ---------- */
const SUGGESTION = {
  value: 'X-332 Heavy Duty Generators, Slovakia site',
  sub: 'Programme X-332 · Generators / Power Equipment · Slovakia',
}
const PARSED_ROWS = [
  { label: 'Programme code', value: 'X-332', chip: { tone: 'success', text: '✓ Captured' } },
  {
    label: 'Category',
    value: 'Generators / Power Equipment',
    chip: { tone: 'fuchsia', text: 'Matched · Generators / Power Equipment · 95%' },
  },
  { label: 'Production site', value: 'Slovakia', chip: { tone: 'success', text: '✓ Captured' } },
]
const ALT_CATEGORIES = ['Industrial Engines', 'Backup Power Systems', 'Marine Generators']

/* ---------- StatusChip ---------- */
function StatusChip({ tone = 'success', children }) {
  const tones = {
    success: 'bg-success-100 text-success-700',
    fuchsia: 'bg-fuchsia-100 text-fuchsia-700',
  }
  return (
    <span
      className={
        'inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[12px] font-medium ' +
        (tones[tone] || tones.success)
      }
    >
      {children}
    </span>
  )
}

/* ---------- SuggestionDropdown ---------- */
function SuggestionDropdown({ suggestion, onSelect }) {
  return (
    <div className="absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-md">
      <button
        type="button"
        onClick={onSelect}
        className="flex w-full flex-col items-start gap-0.5 px-4 py-3 text-left transition-colors hover:bg-neutral-50"
      >
        <span className="text-[15px] text-neutral-900">{suggestion.value}</span>
        <span className="text-[12px] text-neutral-400">{suggestion.sub}</span>
      </button>
    </div>
  )
}

/* ---------- ParsedResults ---------- */
function ParsedResults({ rows, alternatives, onClear, onConfirm }) {
  return (
    <div className="animate-reveal mt-6">
      {/* header row */}
      <div className="flex items-center gap-2.5 border-t border-neutral-100 pt-6">
        <Logo size={22} />
        <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-neutral-400">
          Here's what I picked up
        </span>
      </div>

      {/* result rows */}
      <div className="mt-4 divide-y divide-neutral-100">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[180px_1fr_auto] items-center gap-4 py-4"
          >
            <span className="text-[14px] text-neutral-500">{row.label}</span>
            <span className="text-[15px] font-medium text-neutral-900">{row.value}</span>
            <StatusChip tone={row.chip.tone}>{row.chip.text}</StatusChip>
          </div>
        ))}
      </div>

      {/* alternatives */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-[13px] text-neutral-500">Not quite right? Try:</span>
        {alternatives.map((alt) => (
          <button
            key={alt}
            type="button"
            className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[12px] font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-50"
          >
            {alt}
          </button>
        ))}
      </div>

      {/* actions */}
      <IntakeFooter
        backLabel="Clear and re-type"
        backAction={onClear}
        backIcon={<CloseIcon />}
        primaryLabel="Confirm category & continue"
        primaryAction={onConfirm}
        primaryIcon={<CheckIcon />}
      />
    </div>
  )
}

/* ---------- screen ---------- */
export default function IntakeProjectName({ onNavigate = () => {} }) {
  // 'empty' | 'typing' | 'parsed'
  const [phase, setPhase] = useState('empty')
  const [value, setValue] = useState('')
  const inputRef = useRef(null)

  // Focus the input on load and whenever we reset to the empty state.
  useEffect(() => {
    if (phase === 'empty') inputRef.current?.focus()
  }, [phase])

  const handleChange = (e) => {
    const next = e.target.value
    setValue(next)
    // First character typed → show the suggestion. Emptying → back to empty.
    setPhase(next.length > 0 ? 'typing' : 'empty')
  }

  const handleSelect = () => {
    setValue(SUGGESTION.value)
    setPhase('parsed')
  }

  const handleClear = () => {
    setValue('')
    setPhase('empty')
  }

  const handleConfirm = () => {
    onNavigate('intake-supplier')
  }

  return (
    <IntakeLayout onNavigate={onNavigate}>
      {/* header */}
      <h1 className="text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
        Tell us about your negotiation and goals
      </h1>
          <p className="mt-2 text-[16px] text-neutral-700">
            What is the project <span className="font-semibold">name</span>, please?
          </p>
          <p className="mt-2 max-w-[820px] text-[14px] leading-relaxed text-neutral-700">
            Give your project a name you'll recognise. Internal codes, site references and
            programme tags are all welcome. I'll figure out the category and capture anything
            programme-specific.
          </p>

          {/* card */}
          <div className="relative z-30 mt-6 rounded-3xl bg-white/95 p-6 shadow-md backdrop-blur-sm">
            <div className="relative">
              <input
                ref={inputRef}
                value={value}
                onChange={handleChange}
                placeholder="e.g. X-332 Heavy Duty Generators, Slovakia site"
                className="h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 text-[15px] text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-400"
              />
              {phase === 'typing' && (
                <SuggestionDropdown suggestion={SUGGESTION} onSelect={handleSelect} />
              )}
            </div>

            {phase === 'parsed' && (
              <ParsedResults
                rows={PARSED_ROWS}
                alternatives={ALT_CATEGORIES}
                onClear={handleClear}
                onConfirm={handleConfirm}
              />
            )}
          </div>
    </IntakeLayout>
  )
}
