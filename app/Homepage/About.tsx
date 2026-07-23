'use client'
import React from 'react'

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-slate-50 dark:bg-slate-900"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="text-indigo-600 dark:text-indigo-400 text-xs font-semibold tracking-[0.3em] uppercase mb-2">
            About Me
          </p>
          <h2 className="text-4xl font-extrabold text-slate-800 dark:text-white">
            Who I Am
          </h2>
          <div className="mt-4 mx-auto w-14 h-1 bg-indigo-600 rounded-full" />
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Avatar card */}
          <div className="flex-shrink-0 w-full md:w-auto flex flex-col items-center gap-4">
            <div className="w-44 h-44 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-5xl font-extrabold text-white shadow-2xl select-none">
              MF
            </div>
            <div className="text-center">
              <p className="font-bold text-slate-800 dark:text-white text-lg">N. Mohamed Fazil</p>
              <p className="text-indigo-600 dark:text-indigo-400 text-sm">Data Analyst</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Chennai, Tamil Nadu, India</p>
            </div>
          </div>

          {/* Bio */}
          <div className="flex flex-col gap-5 text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            <p>
              I&apos;m <span className="font-semibold text-slate-800 dark:text-white">N. Mohamed Fazil</span>, an
              aspiring Data Analyst currently pursuing my B.Sc. Computer Science at{' '}
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                Madras Christian College, Chennai (University of Madras)
              </span>{' '}
              with a strong CGPA of 8.9, building a solid foundation in Python, SQL, Power BI, and Tableau.
            </p>
            <p>
              I gained real-world professional experience as a{' '}
              <span className="font-semibold text-slate-800 dark:text-white">Data Analytics Intern at NTECH, Chennai</span>,
              where I applied Pandas and NumPy on live datasets — cleaning, transforming, and analyzing
              data end-to-end to surface insights that directly informed business decisions.
            </p>
            <p>
              My project work spans exploratory data analysis on e-commerce sales and building NLP-based
              sentiment classification models — both focused on turning messy, raw data into clear,
              actionable stories. I&apos;m passionate about data storytelling, dashboard design, and
              applying analytical thinking to solve real problems.
            </p>
            <p>
              Outside of data work, I continuously sharpen my skills through certifications in
              Java, MySQL, and Excel, and I bring qualities like quick learning, strong communication,
              and teamwork to every project I take on.
            </p>
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-5 text-center">
          {[
            { label: 'CGPA', value: '8.9', sub: 'B.Sc. CS' },
            { label: 'Internship', value: '1', sub: 'NTECH' },
            { label: 'Projects', value: '2+', sub: 'EDA & NLP' },
            { label: 'Certifications', value: '3', sub: 'Java · MySQL · Excel' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">{stat.value}</p>
              <p className="text-slate-700 dark:text-slate-200 text-sm font-semibold mt-1">{stat.label}</p>
              <p className="text-slate-400 dark:text-slate-500 text-xs mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
