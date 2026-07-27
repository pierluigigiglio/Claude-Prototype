import { useIntake } from './IntakeLayout.jsx'
import { NODE_SEQUENCE } from './steps.js'

/* ---------- icons ---------- */
const BrainIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5.5a2.5 2.5 0 0 0-5 .3A2.5 2.5 0 0 0 5 8.5a2.5 2.5 0 0 0 .5 4A2.5 2.5 0 0 0 7 16.7a2.5 2.5 0 0 0 5 .3Z" />
    <path d="M12 5.5a2.5 2.5 0 0 1 5 .3A2.5 2.5 0 0 1 19 8.5a2.5 2.5 0 0 1-.5 4A2.5 2.5 0 0 1 17 16.7a2.5 2.5 0 0 1-5 .3Z" />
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

/* ---------- section row (extracted so counts can update from flow state) ---------- */
export function BrainSection({ dotClass, label, count, helper }) {
  return (
    <div className="border-t border-neutral-100 py-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className={'h-2 w-2 shrink-0 rounded-full ' + dotClass} />
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-700">
            {label}
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-neutral-100 px-2 py-0.5 text-[12px] font-medium text-neutral-600">
          {count}
        </span>
      </div>
      <p className="mt-1.5 text-[12px] leading-relaxed text-neutral-400">{helper}</p>
    </div>
  )
}

/* ---------- widget ---------- */
export default function BrainCard() {
  const { brainOpen, setBrainOpen, uploads, activeStep } = useIntake()

  // Sections populate as the flow advances through the strategy stages.
  const activeNode = activeStep === 'recommendations' ? 'approaches' : activeStep
  const activeIdx = NODE_SEQUENCE.indexOf(activeNode)
  const marketAnalysis = activeIdx >= NODE_SEQUENCE.indexOf('market') ? 1 : 0
  const supplierDossiers = activeIdx >= NODE_SEQUENCE.indexOf('approaches') ? 1 : 0

  const total = uploads + marketAnalysis + supplierDossiers

  return (
    <div className="rounded-2xl bg-white p-4 shadow-md">
      {/* header */}
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500">
          <BrainIcon />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[14px] font-semibold leading-tight text-neutral-900">
            Negotiation Brain
          </div>
          <div className="text-[12px] text-neutral-400">Your negotiation context, structured</div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[12px] font-medium text-neutral-600">
            {total}
          </span>
          <button
            onClick={() => setBrainOpen((v) => !v)}
            aria-label={brainOpen ? 'Collapse widget' : 'Expand widget'}
            className="flex h-6 w-6 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
          >
            <ChevronIcon open={brainOpen} />
          </button>
        </div>
      </div>

      {/* body */}
      {brainOpen && (
        <div className="mt-4">
          <p className="text-[13px] leading-relaxed text-neutral-400">
            The Negotiation Brain will enrich and analyze your context and what Beroe MI offers and
            make it fully searchable.
          </p>

          <div className="mt-3">
            <BrainSection
              dotClass="bg-brand-500"
              label="Your uploads"
              count={uploads}
              helper={
                uploads > 0
                  ? `${uploads} document${uploads === 1 ? '' : 's'} added to your negotiation context.`
                  : 'No documents uploaded yet. Your files will appear here once added.'
              }
            />
            <BrainSection
              dotClass={supplierDossiers > 0 ? 'bg-orange-500' : 'bg-neutral-400'}
              label="Supplier dossiers"
              count={supplierDossiers}
              helper={
                supplierDossiers > 0
                  ? 'First supplier dossier compiled — PowerForge Industries profile and signals.'
                  : 'Generated once you reach the strategy stages.'
              }
            />
            <BrainSection
              dotClass="bg-brand-blue"
              label="Market & category analysis"
              count={marketAnalysis}
              helper={
                marketAnalysis > 0
                  ? 'First market read prepared — price trend, cost structure and supplier signals.'
                  : 'Generated once you reach the strategy stages.'
              }
            />
            <BrainSection
              dotClass="bg-success-500"
              label="Negotiation strategy & tactics"
              count={0}
              helper="Generated once you reach the strategy stages."
            />
          </div>
        </div>
      )}
    </div>
  )
}
