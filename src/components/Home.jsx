import { useState } from 'react'
import AppShell from './AppShell.jsx'

/* ---------- icons ---------- */
const iconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const MicIcon = () => (
  <svg {...iconProps} width="18" height="18"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 11a6 6 0 0 0 12 0M12 17v3" /></svg>
)
const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="m21 3-9 18-2.5-7.5L2 11 21 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
)
const PlusIcon = () => (
  <svg {...iconProps} width="22" height="22"><path d="M12 5v14M5 12h14" /></svg>
)
const CheckCircleIcon = () => (
  <svg {...iconProps} width="22" height="22"><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg>
)
const DashboardIcon = () => (
  <svg {...iconProps} width="22" height="22"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>
)
const StarIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="#facc15" stroke="#facc15" strokeWidth="1"><path d="m12 3 2.6 5.6 6 .7-4.4 4.2 1.2 6L12 16.8 6.6 19.5l1.2-6L3.4 9.3l6-.7L12 3Z" /></svg>
)

/* ---------- quick action card ---------- */
function ActionCard({ icon: Icon, title, subtitle, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-1 flex-col items-center gap-2 rounded-2xl bg-white/90 px-4 py-6 text-center shadow-md backdrop-blur-sm transition-transform hover:-translate-y-0.5"
    >
      <span className="text-neutral-400">
        <Icon />
      </span>
      <span className="text-[15px] font-semibold text-neutral-900">{title}</span>
      <span className="text-xs text-neutral-500">{subtitle}</span>
    </button>
  )
}

/* ---------- project row ---------- */
function ProjectCard({ title, company, value, status, statusColor, starred }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white/90 px-6 py-4 shadow-md backdrop-blur-sm">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1.5">
          <span className="text-[15px] font-semibold text-neutral-900">{title}</span>
          {starred && <StarIcon />}
        </div>
        <span className="text-[13px] text-neutral-500">{company}</span>
        <div className="mt-1 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: statusColor }} />
          <span className="text-xs text-neutral-500">{status}</span>
        </div>
      </div>
      <span className="text-[15px] font-semibold text-neutral-900">{value}</span>
    </div>
  )
}

export default function Home({ onNavigate = () => {} }) {
  const [prompt, setPrompt] = useState('Show me all my projects')

  return (
    <AppShell active="home" onNavigate={onNavigate}>
      <div className="relative mx-auto flex min-h-full max-w-[760px] flex-col px-6 pt-24 pb-12">
            {/* greeting */}
            <h1 className="text-center text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
              Good evening, Carmen.
            </h1>
            <p className="mt-2 text-center text-neutral-500">What would you like to do?</p>

            {/* prompt input */}
            <div className="mt-8 rounded-3xl bg-white px-5 py-4 shadow-[0_2px_4px_-1px_rgba(17,22,42,0.08),0_10px_30px_-6px_rgba(17,22,42,0.12)]">
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-transparent text-[15px] text-neutral-900 outline-none placeholder:text-neutral-400"
                placeholder="Ask anything…"
              />
              <div className="mt-4 flex items-center justify-between">
                <button className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-400 hover:bg-neutral-100">
                  <MicIcon />
                </button>
                <button className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-white transition-colors hover:bg-neutral-800">
                  <SendIcon />
                </button>
              </div>
            </div>

            {/* action cards */}
            <div className="mt-6 flex gap-4">
              <ActionCard
                icon={PlusIcon}
                title="Start a new project"
                subtitle="Fresh slate"
                onClick={() => onNavigate('intake')}
              />
              <ActionCard
                icon={CheckCircleIcon}
                title="See all projects"
                subtitle="Browse your portfolio"
                onClick={() => onNavigate('projects')}
              />
              <ActionCard
                icon={DashboardIcon}
                title="Go to dashboard"
                subtitle="At-a-glance overview"
                onClick={() => onNavigate('dashboard')}
              />
            </div>

            {/* jump back in */}
            <div className="mt-10">
              <p className="mb-4 text-center text-xs font-normal uppercase tracking-[0.2em] text-neutral-400">
                Jump back in
              </p>
              <div className="flex flex-col gap-4">
                <ProjectCard
                  title="Heavy Duty Generators"
                  company="PowerForge Industries"
                  value="$5.2M"
                  status="Game plan ready"
                  statusColor="#22c55e"
                  starred
                />
                <ProjectCard
                  title="IT Hardware Refresh"
                  company="Dell Technologies Procurement"
                  value="$1.6M"
                  status="Setup in progress"
                  statusColor="#facc15"
                />
              </div>
            </div>
          </div>
    </AppShell>
  )
}
