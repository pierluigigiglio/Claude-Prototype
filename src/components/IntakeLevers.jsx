import { useState } from 'react'
import IntakeLayout from './intake/IntakeLayout.jsx'
import IntakeFooter from './intake/IntakeFooter.jsx'
import StrategyTabs from './intake/StrategyTabs.jsx'
import ApproachSubTabs from './intake/ApproachSubTabs.jsx'
import LeverRow from './intake/LeverRow.jsx'
import CatalogRow from './intake/CatalogRow.jsx'
import AssistantPanel from './intake/AssistantPanel.jsx'

/* ---------- selected approaches (segmented sub-tabs) ---------- */
const APPROACH_TABS = [
  { id: 'integrative', label: 'Integrative / Win-Win' },
  { id: 'should-cost', label: 'Should-Cost-Based' },
  { id: 'strategic', label: 'Strategic Modelling' },
]

/* ---------- recommended levers per approach (hardcoded for the prototype) ---
 * Only "Integrative / Win-Win" carries real content in the demo; the other two
 * start empty and can be filled from the catalog.
 */
const INITIAL_LEVERS = {
  integrative: [
    {
      id: 'shared-interest',
      icon: 'handshake',
      title: 'Shared-interest trade: forecast visibility for stable pricing',
      description: 'Use service and planning alignment to create tradeable value beyond price.',
      fit: 'strong',
      fitDots: 3,
    },
    {
      id: 'trust-building',
      icon: 'handshake',
      title: 'Trust-building: long-term partnership, firm commercial stance',
      description: 'Reinforce long-term partnership while maintaining a firm commercial stance.',
      fit: 'strong',
      fitDots: 3,
    },
    {
      id: 'bundle-mro',
      icon: 'box',
      title: 'Bundle MRO + spare parts in a single 24-month deal',
      description: 'Combine the two contract lines into one fixed-window agreement to extract a…',
      fit: 'moderate',
      fitDots: 1,
    },
    {
      id: 'risk-sharing',
      icon: 'shield',
      title: 'Risk-sharing clauses on commodity and logistics exposure',
      description: 'Allocate commodity and logistics risk through clearer clauses and triggers.',
      fit: 'moderate',
      fitDots: 2,
    },
  ],
  'should-cost': [],
  strategic: [],
}

const INITIAL_CATALOG = [
  'Price Concessions',
  'Anchoring',
  'Payment Terms',
  'Should-Cost Analysis',
  'Volume Commitments',
  'Walk-Away Leverage',
]

/* ---------- icons ---------- */
const RefreshIcon = ({ s = 14 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
    <path d="M3 21v-5h5" />
  </svg>
)
const PlusIcon = ({ s = 15 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
)

/* ---------- screen ---------- */
export default function LeversScreen({ onNavigate = () => {} }) {
  const [leversByTab, setLeversByTab] = useState(INITIAL_LEVERS)
  const [catalog, setCatalog] = useState(INITIAL_CATALOG)
  const [activeTab, setActiveTab] = useState('integrative')
  const [expanded, setExpanded] = useState(() => new Set())
  // Negotiation Assistant overlay (state 13a). Opened from the chat dock.
  const [assistantOpen, setAssistantOpen] = useState(false)

  const levers = leversByTab[activeTab] || []

  const removeLever = (id) => {
    setLeversByTab((prev) => ({
      ...prev,
      [activeTab]: prev[activeTab].filter((l) => l.id !== id),
    }))
    setExpanded((prev) => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
  }

  const toggleExpand = (id) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const addFromCatalog = (label) => {
    const id = `catalog-${label.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`
    setLeversByTab((prev) => ({
      ...prev,
      [activeTab]: [
        ...prev[activeTab],
        {
          id,
          icon: 'box',
          title: label,
          description: 'Added from the lever catalog — refine the framing before your game plan.',
          fit: 'moderate',
          fitDots: 2,
        },
      ],
    }))
    setCatalog((prev) => prev.filter((c) => c !== label))
  }

  const addCustomLever = () => {
    const id = `custom-${Date.now()}`
    setLeversByTab((prev) => ({
      ...prev,
      [activeTab]: [
        ...prev[activeTab],
        {
          id,
          icon: 'box',
          title: 'Custom lever',
          description: 'Describe the tactic you want to add to this approach.',
          fit: 'moderate',
          fitDots: 2,
        },
      ],
    }))
  }

  // Assistant "Add lever": promote the scripted GX2 concession into the
  // Integrative levers as a Strong Fit, then close the assistant (13b → 12).
  const addAssistantLever = () => {
    setLeversByTab((prev) => ({
      ...prev,
      integrative: [
        ...prev.integrative,
        {
          id: `gx2-concession-${Date.now()}`,
          icon: 'handshake',
          title: 'Activate the GX2-controller efficiency concession',
          description:
            'Collect the $134K/yr concession PowerForge already conceded — contingent on the GX2 release.',
          fit: 'strong',
          fitDots: 3,
        },
      ],
    }))
    setActiveTab('integrative')
    setAssistantOpen(false)
  }

  return (
    <IntakeLayout
      onNavigate={onNavigate}
      chatPlaceholder={assistantOpen ? 'Ask about this approach' : 'Compare the top two approaches'}
      onChatSubmit={() => setAssistantOpen(true)}
    >
      {/* page header */}
      <h1 className="text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
        Negotiation levers
      </h1>

      {/* strategy tab row */}
      <div className="mt-4">
        <StrategyTabs active="levers" onNavigate={onNavigate} />
      </div>

      {/* toolbar row */}
      <div className="mt-5 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[15px] font-semibold text-neutral-900">Lever Recommendation</div>
          <p className="mt-0.5 text-[13px] text-neutral-500">
            Review and adjust the recommended levers for each selected approach.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand-25 px-3 py-1 text-[12px] font-medium text-brand-600">
            {levers.length} lever{levers.length === 1 ? '' : 's'} selected
          </span>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-[13px] font-medium text-neutral-600 transition-colors hover:bg-neutral-100"
          >
            <RefreshIcon />
            Regenerate (5/5 remaining)
          </button>
          <button
            type="button"
            onClick={addCustomLever}
            className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3.5 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-neutral-800"
          >
            Add lever
            <PlusIcon />
          </button>
        </div>
      </div>

      {/* approach sub-tabs */}
      <div className="mt-4">
        <ApproachSubTabs tabs={APPROACH_TABS} active={activeTab} onChange={setActiveTab} />
      </div>

      {/* assistant overlay (state 13a) replaces the lever columns when open */}
      {assistantOpen ? (
        <div className="mt-5">
          <AssistantPanel
            onClose={() => setAssistantOpen(false)}
            onAddLever={addAssistantLever}
          />
        </div>
      ) : (
        <>
      {/* two-column main area */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* left: selected levers */}
        <div className="lg:col-span-2">
          <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
            Selected levers ({levers.length})
          </div>
          {levers.length > 0 ? (
            <div className="flex flex-col gap-3">
              {levers.map((l) => (
                <LeverRow
                  key={l.id}
                  icon={l.icon}
                  title={l.title}
                  description={l.description}
                  fit={l.fit}
                  fitDots={l.fitDots}
                  expanded={expanded.has(l.id)}
                  onToggleExpand={() => toggleExpand(l.id)}
                  onRemove={() => removeLever(l.id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-200 bg-white/50 px-6 py-12 text-center backdrop-blur-sm">
              <p className="text-[14px] font-medium text-neutral-500">No levers yet</p>
              <p className="mt-1 text-[13px] text-neutral-400">
                Add one from the catalog to build out this approach.
              </p>
            </div>
          )}
        </div>

        {/* right: catalog */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl bg-white/95 p-5 shadow-md backdrop-blur-sm">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
              Or pick from catalog ({catalog.length} available)
            </div>
            <div className="mt-2">
              {catalog.length > 0 ? (
                catalog.map((label) => (
                  <CatalogRow key={label} label={label} onAdd={() => addFromCatalog(label)} />
                ))
              ) : (
                <p className="py-6 text-center text-[13px] text-neutral-400">
                  All catalog levers added.
                </p>
              )}
            </div>
            <button
              type="button"
              className="mt-3 text-[13px] font-medium text-brand-500 transition-colors hover:text-brand-600"
            >
              Browse full lever library →
            </button>
          </div>
        </div>
      </div>

      {/* footer actions */}
      <IntakeFooter
        backLabel="Go Back"
        backAction={() => onNavigate('approach')}
        primaryLabel="Continue"
        primaryAction={() => onNavigate('game-plan')}
      />
        </>
      )}
    </IntakeLayout>
  )
}
