import IntakeLayout from './intake/IntakeLayout.jsx'
import IntakeFooter from './intake/IntakeFooter.jsx'
import StrategyTabs from './intake/StrategyTabs.jsx'

/**
 * Placeholder for the recommendations · levers step (/levers). Wired into the
 * route map (Recommendations stage, 70%) so the Levers tab + the Continue on
 * the Approaches screen have a destination. Real content lands in a later task.
 */
export default function IntakeLevers({ onNavigate = () => {} }) {
  return (
    <IntakeLayout onNavigate={onNavigate} chatPlaceholder="Ask about the strategy…">
      <h1 className="text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
        Negotiation levers
      </h1>

      <div className="mt-4">
        <StrategyTabs active="levers" onNavigate={onNavigate} />
      </div>

      <div className="mt-5 rounded-3xl bg-white/95 p-6 shadow-md backdrop-blur-sm">
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-200 bg-neutral-50 px-6 py-16 text-center">
          <p className="text-[14px] font-medium text-neutral-500">Levers — placeholder</p>
          <p className="mt-1 text-[13px] text-neutral-400">Content for this step is not built yet.</p>
        </div>

        <IntakeFooter
          backLabel="Go Back"
          backAction={() => onNavigate('approach')}
          primaryLabel="Continue"
          primaryAction={() => onNavigate('game-plan')}
        />
      </div>
    </IntakeLayout>
  )
}
