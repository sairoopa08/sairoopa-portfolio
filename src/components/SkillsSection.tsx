import { useState } from 'react';
import {
  Code2,
  Cpu,
  Wrench,
  Compass,
  CheckCircle2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MotionReveal } from './MotionReveal';

type SkillFilter = 'all' | 'skills' | 'interests';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  concepts: Cpu,
  tools: Wrench,
};

export function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('all');

  const showCoreSkills = filter === 'all' || filter === 'skills';
  const showInterests = filter === 'all' || filter === 'interests';

  return (
    <section
      id="skills"
      className="border-b border-white/[0.08] bg-[#060913] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.12em] text-indigo-300 uppercase">
                02. Capabilities &amp; Exploration
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                Technical Skills &amp; Interests
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                A clear distinction between my current technical foundation and
                the emerging domains I am actively exploring.
              </p>
            </div>

            {/* Functional interactive filter tabs */}
            <div
              role="tablist"
              aria-label="Filter skills and areas of interest"
              className="inline-flex items-center gap-1 self-start rounded-xl border border-white/10 bg-[#0b1020] p-1 md:self-auto"
            >
              {[
                { id: 'all', label: 'All' },
                { id: 'skills', label: 'Technical Skills' },
                { id: 'interests', label: 'Additional Interests' },
              ].map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id as SkillFilter)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-400/30'
                        : 'text-slate-400 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        {/* Core Technical Skills */}
        {showCoreSkills && (
          <div className="mt-12">
            <div className="mb-6 flex items-baseline justify-between border-b border-white/10 pb-3">
              <h3 className="font-display text-lg font-semibold text-white">
                Current Technical Foundation
              </h3>
              <span className="text-xs text-slate-400">
                Core Languages · Concepts · Tools
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {PROFILE.technicalSkills.map((group, idx) => {
                const Icon = CATEGORY_ICONS[group.id] || Code2;
                return (
                  <MotionReveal key={group.id} delay={idx * 0.06}>
                    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#0b1124] p-6 transition-all duration-200 hover:border-indigo-400/40 hover:-translate-y-0.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="font-display text-base font-semibold text-white">
                            {group.category}
                          </h4>
                          <p className="text-xs text-slate-400">
                            {group.subtitle}
                          </p>
                        </div>
                      </div>

                      <ul className="mt-6 divide-y divide-white/[0.07] border-t border-white/[0.07]">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center justify-between py-3 text-sm font-medium text-slate-200"
                          >
                            <span>{item}</span>
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-indigo-400/80"
                              aria-hidden="true"
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        )}

        {/* Additional Interests (clearly distinguished from acquired skills) */}
        {showInterests && (
          <div className="mt-14">
            <div className="mb-6 flex items-baseline justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <Compass
                  className="h-4 w-4 text-violet-300"
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-semibold text-white">
                  Additional Interests &amp; Exploration Areas
                </h3>
              </div>
              <span className="text-xs text-slate-400">
                Active Learning Focus
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROFILE.additionalInterests.map((interest, idx) => (
                <MotionReveal key={interest.title} delay={idx * 0.04}>
                  <div className="h-full rounded-xl border border-white/[0.09] bg-[#090e1d] p-5 transition-colors duration-150 hover:border-violet-400/35 hover:bg-[#0d1429]">
                    <p className="font-display text-base font-semibold text-slate-100">
                      {interest.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {interest.detail}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        )}

        {/* Professional Skills */}
        <MotionReveal delay={0.1}>
          <div className="mt-16 rounded-2xl border border-white/10 bg-[#0b1020]/90 p-6 sm:p-8">
            <div className="flex flex-col gap-2 border-b border-white/10 pb-5 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-xl font-bold text-white">
                Professional Skills
              </h3>
              <p className="text-xs text-slate-400">
                Collaboration · Mindset · Execution
              </p>
            </div>

            <div className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROFILE.professionalSkills.map((skill, index) => (
                <div
                  key={skill}
                  className="flex items-baseline gap-3 border-b border-white/[0.06] pb-3 sm:border-b-0 sm:pb-0"
                >
                  <span className="font-mono text-xs tabular-nums text-indigo-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-medium text-slate-200">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
