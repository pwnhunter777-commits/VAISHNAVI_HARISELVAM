import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Boxes,
  Calculator,
  ClipboardList,
  Clock,
  Layers,
  Microscope,
  Pill,
  SearchCheck,
  ShieldAlert,
  Thermometer,
  Users,
} from 'lucide-react';
import { SKILL_FILTERS, SKILLS, type SkillCategory, type SkillItem } from '../data/portfolioData';
import { CLINICAL_EASE, SectionReveal } from './MotionPrimitives';

const ICON_MAP: Record<SkillItem['iconKey'], typeof Pill> = {
  clipboard: ClipboardList,
  pill: Pill,
  layers: Layers,
  calculator: Calculator,
  shield: ShieldAlert,
  thermometer: Thermometer,
  boxes: Boxes,
  microscope: Microscope,
  users: Users,
  clock: Clock,
  search: SearchCheck,
};

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillCategory>('all');

  const visibleSkills = useMemo(() => {
    if (activeFilter === 'all') {
      return SKILLS;
    }
    return SKILLS.filter((skill) => skill.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="skills"
      className="bg-white dark:bg-[#0F172A] py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#0F766E] dark:text-teal-400 mb-2">
              Skills &amp; Competencies
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Clinical practice, quality assurance &amp; coordination.
            </h2>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/90 rounded-lg self-start lg:self-end"
          >
            {SKILL_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white dark:bg-slate-900 text-[#0B4F8A] dark:text-sky-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {visibleSkills.map((skill) => {
            const Icon = ICON_MAP[skill.iconKey];
            const isTeal = skill.category === 'quality';
            return (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: CLINICAL_EASE }}
                className="bg-[#F8FAFC] dark:bg-[#111B2E] rounded-xl border border-slate-200 dark:border-slate-800 p-5 flex items-start gap-4 hover:border-[#0B4F8A]/40 dark:hover:border-sky-500/50 hover:bg-white dark:hover:bg-[#162238] transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    isTeal
                      ? 'bg-[#F0FDFA] dark:bg-teal-950/80 text-[#0F766E] dark:text-teal-400'
                      : 'bg-[#E8F1F8] dark:bg-sky-950/80 text-[#0B4F8A] dark:text-sky-400'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white leading-snug">
                    {skill.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {skill.categoryLabel}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
