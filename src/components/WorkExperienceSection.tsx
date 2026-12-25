import { Check, Factory } from 'lucide-react';
import { WORK_EXPERIENCE } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';

export function WorkExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-white dark:bg-[#0F172A] py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionReveal className="mb-10 sm:mb-12 max-w-2xl">
          <p className="text-sm font-medium text-[#0F766E] dark:text-teal-400 mb-2">
            Work Experience
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Pharmaceutical manufacturing quality &amp; dispensing oversight.
          </h2>
        </SectionReveal>

        <SectionReveal>
          <article className="bg-[#F8FAFC] dark:bg-[#111B2E] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 flex flex-col justify-center transition-colors duration-200">
            <div className="flex items-center gap-2 text-sm font-medium text-[#0B4F8A] dark:text-sky-400 mb-3">
              <Factory className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{WORK_EXPERIENCE.company}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {WORK_EXPERIENCE.role}
            </h3>

            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
                Core Responsibilities
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {WORK_EXPERIENCE.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base text-slate-700 dark:text-slate-300"
                  >
                    <span className="mt-1 inline-flex items-center justify-center w-5 h-5 rounded-md bg-[#E8F1F8] dark:bg-sky-950/80 text-[#0B4F8A] dark:text-sky-400 shrink-0">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </SectionReveal>
      </div>
    </section>
  );
}
