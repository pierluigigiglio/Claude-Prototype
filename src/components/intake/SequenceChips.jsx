/**
 * A horizontal sequence of chips separated by "›" — used in the
 * "Concession Strategy Map" tile. The final (active) chip is a filled violet
 * chip; the rest are light gray.
 *
 * Props:
 *  - items  [{ label, active }]
 */
export default function SequenceChips({ items = [] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <span
            className={
              'rounded-md px-2.5 py-1 text-[12px] font-medium ' +
              (item.active
                ? 'bg-brand-500 text-white'
                : 'bg-neutral-100 text-neutral-600')
            }
          >
            {item.label}
          </span>
          {i < items.length - 1 && (
            <span className="text-[13px] text-neutral-300">›</span>
          )}
        </span>
      ))}
    </div>
  )
}
