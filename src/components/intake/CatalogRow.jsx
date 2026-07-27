/**
 * One row in the "Or pick from catalog" card on the Negotiation Levers screen:
 * a lever label with a right-aligned "+" add button. Clicking add promotes the
 * lever into the selected list on the left.
 *
 * Props:
 *  - label  string
 *  - onAdd  () => void
 */
const PlusIcon = ({ s = 16 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export default function CatalogRow({ label, onAdd = () => {} }) {
  return (
    <div className="flex items-center justify-between border-b border-neutral-100 py-3 last:border-b-0">
      <span className="text-[14px] text-neutral-700">{label}</span>
      <button
        type="button"
        onClick={onAdd}
        aria-label={'Add ' + label}
        className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-800"
      >
        <PlusIcon />
      </button>
    </div>
  )
}
