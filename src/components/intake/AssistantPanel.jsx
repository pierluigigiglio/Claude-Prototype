import Logo from '../Logo.jsx'
import ChatMessage from './ChatMessage.jsx'
import AssistantResponse from './AssistantResponse.jsx'

/**
 * The Negotiation Assistant panel that opens over the lever content on the
 * /levers screen (state 13a). White rounded card: header (orb + title +
 * collapse chevron + close), then the scripted conversation — a user question
 * and the assistant's answer (AssistantResponse).
 *
 * Props:
 *  - onClose     () => void  — chevron / ✕ both close the panel (return to levers)
 *  - onAddLever  () => void  — "Add lever" in the response: adds the lever + closes
 */
const ChevronDownIcon = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
)
const CloseIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)

export default function AssistantPanel({ onClose = () => {}, onAddLever = () => {} }) {
  return (
    <div className="rounded-3xl bg-white/95 shadow-md backdrop-blur-sm">
      {/* header */}
      <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <Logo size={22} />
          <span className="text-[15px] font-semibold text-neutral-900">Negotiation Assistant</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Collapse assistant"
            className="flex h-7 w-7 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
          >
            <ChevronDownIcon />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assistant"
            className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-100 text-neutral-500 transition-colors hover:bg-neutral-200 hover:text-neutral-700"
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      {/* conversation */}
      <div className="px-5 py-5">
        <ChatMessage
          name="Timeyin"
          time="12:30 PM"
          text="Where can we give ground on the old GX2 controllers?"
        />
        <div className="mt-6">
          <AssistantResponse onAddLever={onAddLever} />
        </div>
      </div>
    </div>
  )
}
