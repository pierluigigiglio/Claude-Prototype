/**
 * A board tile on the Negotiation Essentials screen: white rounded card with a
 * title + favorite star top-right, arbitrary body content, and an optional
 * gray footer helper line.
 *
 * Props:
 *  - title       string
 *  - favorite    boolean            — controlled star state
 *  - onToggleFav () => void
 *  - footer      string             — gray helper line at the bottom (optional)
 *  - className   string             — grid span / extra classes
 *  - children    body content
 */
const StarIcon = ({ filled, s = 18 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.2l5.9-.9L12 3z" />
  </svg>
)

export default function TileCard({
  title,
  favorite = false,
  onToggleFav = () => {},
  footer = '',
  className = '',
  children,
}) {
  return (
    <div className={'flex flex-col rounded-2xl bg-white/95 p-5 shadow-md backdrop-blur-sm ' + className}>
      {/* header */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[16px] font-semibold text-neutral-900">{title}</h3>
        <button
          type="button"
          onClick={onToggleFav}
          aria-label={favorite ? 'Unfavorite ' + title : 'Favorite ' + title}
          aria-pressed={favorite}
          className={
            'shrink-0 transition-colors ' +
            (favorite
              ? 'text-[#f59e0b]'
              : 'text-neutral-300 hover:text-neutral-400')
          }
        >
          <StarIcon filled={favorite} />
        </button>
      </div>

      {/* body */}
      {children && <div className="mt-4 flex-1">{children}</div>}

      {/* footer helper */}
      {footer && (
        <p className="mt-4 text-[12px] leading-relaxed text-neutral-400">{footer}</p>
      )}
    </div>
  )
}
