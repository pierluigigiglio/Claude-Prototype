/**
 * Tab row for the strategy stage — shared by the Recommendations (/approach),
 * Levers (/levers) and Game Plan (/game-plan) screens.
 *
 * Each tab carries a small superscript count (matching the Figma frame) and
 * navigates to its route when clicked. The active tab is dark; the rest gray.
 *
 *   <StrategyTabs active="approach" onNavigate={onNavigate} />
 */
const TABS = [
  { key: 'approach', label: 'Recommendations', count: 2 },
  { key: 'levers', label: 'Levers', count: 3 },
  { key: 'game-plan', label: 'Game Plan', count: 2 },
]

export default function StrategyTabs({ active = 'approach', onNavigate = () => {} }) {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {TABS.map((t) => {
        const isActive = t.key === active
        return (
          <button
            key={t.key}
            type="button"
            onClick={() => !isActive && onNavigate(t.key)}
            className={
              'inline-flex items-start gap-0.5 text-[22px] font-semibold tracking-[0.2px] transition-colors ' +
              (isActive
                ? 'text-neutral-900'
                : 'cursor-pointer text-neutral-400 hover:text-neutral-600')
            }
          >
            {t.label}
            <sup className="mt-0.5 text-[12px] font-medium">{t.count}</sup>
          </button>
        )
      })}
    </div>
  )
}
