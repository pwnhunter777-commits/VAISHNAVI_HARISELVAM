import { Building2, CalendarDays, Check, ExternalLink } from 'lucide-react';
import { INTERNSHIP } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';

export function InternshipSection() {
  return (
    <section id="internship" className="bg-[#F8FAFC] py-16 sm:py-24 border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionReveal className="mb-10 sm:mb-12 max-w-2xl">
          <p className="text-sm font-medium text-[#0F766E] mb-2">Internship Experience</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Hospital pharmacy training in patient-facing care.
          </h2>
        </SectionReveal>

        <SectionReveal>
          <article className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 mb-3">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0B4F8A]">
                  <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {INTERNSHIP.hospital}
                </span>
                <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <CalendarDays className="w-4 h-4 shrink-0 text-slate-400" aria-hidden="true" />
                  {INTERNSHIP.duration}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {INTERNSHIP.role}
              </h3>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-sm font-semibold text-slate-900 mb-4">Key Responsibilities</p>
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {INTERNSHIP.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base text-slate-700">
                      <span className="mt-1 inline-flex items-center justify-center w-5 h-5 rounded-md bg-[#F0FDFA] text-[#0F766E] shrink-0">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <a
                href={INTERNSHIP.detailsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0B4F8A] rounded-lg hover:bg-[#083D6B] transition-colors whitespace-nowrap shrink-0"
              >
                View Internship Details
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <p className="text-xs text-slate-500">Opens external internship record in a new tab</p>
            </div>
          </article>
        </SectionReveal>
      </div>
    </section>
  );
}
