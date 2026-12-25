import { ABOUT_FOCUS_AREAS, PROFILE } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-white dark:bg-[#0F172A] py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Editorial intro */}
          <SectionReveal className="lg:col-span-5 space-y-4">
            <p className="text-sm font-medium text-[#0F766E] dark:text-teal-400">About Me</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Grounded in clinical accuracy and compassionate care.
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-[52ch] pt-1">
              {PROFILE.about}
            </p>
          </SectionReveal>

          {/* Hairline-separated focus pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {ABOUT_FOCUS_AREAS.map((area, index) => (
              <SectionReveal
                key={area.id}
                delay={index * 0.06}
                className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-2.5"
              >
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {area.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {area.description}
                </p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
