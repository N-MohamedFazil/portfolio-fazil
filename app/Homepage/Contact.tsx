'use client'
import React, { useState } from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
type FormState = 'idle' | 'sending' | 'success' | 'error'

// ---------------------------------------------------------------------------
// Existing contact-link data (unchanged)
// ---------------------------------------------------------------------------
const contactLinks = [
  {
    id: 'email',
    label: 'Email',
    value: 'Mohdfazil1802@gmail.com',
    href: 'mailto:Mohdfazil1802@gmail.com',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: 'from-rose-500 to-pink-600',
    hoverBg: 'hover:bg-rose-50 dark:hover:bg-rose-900/20',
    hoverBorder: 'hover:border-rose-300 dark:hover:border-rose-700',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: '[ADD YOUR LINKEDIN URL]',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: 'from-blue-600 to-blue-700',
    hoverBg: 'hover:bg-blue-50 dark:hover:bg-blue-900/20',
    hoverBorder: 'hover:border-blue-300 dark:hover:border-blue-700',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'View my repositories',
    href: '[ADD YOUR GITHUB URL]',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
      </svg>
    ),
    color: 'from-slate-700 to-slate-900',
    hoverBg: 'hover:bg-slate-50 dark:hover:bg-slate-700/50',
    hoverBorder: 'hover:border-slate-400 dark:hover:border-slate-500',
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+91 9003519707',
    href: 'tel:+919003519707',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    color: 'from-emerald-500 to-teal-600',
    hoverBg: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20',
    hoverBorder: 'hover:border-emerald-300 dark:hover:border-emerald-700',
  },
]

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function Contact() {
  // ── Form state ────────────────────────────────────────────────────────────
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [formState, setFormState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  // ── Handlers ──────────────────────────────────────────────────────────────
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormState('sending')
    setErrorMsg('')

    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_URL

    try {
      const res = await fetch(endpoint as string, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      })

      if (res.ok) {
        setFormState('success')
        setName('')
        setEmail('')
        setMessage('')
      } else {
        const data = await res.json().catch(() => ({}))
        setErrorMsg(
          (data as { error?: string }).error ||
            'Something went wrong. Please try again.'
        )
        setFormState('error')
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.')
      setFormState('error')
    }
  }

  // ── Shared input classes ───────────────────────────────────────────────────
  const inputBase =
    'w-full rounded-xl px-4 py-3 text-sm bg-slate-900 dark:bg-slate-900 text-slate-100 placeholder-slate-500 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'

  const isSending = formState === 'sending'

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <section id="contact" className="py-24 px-6 bg-white dark:bg-slate-800">
      <div className="max-w-4xl mx-auto">

        {/* ── Section heading ── */}
        <div className="mb-14 text-center">
          <p className="text-indigo-600 dark:text-indigo-400 text-xs font-semibold tracking-[0.3em] uppercase mb-2">
            Say Hello
          </p>
          <h2 className="text-4xl font-extrabold text-slate-800 dark:text-white">
            Get in Touch
          </h2>
          <div className="mt-4 mx-auto w-14 h-1 bg-indigo-600 rounded-full" />
          <p className="mt-5 text-slate-500 dark:text-slate-400 text-base max-w-lg mx-auto leading-relaxed">
            I&apos;m open to Data Analyst roles, internship opportunities, and project collaborations.
            Feel free to reach out — I&apos;d love to connect!
          </p>
        </div>

        {/* ── Contact form ── */}
        <div className="mb-10 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-8">

          {formState === 'success' ? (
            /* Success message */
            <div
              id="contact-form-success"
              className="flex flex-col items-center gap-4 py-8 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-xl font-bold text-slate-800 dark:text-white">Message sent!</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Thanks! I&apos;ll get back to you soon.
              </p>
              <button
                id="contact-form-send-another"
                onClick={() => setFormState('idle')}
                className="mt-2 text-indigo-500 dark:text-indigo-400 text-sm font-semibold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            /* Form */
            <form id="contact-form" onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

              {/* Name + Email row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-semibold text-slate-400 uppercase tracking-widest"
                  >
                    Name <span className="text-indigo-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isSending}
                    className={inputBase}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-semibold text-slate-400 uppercase tracking-widest"
                  >
                    Email <span className="text-indigo-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSending}
                    className={inputBase}
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-semibold text-slate-400 uppercase tracking-widest"
                >
                  Message <span className="text-indigo-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="Tell me what you have in mind…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={isSending}
                  className={`${inputBase} resize-none`}
                />
              </div>

              {/* Error banner */}
              {formState === 'error' && (
                <div
                  id="contact-form-error"
                  role="alert"
                  className="flex items-start gap-3 rounded-xl bg-rose-900/30 border border-rose-700/50 px-4 py-3 text-rose-300 text-sm"
                >
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  </svg>
                  {errorMsg}
                </div>
              )}

              {/* Submit button */}
              <button
                id="contact-form-submit"
                type="submit"
                disabled={isSending}
                className="self-end px-8 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed transition-all duration-300 rounded-full font-semibold text-white text-sm shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5 flex items-center gap-2"
              >
                {isSending ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Sending…
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          )}
        </div>

        {/* ── Fallback: contact cards grid (unchanged) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {contactLinks.map((link) => (
            <a
              key={link.id}
              id={`contact-${link.id}`}
              href={link.href}
              target={link.id !== 'phone' && link.id !== 'email' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`group flex items-center gap-4 p-5 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 ${link.hoverBg} ${link.hoverBorder}`}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center text-white shadow-md flex-shrink-0`}>
                {link.icon}
              </div>
              {/* Text */}
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-0.5">
                  {link.label}
                </p>
                <p className="text-slate-700 dark:text-slate-200 font-semibold text-sm truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {link.value}
                </p>
              </div>
              {/* Arrow */}
              <svg className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-indigo-400 transition-colors ml-auto flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}
        </div>

        {/* Footer note */}
        <p className="mt-12 text-center text-slate-400 dark:text-slate-500 text-sm">
          Based in <span className="font-medium text-slate-600 dark:text-slate-300">Chennai, Tamil Nadu, India</span> · Available for remote &amp; hybrid roles
        </p>

      </div>
    </section>
  )
}
