/**
 * One lever row inside the "Max Concessions" tile: a label + sub-label on the
 * left, a Now → Target → Max track in the middle and a right-aligned result
 * value. Display-only for the prototype.
 *
 * Props:
 *  - label     string  — e.g. "Unit price"
 *  - subLabel  string  — e.g. "List → -11%"
 *  - result    string  — right-aligned violet value, e.g. "-12%"
 *  - nodes     [{ label, pos, type }]  — pos is 0–100 (%) along the track;
 *              type 'handle' (open circle: Now / Max) or 'point' (filled dot: Target)
 */
export default function ConcessionSlider({ label, subLabel, result, nodes = [] }) {
  const positions = nodes.map((n) => n.pos)
  const min = Math.min(...positions)
  const max = Math.max(...positions)

  return (
    <div className="flex items-center gap-4">
      {/* left: labels */}
      <div className="w-[120px] shrink-0">
        <div className="text-[13px] font-semibold text-neutral-800">{label}</div>
        <div className="text-[11px] text-neutral-400">{subLabel}</div>
      </div>

      {/* middle: track */}
      <div className="relative h-9 flex-1">
        {/* base track */}
        <div className="absolute left-0 right-0 top-[24px] h-1 -translate-y-1/2 rounded-full bg-neutral-200" />
        {/* filled portion (Now → Max) */}
        <div
          className="absolute top-[24px] h-1 -translate-y-1/2 rounded-full bg-brand-500"
          style={{ left: `${min}%`, width: `${max - min}%` }}
        />
        {/* node labels + markers */}
        {nodes.map((n) => (
          <span
            key={n.label}
            className="absolute top-0 -translate-x-1/2 text-[10px] font-medium text-neutral-400"
            style={{ left: `${n.pos}%` }}
          >
            {n.label}
          </span>
        ))}
        {nodes.map((n) => (
          <span
            key={n.label + '-dot'}
            className={
              'absolute top-[24px] -translate-x-1/2 -translate-y-1/2 rounded-full ' +
              (n.type === 'point'
                ? 'h-2 w-2 bg-brand-500'
                : 'h-3 w-3 border-2 border-brand-500 bg-white')
            }
            style={{ left: `${n.pos}%` }}
          />
        ))}
      </div>

      {/* right: result */}
      <div className="w-16 shrink-0 text-right text-[13px] font-semibold text-brand-600">
        {result}
      </div>
    </div>
  )
}
