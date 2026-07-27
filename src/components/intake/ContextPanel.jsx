import { useIntake } from './IntakeLayout.jsx'
import ReadinessCard from './ReadinessCard.jsx'
import BrainCard from './BrainCard.jsx'

const chevron = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}
const ChevronLeftIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...chevron}><path d="m15 6-6 6 6 6" /></svg>
)
const ChevronRightIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...chevron}><path d="m9 6 6 6-6 6" /></svg>
)

/**
 * Persistent left context panel for the intake flow. Two stacked white widget
 * cards (readiness + brain) plus a panel-level collapse control on the right
 * edge. Width animates between full (340px) and a slim icon rail (40px).
 */
export default function ContextPanel() {
  const { panelCollapsed, setPanelCollapsed } = useIntake()

  return (
    <div
      className={
        'relative shrink-0 transition-[width] duration-[250ms] ease-in-out ' +
        (panelCollapsed ? 'w-10' : 'w-[300px] lg:w-[340px]')
      }
    >
      {panelCollapsed ? (
        /* slim rail — click to restore */
        <div className="flex h-full w-10 flex-col items-center pt-1">
          <button
            onClick={() => setPanelCollapsed(false)}
            aria-label="Expand context panel"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 shadow-sm transition-colors hover:text-neutral-700"
          >
            <ChevronRightIcon />
          </button>
        </div>
      ) : (
        <>
          {/* collapse-the-whole-panel control, on the right edge */}
          <button
            onClick={() => setPanelCollapsed(true)}
            aria-label="Collapse context panel"
            className="absolute -right-2.5 top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 shadow-sm transition-colors hover:text-neutral-700"
          >
            <ChevronLeftIcon />
          </button>

          <div className="flex h-full flex-col gap-4 overflow-hidden">
            <ReadinessCard />
            <BrainCard />
          </div>
        </>
      )}
    </div>
  )
}
