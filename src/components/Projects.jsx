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
const ArrowRightIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...stroke}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

/* ---------- primitives ---------- */
function Overline({ children, className = '' }) {
  return (
    <span className={`text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-400 ${className}`}>
      {children}
    </span>
  )
}

/* ---------- data ---------- */
const tabs = [
  { label: 'All', count: 11, badge: 'bg-neutral-100 text-neutral-500' },
  { label: 'Draft', count: 3, badge: 'bg-neutral-100 text-neutral-500' },
  { label: 'In Review', count: 5, badge: 'bg-warning-100 text-warning-700' },
  { label: 'Active', count: 3, badge: 'bg-success-100 text-success-700' },
]

const groups = [
  {
    label: 'Drafts',
    count: 3,
    bar: 'bg-warning-400',
    action: 'Resume setup',
    actionColor: 'text-warning-600',
    projects: [
      { title: 'Heavy Duty Generators', company: 'PowerForge Industries', progress: 14, value: '$5.2M', savings: '$840K', nextStep: 'Game plan ready', next: 'Mar 15' },
      { title: 'Logistics Fleet', company: 'GlobalGen Corp', progress: 18, value: '$2.4M', savings: '$180K', nextStep: 'Setup in progress', next: 'May 24' },
      { title: 'IT Hardware Refresh', company: 'Dell Technologies Procurement', progress: 12, value: '$1.6M', savings: '$240K', nextStep: 'Setup in progress', next: 'May 23' },
    ],
  },
  {
    label: 'In Motion',
    count: 3,
    bar: 'bg-[#6d28d9]',
    action: 'Continue negotiation',
    actionColor: 'text-blue-600',
    projects: [
      { title: 'Packaging Line Modernization', company: 'Bosch Packaging Technology', progress: 55, value: '$8.5M', savings: '$1.25M', nextStep: 'Levers recommended, waiting for your decision', next: 'May 20' },
      { title: 'Forklift Fleet Renewal', company: 'Toyota Material Handling Europe', progress: 65, value: '$2.8M', savings: '$380K', nextStep: 'Game plan in progress', next: 'May 28' },
      { title: 'Pallet & Crating Logistics', company: '—', progress: 80, value: '$680K', savings: '—', nextStep: 'Game plan ready', next: 'Jun 1' },
    ],
  },
]

/* ---------- project row ---------- */
function ProjectRow({ p, group }) {
  return (
    <>
      {/* ── DESKTOP (≥1024): 5-column grid row ── */}
      <div className="hidden grid-cols-[1.6fr_1.3fr_1fr_1.5fr_150px] items-center gap-6 rounded-2xl bg-white/90 px-6 py-4 shadow-md backdrop-blur-sm lg:grid">
        {/* title */}
        <div>
          <span className="inline-block rounded-full bg-warning-100 px-2 py-0.5 text-[10px] font-semibold text-warning-700">
            High
          </span>
          <div className="mt-1.5 text-[15px] font-semibold text-neutral-900">{p.title}</div>
          <div className="text-[13px] text-neutral-500">{p.company}</div>
        </div>

        {/* progress */}
        <div>
          <div className="flex items-center justify-between">
            <Overline>Progress</Overline>
            <span className="text-[13px] font-semibold text-neutral-900">{p.progress}%</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-neutral-200/70">
            <div className={`h-full rounded-full ${group.bar}`} style={{ width: `${p.progress}%` }} />
          </div>
        </div>

        {/* deal value */}
        <div>
          <Overline>Deal Value</Overline>
          <div className="mt-1 text-[17px] font-semibold text-neutral-900">{p.value}</div>
          <div className="text-[12px] text-neutral-400">
            Savings · <span className="font-medium text-neutral-500">{p.savings}</span>
          </div>
        </div>

        {/* next step */}
        <div>
          <Overline>Next Step</Overline>
          <div className="mt-1 text-[13px] leading-snug text-neutral-700">{p.nextStep}</div>
        </div>

        {/* right actions */}
        <div className="flex flex-col items-end gap-2 text-right">
          <span className="text-[12px] text-neutral-400">Next · {p.next}</span>
          <button className={`inline-flex items-center gap-1 text-[13px] font-semibold ${group.actionColor}`}>
            {group.action}
            <ArrowRightIcon />
          </button>
        </div>
      </div>

      {/* ── MOBILE / TABLET (<1024): stacked card ── */}
      <div className="flex flex-col gap-4 rounded-2xl bg-white/90 p-5 shadow-md backdrop-blur-sm lg:hidden">
        {/* top line: priority chip + next date */}
        <div className="flex items-center justify-between gap-3">
          <span className="inline-block rounded-full bg-warning-100 px-2 py-0.5 text-[10px] font-semibold text-warning-700">
            High
          </span>
          <span className="text-[12px] text-neutral-400">Next · {p.next}</span>
        </div>

        {/* title + supplier */}
        <div>
          <div className="text-[16px] font-semibold text-neutral-900">{p.title}</div>
          <div className="text-[13px] text-neutral-500">{p.company}</div>
        </div>

        {/* progress */}
        <div>
          <div className="flex items-center justify-between">
            <Overline>Progress</Overline>
            <span className="text-[13px] font-semibold text-neutral-900">{p.progress}%</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-neutral-200/70">
            <div className={`h-full rounded-full ${group.bar}`} style={{ width: `${p.progress}%` }} />
          </div>
        </div>

        {/* deal value + savings side by side */}
        <div className="flex items-start gap-6">
          <div>
            <Overline>Deal Value</Overline>
            <div className="mt-1 text-[17px] font-semibold text-neutral-900">{p.value}</div>
          </div>
          <div>
            <Overline>Savings</Overline>
            <div className="mt-1 text-[17px] font-semibold text-neutral-700">{p.savings}</div>
          </div>
        </div>

        {/* next step */}
        <div>
          <Overline>Next Step</Overline>
          <div className="mt-1 text-[13px] leading-snug text-neutral-700">{p.nextStep}</div>
        </div>

        {/* action — full-width tap target */}
        <button
          className={`flex w-full items-center justify-center gap-1.5 rounded-xl bg-neutral-50 py-3 text-[13px] font-semibold ${group.actionColor}`}
        >
          {group.action}
          <ArrowRightIcon />
        </button>
      </div>
    </>
  )
}

/* ---------- screen ---------- */
export default function Projects({ onNavigate = () => {} }) {
  const [activeTab, setActiveTab] = useState('All')

  return (
    <AppShell active="projects" onNavigate={onNavigate} showLogout>
      <div className="relative mx-auto flex min-h-full max-w-[1440px] flex-col px-4 pt-6 pb-6 md:px-8 md:pt-8">
        <div className="flex flex-1 flex-col">
        {/* header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-[22px] font-semibold tracking-[0.25px] text-neutral-900 md:text-[28px]">All projects</h1>
            <p className="mt-1 text-sm text-neutral-600">
              11 projects · sorted by deal value within each status group.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
            {/* filter tabs — horizontally scrollable chip row on mobile */}
            <div className="-mx-4 flex items-center gap-1 overflow-x-auto px-4 [-ms-overflow-style:none] [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
              {tabs.map((t) => {
                const active = t.label === activeTab
                return (
                  <button
                    key={t.label}
                    onClick={() => setActiveTab(t.label)}
                    className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors md:py-1.5 ${
                      active ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-600 hover:text-neutral-900'
                    }`}
                  >
                    {t.label}
                    <span className={`rounded-full px-1.5 text-[11px] font-semibold ${t.badge}`}>{t.count}</span>
                  </button>
                )
              })}
            </div>

            <button
              onClick={() => onNavigate('intake')}
              className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800 md:w-auto md:py-2.5"
            >
              <PlusIcon s={16} />
              Add Projects
            </button>
          </div>
        </div>

        {/* grouped list */}
        <div className="mt-8 flex flex-col gap-8">
          {groups.map((group) => (
            <div key={group.label}>
              <Overline className="ml-1">
                {group.label} · {group.count}
              </Overline>
              <div className="mt-3 flex flex-col gap-3">
                {group.projects.map((p) => (
                  <ProjectRow key={p.title} p={p} group={group} />
                ))}
              </div>
            </div>
          ))}
        </div>
        </div>

        {/* prompt bar */}
        <ChatBar />
      </div>
    </AppShell>
  )
}
