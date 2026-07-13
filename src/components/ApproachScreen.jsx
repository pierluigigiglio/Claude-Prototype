import { useState } from 'react'
import IntakeLayout from './intake/IntakeLayout.jsx'
import IntakeFooter from './intake/IntakeFooter.jsx'
import StrategyTabs from './intake/StrategyTabs.jsx'
import ApproachCard from './intake/ApproachCard.jsx'

/* ---------- approach data (hardcoded for the prototype) ---------- */
const APPROACHES = [
  {
    id: 'integrative',
    fitPercent: 92,
    accentColor: 'green',
    category: 'RELATIONSHIP BUILDING',
    title: 'Integrative / Win-Win',
    description:
      'Package concessions with forecast visibility, planning stability, and service improvements.',
    quote: 'Grow the pie; trade across interests, not positions.',
    bullets: [
      'Offer cleaner demand visibility in exchange for pricing relief',
      'Bundle delivery, warranty, and payment terms into one package',
      'Preserve relationship equity with a multi-issue structure',
    ],
    defaultSelected: true,
  },
  {
    id: 'should-cost',
    fitPercent: 81,
    accentColor: 'orange',
    category: 'DATA DRIVEN',
    title: 'Should-Cost-Based',
    description:
      'Challenge price structure with cost teardown, margin logic, and a clean savings target.',
    quote: 'Decompose the cost, challenge the margin.',
    bullets: [
      'Present raw-material and freight cost decomposition',
      'Separate inflation carry-over from justified cost drivers',
      'Tie any premium to measurable service improvements',
    ],
    defaultSelected: true,
  },
  {
    id: 'strategic-modelling',
    fitPercent: 74,
    accentColor: 'blue',
    category: 'QUANTITATIVE',
    title: 'Strategic Modelling',
    description:
      'Model downside scenarios and volume outcomes to stress-test supplier offers.',
    quote: 'Model the deal before you make it.',
    bullets: [
      'Run demand scenarios',
      'Model cost-to-serve under different lot sizes',
      'Quantify risk-adjusted deal value',
    ],
    defaultSelected: true,
  },
  {
    id: 'traditional',
    fitPercent: 64,
    accentColor: 'green',
    category: 'HIGH LEVERAGE',
    title: 'Traditional / Haggling',
    description:
      'Anchor with aggressive opening position and use market oversupply signals to press for immediate concessions.',
    quote: 'Anchor, counter, claim your share.',
    bullets: [
      'Open below current rate card to reset the negotiation range',
      'Use alternate quotes and material deflation as hard leverage',
    ],
    defaultSelected: false,
  },
  {
    id: 'batna-zopa',
    fitPercent: 58,
    accentColor: 'orange',
    category: 'STRATEGIC',
    title: 'BATNA & ZOPA',
    description:
      'Clarify walk-away conditions and negotiate from an evidence-backed reservation point.',
    quote: 'Know your floor, expose the overlap.',
    bullets: [
      'Define acceptable premium versus qualified alternates',
      'Map issues where there is still positive overlap',
    ],
    defaultSelected: false,
  },
  {
    id: 'behavioral',
    fitPercent: 52,
    accentColor: 'blue',
    category: 'PSYCHOLOGICAL',
    title: 'Advanced Behavioral',
    description:
      'Use framing and sequencing to reinforce urgency around concession timing.',
    quote: 'Frame the room before you split the bill.',
    bullets: [
      'Frame asks around fairness and market normalization',
      'Control concession cadence',
    ],
    defaultSelected: false,
  },
]

const MAX_SELECTED = 3

/* ---------- icons ---------- */
const RefreshIcon = ({ s = 14 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
    <path d="M3 21v-5h5" />
  </svg>
)

/* ---------- screen ---------- */
export default function ApproachScreen({ onNavigate = () => {} }) {
  const [selected, setSelected] = useState(
    () => new Set(APPROACHES.filter((a) => a.defaultSelected).map((a) => a.id)),
  )
  const [expanded, setExpanded] = useState(() => new Set())
  const [shake, setShake] = useState(false)

  const toggleSelect = (id) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
        return next
      }
      if (next.size >= MAX_SELECTED) {
        // Cap reached — ignore the pick and shake the counter.
        setShake(false)
        // re-arm on the next frame so the animation retriggers each time
        requestAnimationFrame(() => setShake(true))
        return prev
      }
      next.add(id)
      return next
    })
  }

  const toggleWhy = (id) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <IntakeLayout onNavigate={onNavigate} chatPlaceholder="Compare the top two approaches">
      {/* page header */}
      <h1 className="text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
        Recommended negotiation approaches
      </h1>

      {/* strategy tab row */}
      <div className="mt-4">
        <StrategyTabs active="approach" onNavigate={onNavigate} />
      </div>

      {/* toolbar row */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-[15px] font-semibold text-neutral-900">Approach Recommendation</span>
          <div className="inline-flex items-center rounded-lg bg-neutral-100 p-0.5 text-[13px] font-medium">
            <span className="rounded-md bg-white px-3 py-1.5 text-neutral-900 shadow-sm">Deck</span>
            <span className="px-3 py-1.5 text-neutral-500">Visual Analysis</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={
              'rounded-full bg-[#ffeff0] px-3 py-1 text-[12px] font-medium text-[#cc2932] ' +
              (shake ? 'animate-shake' : '')
            }
            onAnimationEnd={() => setShake(false)}
          >
            {selected.size}/{MAX_SELECTED} strategies selected
          </span>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-[13px] font-medium text-neutral-600 transition-colors hover:bg-neutral-100"
          >
            <RefreshIcon />
            Regenerate (5/5 remaining)
          </button>
        </div>
      </div>

      {/* 3×2 grid of approach cards */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {APPROACHES.map((a) => (
          <ApproachCard
            key={a.id}
            fitPercent={a.fitPercent}
            accentColor={a.accentColor}
            category={a.category}
            title={a.title}
            description={a.description}
            quote={a.quote}
            bullets={a.bullets}
            selected={selected.has(a.id)}
            onToggle={() => toggleSelect(a.id)}
            expanded={expanded.has(a.id)}
            onToggleWhy={() => toggleWhy(a.id)}
          />
        ))}
      </div>

      {/* footer actions */}
      <IntakeFooter
        backLabel="Go Back"
        backAction={() => onNavigate('market')}
        primaryLabel="Continue"
        primaryAction={() => onNavigate('levers')}
      />
    </IntakeLayout>
  )
}
