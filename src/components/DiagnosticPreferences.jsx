import { useState } from 'react'
import IntakeLayout from './intake/IntakeLayout.jsx'
import IntakeFooter from './intake/IntakeFooter.jsx'

/* ---------- demo data (hardcoded for the prototype) ---------- */
const OPTIONS = [
  { id: 'price-everything', label: 'Price is everything (100% of eval)' },
  { id: 'price-dominant', label: 'Price dominant (90%+)' },
  {
    id: 'other-significant',
    label:
      'Other factors play a significant role with non-price factors giving >10% the value of contract',
  },
  {
    id: 'price-secondary',
    label: 'Price secondary, evaluated TVO elements > 25% of commercial deal value',
  },
  {
    id: 'non-price-dominate',
    label: 'Non-price factors dominate, evaluated TVO elements > 50% of commercial deal value',
  },
]

/* ---------- Radio ---------- */
function Radio({ selected }) {
  return selected ? (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-neutral-900">
      <span className="h-2.5 w-2.5 rounded-full bg-neutral-900" />
    </span>
  ) : (
    <span className="h-5 w-5 shrink-0 rounded-full border-2 border-neutral-300" />
  )
}

/* ---------- RadioRow ---------- */
function RadioRow({ label, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={
        'flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ' +
        (selected
          ? 'border-neutral-300 bg-white'
          : 'border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50')
      }
    >
      <Radio selected={selected} />
      <span className="text-[14px] leading-relaxed text-neutral-900">{label}</span>
    </button>
  )
}

/* ---------- screen ---------- */
export default function DiagnosticPreferences({ onNavigate = () => {} }) {
  const [choice, setChoice] = useState('price-everything')

  return (
    <IntakeLayout onNavigate={onNavigate} chatPlaceholder="Ask about the strategy…">
      {/* header */}
      <h1 className="text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
        Heavy Duty Generators
      </h1>
      <p className="mt-2 max-w-[900px] text-[14px] leading-relaxed text-neutral-700">
        A last few questions on your current offer, the outcome you want and your stakeholders'
        preferences, while your uploads and a first market read are prepared in the background. The
        market-analysis agent's progress shows on the left.
      </p>

      {/* main card */}
      <div className="mt-6 rounded-3xl bg-white/95 p-6 shadow-md backdrop-blur-sm">
        <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-neutral-400">
          Value creation preferences
        </span>
        <h2 className="mt-2 text-[16px] font-semibold text-neutral-900">
          How important is price vs. other factors?
        </h2>
        <p className="mt-1 text-[13px] leading-relaxed text-neutral-500">
          Your answer drives which negotiation approach Beroe recommends. No wrong answer. Pick the
          option that matches your situation.
        </p>

        {/* radio options */}
        <div className="mt-5 flex flex-col gap-3">
          {OPTIONS.map((opt) => (
            <RadioRow
              key={opt.id}
              label={opt.label}
              selected={choice === opt.id}
              onSelect={() => setChoice(opt.id)}
            />
          ))}
        </div>

        {/* footer actions */}
        <IntakeFooter
          backLabel="Go Back"
          backAction={() => onNavigate('intake-documents')}
          primaryLabel="Continue"
          primaryAction={() => onNavigate('market')}
        />
      </div>
    </IntakeLayout>
  )
}
