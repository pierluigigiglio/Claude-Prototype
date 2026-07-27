import { useState } from 'react'

/**
 * The assistant's answer inside the Negotiation Assistant panel: a collapsed
 * "Thought for…" reasoning row, the answer body (paragraphs + one bullet list),
 * and the "Add lever" action with its helper line.
 *
 * All copy is hardcoded for the prototype (the scripted GX2-concession answer).
 *
 * Props:
 *  - onAddLever  () => void  — promotes the recommended lever + closes the panel
 */
const ChevronRightIcon = ({ open, s = 15 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={'transition-transform duration-200 ' + (open ? 'rotate-90' : '')}
  >
    <path d="m9 6 6 6-6 6" />
  </svg>
)
const PlusIcon = ({ s = 15 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
)

const PARAS_TOP = [
  'Yes. There is a $134K-per-year concession sitting on the table that PowerForge already agreed to and your team never switched on.',
  'It traces back to session 2 of the Heavy Duty Generators negotiation, on March 27, 2026.',
  'In a side conversation between Tomasz Krawczyk on our side and Rohan Mehta from PowerForge, PowerForge offered a $134K annual efficiency concession on the 1.5MW and 2MW units. The catch was a single dependency.',
  'The concession was contingent on BSH releasing the GX2 controller for use in PowerForge’s integrated configuration, with the internal GX2 release scheduled for January 2026. Once that release is live, the concession activates as a contract amendment.',
]

const BULLETS = [
  'The offer is documented and real, not a verbal maybe. It came directly from Mehta in session, with Holloway leading PowerForge’s commercial side.',
  'It is still open as risk R-4, listed as Pending in the register, owner Krawczyk. It was never activated.',
  'The only gate is the GX2 release, which was already on the internal roadmap for January 2026.',
  'An open action item already exists to confirm the GX2 date with the BSH product team and notify PowerForge to trigger it.',
]

const PARAS_BOTTOM = [
  'This is your easiest win in the file. You are not asking PowerForge for anything new.',
  'You are collecting on value they already conceded, which means low resistance and no fresh give from your side.',
  'To switch it on:',
  'confirm the GX2 release date with the BSH product team, verify the side-agreement terms in the session 2 record, notify Holloway that the release is in effect, then fold the $134K per year in as a contract amendment and close out R-4.',
  'Against the $12.3M TVO, that is roughly 1.1% of total value recovered for a single email and a signature.',
]

export default function AssistantResponse({ onAddLever = () => {} }) {
  const [reasoningOpen, setReasoningOpen] = useState(false)

  return (
    <div>
      {/* collapsed reasoning row */}
      <button
        type="button"
        onClick={() => setReasoningOpen((v) => !v)}
        className="flex items-center gap-1.5 text-[13px] font-medium text-neutral-500 transition-colors hover:text-neutral-700"
      >
        Thought for 1m 13s
        <ChevronRightIcon open={reasoningOpen} />
      </button>
      {reasoningOpen && (
        <div className="mt-2 rounded-xl bg-neutral-50 px-4 py-3 text-[12px] leading-relaxed text-neutral-500">
          Reviewed the Heavy Duty Generators negotiation record, session transcripts, the risk
          register and open action items to find already-conceded value that has not yet been
          captured.
        </div>
      )}

      {/* answer body */}
      <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-neutral-700">
        {PARAS_TOP.map((p) => (
          <p key={p}>{p}</p>
        ))}

        <p className="font-semibold text-neutral-900">Where it stands today:</p>
        <ul className="list-disc space-y-2 pl-5">
          {BULLETS.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        {PARAS_BOTTOM.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {/* action */}
      <div className="mt-6">
        <button
          type="button"
          onClick={onAddLever}
          className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-neutral-800"
        >
          Add lever
          <PlusIcon />
        </button>
        <p className="mt-2 text-[12px] leading-relaxed text-neutral-400">
          Adds “Activate the GX2-controller efficiency concession” to your Integrative levers as a
          Strong Fit, worth about $134K per year.
        </p>
      </div>
    </div>
  )
}
