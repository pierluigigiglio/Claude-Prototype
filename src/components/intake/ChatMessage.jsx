/**
 * A single user chat message inside the Negotiation Assistant panel:
 * a right-aligned light-gray bubble with the author name + timestamp above it.
 *
 * Props:
 *  - name  string
 *  - time  string (e.g. "12:30 PM")
 *  - text  string
 */
export default function ChatMessage({ name, time, text }) {
  return (
    <div className="flex flex-col items-end">
      <div className="mb-1 flex items-center gap-2">
        <span className="text-[12px] font-semibold text-neutral-700">{name}</span>
        <span className="text-[11px] uppercase tracking-wide text-neutral-400">{time}</span>
      </div>
      <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-neutral-100 px-4 py-2.5 text-[14px] leading-relaxed text-neutral-800">
        {text}
      </div>
    </div>
  )
}
