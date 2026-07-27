import { useState } from 'react'
import IntakeLayout from './intake/IntakeLayout.jsx'
import IntakeFooter from './intake/IntakeFooter.jsx'
import StrategyTabs from './intake/StrategyTabs.jsx'
import RoundCard from './intake/RoundCard.jsx'

/* ---------- rounds (hardcoded for the prototype) ---------- */
const INITIAL_ROUNDS = [
  {
    id: 'round-1',
    accent: '#facc15',
    index: '01',
    round: 'ROUND 1',
    title: 'Integrative / Win-Win',
    impact: 78,
    agreementPct: '90%',
    levers: [
      { label: 'Shared Interests', tone: 'green', fit: 'High' },
      { label: 'Trust-Building', tone: 'green', fit: 'High' },
      { label: 'Multi-Issue Pa…', tone: 'amber', fit: 'High' },
      { label: 'Risk Sharing', tone: 'amber', fit: 'High' },
    ],
  },
  {
    id: 'round-2',
    accent: '#3b82f6',
    index: '02',
    round: 'ROUND 2',
    title: 'Strategic Modelling',
    impact: 76,
    agreementPct: '85%',
    levers: [
      { label: 'Multi-Issue Pack…', tone: 'green', fit: 'High' },
      { label: 'Risk Sharing', tone: 'green', fit: 'High' },
    ],
  },
  {
    id: 'round-3',
    accent: '#8b5cf6',
    index: '03',
    round: 'ROUND 3',
    title: 'Advanced Behavioral',
    impact: 73,
    agreementPct: '82%',
    levers: [
      { label: 'Anchoring', tone: 'amber', fit: 'High' },
      { label: 'Trust-Building', tone: 'amber', fit: 'High' },
      { label: 'Shared Interests', tone: 'amber', fit: 'High' },
      { label: 'Multi-Issue Pa…', tone: 'amber', fit: 'High' },
    ],
  },
]

/* deep clone so Reset always restores pristine data */
const clone = (rounds) => rounds.map((r) => ({ ...r, levers: r.levers.map((l) => ({ ...l })) }))

/* ---------- icons ---------- */
const RefreshIcon = ({ s = 14 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
    <path d="M3 21v-5h5" />
  </svg>
)
const SwapIcon = ({ s = 14 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 3 4 7l4 4" />
    <path d="M4 7h16" />
    <path d="m16 21 4-4-4-4" />
    <path d="M20 17H4" />
  </svg>
)
const PlusIcon = ({ s = 15 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
)
const ArrowRightIcon = ({ s = 20 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14m0 0-6-6m6 6-6 6" />
  </svg>
)

/* accents for extra rounds added via "Add Approach" */
const EXTRA_ACCENTS = ['#10b981', '#ef4444', '#ec4899', '#f97316']

/* ---------- screen ---------- */
export default function GamePlanScreen({ onNavigate = () => {} }) {
  const [rounds, setRounds] = useState(() => clone(INITIAL_ROUNDS))

  // Recalculate ideal order — visual reshuffle of each round's levers.
  const recalculate = () => {
    setRounds((prev) => prev.map((r) => ({ ...r, levers: [...r.levers].reverse() })))
  }

  const reset = () => setRounds(clone(INITIAL_ROUNDS))

  const addLever = (roundId) => {
    setRounds((prev) =>
      prev.map((r) =>
        r.id === roundId
          ? { ...r, levers: [...r.levers, { label: 'New Lever', tone: 'amber', fit: 'Med' }] }
          : r,
      ),
    )
  }

  const addApproach = () => {
    setRounds((prev) => {
      const n = prev.length
      return [
        ...prev,
        {
          id: `round-${Date.now()}`,
          accent: EXTRA_ACCENTS[(n - 3 + EXTRA_ACCENTS.length) % EXTRA_ACCENTS.length],
          index: String(n + 1).padStart(2, '0'),
          round: `ROUND ${n + 1}`,
          title: 'New Approach',
          impact: 70,
          agreementPct: '80%',
          levers: [{ label: 'New Lever', tone: 'amber', fit: 'Med' }],
        },
      ]
    })
  }

  return (
    <IntakeLayout onNavigate={onNavigate} chatPlaceholder="What's my walk-away point?">
      {/* page header */}
      <h1 className="text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
        Negotiation levers
      </h1>

      {/* strategy tab row */}
      <div className="mt-4">
        <StrategyTabs active="game-plan" onNavigate={onNavigate} />
      </div>

      {/* toolbar row */}
      <div className="mt-5 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[15px] font-semibold text-neutral-900">Full Game Plan</div>
          <p className="mt-0.5 text-[13px] text-neutral-500">
            Round-by-round negotiation flow with lever sequencing.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-[13px] font-medium text-neutral-600 transition-colors hover:bg-neutral-100"
        >
          <RefreshIcon />
          Regenerate (5/5 remaining)
        </button>
      </div>

      {/* controls row */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col items-start gap-2">
          <button
            type="button"
            onClick={recalculate}
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-[13px] font-medium text-neutral-700 transition-colors hover:bg-neutral-50"
          >
            <SwapIcon />
            Recalculate ideal order
            <span className="rounded-full bg-brand-25 px-2 py-0.5 text-[11px] font-semibold text-brand-600">
              5/5
            </span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="text-[13px] font-medium text-neutral-400 transition-colors hover:text-neutral-600"
          >
            Reset to original order
          </button>
        </div>
        <button
          type="button"
          onClick={addApproach}
          className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3.5 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-neutral-800"
        >
          Add Approach
          <PlusIcon />
        </button>
      </div>

      {/* rounds row */}
      <div className="mt-5 flex items-start gap-3 overflow-x-auto pb-4">
        {rounds.map((r) => (
          <div key={r.id} className="flex items-start gap-3">
            <RoundCard
              accent={r.accent}
              index={r.index}
              round={r.round}
              title={r.title}
              impact={r.impact}
              agreementPct={r.agreementPct}
              levers={r.levers}
              onAddLever={() => addLever(r.id)}
            />
            <span className="shrink-0 self-center text-neutral-300">
              <ArrowRightIcon />
            </span>
          </div>
        ))}
      </div>

      {/* footer actions */}
      <IntakeFooter
        backLabel="Go Back"
        backAction={() => onNavigate('levers')}
        primaryLabel="Continue"
        primaryAction={() => onNavigate('essentials')}
      />
    </IntakeLayout>
  )
}
