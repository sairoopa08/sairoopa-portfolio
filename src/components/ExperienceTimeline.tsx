import { useState } from 'react';
import { Award, Calendar, MapPin, Trophy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MotionReveal } from './MotionReveal';

export function ExperienceTimeline() {
  const [selectedCompetitionId, setSelectedCompetitionId] = useState<string>(
    PROFILE.competitions[0].id
  );

  return (
    <section
      id="hackathons"
      className="border-b border-white/[0.08] bg-[#060913] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hackathons & Technical Competitions */}
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-indigo-300 uppercase">
              04. Competitions &amp; Credentials
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Hackathons &amp; Technical Competitions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Active participation in university hackathons, developer community
              events, and competitive problem-solving challenges.
            </p>
          </div>
        </MotionReveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {PROFILE.competitions.map((comp, idx) => {
            const isSelected = selectedCompetitionId === comp.id;
            return (
              <MotionReveal key={comp.id} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => setSelectedCompetitionId(comp.id)}
                  className={`flex h-full w-full flex-col rounded-2xl border p-6 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-indigo-400/50 bg-[#0d142b] shadow-lg shadow-indigo-950/30'
                      : 'border-white/10 bg-[#0a0f20] hover:border-white/25 hover:bg-[#0c1227]'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          isSelected
                            ? 'border-indigo-400/40 bg-indigo-500/15 text-indigo-300'
                            : 'border-white/10 bg-white/[0.03] text-slate-300'
                        }`}
                      >
                        <Trophy className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-indigo-300">
                          {comp.organizer}
                        </p>
                        <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                          {comp.title}
                        </h3>
                      </div>
                    </div>

                    <span className="font-mono text-xs tabular-nums text-slate-400 whitespace-nowrap shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {comp.description}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.07] pt-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar
                        className="h-3.5 w-3.5 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span className="font-mono tabular-nums">
                        {comp.date}
                      </span>
                    </span>
                    {comp.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          className="h-3.5 w-3.5 text-indigo-400"
                          aria-hidden="true"
                        />
                        <span>{comp.location}</span>
                      </span>
                    )}
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>

        {/* Certifications & Achievements */}
        <div id="certifications" className="mt-20">
          <MotionReveal>
            <div className="flex flex-col gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Certifications &amp; Achievements
                </h2>
                <p className="mt-1.5 text-sm text-slate-400">
                  Completed programs, workshops, and community learning events.
                </p>
              </div>
              <span className="text-xs text-slate-400">
                Verified Participation &amp; Study
              </span>
            </div>
          </MotionReveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PROFILE.certifications.map((cert, idx) => (
              <MotionReveal key={cert.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#0b1124] p-6 transition-colors duration-150 hover:border-indigo-400/35">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-indigo-300">
                        <span className="font-medium">{cert.issuer}</span>
                        {cert.date && (
                          <>
                            <span aria-hidden="true" className="text-slate-500">
                              ·
                            </span>
                            <span className="font-mono tabular-nums text-slate-400">
                              {cert.date}
                            </span>
                          </>
                        )}
                        {cert.location && (
                          <>
                            <span aria-hidden="true" className="text-slate-500">
                              ·
                            </span>
                            <span className="text-slate-400">
                              {cert.location}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                        {cert.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {cert.description}
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
