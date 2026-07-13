import IntakeLayout from './intake/IntakeLayout.jsx'

/**
 * Placeholder for the diagnostic step (/diagnostic). Wired into the route map
 * (Context stage, 25%) so "Continue" on the documents screen has a destination.
 * Real content lands in a later task.
 */
export default function IntakeDiagnostic({ onNavigate = () => {} }) {
  return (
    <IntakeLayout onNavigate={onNavigate}>
      <h1 className="text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
        Diagnostic
      </h1>
      <p className="mt-2 max-w-[820px] text-[14px] leading-relaxed text-neutral-700">
        This step is coming soon. We'll review everything gathered so far and flag any gaps before
        moving into the market overview.
      </p>

      <div className="mt-6 rounded-3xl bg-white/95 p-6 shadow-md backdrop-blur-sm">
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-200 bg-neutral-50 px-6 py-16 text-center">
          <p className="text-[14px] font-medium text-neutral-500">Diagnostic — placeholder</p>
          <p className="mt-1 text-[13px] text-neutral-400">Content for this step is not built yet.</p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('intake-documents')}
          className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-[14px] font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-50"
        >
          Go Back
        </button>
      </div>
    </IntakeLayout>
  )
}
