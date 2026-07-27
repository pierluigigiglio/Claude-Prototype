import { useState } from 'react'
import AppShell from './AppShell.jsx'
import ChatBar from './ChatBar.jsx'

/* ---------- icons ---------- */
const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}
const PlusIcon = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}><path d="M12 5v14M5 12h14" /></svg>
)
const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 9h18M8 3v4M16 3v4" /></svg>
)

/* ---------- primitives ---------- */
function Card({ children, className = '' }) {
  return (
    <div className={`rounded-3xl bg-white/90 p-5 shadow-md backdrop-blur-sm ${className}`}>
      {children}
    </div>
  )
}
function Overline({ children }) {
  return (
    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-400">
      {children}
    </span>
  )
}

/* ---------- FY26 savings donut ---------- */
function SavingsDonut() {
  const r = 100
  const c = 2 * Math.PI * r
  const gap = 18 // gap between the two segments, in path units
  const purpleLen = c * 0.77 - gap
  const trackLen = c * 0.23 - gap
  return (
    <Card>
      <div className="flex items-start justify-between">
        <Overline>FY26 Savings</Overline>
        <span className="rounded-full bg-success-100 px-2 py-0.5 text-[11px] font-medium text-success-700">
          77% · on pace
        </span>
      </div>
      <div className="mt-4 flex justify-center">
        <div className="relative h-[196px] w-[196px]">
          <svg viewBox="0 0 240 240" className="h-full w-full -rotate-90">
            {/* light track segment (23%) */}
            <circle
              cx="120"
              cy="120"
              r={r}
              fill="none"
              stroke="#ece5fb"
              strokeWidth="26"
              strokeLinecap="round"
              strokeDasharray={`${trackLen} ${c}`}
              strokeDashoffset={-(gap / 2 + purpleLen + gap)}
            />
            {/* purple progress segment (77%) */}
            <circle
              cx="120"
              cy="120"
              r={r}
              fill="none"
              stroke="#6d28d9"
              strokeWidth="26"
              strokeLinecap="round"
              strokeDasharray={`${purpleLen} ${c}`}
              strokeDashoffset={-(gap / 2)}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[28px] font-semibold text-neutral-900">$5.42M</span>
            <span className="text-[13px] text-neutral-500">of $7M FY26</span>
          </div>
        </div>
      </div>
    </Card>
  )
}

/* ---------- savings by lever ---------- */
const levers = [
  { label: 'Volume Discount', value: '$1.8M', pct: 34 },
  { label: 'Specification Change', value: '$1.2M', pct: 23 },
  { label: 'Contract Terms', value: '$1.1M', pct: 21 },
  { label: 'Payment Terms', value: '$700K', pct: 13 },
  { label: 'Bundling', value: '$470K', pct: 9 },
]
function SavingsByLever() {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <Overline>Savings by Lever</Overline>
        <span className="text-[13px] font-semibold text-neutral-900">
          $5.27M <span className="font-normal text-neutral-400">total</span>
        </span>
      </div>
      <div className="mt-4 space-y-3.5">
        {levers.map((l) => (
          <div key={l.label}>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-neutral-700">{l.label}</span>
              <span className="text-[13px] font-semibold text-neutral-900">
                {l.value} <span className="ml-1 font-normal text-neutral-400">{l.pct}%</span>
              </span>
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-neutral-100">
              <div className="h-full rounded-full bg-brand-400" style={{ width: `${l.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

/* ---------- pipeline status ---------- */
const stages = [
  { label: 'Drafts', count: 3, pct: 30, bar: 'bg-warning-400', badge: 'bg-warning-100 text-warning-700' },
  { label: 'In Review', count: 5, pct: 58, bar: 'bg-neutral-300', badge: 'bg-neutral-100 text-neutral-600' },
  { label: 'Active', count: 3, pct: 42, bar: 'bg-brand-500', badge: 'bg-purple-100 text-purple-700' },
]
function PipelineStatus() {
  return (
    <Card>
      <Overline>Pipeline Status</Overline>
      <div className="mt-4 space-y-6">
        {stages.map((s) => (
          <div key={s.label}>
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-700">{s.label}</span>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${s.badge}`}>
                {s.count}
              </span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-neutral-100">
              <div className={`h-full rounded-full ${s.bar}`} style={{ width: `${s.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

/* ---------- deal cards ---------- */
function DealCard({ title, value, savings, big, highlight, className = '' }) {
  const tone =
    highlight === 'yellow'
      ? 'bg-warning-50 ring-1 ring-warning-400/40'
      : highlight === 'purple'
        ? 'bg-purple-100/50 ring-1 ring-purple-700/20'
        : 'bg-white ring-1 ring-neutral-200/70'
  return (
    <div className={`flex flex-col justify-between rounded-2xl p-4 ${tone} ${className}`}>
      <span className="text-[11px] text-neutral-500">{title}</span>
      <span
        className={`mt-1 font-semibold text-neutral-900 ${big ? 'text-[34px] leading-none' : 'text-xl'}`}
      >
        {value}
      </span>
      {savings && <span className="mt-2 text-[11px] text-neutral-400">Savings · {savings}</span>}
    </div>
  )
}
/* flat list (in mosaic order) used by the mobile/tablet single-column reflow */
const dealsList = [
  { title: 'Packaging Line Modernization', value: '$8.5M', savings: '$1.25M' },
  { title: 'Specialty Chemicals Supply', value: '$6.8M', savings: '$890K' },
  { title: 'Heavy Duty Generators', value: '$5.2M', savings: '$840K', highlight: 'yellow' },
  { title: 'CNC Machine Service', value: '$4.2M', savings: '$620K' },
  { title: 'HVAC Systems', value: '$4.2M', savings: '$450K' },
  { title: 'Forklift Fleet Renewal', value: '$4.2M', savings: '$380K', highlight: 'purple' },
  { title: 'Logistics Fleet', value: '$4.2M', savings: '$620K' },
  { title: 'Industrial Pumps', value: '$4.2M', savings: '$450K' },
  { title: 'IT Hardware Refresh', value: '$4.2M', savings: '$380K' },
]
function PipelineByValue() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? dealsList : dealsList.slice(0, 4)
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <Overline>Pipeline by Deal Value</Overline>
          <span className="text-[13px] font-semibold text-neutral-900">· $38.58M TOTAL</span>
        </div>
        <span className="text-xs text-neutral-400">11 Projects</span>
      </div>

      {/* desktop (≥1024px): original mosaic, unchanged */}
      <div className="mt-4 hidden space-y-3 lg:block">
        {/* top pair */}
        <div className="grid grid-cols-2 gap-3">
          <DealCard title="Packaging Line Modernization" value="$8.5M" savings="$1.25M" big />
          <div className="flex flex-col gap-3">
            <DealCard title="Specialty Chemicals Supply" value="$6.8M" savings="$890K" />
            <DealCard title="Heavy Duty Generators" value="$5.2M" savings="$840K" highlight="yellow" />
          </div>
        </div>
        {/* middle row */}
        <div className="grid grid-cols-3 gap-3">
          <DealCard title="CNC Machine Service" value="$4.2M" savings="$620K" />
          <DealCard title="HVAC Systems" value="$4.2M" savings="$450K" />
          <DealCard title="Forklift Fleet Renewal" value="$4.2M" savings="$380K" highlight="purple" />
        </div>
        {/* bottom row */}
        <div className="grid grid-cols-3 gap-3">
          <DealCard title="Logistics Fleet" value="$4.2M" savings="$620K" />
          <DealCard title="Industrial Pumps" value="$4.2M" savings="$450K" />
          <DealCard title="IT Hardware Refresh" value="$4.2M" savings="$380K" />
        </div>
      </div>

      {/* mobile (<640) single column · tablet (640–1023) two columns */}
      <div className="mt-4 lg:hidden">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {visible.map((d) => (
            <DealCard
              key={d.title}
              title={d.title}
              value={d.value}
              savings={d.savings}
              highlight={d.highlight}
            />
          ))}
        </div>
        {dealsList.length > 4 && (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="mt-3 w-full rounded-xl border border-neutral-200 bg-white/70 py-3 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-50"
          >
            {showAll ? 'Show fewer' : `Show all ${dealsList.length} tiles`}
          </button>
        )}
      </div>
    </Card>
  )
}

/* ---------- upcoming meetings ---------- */
const meetings = [
  { org: 'PowerForge Industries', sub: 'Heavy Duty Generators · Sun, Mar 15' },
  { org: 'ClimateTech Solutions', sub: 'HVAC Systems · Fri, Mar 20' },
  { org: 'BASF Performance Materials', sub: 'Specialty Chemicals · Mon, May 25' },
  { org: 'Toyota Material Handling', sub: 'Forklift Fleet Renewal · Thu, May 28' },
  { org: 'BASF Performance Materials', sub: 'Specialty Chemicals · Mon, May 25' },
  { org: 'Toyota Material Handling', sub: 'Forklift Fleet Renewal · Thu, May 28' },
  { org: 'BASF Performance Materials', sub: 'Specialty Chemicals · Mon, May 25' },
]
function UpcomingMeetings() {
  return (
    <Card>
      <Overline>Upcoming Meetings</Overline>
      <div className="mt-2 divide-y divide-neutral-100">
        {meetings.map((m, i) => (
          <div key={i} className="flex items-start gap-3 py-3">
            <span className="mt-0.5 shrink-0 text-neutral-400">
              <CalendarIcon />
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="text-[13px] font-semibold text-neutral-900">{m.org}</span>
              <span className="text-[12px] text-neutral-500">{m.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

/* ---------- screen ---------- */
export default function Dashboard({ onNavigate = () => {} }) {
  return (
    <AppShell active="dashboard" onNavigate={onNavigate} showLogout>
      <div className="relative mx-auto flex min-h-full max-w-[1440px] flex-col px-4 pt-6 pb-6 md:px-8 md:pt-8">
        <div className="flex flex-1 flex-col">
              {/* header */}
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h1 className="text-[22px] font-semibold tracking-[0.25px] text-neutral-900 md:text-[28px]">
                    Good evening, Carmen.
                  </h1>
                  <p className="mt-1 text-sm text-neutral-600">
                    Eight negotiations in motion · three drafts waiting ·{' '}
                    <span className="font-semibold text-neutral-900">$5.42M</span> of $7M FY26 target.
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('intake')}
                  className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800 md:w-auto md:py-2.5"
                >
                  <PlusIcon s={16} />
                  New Project
                </button>
              </div>

              {/* row 1 */}
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <SavingsDonut />
                <SavingsByLever />
                <PipelineStatus />
              </div>

              {/* row 2 */}
              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.7fr_1fr]">
                <PipelineByValue />
                <UpcomingMeetings />
              </div>
        </div>

        {/* prompt bar */}
        <ChatBar />
      </div>
    </AppShell>
  )
}
