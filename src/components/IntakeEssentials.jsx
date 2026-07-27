import { useState } from 'react'
import IntakeLayout from './intake/IntakeLayout.jsx'
import IntakeFooter from './intake/IntakeFooter.jsx'
import StrategyTabs from './intake/StrategyTabs.jsx'
import TileCard from './intake/TileCard.jsx'
import ConcessionSlider from './intake/ConcessionSlider.jsx'
import SequenceChips from './intake/SequenceChips.jsx'

/* ---------- Max Concessions slider rows ---------- */
const CONCESSIONS = [
  {
    label: 'Unit price',
    subLabel: 'List → -11%',
    result: '-12%',
    nodes: [
      { label: 'Now', pos: 8, type: 'handle' },
      { label: 'Target', pos: 68, type: 'point' },
      { label: 'Max', pos: 82, type: 'handle' },
    ],
  },
  {
    label: 'Payment terms',
    subLabel: 'net-30 → net-60',
    result: 'net-60',
    nodes: [
      { label: 'Now', pos: 8, type: 'handle' },
      { label: 'Max', pos: 96, type: 'handle' },
    ],
  },
  {
    label: 'Volume rebate',
    subLabel: '0% → 3%',
    result: '4%',
    nodes: [
      { label: 'Now', pos: 8, type: 'handle' },
      { label: 'Target', pos: 62, type: 'point' },
      { label: 'Max', pos: 76, type: 'handle' },
    ],
  },
  {
    label: 'Service bundle',
    subLabel: 'Unbundled → 12-mo SLA',
    result: '18-mo SLA',
    nodes: [
      { label: 'Now', pos: 8, type: 'handle' },
      { label: 'Target', pos: 62, type: 'point' },
      { label: 'Max', pos: 76, type: 'handle' },
    ],
  },
]

const SEQUENCE = [
  { label: 'Volume' },
  { label: 'Payment' },
  { label: 'Warranty' },
  { label: 'Price', active: true },
]

const RED_LINES = ['Price > $11,500', 'Warranty < 18mo', 'No penalty clause', 'Terms > Net 45']

/* ---------- icons ---------- */
const SearchIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
)
const ArrowRightIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14m0 0-6-6m6 6-6 6" />
  </svg>
)
const ChevronDownIcon = ({ s = 15 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
)
const QuoteIcon = ({ s = 20 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7.5 6C5.6 6 4 7.6 4 9.5S5.6 13 7.5 13c.2 0 .3 0 .5-.1-.3 1.5-1.6 2.6-3 2.9v2c3.1-.4 5.5-3 5.5-6.3V9.5C10.5 7.6 9.4 6 7.5 6zm9 0C14.6 6 13 7.6 13 9.5s1.6 3.5 3.5 3.5c.2 0 .3 0 .5-.1-.3 1.5-1.6 2.6-3 2.9v2c3.1-.4 5.5-3 5.5-6.3V9.5C19.5 7.6 18.4 6 16.5 6z" />
  </svg>
)

/* ---------- screen ---------- */
export default function EssentialsScreen({ onNavigate = () => {} }) {
  // favorites keyed by tile id; "opening" starts favorited to seed "Favorited first"
  const [favorites, setFavorites] = useState(() => new Set(['opening']))
  const toggleFav = (id) =>
    setFavorites((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  const isFav = (id) => favorites.has(id)

  return (
    <IntakeLayout onNavigate={onNavigate} chatPlaceholder="Summarize my BATNA">
      {/* page header */}
      <h1 className="text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
        Negotiation levers
      </h1>

      {/* strategy tab row */}
      <div className="mt-4">
        <StrategyTabs active="game-plan" onNavigate={onNavigate} />
      </div>

      {/* controls row */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        {/* search */}
        <div className="flex min-w-[260px] flex-1 items-center gap-2 rounded-xl border border-neutral-200 bg-white/90 px-3 py-2 backdrop-blur-sm sm:max-w-md">
          <span className="text-neutral-400">
            <SearchIcon />
          </span>
          <input
            type="text"
            placeholder="Search tiles…"
            className="min-w-0 flex-1 bg-transparent text-[14px] text-neutral-700 placeholder:text-neutral-400 focus:outline-none"
          />
          <button
            type="button"
            aria-label="Search"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
          >
            <ArrowRightIcon />
          </button>
        </div>
        {/* sort */}
        <div className="flex items-center gap-2">
          <span className="text-[13px] text-neutral-500">Sort</span>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white/90 px-3 py-2 text-[13px] font-medium text-neutral-700 backdrop-blur-sm transition-colors hover:bg-neutral-50"
          >
            Favorited first
            <ChevronDownIcon />
          </button>
        </div>
      </div>

      {/* tile board */}
      <div className="mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
        {/* TILE 1 — Max Concessions (large) */}
        <TileCard
          title="Max Concessions"
          favorite={isFav('max')}
          onToggleFav={() => toggleFav('max')}
          footer="Per-lever ranges from your opening position to your target landing. Your page hero; read this first."
          className="lg:col-span-2"
        >
          <div className="flex flex-col gap-5">
            {CONCESSIONS.map((c) => (
              <ConcessionSlider
                key={c.label}
                label={c.label}
                subLabel={c.subLabel}
                result={c.result}
                nodes={c.nodes}
              />
            ))}
          </div>
        </TileCard>

        {/* TILE 2 — Opening Position (narrow) */}
        <TileCard
          title="Opening Position"
          favorite={isFav('opening')}
          onToggleFav={() => toggleFav('opening')}
          footer="Anchor ask, first-round bundle, and the counter-fallback. Sets the room."
          className="lg:col-span-1"
        >
          <div className="rounded-xl bg-neutral-50 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
              Anchor ask
            </div>
            <div className="mt-1 text-[32px] font-semibold leading-none text-neutral-900">
              $10,800
            </div>
            <div className="mt-1 text-[13px] font-medium text-brand-600">per unit (-13.3%)</div>
            <div className="my-4 h-px bg-neutral-200" />
            <p className="text-[13px] leading-relaxed text-neutral-600">
              If they counter at <span className="font-semibold text-neutral-900">$11,500</span>,
              hold at <span className="font-semibold text-neutral-900">$11,200</span>
            </p>
          </div>
        </TileCard>

        {/* TILE 3 — Concession Strategy Map */}
        <TileCard
          title="Concession Strategy Map"
          favorite={isFav('sequence')}
          onToggleFav={() => toggleFav('sequence')}
          footer="The sequence. Which levers move first, paced across the rounds."
          className="lg:col-span-1"
        >
          <div className="rounded-xl border border-neutral-100 bg-neutral-50/60 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
              Sequence
            </div>
            <div className="mt-3">
              <SequenceChips items={SEQUENCE} />
            </div>
            <p className="mt-4 text-[13px] text-neutral-600">4 moves, paced across 3 rounds.</p>
          </div>
        </TileCard>

        {/* TILE 4 — Red Lines */}
        <TileCard
          title="Red Lines"
          favorite={isFav('redlines')}
          onToggleFav={() => toggleFav('redlines')}
          footer="Walk-away thresholds. If any of these slips, you pause and escalate."
          className="lg:col-span-1"
        >
          <div className="rounded-xl bg-[#fef2f2] p-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#dc2626]">
              Walk away if…
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {RED_LINES.map((r) => (
                <span
                  key={r}
                  className="rounded-md bg-[#dc2626] px-2.5 py-1 text-[12px] font-medium text-white"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>
        </TileCard>

        {/* TILE 5 — Talking Points */}
        <TileCard
          title="Talking Points"
          favorite={isFav('talking')}
          onToggleFav={() => toggleFav('talking')}
          footer="The lines to lead with, the framing, and the rebuttals waiting in the wings."
          className="lg:col-span-1"
        >
          <div className="flex gap-2">
            <span className="mt-0.5 shrink-0 text-neutral-300">
              <QuoteIcon />
            </span>
            <div>
              <p className="text-[14px] italic leading-relaxed text-neutral-700">
                “We're here to lock in 36 months of volume; that commitment has a number.”
              </p>
              <p className="mt-2 text-[12px] text-neutral-400">Opening line · Round 1</p>
            </div>
          </div>
        </TileCard>

        {/* TILE 6 — Closing Arguments (full width, collapsed) */}
        <TileCard
          title="Closing Arguments"
          favorite={isFav('closing')}
          onToggleFav={() => toggleFav('closing')}
          className="lg:col-span-3"
        />
      </div>

      {/* footer actions */}
      <IntakeFooter
        backLabel="Go Back"
        backAction={() => onNavigate('game-plan')}
        primaryLabel="Finish"
        primaryAction={() => onNavigate('projects')}
      />
    </IntakeLayout>
  )
}
