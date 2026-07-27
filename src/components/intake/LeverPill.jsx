/**
 * One lever row inside a RoundCard on the Game Plan screen: a grip handle,
 * a colored status dot, a (truncating) label, a solid fit chip and a chevron.
 *
 * Props:
 *  - label  string
 *  - tone   'green' | 'amber'   — drives dot + chip color
 *  - fit    string (e.g. "High")
 */
const TONES = {
  green: { dot: 'bg-success-500', chip: 'bg-success-500' },
  amber: { dot: 'bg-[#f59e0b]', chip: 'bg-[#f59e0b]' },
}

const GripIcon = ({ s = 14 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="9" cy="6" r="1.4" />
    <circle cx="15" cy="6" r="1.4" />
    <circle cx="9" cy="12" r="1.4" />
    <circle cx="15" cy="12" r="1.4" />
    <circle cx="9" cy="18" r="1.4" />
    <circle cx="15" cy="18" r="1.4" />
  </svg>
)
const ChevronDownIcon = ({ s = 14 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export default function LeverPill({ label, tone = 'green', fit = 'High' }) {
  const t = TONES[tone] || TONES.green
  return (
    <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-2.5 py-2">
      <span className="shrink-0 cursor-grab text-neutral-300" aria-label="Drag to reorder">
        <GripIcon />
      </span>
      <span className={'h-2 w-2 shrink-0 rounded-full ' + t.dot} />
      <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-neutral-700">
        {label}
      </span>
      <span className={'shrink-0 rounded-md px-2 py-0.5 text-[12px] font-semibold text-white ' + t.chip}>
        {fit}
      </span>
      <span className="shrink-0 text-neutral-400">
        <ChevronDownIcon />
      </span>
    </div>
  )
}
