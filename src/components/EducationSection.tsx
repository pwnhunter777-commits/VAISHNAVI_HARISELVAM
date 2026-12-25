import { GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';

export function EducationSection() {
  return (
    <section
      id="education"
      className="bg-[#F8FAFC] dark:bg-[#0B1220] py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Heading column */}
          <SectionReveal className="lg:col-span-4 space-y-3">
            <p className="text-sm font-medium text-[#0F766E] dark:text-teal-400">Education</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Academic timeline.
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Consistent academic performance from secondary schooling through Bachelor of Pharmacy
              under The Tamil Nadu Dr. M.G.R. Medical University.
            </p>
          </SectionReveal>

          {/* Clean hairline timeline */}
          <div className="lg:col-span-8 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[19px] top-4 bottom-4 w-px bg-slate-200 dark:bg-slate-800"
            />
            <ol className="space-y-6">
              {EDUCATION_TIMELINE.map((entry, index) => (
                <SectionReveal key={entry.id} delay={index * 0.08}>
                  <li className="relative sm:pl-14">
                    {/* Node icon on hairline */}
                    <span
                      aria-hidden="true"
                      className={`hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-xl border absolute left-0 top-5 ${
                        index === 0
                          ? 'bg-[#0B4F8A] dark:bg-sky-600 border-[#0B4F8A] dark:border-sky-500 text-white'
                          : 'bg-white dark:bg-[#111B2E] border-slate-200 dark:border-slate-700 text-[#0B4F8A] dark:text-sky-400'
                      }`}
                    >
                      <GraduationCap className="w-4 h-4" strokeWidth={1.8} />
                    </span>

                    <div className="bg-white dark:bg-[#111B2E] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                      <div className="space-y-1.5 max-w-xl">
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                          {entry.degree}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                          {entry.institution}
                        </p>
                      </div>

                      <div className="sm:text-right shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800 flex sm:flex-col items-baseline sm:items-end justify-between gap-1">
                        <p className="font-mono text-lg font-medium text-[#0B4F8A] dark:text-sky-400 tabular-nums">
                          {entry.score}
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 tabular-nums">
                          {entry.year}
                        </p>
                      </div>
                    </div>
                  </li>
                </SectionReveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
