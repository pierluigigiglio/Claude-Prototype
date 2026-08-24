/* ---------- shared icons ---------- */
const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}
const ArrowLeftIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <path d="M19 12H5m0 0 6-6m-6 6 6 6" />
  </svg>
)

/**
 * Standard footer row for every intake screen. Rendered as the bottom row
 * INSIDE the main white card (after content, separated by a hairline + top
 * padding). Both buttons share the same `rounded-xl` radius, height, and
 * horizontal padding scale — the primary CTA is a moderately-rounded dark
 * rectangle, not a pill.
 *
 * Props:
 *  - backLabel / backAction / backIcon (defaults to a left arrow)
 *  - primaryLabel / primaryAction / primaryDisabled / primaryIcon
 */
export default function IntakeFooter({
  backLabel = 'Go Back',
  backAction = () => {},
  backIcon = <ArrowLeftIcon />,
  primaryLabel = 'Continue',
  primaryAction = () => {},
  primaryDisabled = false,
  primaryIcon = null,
}) {
  return (
    <div className="mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-6 md:flex-row md:items-center md:justify-between md:gap-0">
      <button
        type="button"
        onClick={backAction}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-[14px] font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-50 md:w-auto md:py-2.5"
      >
        {backIcon}
        {backLabel}
      </button>
      <button
        type="button"
        onClick={primaryAction}
        disabled={primaryDisabled}
        className={
          'inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-[14px] font-medium text-white transition-colors md:w-auto md:py-2.5 ' +
          (primaryDisabled
            ? 'cursor-not-allowed bg-neutral-900/40'
            : 'bg-neutral-900 hover:bg-neutral-800')
        }
      >
        {primaryIcon}
        {primaryLabel}
      </button>
    </div>
  )
}
