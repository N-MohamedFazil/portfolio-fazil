'use client'
import React from 'react'

const skillCategories = [
  {
    category: 'Programming & Query Languages',
    icon: '💻',
    color: 'from-blue-500 to-indigo-600',
    skills: ['Python', 'SQL (MySQL)'],
  },
  {
    category: 'Data Analysis Libraries',
    icon: '📊',
    color: 'from-violet-500 to-purple-600',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    category: 'Visualization & BI Tools',
    icon: '📈',
    color: 'from-emerald-500 to-teal-600',
    skills: ['Power BI', 'Tableau', 'Excel (Pivot Tables, VLOOKUP, Dashboards)'],
  },
  {
    category: 'Databases',
    icon: '🗄️',
    color: 'from-orange-500 to-amber-600',
    skills: ['MySQL', 'Relational Databases', 'Query Optimization'],
  },
  {
    category: 'Tools & Platforms',
    icon: '🛠️',
    color: 'from-rose-500 to-pink-600',
    skills: ['Git', 'GitHub', 'Jupyter Notebook', 'Google Colab'],
  },
  {
    category: 'Core Competencies',
    icon: '🧠',
    color: 'from-cyan-500 to-sky-600',
    skills: [
      'Data Cleaning',
      'Data Wrangling',
      'Exploratory Data Analysis (EDA)',
      'Statistical Analysis',
      'Sentiment Analysis (NLP)',
      'Dashboard Reporting',
      'Data Storytelling',
      'Business Intelligence',
    ],
  },
]

const softSkills = [
  'Quick Learner',
  'Analytical Thinking',
  'Communication',
  'Problem-Solving',
  'Teamwork',
  'Time Management',
  'Adaptability',
]

export default function skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 bg-white dark:bg-slate-800"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="text-indigo-600 dark:text-indigo-400 text-xs font-semibold tracking-[0.3em] uppercase mb-2">
            What I Know
          </p>
          <h2 className="text-4xl font-extrabold text-slate-800 dark:text-white">
            Technical Skills
          </h2>
          <div className="mt-4 mx-auto w-14 h-1 bg-indigo-600 rounded-full" />
        </div>

        {/* Skill cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat) => (
            <div
              key={cat.category}
              className="group bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-lg shadow-md flex-shrink-0`}>
                  {cat.icon}
                </div>
                <h3 className="font-bold text-slate-800 dark:text-white text-sm leading-tight">
                  {cat.category}
                </h3>
              </div>
              {/* Skill badges */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs font-medium rounded-full border border-indigo-100 dark:border-indigo-800/40"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-10 bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm">
          <h3 className="text-slate-800 dark:text-white font-bold text-sm mb-4 flex items-center gap-2">
            <span>🎓</span> Certifications
          </h3>
          <div className="flex flex-wrap gap-3">
            {[
              'Java Programming – Great Learning',
              'MySQL for Data Analytics & Business Intelligence – Udemy',
              'Microsoft Excel: Beginner to Expert – Udemy',
            ].map((cert) => (
              <span
                key={cert}
                className="px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>

        {/* Soft skills strip */}
        <div className="mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white text-center shadow-xl">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-4 opacity-80">
            Core Strengths
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {softSkills.map((s) => (
              <span
                key={s}
                className="px-4 py-1.5 bg-white/15 hover:bg-white/25 transition-colors rounded-full text-sm font-medium backdrop-blur-sm cursor-default"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
