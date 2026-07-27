import { createContext, useContext, useRef, useState } from 'react'
import AppShell from '../AppShell.jsx'
import ChatBar from '../ChatBar.jsx'
import ContextPanel from './ContextPanel.jsx'
import ContextPanelMobile from './ContextPanelMobile.jsx'
import { ROUTE_STEP, DEFAULT_STEP } from './steps.js'

/**
 * Shared state for the whole New Project (intake) flow.
 *
 * Lives above the screen switch (the provider is mounted once in App.jsx), so
 * panel + widget collapse states PERSIST as the user moves between intake
 * screens. It also receives the current `route` (the App.jsx `screen` name) and
 * derives the ReadinessCard step tracker + progress values from the shared
 * ROUTE_STEP map — so nothing is hardcoded per page.
 */
const IntakeContext = createContext(null)

export function useIntake() {
  const ctx = useContext(IntakeContext)
  if (!ctx) throw new Error('useIntake must be used within <IntakeProvider>')
  return ctx
}

export function IntakeProvider({ route = 'intake', onNavigate = () => {}, children }) {
  // Panel-level collapse (whole context panel).
  const [panelCollapsed, setPanelCollapsed] = useState(false)
  // Per-widget collapse. Readiness open by default, Brain closed by default.
  const [readinessOpen, setReadinessOpen] = useState(true)
  const [brainOpen, setBrainOpen] = useState(false)

  // Demo flow state — uploaded documents (kept here so the count persists and
  // the BrainCard "Your uploads" section can read it from anywhere).
  const [uploadedFiles, setUploadedFiles] = useState([])

  const addFiles = (files) =>
    setUploadedFiles((prev) => [
      ...prev,
      ...Array.from(files).map((f, i) => ({
        id: `${Date.now()}-${i}-${f.name}`,
        name: f.name,
        size: f.size,
      })),
    ])
  const removeFile = (id) => setUploadedFiles((prev) => prev.filter((f) => f.id !== id))

  // Demo: "View Knowledge Readiness" expands the panel + open the Readiness
  // widget, then briefly flashes a highlight ring on the ReadinessCard.
  const [readinessFlash, setReadinessFlash] = useState(false)
  const flashTimer = useRef(null)
  const revealReadiness = () => {
    setPanelCollapsed(false)
    setReadinessOpen(true)
    setReadinessFlash(true)
    if (flashTimer.current) clearTimeout(flashTimer.current)
    flashTimer.current = setTimeout(() => setReadinessFlash(false), 1400)
  }

  // Route-driven step + progress values (single source of truth in steps.js).
  const step = ROUTE_STEP[route] || DEFAULT_STEP

  const value = {
    route,
    navigate: onNavigate,
    panelCollapsed,
    setPanelCollapsed,
    readinessOpen,
    setReadinessOpen,
    brainOpen,
    setBrainOpen,
    uploadedFiles,
    addFiles,
    removeFile,
    uploads: uploadedFiles.length,
    readinessFlash,
    revealReadiness,
    // derived from the current route
    activeStep: step.step,
    activeSubStep: step.subStep || null,
    contextDots: step.contextDots || 0,
    readiness: step.readiness,
    yourContext: step.yourContext,
    beroeMi: step.beroeMi,
  }

  return <IntakeContext.Provider value={value}>{children}</IntakeContext.Provider>
}

/**
 * Layout for every intake screen: SideNav (via AppShell) → context panel →
 * main content (right two-thirds) with the ChatDock spanning under it.
 *
 * The active step and progress come from the route (via IntakeProvider), so
 * screens no longer pass an activeStep — they just render their content:
 *
 *   <IntakeLayout onNavigate={onNavigate}>
 *     …header + card…
 *   </IntakeLayout>
 *
 * NAV RAIL: `active="projects"` is set here (once), so Projects stays the
 * highlighted rail item across every intake route.
 */
export default function IntakeLayout({ onNavigate = () => {}, chatPlaceholder, onChatSubmit, children }) {
  return (
    <AppShell active="projects" onNavigate={onNavigate} showLogout>
      <div className="relative flex min-h-full flex-col gap-4 px-4 pt-6 pb-5 md:flex-row md:gap-5 md:px-6 md:pt-8">
        {/* ≥768px: docked side panel */}
        <div className="hidden shrink-0 md:block">
          <ContextPanel />
        </div>

        {/* main content + chat dock (right two-thirds) */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* <768px: compact context summary chip + bottom sheet */}
          <div className="mb-4 md:hidden">
            <ContextPanelMobile />
          </div>

          <div className="flex flex-1 flex-col">{children}</div>
          <ChatBar placeholder={chatPlaceholder} onSubmit={onChatSubmit} />
        </div>
      </div>
    </AppShell>
  )
}
