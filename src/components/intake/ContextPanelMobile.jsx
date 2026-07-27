import { useState } from 'react'
import { useIntake } from './IntakeLayout.jsx'
import ReadinessCard from './ReadinessCard.jsx'
import BrainCard from './BrainCard.jsx'

/* ---------- icons ---------- */
const GaugeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 14 4-4" />
    <path d="M3.34 19a10 10 0 1 1 17.32 0" />
  </svg>
)
const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
)
const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

/**
 * Mobile-only (<768px) presentation of the intake context panel.
 *
 * Default state is COLLAPSED: a slim "Context · N%" summary chip sits at the top
 * of the main content so the form stays the priority and takes full width.
 * Tapping the chip opens the full ReadinessCard + BrainCard in a bottom sheet
 * over the content. The cards are reused as-is (they read from IntakeContext),
 * so their own per-widget collapse still works inside the sheet.
 */
export default function ContextPanelMobile() {
  const { readiness } = useIntake()
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* summary chip — collapsed default */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        className="flex min-h-[44px] w-full items-center gap-2 rounded-xl border border-neutral-200 bg-white/90 px-3 shadow-sm backdrop-blur-sm"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500">
          <GaugeIcon />
        </span>
        <span className="text-[13px] font-medium text-neutral-700">Context</span>
        <span className="rounded-md bg-neutral-100 px-1.5 py-0.5 text-[12px] font-medium text-neutral-700">
          {readiness}%
        </span>
        <span className="ml-auto text-neutral-400">
          <ChevronDownIcon />
        </span>
      </button>

      {/* bottom sheet — full ReadinessCard + BrainCard over the content */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-neutral-900/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-3xl bg-neutral-50 shadow-xl">
            {/* grabber + header */}
            <div className="shrink-0 px-4 pt-3">
              <div className="mx-auto h-1 w-10 rounded-full bg-neutral-300" />
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[15px] font-semibold text-neutral-900">Context</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close context panel"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4 overflow-y-auto p-4">
              <ReadinessCard />
              <BrainCard />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
