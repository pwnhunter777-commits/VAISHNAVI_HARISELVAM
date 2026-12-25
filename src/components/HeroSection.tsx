import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import { CLINICAL_EASE } from './MotionPrimitives';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative bg-[#F8FAFC] dark:bg-[#0B1220] pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: CLINICAL_EASE }}
          className="max-w-3xl flex flex-col justify-center"
        >
          <p className="text-sm font-medium text-[#0F766E] dark:text-teal-400 mb-4 flex flex-wrap items-center gap-2">
            <span>B.Pharm Graduate</span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
              ·
            </span>
            <span>Entry-Level Pharmacist</span>
          </p>

          <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.85rem)] font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white max-w-2xl">
            {PROFILE.displayName}
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-[58ch]">
            {PROFILE.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#internship"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0B4F8A] dark:bg-sky-600 rounded-lg hover:bg-[#083D6B] dark:hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0"
            >
              Explore My Portfolio
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#0B4F8A] dark:text-sky-300 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg hover:border-[#0B4F8A] dark:hover:border-sky-400 hover:bg-[#E8F1F8]/40 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-500 dark:text-slate-400">
            <span>Mahadevi, Trichy, Tamil Nadu</span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
              ·
            </span>
            <span>Hospital Pharmacy &amp; IPQA</span>
          </div>
        </motion.div>

        {/* Full-width 4-column key highlight strip below the hero */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: CLINICAL_EASE }}
          className="mt-12 lg:mt-14 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-mono text-xl sm:text-2xl font-medium tracking-tight text-[#0B4F8A] dark:text-sky-400 tabular-nums">
                {item.value}
              </p>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {item.label}
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
