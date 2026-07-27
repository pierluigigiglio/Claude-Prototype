/**
 * Segmented control listing the selected approaches on the Negotiation Levers
 * screen. The active segment is white with a soft shadow; the rest are gray.
 * Switching segments changes which lever list shows below.
 *
 * Props:
 *  - tabs      [{ id, label }]
 *  - active    id of the active tab
 *  - onChange  (id) => void
 */
export default function ApproachSubTabs({ tabs = [], active, onChange = () => {} }) {
  return (
    <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-neutral-100 p-1">
      {tabs.map((t) => {
        const isActive = t.id === active
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => !isActive && onChange(t.id)}
            className={
              'rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors ' +
              (isActive
                ? 'bg-white text-neutral-900 shadow-sm'
                : 'text-neutral-500 hover:text-neutral-700')
            }
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}
