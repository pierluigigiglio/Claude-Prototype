import { useEffect, useRef, useState } from 'react'
import IntakeLayout from './intake/IntakeLayout.jsx'
import IntakeFooter from './intake/IntakeFooter.jsx'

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
const BellIcon = ({ s = 13 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <path d="M6 9a6 6 0 0 1 12 0c0 4 1.5 5 2 6H4c.5-1 2-2 2-6Z" />
    <path d="M10 20a2 2 0 0 0 4 0" />
  </svg>
)

/* ---------- demo data (hardcoded for the prototype) ---------- */
const QUERY = 'PowerForge'
const ENTITIES = [
  {
    id: 'inc',
    name: 'PowerForge Industries Inc.',
    country: 'US',
    rows: [
      { label: 'Role', value: 'Tier-1 OEM (parent)' },
      { label: 'Site', value: 'Milwaukee, WI' },
      { label: 'Spend (12mo)', value: '$9.4M' },
      { label: 'Active negos', value: '2 programmes' },
    ],
    bottomBadge: 'Incumbent · 2 programmes',
  },
  {
    id: 'sk',
    name: 'PowerForge Slovakia s.r.o.',
    country: 'SK',
    badge: 'Suggested · SK match',
    rows: [
      { label: 'Role', value: 'Local manufacturing entity' },
      { label: 'Site', value: 'Košice, SK' },
      { label: 'Spend (12mo)', value: '$2.7M' },
      { label: 'Active negos', value: '1 (Sourcing)' },
    ],
    footnote:
      'Manufacturing presence in Slovakia; likely the operating counterparty for site-local generator programmes.',
  },
  {
    id: 'div',
    name: 'PowerForge Heavy Power Division',
    country: 'US',
    rows: [
      { label: 'Role', value: 'Division' },
      { label: 'Site', value: 'Houston, TX' },
      { label: 'Spend (12mo)', value: '$0 (no contract)' },
      { label: 'Active negos', value: '–' },
    ],
    footnote:
      'Heavy-duty generator business unit. Use if contracting directly with the gen-set division.',
  },
]

/* ---------- EntityCard ---------- */
function EntityCard({ name, country, badge, rows, bottomBadge, footnote, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={
        'flex flex-col rounded-2xl border-2 bg-white p-4 text-left transition-colors ' +
        (selected
          ? 'border-brand-500'
          : 'border-neutral-200 hover:border-neutral-300')
      }
    >
      {/* title + country chip */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[15px] font-semibold text-neutral-900">{name}</h3>
        <span className="shrink-0 rounded-md bg-neutral-100 px-1.5 py-0.5 text-[11px] font-semibold text-neutral-500">
          {country}
        </span>
      </div>

      {/* suggested badge (under title) */}
      {badge && (
        <span className="mt-2 inline-flex w-fit items-center rounded-full bg-warning-100 px-2.5 py-1 text-[12px] font-medium text-warning-700">
          {badge}
        </span>
      )}

      {/* label / value rows */}
      <div className="mt-3 grid grid-cols-[92px_1fr] gap-y-2 text-[13px]">
        {rows.map((r) => (
          <div key={r.label} className="contents">
            <span className="text-neutral-500">{r.label}</span>
            <span className="text-neutral-900">{r.value}</span>
          </div>
        ))}
      </div>

      {/* bottom section pinned to card foot */}
      <div className="mt-auto pt-3">
        {bottomBadge && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-100 px-2.5 py-1 text-[12px] font-medium text-warning-700">
            <BellIcon />
            {bottomBadge}
          </span>
        )}
        {footnote && <p className="text-[12px] leading-relaxed text-neutral-400">{footnote}</p>}
      </div>
    </button>
  )
}

/* ---------- screen ---------- */
export default function SupplierSearch({ onNavigate = () => {} }) {
  // 'empty' | 'results'
  const [phase, setPhase] = useState('empty')
  const [value, setValue] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (phase === 'empty') inputRef.current?.focus()
  }, [phase])

  const handleChange = (e) => {
    const next = e.target.value
    if (next.length > 0 && phase === 'empty') {
      // First keystroke → snap to the demo query and reveal results.
      setValue(QUERY)
      setPhase('results')
    } else if (next.length === 0) {
      handleClear()
    } else {
      setValue(next)
    }
  }

  const handleClear = () => {
    setValue('')
    setSelectedId(null)
    setPhase('empty')
  }

  const handleContinue = () => {
    if (!selectedId) return
    onNavigate('intake-intent')
  }

  return (
    <IntakeLayout onNavigate={onNavigate}>
      {/* header */}
      <h1 className="text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
        Who is the supplier?
      </h1>
      <p className="mt-2 max-w-[880px] text-[14px] leading-relaxed text-neutral-700">
        Start typing the supplier's name. I'll match against your master vendor list and pre-fill
        what we already know about them. Pick the right legal entity below.
      </p>

      {/* card */}
      <div className="relative z-30 mt-6 rounded-3xl bg-white/95 p-4 shadow-md backdrop-blur-sm md:p-6">
            <input
              ref={inputRef}
              value={value}
              onChange={handleChange}
              placeholder="e.g. PowerForge"
              className="h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 text-[15px] text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-400"
            />

            {phase === 'results' && (
              <div className="animate-reveal mt-6">
                {/* meta line */}
                <div className="border-t border-neutral-100 pt-6">
                  <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-neutral-400">
                    3 entities found · refined by your SK site:
                  </span>
                </div>

                {/* entity cards — 3 (desktop) → 2 (tablet) → 1 (mobile) */}
                <div className="mt-4 grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {ENTITIES.map((entity) => (
                    <EntityCard
                      key={entity.id}
                      {...entity}
                      selected={selectedId === entity.id}
                      onSelect={() => setSelectedId(entity.id)}
                    />
                  ))}
                </div>

                {/* actions */}
                <IntakeFooter
                  backLabel="Clear search"
                  backAction={handleClear}
                  backIcon={<CloseIcon />}
                  primaryLabel="Select a Supplier"
                  primaryAction={handleContinue}
                  primaryDisabled={!selectedId}
                  primaryIcon={<CheckIcon />}
                />
          </div>
        )}
      </div>
    </IntakeLayout>
  )
}
