'use client'
import React from 'react'

const projects = [
  {
    id: 1,
    title: 'EDA on E-Commerce Sales Data',
    description:
      'Performed exploratory data analysis on a real-world e-commerce sales dataset to uncover key trends, seasonality, and customer purchasing patterns. Cleaned and preprocessed raw data (handling missing values, duplicates, and outliers) and designed clear charts and visual summaries to translate findings into actionable, business-ready insights.',
    tech: ['Python', 'Pandas', 'Matplotlib'],
    category: 'Data Analysis',
    icon: '🛒',
    githubLink: '#',
    liveLink: '#',
  },
  {
    id: 2,
    title: 'Sentiment Analysis Model for Text Classification',
    description:
      'Built an NLP model in Python to automatically classify text sentiment as positive, negative, or neutral. Applied text preprocessing techniques — tokenization, stop-word removal, and vectorization — to prepare unstructured text for model training. Evaluated model performance using accuracy and classification metrics.',
    tech: ['Python', 'NLP', 'Scikit-learn', 'NLTK'],
    category: 'Machine Learning / NLP',
    icon: '🧠',
    githubLink: '#',
    liveLink: '#',
  },
]

const categoryColor: Record<string, string> = {
  'Data Analysis': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  'Machine Learning / NLP': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-slate-50 dark:bg-slate-900"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="text-indigo-600 dark:text-indigo-400 text-xs font-semibold tracking-[0.3em] uppercase mb-2">
            My Work
          </p>
          <h2 className="text-4xl font-extrabold text-slate-800 dark:text-white">
            Projects
          </h2>
          <div className="mt-4 mx-auto w-14 h-1 bg-indigo-600 rounded-full" />
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              {/* Card top accent */}
              <div className="h-2 bg-gradient-to-r from-indigo-500 to-purple-600" />

              <div className="p-6 flex flex-col gap-4 flex-1">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{project.icon}</span>
                    <div>
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${categoryColor[project.category]}`}>
                        {project.category}
                      </span>
                      <h3 className="font-bold text-slate-800 dark:text-white text-base mt-1 leading-tight">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 mt-auto pt-2 border-t border-slate-100 dark:border-slate-700">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                    </svg>
                    GitHub
                  </a>
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Internship highlight */}
        <div className="mt-10 bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl shadow-md flex-shrink-0">
              💼
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h3 className="font-bold text-slate-800 dark:text-white">Data Analytics Intern</h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                  NTECH, Chennai
                </span>
                <span className="text-xs text-slate-400">May 2026 – June 2026</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Applied Python (Pandas, NumPy) for data analytics on real-world datasets — data cleaning,
                transformation, and interpretation. Performed EDA to identify trends and patterns,
                translating findings into business-ready insights. Completed end-to-end data analytics
                workflows from collection and cleaning through to analysis and reporting.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {['Python', 'Pandas', 'NumPy', 'EDA', 'Data Cleaning'].map((t) => (
                  <span key={t} className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
