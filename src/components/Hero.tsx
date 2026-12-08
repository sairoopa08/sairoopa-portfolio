import { ArrowDownRight, Code2, Cpu, Download, GraduationCap, Mail, Trophy } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import { downloadResumePdf } from '../utils/resumePdf';
import { HeroBackground } from './HeroBackground';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeProps = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#060913]"
    >
      <HeroBackground />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        {/* Split-screen Hero */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.p
              {...fadeProps(0)}
              className="text-xs font-medium tracking-[0.14em] text-indigo-300 uppercase"
            >
              {PROFILE.eventContext} · Portfolio
            </motion.p>

            <motion.h1
              {...fadeProps(0.06)}
              className="mt-4 font-display text-[clamp(2.35rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-white [text-wrap:balance]"
            >
              RIMMALAPUDI{' '}
              <span className="bg-gradient-to-r from-indigo-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                SAI ROOPA
              </span>
            </motion.h1>

            <motion.p
              {...fadeProps(0.12)}
              className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-slate-200 sm:text-lg"
            >
              {PROFILE.headline}
            </motion.p>

            <motion.p
              {...fadeProps(0.18)}
              className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-slate-300 sm:text-base"
            >
              {PROFILE.heroIntro}
            </motion.p>

            <motion.div
              {...fadeProps(0.24)}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-950/50 transition-all duration-150 hover:from-indigo-400 hover:to-blue-500 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-all duration-150 hover:border-indigo-400/50 hover:bg-white/[0.08] hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                Contact Me
              </a>

              <button
                type="button"
                onClick={downloadResumePdf}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-indigo-400/30 bg-indigo-500/10 px-5 py-3 text-sm font-semibold text-indigo-200 backdrop-blur-sm transition-all duration-150 hover:border-indigo-400/60 hover:bg-indigo-500/20 hover:text-white hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                Download Resume
              </button>
            </motion.div>
          </div>

          {/* Right Column: Pure typographic & geometric profile summary card (no images) */}
          <motion.div
            {...fadeProps(0.14)}
            className="flex flex-col lg:col-span-5"
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d142b]/90 to-[#090e1d]/95 p-6 backdrop-blur-md shadow-2xl shadow-black/50 sm:p-8">
              {/* Subtle top-right geometric SVG mesh */}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 text-indigo-400/15"
                fill="none"
              >
                <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1" />
                <circle cx="100" cy="100" r="52" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M20 100H180M100 20V180" stroke="currentColor" strokeWidth="1" />
              </svg>

              <div className="relative">
                <p className="text-xs font-medium tracking-[0.1em] text-indigo-300 uppercase">
                  Academic &amp; Technical Snapshot
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                  B.Tech in Computer Science &amp; AI/ML
                </h2>
                <p className="mt-1.5 text-sm text-slate-300">
                  {PROFILE.education.institution}
                </p>
              </div>

              <div className="relative mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <div className="flex items-start gap-3.5 py-4">
                  <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Programming Languages
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      C · Python · Java
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Core Concepts
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Data Structures · Problem Solving · Basic OOP
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Competitions &amp; Workshops
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Adobe · Google GDGoC · Anthropic AI Fluency
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative mt-6 flex items-center justify-between text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <GraduationCap className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                  <span>{PROFILE.education.period}</span>
                </span>
                <span className="font-mono tabular-nums text-indigo-300">
                  CGPA {PROFILE.education.cgpa}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width factual academic & event anchor strip below the split */}
        <motion.div
          {...fadeProps(0.3)}
          className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 md:grid-cols-4"
        >
          <div>
            <p className="text-xs font-medium text-slate-400">Specialization</p>
            <p className="mt-1 font-display text-sm font-semibold text-white sm:text-base">
              CSE – AI &amp; ML
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Academic Cohort</p>
            <p className="mt-1 font-mono text-sm font-medium tabular-nums text-white sm:text-base">
              2025–2029
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Current CGPA</p>
            <p className="mt-1 font-mono text-sm font-medium tabular-nums text-indigo-300 sm:text-base">
              7.31
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Showcase Event</p>
            <p className="mt-1 font-display text-sm font-semibold text-white sm:text-base">
              {PROFILE.eventContext}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
