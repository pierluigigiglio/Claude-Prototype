import { useRef, useState } from 'react'
import IntakeLayout, { useIntake } from './intake/IntakeLayout.jsx'
import IntakeFooter from './intake/IntakeFooter.jsx'

/* ---------- icons ---------- */
const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}
const UploadIcon = ({ s = 20 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M12 15V4M8 8l4-4 4 4" />
  </svg>
)
const FileIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <path d="M14 3v5h5" />
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
  </svg>
)
const CheckIcon = ({ s = 13 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}><path d="m5 12 5 5 9-11" /></svg>
)
const CloseIcon = ({ s = 15 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
const MailIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)
const DocCheckIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <path d="M14 3v5h5" />
    <path d="M19 12V8l-5-5H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5" />
    <path d="m14 18 2 2 4-4" />
  </svg>
)
const BarChartIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <path d="M4 20V4M4 20h16" />
    <path d="M8 20v-6M13 20V8M18 20v-9" />
  </svg>
)
const TargetIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="12" cy="12" r="0.6" fill="currentColor" stroke="none" />
  </svg>
)
const TrendIcon = ({ s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...stroke}>
    <path d="m3 17 6-6 4 4 8-8" />
    <path d="M15 7h6v6" />
  </svg>
)

/* ---------- demo data ---------- */
const ACCEPT = '.pdf,.docx,.xlsx,.csv,.txt,.md,.json'
const HELP_ROWS = [
  {
    Icon: MailIcon,
    label: 'Current supplier messages about this contract',
    desc: 'emails, quotes, proposals, RFQ replies.',
  },
  {
    Icon: DocCheckIcon,
    label: 'Past negotiation outcomes with this supplier',
    desc: 'signed contracts, amendments, agreed terms.',
  },
  {
    Icon: BarChartIcon,
    label: 'Any market or supplier intelligence you hold',
    desc: 'benchmarks, cost breakdowns, analyst reports.',
  },
  {
    Icon: TargetIcon,
    label: 'Internal strategy notes',
    desc: 'your target, walk-away point, and must-haves.',
  },
  {
    Icon: TrendIcon,
    label: 'Pricing and spend history',
    desc: 'what you have paid, volumes, and price movements over time.',
  },
]

/* ---------- helpers ---------- */
function formatBytes(bytes) {
  if (!bytes) return '0 KB'
  const kb = bytes / 1024
  if (kb < 1024) return `${Math.max(1, Math.round(kb))} KB`
  return `${(kb / 1024).toFixed(1)} MB`
}

/* ---------- Dropzone ---------- */
function Dropzone({ onFiles }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    if (e.dataTransfer.files?.length) onFiles(e.dataTransfer.files)
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={
        'flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-colors ' +
        (dragging ? 'border-brand-300 bg-brand-25' : 'border-neutral-200 bg-neutral-50')
      }
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ACCEPT}
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) onFiles(e.target.files)
          e.target.value = '' // allow re-selecting the same file
        }}
      />
      <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-500">
        <UploadIcon />
      </span>
      <p className="mt-4 text-[14px] text-neutral-600">
        Drag and drop a file, or{' '}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="font-semibold text-neutral-900 underline-offset-2 hover:underline"
        >
          Browse
        </button>
      </p>
      <p className="mt-1 text-[12px] text-neutral-400">
        PDF, DOCX, XLSX, CSV, TXT/MD, or JSON. Up to 20 files.
      </p>
    </div>
  )
}

/* ---------- FileRow ---------- */
function FileRow({ name, size, onRemove }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-3 py-2.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500">
        <FileIcon />
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[14px] font-medium text-neutral-900">{name}</div>
        <div className="text-[12px] text-neutral-400">{formatBytes(size)}</div>
      </div>
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success-100 px-2 py-1 text-[12px] font-medium text-success-700">
        <CheckIcon />
        Added
      </span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${name}`}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
      >
        <CloseIcon />
      </button>
    </div>
  )
}

/* ---------- HelpRow ---------- */
function HelpRow({ Icon, label, desc }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-brand-500">
        <Icon />
      </span>
      <p className="text-[14px] leading-relaxed text-neutral-400">
        <span className="font-semibold text-neutral-900">{label}</span> - {desc}
      </p>
    </div>
  )
}

/* ---------- screen ---------- */
export default function IntakeDocuments({ onNavigate = () => {} }) {
  const { uploadedFiles, addFiles, removeFile } = useIntake()

  return (
    <IntakeLayout onNavigate={onNavigate} chatPlaceholder="Can I skip uploads for now?">
      {/* header */}
      <h1 className="text-[28px] font-semibold tracking-[0.25px] text-neutral-900">
        Add supporting documents
      </h1>

      {/* main card */}
      <div className="mt-6 rounded-3xl bg-white/95 p-6 shadow-md backdrop-blur-sm">
        <Dropzone onFiles={addFiles} />

        {/* uploaded file rows */}
        {uploadedFiles.length > 0 && (
          <div className="mt-4 flex flex-col gap-2">
            {uploadedFiles.map((f) => (
              <FileRow key={f.id} name={f.name} size={f.size} onRemove={() => removeFile(f.id)} />
            ))}
          </div>
        )}

        {/* what helps most */}
        <div className="mt-8">
          <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-neutral-400">
            What helps most
          </span>
          <h2 className="mt-2 text-[16px] font-semibold text-neutral-900">
            To get the sharpest read on your position, share whatever you have.
          </h2>

          <div className="mt-5 flex flex-col gap-4">
            {HELP_ROWS.map((row) => (
              <HelpRow key={row.label} {...row} />
            ))}
          </div>

          <p className="mt-6 text-[13px] leading-relaxed text-neutral-400">
            The more context you add, the better your guidance fits your actual negotiation.
          </p>
        </div>

        {/* footer actions */}
        <IntakeFooter
          backLabel="Go Back"
          backAction={() => onNavigate('intake-intent')}
          primaryLabel="Continue"
          primaryAction={() => onNavigate('diagnostic')}
        />
      </div>
    </IntakeLayout>
  )
}
