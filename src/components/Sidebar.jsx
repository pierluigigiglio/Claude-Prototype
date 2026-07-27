import { useState } from 'react'
import Logo from './Logo.jsx'

const iconProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const HomeIcon = () => (
  <svg {...iconProps}><path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /></svg>
)
const GridIcon = () => (
  <svg {...iconProps}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>
)
const FolderIcon = () => (
  <svg {...iconProps}><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /></svg>
)
const SearchIcon = () => (
  <svg {...iconProps}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
)
const UserPlusIcon = () => (
  <svg {...iconProps}><circle cx="9" cy="8" r="3.5" /><path d="M3.5 20a5.5 5.5 0 0 1 11 0M16 11l2 2 3.5-3.5" /></svg>
)
const HelpIcon = () => (
  <svg {...iconProps}><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 0 1 4.5 1.5c0 1.7-2.5 2-2.5 3.5" /><circle cx="12" cy="17.5" r="0.6" fill="currentColor" stroke="none" /></svg>
)
const UserIcon = () => (
  <svg {...iconProps}><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>
)
const LogoutIcon = () => (
  <svg {...iconProps}><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" /><path d="M10 17l5-5-5-5M15 12H3" /></svg>
)
const ChevronLeftIcon = () => (
  <svg {...iconProps}><path d="m15 6-6 6 6 6" /></svg>
)
const MenuIcon = () => (
  <svg {...iconProps}><path d="M4 6h16M4 12h16M4 18h16" /></svg>
)
const CloseIcon = () => (
  <svg {...iconProps}><path d="M6 6l12 12M18 6 6 18" /></svg>
)

const primaryItems = [
  { id: 'home', icon: HomeIcon, label: 'Home' },
  { id: 'dashboard', icon: GridIcon, label: 'Dashboard' },
  { id: 'projects', icon: FolderIcon, label: 'Projects' },
]

const utilityItems = [
  { icon: SearchIcon, label: 'Search' },
  { icon: UserPlusIcon, label: 'Invite collaborators' },
  { icon: HelpIcon, label: 'Help' },
]

function NavItem({ icon: Icon, label, active, danger, expanded, onClick }) {
  const iconColor = active
    ? 'text-neutral-900'
    : danger
      ? 'text-error-600'
      : 'text-neutral-500 group-hover:text-neutral-700'
  const textColor = active ? 'text-neutral-900' : danger ? 'text-error-600' : 'text-neutral-700'
  return (
    <button
      onClick={onClick}
      className={
        'group flex h-14 w-full shrink-0 items-center rounded-lg transition-colors ' +
        (expanded ? 'gap-3 px-4 ' : 'justify-center ') +
        (active ? 'bg-neutral-100' : 'hover:bg-neutral-50')
      }
    >
      <span className={'shrink-0 transition-colors ' + iconColor}>
        <Icon />
      </span>
      <span
        className={
          'overflow-hidden whitespace-nowrap text-[16px] leading-6 tracking-[0.08px] transition-[width,opacity] duration-200 ' +
          textColor +
          ' ' +
          (expanded ? 'w-auto opacity-100' : 'w-0 opacity-0')
        }
      >
        {label}
      </span>
    </button>
  )
}

/* Primary + utility + account groups, shared by the desktop rail and the
 * mobile drawer. `expanded` controls whether labels are visible. */
function NavGroups({ expanded, active, onNavigate, showLogout }) {
  return (
    <>
      {/* primary nav */}
      <div className="mt-4 flex flex-col gap-1">
        {primaryItems.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            expanded={expanded}
            active={active === item.id}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </div>

      <div className="flex-1" />

      {/* utility + account */}
      <div className="flex flex-col gap-1">
        {utilityItems.map((item) => (
          <NavItem key={item.label} icon={item.icon} label={item.label} expanded={expanded} />
        ))}

        <div className="my-2 h-px bg-neutral-100" />

        <NavItem icon={UserIcon} label="Account" expanded={expanded} />
        {showLogout && (
          <NavItem
            icon={LogoutIcon}
            label="Sign out"
            danger
            expanded={expanded}
            onClick={() => onNavigate('login')}
          />
        )}
      </div>
    </>
  )
}

export default function Sidebar({ active = 'home', onNavigate = () => {}, showLogout = false }) {
  const [expanded, setExpanded] = useState(false) // desktop hover-expand
  const [mobileOpen, setMobileOpen] = useState(false) // mobile drawer

  const closeMobile = () => setMobileOpen(false)
  const navAndClose = (id) => {
    onNavigate(id)
    closeMobile()
  }

  return (
    <>
      {/* ── MOBILE top bar (<768px): hamburger + brand ── */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-neutral-100 bg-white px-3 md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="flex h-11 w-11 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-neutral-100"
        >
          <MenuIcon />
        </button>
        <div className="flex items-center gap-2">
          <Logo size={30} />
          <span className="text-[17px] font-semibold text-neutral-900">Max</span>
        </div>
        {/* spacer to keep brand centered opposite the hamburger */}
        <div className="w-11" />
      </div>

      {/* ── DESKTOP / TABLET rail (≥768px): unchanged hover-expand behavior ── */}
      <div className="relative z-30 hidden w-14 shrink-0 md:block">
        <nav
          onMouseEnter={() => setExpanded(true)}
          onMouseLeave={() => setExpanded(false)}
          className={
            'absolute left-0 top-0 flex h-full flex-col overflow-hidden bg-white px-2 py-4 transition-[width] duration-200 ' +
            (expanded ? 'w-60 shadow-[6px_0_28px_-12px_rgba(17,22,42,0.22)]' : 'w-14')
          }
        >
          {/* brand */}
          <div
            className={
              'flex h-14 shrink-0 items-center ' +
              (expanded ? 'justify-between px-2' : 'justify-center')
            }
          >
            <div className={'flex items-center ' + (expanded ? 'gap-3' : '')}>
              <Logo size={40} />
              <span
                className={
                  'overflow-hidden whitespace-nowrap text-[18px] font-semibold leading-7 tracking-[0.03px] text-neutral-900 transition-[width,opacity] duration-200 ' +
                  (expanded ? 'w-auto opacity-100' : 'w-0 opacity-0')
                }
              >
                Max
              </span>
            </div>
            {expanded && (
              <button
                onClick={() => setExpanded(false)}
                className="flex items-center justify-center rounded-lg bg-neutral-50 p-2 text-neutral-500 transition-colors hover:text-neutral-700"
                aria-label="Collapse menu"
              >
                <ChevronLeftIcon />
              </button>
            )}
          </div>

          <NavGroups
            expanded={expanded}
            active={active}
            onNavigate={onNavigate}
            showLogout={showLogout}
          />
        </nav>
      </div>

      {/* ── MOBILE drawer (<768px): full rail slides in over content ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-neutral-900/40" onClick={closeMobile} />
          <nav className="absolute left-0 top-0 flex h-full w-64 max-w-[80%] flex-col overflow-y-auto bg-white px-3 py-4 shadow-xl">
            {/* brand + close */}
            <div className="flex h-14 shrink-0 items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <Logo size={36} />
                <span className="text-[18px] font-semibold text-neutral-900">Max</span>
              </div>
              <button
                type="button"
                onClick={closeMobile}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100"
              >
                <CloseIcon />
              </button>
            </div>

            <NavGroups
              expanded
              active={active}
              onNavigate={navAndClose}
              showLogout={showLogout}
            />
          </nav>
        </div>
      )}
    </>
  )
}
