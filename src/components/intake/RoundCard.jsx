import { useState } from 'react'
import LeverPill from './LeverPill.jsx'

/**
 * One round column on the Game Plan screen. A white card with a colored top
 * bar, a numbered badge + impact score header, the round title, a
 * "Strategy detail / More" toggle, a list of LeverPills, an agreement-target
 * footer line and a full-width "Add Lever" button.
 *
 * Props:
 *  - accent       hex color for the top bar (e.g. '#facc15')
 *  - index        two-digit string, '01'
 *  - round        'ROUND 1'
 *  - title        approach name, 'Integrative / Win-Win'
 *  - impact       number, 78
 *  - agreementPct '90%'
 *  - levers       [{ label, tone, fit }]
 *  - onAddLever   () => void
 */
const DotsIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="12" cy="5" r="1.6" />
    <circle cx="12" cy="12" r="1.6" />
    <circle cx="12" cy="19" r="1.6" />
  </svg>
)
const ChevronDownIcon = ({ s = 14, open = false }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={'transition-transform duration-200 ' + (open ? 'rotate-180' : '')}
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
)
const PlusIcon = ({ s = 15 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export default function RoundCard({
  accent = '#facc15',
  index = '01',
  round = 'ROUND 1',
  title = '',
  impact = 0,
  agreementPct = '90%',
  levers = [],
  onAddLever = () => {},
}) {
  const [moreOpen, setMoreOpen] = useState(false)

  return (
    <div className="flex w-[300px] shrink-0 flex-col overflow-hidden rounded-2xl bg-white shadow-md">
      {/* colored top bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: accent }} />

      <div className="flex flex-1 flex-col p-4">
        {/* header: grip + index badge, impact score */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="cursor-grab text-neutral-300" aria-label="Drag to reorder">
              <DotsIcon />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-[13px] font-semibold text-neutral-700">
              {index}
            </span>
          </div>
          <div className="text-right leading-none">
            <div className="text-[32px] font-semibold text-neutral-900">{impact}</div>
            <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
              Impact
            </div>
          </div>
        </div>

        {/* round + title */}
        <div className="mt-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
            {round}
          </div>
          <div className="mt-0.5 text-[15px] font-semibold text-neutral-900">{title}</div>
        </div>

        {/* strategy detail toggle */}
        <button
          type="button"
          onClick={() => setMoreOpen((v) => !v)}
          className="mt-3 flex items-center justify-between rounded-lg text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400 transition-colors hover:text-neutral-600"
        >
          <span>Strategy detail</span>
          <span className="inline-flex items-center gap-1 normal-case tracking-normal text-neutral-500">
            More
            <ChevronDownIcon open={moreOpen} />
          </span>
        </button>
        {moreOpen && (
          <p className="mt-2 rounded-xl bg-neutral-50 px-3 py-2.5 text-[12px] leading-relaxed text-neutral-500">
            Sequenced from your negotiation context — open each lever to review
            framing, triggers and fallbacks for this round.
          </p>
        )}

        {/* levers */}
        <div className="mt-3 flex flex-col gap-2">
          {levers.map((l, i) => (
            <LeverPill key={l.label + i} label={l.label} tone={l.tone} fit={l.fit} />
          ))}
        </div>

        {/* agreement footer */}
        <p className="mt-3 text-center text-[12px] leading-relaxed text-neutral-500">
          Agreement possible at{' '}
          <span className="font-semibold text-neutral-700">≥ {agreementPct}</span> target
          fulfilment
        </p>

        {/* add lever */}
        <button
          type="button"
          onClick={onAddLever}
          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-neutral-300 py-2 text-[13px] font-medium text-neutral-500 transition-colors hover:border-neutral-400 hover:bg-neutral-50 hover:text-neutral-700"
        >
          <PlusIcon />
          Add Lever
        </button>
      </div>
    </div>
  )
}
