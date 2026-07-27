import { useState } from 'react'

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}
const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...stroke}><path d="M12 5v14M5 12h14" /></svg>
)
const MicIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...stroke}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 11a6 6 0 0 0 12 0M12 17v3" /></svg>
)
const SendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...stroke}><path d="M12 19V5M6 11l6-6 6 6" /></svg>
)

/**
 * Shared prompt / search bar used at the bottom of signed-in screens
 * (Dashboard, Projects, …). Matches the Figma "Chat" component:
 * 16px-radius white bar, plus button, input, mic, dark send button.
 * Ships with a top-margin gap so it never sits flush against content above.
 */
export default function ChatBar({ placeholder = 'Ask Anything or Search', className = '', onSubmit }) {
  const [value, setValue] = useState('')

  const submit = () => {
    if (!onSubmit) return
    onSubmit(value)
    setValue('')
  }

  return (
    <div
      className={
        'sticky bottom-0 mt-6 flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-md ' +
        className
      }
    >
      <button className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600">
        <PlusIcon />
      </button>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            submit()
          }
        }}
        placeholder={placeholder}
        className="flex-1 bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
      />
      <button className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600">
        <MicIcon />
      </button>
      <button
        onClick={submit}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-900 text-white transition-colors hover:bg-neutral-800"
      >
        <SendIcon />
      </button>
    </div>
  )
}
