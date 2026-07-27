import { useIntake } from './IntakeLayout.jsx'
import { NODE_SEQUENCE, NODE_ROUTE } from './steps.js'

/* ---------- icons ---------- */
const GaugeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 14 4-4" />
    <path d="M3.34 19a10 10 0 1 1 17.32 0" />
  </svg>
)
const ChevronIcon = ({ open }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={'transition-transform duration-200 ' + (open ? '' : 'rotate-180')}
  >
    <path d="m6 15 6-6 6 6" />
  </svg>
)
const CheckIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 12 5 5 9-11" />
  </svg>
)

/* ---------- step primitives ---------- */
// status: 'completed' | 'active' | 'upcoming'
function StepCircle({ status }) {
  if (status === 'completed') {
    return (
      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
        <CheckIcon />
      </span>
    )
  }
  if (status === 'active') {
    return (
      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-[1.5px] border-neutral-900">
        <span className="h-1.5 w-1.5 rounded-full bg-neutral-900" />
      </span>
    )
  }
  return <span className="h-4 w-4 shrink-0 rounded-full border-[1.5px] border-neutral-300" />
}

export function StepItem({ status = 'upcoming', label, right = null, onNavigate }) {
  const clickable = status === 'completed' && typeof onNavigate === 'function'
  const labelClass =
    status === 'upcoming' ? 'text-[14px] text-neutral-400' : 'text-[14px] font-medium text-neutral-900'

  const content = (
    <>
      <div className="flex items-center gap-3">
        <StepCircle status={status} />
        <span className={labelClass + (clickable ? ' group-hover:underline' : '')}>{label}</span>
      </div>
      {right}
    </>
  )

  if (clickable) {
    return (
      <button
        type="button"
        onClick={onNavigate}
        className="group flex w-full cursor-pointer items-center justify-between text-left"
      >
        {content}
      </button>
    )
  }
  return <div className="flex items-center justify-between">{content}</div>
}

/* ---------- widget ---------- */
export default function ReadinessCard() {
  const {
    readinessOpen,
    setReadinessOpen,
    navigate,
    activeStep,
    activeSubStep,
    contextDots,
    readiness,
    yourContext,
    beroeMi,
    readinessFlash,
  } = useIntake()

  // Resolve the currently active tracker node, then classify every node.
  const activeNode =
    activeStep === 'recommendations'
      ? activeSubStep || 'approaches'
      : activeStep // 'context' | 'market' | 'gameplan'
  const activeIdx = NODE_SEQUENCE.indexOf(activeNode)

  const statusOf = (node) => {
    const i = NODE_SEQUENCE.indexOf(node)
    if (i < activeIdx) return 'completed'
    if (i === activeIdx) return 'active'
    return 'upcoming'
  }

  // Recommendations parent: active while on a sub-step, completed once past both.
  const recStatus =
    activeStep === 'recommendations'
      ? 'active'
      : activeIdx > NODE_SEQUENCE.indexOf('levers')
        ? 'completed'
        : 'upcoming'

  // Context sub-dots: live count while on Context; full once Context is done.
  const dots = activeStep === 'context' ? contextDots : 3

  const contextRight = (
    <div className="flex items-center gap-2.5">
      <div className="flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={'h-1.5 w-1.5 rounded-full ' + (i < dots ? 'bg-brand-500' : 'bg-neutral-200')}
          />
        ))}
      </div>
      <button className="text-[13px] font-medium text-brand-600 hover:underline">See info</button>
    </div>
  )

  return (
    <div
      className={
        'rounded-2xl bg-white p-4 shadow-md transition-all duration-500 ' +
        (readinessFlash ? 'ring-2 ring-brand-400 ring-offset-2' : 'ring-0 ring-transparent')
      }
    >
      {/* header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="flex shrink-0 items-center justify-center rounded-lg border border-neutral-200 p-2 text-neutral-500">
            <GaugeIcon />
          </span>
          <div className="min-w-0">
            <div className="text-[14px] font-semibold leading-5 text-neutral-900">
              Information readiness &amp; progress
            </div>
            <div className="text-[12px] leading-4 text-neutral-500">Overall progress</div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-md bg-neutral-100 px-1.5 py-0.5 text-[13px] font-medium text-neutral-700">
            {readiness}%
          </span>
          <button
            onClick={() => setReadinessOpen((v) => !v)}
            aria-label={readinessOpen ? 'Collapse widget' : 'Expand widget'}
            className="flex h-6 w-6 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
          >
            <ChevronIcon open={readinessOpen} />
          </button>
        </div>
      </div>

      {/* body */}
      {readinessOpen && (
        <div className="mt-4">
          <div className="text-[14px] font-semibold text-neutral-900">Gathered Context</div>
          <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-400">
            Beroe gathers on average ~60%+ of the market, supplier and category information needed
            to negotiate, and can advise good strategies once 80%+ of negotiation-critical context
            is assembled.
          </p>

          {/* two-segment progress bar */}
          <div className="mt-4 flex h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
            <div className="h-full bg-brand-600" style={{ width: `${beroeMi}%` }} />
            <div className="h-full bg-brand-300" style={{ width: `${yourContext}%` }} />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-neutral-500">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-300" />
              Your context <span className="font-medium text-neutral-700">{yourContext}%</span>
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
              Beroe MI <span className="font-medium text-neutral-700">{beroeMi}%</span>
            </span>
          </div>

          {/* step list */}
          <div className="mt-5 flex flex-col gap-4">
            <StepItem
              status={statusOf('context')}
              label="Context"
              right={contextRight}
              onNavigate={() => navigate(NODE_ROUTE.context)}
            />
            <StepItem
              status={statusOf('market')}
              label="Market Overview"
              onNavigate={() => navigate(NODE_ROUTE.market)}
            />

            <div>
              <StepItem
                status={recStatus}
                label="Recommendations"
                onNavigate={() => navigate(NODE_ROUTE.recommendations)}
              />
              <div className="ml-2 mt-3 flex flex-col gap-3 border-l border-neutral-200 pl-5">
                <StepItem
                  status={statusOf('approaches')}
                  label="Approaches"
                  onNavigate={() => navigate(NODE_ROUTE.approaches)}
                />
                <StepItem
                  status={statusOf('levers')}
                  label="Levers"
                  onNavigate={() => navigate(NODE_ROUTE.levers)}
                />
              </div>
            </div>

            <StepItem
              status={statusOf('gameplan')}
              label="Game Plan & Materials"
              onNavigate={() => navigate(NODE_ROUTE.gameplan)}
            />
          </div>
        </div>
      )}
    </div>
  )
}
