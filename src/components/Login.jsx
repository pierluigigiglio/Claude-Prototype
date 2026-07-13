import { useState } from 'react'
import { BG_IMAGE } from '../assets/background.js'
import Logo from './Logo.jsx'

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4.5" y="10" width="15" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 10V8a4 4 0 0 1 8 0v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function EyeIcon({ off }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.75" stroke="currentColor" strokeWidth="1.6" />
      {off && (
        <path d="m4 4 16 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </svg>
  )
}

export default function Login({ onSubmit }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background photo from Figma */}
      <img
        src={BG_IMAGE}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />

      {/* Brand mark */}
      <div className="pt-16 text-center">
        <span className="text-lg font-medium tracking-tight text-neutral-400">
          Beroe Bilaterals
        </span>
      </div>

      {/* Card */}
      <div className="flex items-start justify-center px-4 pt-16">
        <div className="w-full max-w-[420px] rounded-3xl bg-white/95 px-8 py-9 shadow-elevation backdrop-blur-xl">
          {/* Logo orb */}
          <div className="mb-5 flex justify-center">
            <Logo size={88} />
          </div>

          <h1 className="mb-6 text-center text-2xl font-semibold tracking-[0.15px] text-neutral-900">
            Sign in to your account
          </h1>

          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault()
              onSubmit?.()
            }}
          >
            {/* Email */}
            <label className="flex h-11 items-center gap-2.5 rounded-xl border border-neutral-200 px-3.5 focus-within:border-neutral-400">
              <span className="text-neutral-400">
                <MailIcon />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-full w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
              />
            </label>

            {/* Password */}
            <label className="flex h-11 items-center gap-2.5 rounded-xl border border-neutral-200 px-3.5 focus-within:border-neutral-400">
              <span className="text-neutral-400">
                <LockIcon />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="h-full w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="text-neutral-400 transition-colors hover:text-neutral-500"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <EyeIcon off={!showPassword} />
              </button>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="mt-1 h-11 w-full rounded-xl bg-neutral-800 text-sm font-medium text-white transition-colors hover:bg-neutral-900"
            >
              Continue
            </button>
          </form>

          <div className="mt-5 text-center">
            <a
              href="#"
              className="text-[13px] font-medium text-neutral-900 hover:underline"
            >
              Forgot password?
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
