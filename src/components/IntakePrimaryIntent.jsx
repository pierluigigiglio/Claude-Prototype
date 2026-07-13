import { useState } from 'react'
import IntakeLayout from './intake/IntakeLayout.jsx'
import IntakeFooter from './intake/IntakeFooter.jsx'

/* ---------- demo data (hardcoded for the prototype) ---------- */
const GOALS = [
  {
    id: 'reduce-cost',
    title: 'Reduce cost',
    lead: 'Squeeze price, expand margin, attack should-cost gaps → ',
    levers: 'benchmarking, volume re-bundling, escalator clawback.',
    tag: 'Cost-Out',
    tagTone: 'violet',
  },
  {
    id: 'secure-supply',
    title: 'Secure supply',
    lead: 'Lock in capacity, lead-time guarantees, or allocation → ',
    levers: 'minimum-volume commitments, dual-source clauses, multi-year horizon.',
    tag: 'Resilience',
  },
  {
    id: 'commercial-terms',
    title: 'Improve commercial terms',
    lead: 'Payment terms, warranty, SLA, IP, liability → ',
    levers: 'terms-trade modelling, integrative bundling.',
    tag: 'Terms',
  },
  {
    id: 're-baseline',
    title: 'Re-baseline after disruption',
    lead: 'Post-incident recovery; quality failure, missed delivery, price shock → ',
    levers: 'recovery plan, structured accountability.',
    tag: 'Recovery',
  },
  {
    id: 'partnership',
    title: 'Strategic partnership',
    lead: 'Multi-year commitment, joint roadmap, co-investment → ',
    levers: 'long-horizon framework, governance design.',
    tag: 'Partnership',
  },
  {
    id: 'exit',
    title: 'Exit or replace',
    lead: 'Planned divorce, qualifying alternates → ',
    levers: 'BATNA-anchored play, transition risk modelling.',
    tag: 'Exit',
  },
]

const IMPORTANCE = ['Critical', 'High', 'Medium', 'Low']

/* ---------- Radio ---------- */
function Radio({ selected }) {
  return selected ? (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-neutral-900">
      <span className="h-2.5 w-2.5 rounded-full bg-neutral-900" />
    </span>
  ) : (
    <span className="h-5 w-5 shrink-0 rounded-full border-2 border-neutral-300" />
  )
}

/* ---------- GoalOption ---------- */
function GoalOption({ title, lead, levers, tag, tagTone, selected, onSelect }) {
  const tagClass =
    tagTone === 'violet'
      ? 'bg-purple-100 text-purple-700'
      : 'border border-neutral-200 bg-white text-neutral-500'

  return (
    <button
      type="button"
      onClick={onSelect}
      className={
        'grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 rounded-xl border-2 px-4 py-3.5 text-left transition-colors ' +
        (selected ? 'border-brand-500 bg-white' : 'border-transparent hover:bg-neutral-50')
      }
    >
      <Radio selected={selected} />
      <div className="min-w-0">
        <div className="text-[15px] font-semibold text-neutral-900">{title}</div>
        <p className="mt-1 text-[13px] leading-relaxed text-neutral-500">
          {lead}
          <span className="font-semibold text-neutral-700">Levers:</span> {levers}
        </p>
      </div>
      <span
        className={
          'shrink-0 justify-self-end rounded-full px-3 py-1 text-[12px] font-medium ' + tagClass
        }
      >
        {tag}
      </span>
    </button>
  )
}

/* ---------- SegmentedControl ---------- */
function SegmentedControl({ options, value, onChange }) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-neutral-100 p-1">
      {options.map((opt) => {
        const active = opt === value
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={
              'rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ' +
              (active
                ? 'bg-white text-error-600 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900')
            }
          >
            {opt}
          </button>
        )
      })}
    </div>
  )
}

/* ---------- screen ---------- */
export default function IntakePrimaryIntent({ onNavigate = () => {} }) {
  const [goal, setGoal] = useState('reduce-cost')
  const [importance, setImportance] = useState('High')

  const handleBack = () => onNavigate('intake-supplier')
  const handleNext = () => onNavigate('intake-documents')

  return (
    <IntakeLayout onNavigate={onNavigate}>
      {/* header */}
      <h1 className="text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
        What is your primary goal in this negotiation?
      </h1>
      <p className="mt-2 max-w-[900px] text-[14px] leading-relaxed text-neutral-700">
        This shapes the strategic angle. A cost-reduction play uses different levers than a
        supply-security play; pick the primary goal that anchors this round.
      </p>

      {/* main card */}
      <div className="mt-6 rounded-3xl bg-white/95 p-6 shadow-md backdrop-blur-sm">
        {/* goal radio list */}
        <div className="flex flex-col gap-1">
          {GOALS.map((g) => (
            <GoalOption
              key={g.id}
              {...g}
              selected={goal === g.id}
              onSelect={() => setGoal(g.id)}
            />
          ))}
        </div>

        {/* importance row */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-100 pt-6">
          <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-neutral-400">
            How important is this primary intent?
          </span>
          <SegmentedControl options={IMPORTANCE} value={importance} onChange={setImportance} />
        </div>

        {/* footer actions */}
        <IntakeFooter
          backLabel="Go Back"
          backAction={handleBack}
          primaryLabel="Next: Add a secondary?"
          primaryAction={handleNext}
        />
      </div>
    </IntakeLayout>
  )
}
