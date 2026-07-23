'use client'
import React from 'react'

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 text-white px-6 text-center relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-600 opacity-10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl">
        {/* Initials avatar */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-extrabold shadow-2xl ring-4 ring-indigo-400/30 select-none">
          MF
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-indigo-300 text-xs font-semibold tracking-[0.3em] uppercase">
            Welcome to my portfolio
          </p>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            N. Mohamed Fazil
          </h1>
          <p className="text-xl sm:text-2xl text-indigo-200 font-medium">
            Aspiring Data Analyst · Python · SQL · Power BI · Tableau
          </p>
        </div>

        <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
          Turning raw data into actionable insights through clean analysis,
          compelling visualizations, and data-driven storytelling.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mt-2">
          <a
            href="#projects"
            className="px-7 py-3 bg-indigo-600 hover:bg-indigo-500 transition-all duration-300 rounded-full font-semibold shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-7 py-3 border border-indigo-400/60 hover:border-indigo-400 hover:bg-white/5 transition-all duration-300 rounded-full font-semibold"
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll cue */}
        <div className="mt-12 animate-bounce text-slate-400 text-xs flex flex-col items-center gap-1.5 select-none">
          <span className="tracking-widest uppercase">Scroll</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  )
}
