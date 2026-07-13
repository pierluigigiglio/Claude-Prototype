import IntakeLayout from './intake/IntakeLayout.jsx'
import IntakeFooter from './intake/IntakeFooter.jsx'

/**
 * Placeholder for the recommendations · approaches step (/approach). Wired into
 * the route map (Recommendations stage, 60%) so "Continue" on the market screen
 * has a destination. Real content lands in a later task.
 */
export default function IntakeApproach({ onNavigate = () => {} }) {
  return (
    <IntakeLayout onNavigate={onNavigate}>
      <h1 className="text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
        Recommended Approaches
      </h1>
      <p className="mt-2 max-w-[820px] text-[14px] leading-relaxed text-neutral-700">
        This step is coming soon. We'll translate the market read into candidate negotiation
        approaches before drilling into levers.
      </p>

      <div className="mt-6 rounded-3xl bg-white/95 p-6 shadow-md backdrop-blur-sm">
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-200 bg-neutral-50 px-6 py-16 text-center">
          <p className="text-[14px] font-medium text-neutral-500">Approaches — placeholder</p>
          <p className="mt-1 text-[13px] text-neutral-400">Content for this step is not built yet.</p>
        </div>

        <IntakeFooter
          backLabel="Go Back"
          backAction={() => onNavigate('market')}
          primaryLabel="Continue"
          primaryAction={() => onNavigate('market')}
          primaryDisabled
        />
      </div>
    </IntakeLayout>
  )
}
