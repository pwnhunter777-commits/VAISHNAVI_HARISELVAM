import { FlaskConical } from 'lucide-react';
import { IMAGES, RESEARCH_PROJECT } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

export function ResearchSection() {
  return (
    <section id="research" className="bg-[#F8FAFC] py-16 sm:py-24 border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionReveal className="mb-10 sm:mb-12 max-w-2xl">
          <p className="text-sm font-medium text-[#0F766E] mb-2">Academic Project</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Botanical topical formulation research.
          </h2>
        </SectionReveal>

        <SectionReveal>
          <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Botanical pharmaceutical photography */}
            <div className="lg:col-span-5 flex">
              <ResilientImage
                src={IMAGES.polyherbalGel}
                alt="Frosted glass jar of polyherbal topical gel alongside fresh Ocimum tenuiflorum leaves and sliced Aloe vera"
                fallbackLabel="Polyherbal Topical Gel Research"
                containerClassName="w-full aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[360px]"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Project title & structured overview */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 mb-4">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#0B4F8A]">
                    <FlaskConical className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {RESEARCH_PROJECT.kicker}
                  </span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular-nums">{RESEARCH_PROJECT.degreeNote}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-semibold leading-snug tracking-tight text-slate-900">
                  {RESEARCH_PROJECT.titlePrefix}
                  <em className="italic font-semibold text-[#0F766E]">
                    {RESEARCH_PROJECT.botanicalOne}
                  </em>
                  {RESEARCH_PROJECT.titleMiddle}
                  <em className="italic font-semibold text-[#0F766E]">
                    {RESEARCH_PROJECT.botanicalTwo}
                  </em>
                  {RESEARCH_PROJECT.titleSuffix}
                </h3>
              </div>

              <dl className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {RESEARCH_PROJECT.highlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <dt className="text-xs font-medium text-slate-500">{item.label}</dt>
                    <dd className="text-sm font-medium text-slate-900 leading-snug">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        </SectionReveal>
      </div>
    </section>
  );
}
