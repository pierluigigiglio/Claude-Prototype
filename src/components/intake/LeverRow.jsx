/**
 * One row in the "Selected levers" list on the Negotiation Levers screen.
 *
 * Layout: rounded-square icon → bold title + gray description → right-aligned
 * fit chip + 3-dot fit meter + remove (✕) + expand (⤢) controls. The expand
 * control toggles a small detail area under the row.
 *
 * Props:
 *  - icon        'handshake' | 'box' | 'shield'
 *  - title       string
 *  - description string (single line, truncates)
 *  - fit         'strong' | 'moderate'   — drives chip + dot color
 *  - fitDots     number (0–3)            — filled dots in the meter
 *  - expanded    boolean
 *  - onToggleExpand () => void
 *  - onRemove    () => void
 */

/* ---------- icons ---------- */
const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const HandshakeIcon = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7 -.9l.5.3a2 2 0 0 0 1.4.2L21 4" />
    <path d="m21 3 1 11h-2" />
    <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
    <path d="M3 4h8" />
  </svg>
)
const BoxIcon = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <path d="M11 21.7a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7z" />
    <path d="M3.3 7 12 12l8.7-5" />
    <path d="M12 22V12" />
  </svg>
)
const ShieldIcon = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <path d="M12 3 4.5 6v5.5c0 4.2 3.2 6.9 7.5 8.5 4.3-1.6 7.5-4.3 7.5-8.5V6z" />
  </svg>
)
const CloseIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)
const ExpandIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <path d="M8 3H3v5M21 8V3h-5M16 21h5v-5M3 16v5h5" />
  </svg>
)

const ICONS = { handshake: HandshakeIcon, box: BoxIcon, shield: ShieldIcon }

const FITS = {
  strong: { chip: 'bg-success-100 text-success-700', label: 'Strong Fit', dot: 'bg-success-500' },
  moderate: { chip: 'bg-[#fef3c7] text-[#b45309]', label: 'Moderate Fit', dot: 'bg-[#f59e0b]' },
}

export default function LeverRow({
  icon = 'box',
  title,
  description,
  fit = 'strong',
  fitDots = 3,
  expanded = false,
  onToggleExpand = () => {},
  onRemove = () => {},
}) {
  const Icon = ICONS[icon] || BoxIcon
  const f = FITS[fit] || FITS.strong

  return (
    <div className="rounded-2xl bg-white/95 shadow-md backdrop-blur-sm">
      <div className="flex items-center gap-3 p-4">
        {/* icon */}
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500">
          <Icon />
        </span>

        {/* title + description */}
        <div className="min-w-0 flex-1">
          <div className="truncate text-[14px] font-semibold text-neutral-900">{title}</div>
          <div className="truncate text-[13px] text-neutral-500">{description}</div>
        </div>

        {/* fit chip */}
        <span
          className={'shrink-0 rounded-full px-2.5 py-1 text-[12px] font-medium ' + f.chip}
        >
          {f.label}
        </span>

        {/* 3-dot fit meter */}
        <div className="flex shrink-0 items-center gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={'h-2 w-2 rounded-full ' + (i < fitDots ? f.dot : 'bg-neutral-200')}
            />
          ))}
        </div>

        {/* remove + expand */}
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove lever"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
        >
          <CloseIcon />
        </button>
        <button
          type="button"
          onClick={onToggleExpand}
          aria-label={expanded ? 'Collapse detail' : 'Expand detail'}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
        >
          <ExpandIcon />
        </button>
      </div>

      {/* expanded detail */}
      {expanded && (
        <div className="mx-4 mb-4 rounded-xl bg-neutral-50 px-4 py-3 text-[12px] leading-relaxed text-neutral-500">
          This lever is derived from your negotiation context, the current market read and the
          supplier signals in your Negotiation Brain. Adjust wording and priority before it lands in
          your game plan.
        </div>
      )}
    </div>
  )
}
