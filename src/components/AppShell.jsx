import { BG_IMAGE } from '../assets/background.js'
import Sidebar from './Sidebar.jsx'

/**
 * App shell for every signed-in screen: gray page bg, a white rounded panel,
 * the left Sidebar, and the background-photo card inset with a white band
 * (padding) around it and its own rounded corners.
 *
 * New screens should render their content inside <AppShell>, typically wrapped
 * in a `relative mx-auto flex min-h-full max-w-[...] flex-col ...` container so
 * the content sits on top of the background card.
 */
export default function AppShell({ active, onNavigate = () => {}, showLogout = false, children }) {
  return (
    <div className="flex min-h-screen bg-neutral-100 p-2">
      <div className="flex w-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm md:flex-row">
        <Sidebar active={active} onNavigate={onNavigate} showLogout={showLogout} />

        {/* background-photo card — inset with a white band, own rounded corners */}
        <div className="min-w-0 flex-1 p-2">
          <div className="relative h-full overflow-y-auto rounded-3xl">
            <div className="relative min-h-full">
              <img
                src={BG_IMAGE}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
