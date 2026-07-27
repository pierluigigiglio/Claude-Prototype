/**
 * One negotiation-approach card. Six of these render in a 3×2 grid on the
 * Recommendations screen. Selected cards get an accent color (green / orange /
 * blue) on the fit %, shield, "Recommended" chip and the filled Select button;
 * unselected cards are neutral gray with an outlined shield and a light Select
 * button.
 *
 * Props:
 *  - fitPercent   number   e.g. 92
 *  - accentColor  'green' | 'orange' | 'blue'  (accent when selected)
 *  - category     uppercase label (e.g. "RELATIONSHIP BUILDING")
 *  - title        approach name
 *  - description  one-line summary
 *  - quote        italic tagline shown in a bordered box
 *  - bullets      string[]
 *  - selected     boolean
 *  - onToggle     () => void  — flips selection
 *  - expanded     boolean     — "Why this fits" open state
 *  - onToggleWhy  () => void
 */
const ACCENTS = {
  green: {
    fit: 'text-success-600',
    shield: 'text-success-600',
    chip: 'bg-success-100 text-success-700',
    btn: 'bg-success-600 hover:bg-success-700',
  },
  orange: {
    fit: 'text-orange-600',
    shield: 'text-orange-600',
    chip: 'bg-orange-100 text-orange-700',
    btn: 'bg-orange-600 hover:bg-orange-700',
  },
  blue: {
    fit: 'text-blue-600',
    shield: 'text-blue-600',
    chip: 'bg-blue-50 text-blue-700',
    btn: 'bg-blue-600 hover:bg-blue-700',
  },
}

/* ---------- icons ---------- */
const ShieldCheckIcon = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3 4.5 6v5.5c0 4.2 3.2 6.9 7.5 8.5 4.3-1.6 7.5-4.3 7.5-8.5V6z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)
const ShieldIcon = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3 4.5 6v5.5c0 4.2 3.2 6.9 7.5 8.5 4.3-1.6 7.5-4.3 7.5-8.5V6z" />
  </svg>
)
const CheckIcon = ({ s = 15 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)
const ChevronIcon = ({ open, s = 14 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={'transition-transform duration-200 ' + (open ? 'rotate-180' : '')}
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export default function ApproachCard({
  fitPercent,
  accentColor = 'green',
  category,
  title,
  description,
  quote,
  bullets = [],
  selected = false,
  onToggle = () => {},
  expanded = false,
  onToggleWhy = () => {},
}) {
  const accent = ACCENTS[accentColor] || ACCENTS.green

  return (
    <div className="flex flex-col rounded-3xl bg-white/95 p-5 shadow-md backdrop-blur-sm">
      {/* header: shield + fit % · chip */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={selected ? accent.shield : 'text-neutral-400'}>
            {selected ? <ShieldCheckIcon /> : <ShieldIcon />}
          </span>
          <span
            className={
              'text-[13px] font-semibold tracking-[0.14em] ' +
              (selected ? accent.fit : 'text-neutral-400')
            }
          >
            {fitPercent}% FIT
          </span>
        </div>
        {selected && (
          <span className={'rounded-full px-2.5 py-0.5 text-[12px] font-medium ' + accent.chip}>
            Recommended
          </span>
        )}
      </div>

      {/* category + title + description */}
      <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
        {category}
      </div>
      <h3 className="mt-1 text-[18px] font-semibold text-neutral-900">{title}</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-neutral-500">{description}</p>

      {/* quote box */}
      <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50/60 px-4 py-3 text-[13px] italic leading-relaxed text-neutral-500">
        {quote}
      </div>

      {/* bullets */}
      <ul className="mt-4 flex flex-col gap-2.5">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-[13px] leading-relaxed text-neutral-600">
            <span className="mt-0.5 shrink-0 text-success-600">
              <CheckIcon />
            </span>
            <span>{b}</span>
          </li>
        ))}
      </ul>

      {/* "why this fits" expandable */}
      {expanded && (
        <div className="mt-4 rounded-xl bg-neutral-50 px-4 py-3 text-[12px] leading-relaxed text-neutral-500">
          This approach scores highly against your value-creation preferences, supplier health
          signals and the current market read.
        </div>
      )}

      {/* footer: select toggle + why-this-fits link */}
      <div className="mt-auto flex items-center justify-between pt-5">
        <button
          type="button"
          onClick={onToggle}
          className={
            'inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-medium transition-colors ' +
            (selected
              ? 'text-white ' + accent.btn
              : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200')
          }
        >
          {selected && <CheckIcon s={14} />}
          {selected ? 'Selected' : 'Select'}
        </button>
        <button
          type="button"
          onClick={onToggleWhy}
          className="inline-flex items-center gap-1 text-[13px] font-medium text-neutral-500 transition-colors hover:text-neutral-700"
        >
          Why this fits
          <ChevronIcon open={expanded} />
        </button>
      </div>
    </div>
  )
}
