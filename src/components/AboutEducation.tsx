import { BookOpen, GraduationCap, Globe } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MotionReveal } from './MotionReveal';

export function AboutEducation() {
  const { education, languages, aboutParagraphs, aboutHighlights } = PROFILE;

  return (
    <section
      id="about"
      className="border-b border-white/[0.08] bg-[#070b18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-indigo-300 uppercase">
              01. Profile &amp; Academic Foundation
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              About Me &amp; Education
            </h2>
          </div>
        </MotionReveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 columns: About Me + Languages */}
          <MotionReveal delay={0.05} className="lg:col-span-7">
            <div className="space-y-5 text-[15px] leading-[1.75] text-slate-300 sm:text-base">
              {aboutParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            {/* Key highlights rendered as clean hairline-separated rows, no pills */}
            <div className="mt-8 grid gap-x-8 gap-y-4 border-t border-white/10 pt-6 sm:grid-cols-2">
              {aboutHighlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <BookOpen
                    className="mt-1 h-4 w-4 shrink-0 text-indigo-400"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-slate-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Languages subsection */}
            <div className="mt-10 border-t border-white/10 pt-8">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Globe className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <h3>Languages</h3>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="rounded-xl border border-white/10 bg-[#0b1124] px-5 py-4 transition-colors duration-150 hover:border-indigo-400/35"
                  >
                    <p className="font-display text-base font-semibold text-white">
                      {lang.language}
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      {lang.proficiency}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>

          {/* Right 5 columns: Clean Education Card */}
          <MotionReveal delay={0.12} className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d142b] to-[#0a0f21] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-indigo-300">
                      Education
                    </p>
                    <p className="font-mono text-xs tabular-nums text-slate-400">
                      {education.period}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">CGPA</p>
                  <p className="font-mono text-lg font-semibold tabular-nums text-white">
                    {education.cgpa}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {education.degree}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-indigo-200">
                    {education.specialization}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="text-xs font-medium text-slate-400">
                    Institution
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    {education.institution}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="text-xs font-medium text-slate-400">
                    Academic Timeline
                  </p>
                  <div className="mt-2 flex items-center justify-between text-sm text-slate-300">
                    <span>Expected Graduation Track</span>
                    <span className="font-mono tabular-nums text-slate-200">
                      {education.period}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
