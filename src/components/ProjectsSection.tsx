import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, FolderKanban, Lightbulb, X } from 'lucide-react';
import { PROFILE, ProjectItem } from '../data/portfolio';
import { MotionReveal } from './MotionReveal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-white/[0.08] bg-[#070b18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-indigo-300 uppercase">
              03. Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Projects
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Practical problem-solving applications and technical competition
              work focused on logical structure and clarity.
            </p>
          </div>
        </MotionReveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {PROFILE.projects.map((project, idx) => (
            <MotionReveal key={project.id} delay={idx * 0.08} className="h-full">
              <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#0b1124] p-6 transition-all duration-200 hover:border-indigo-400/45 hover:-translate-y-1 sm:p-7">
                {/* Clean header without images */}
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                      <FolderKanban className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-indigo-300">
                      <span>{project.category}</span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="text-slate-400">{project.context}</span>
                    </div>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-slate-500 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Card content */}
                <div className="mt-5 flex flex-1 flex-col">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {project.description}
                  </p>

                  {/* Key features */}
                  <div className="mt-5 border-t border-white/10 pt-5">
                    <p className="text-xs font-semibold text-slate-300">
                      Key Highlights
                    </p>
                    <ul className="mt-3 space-y-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Highlight block */}
                  <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#080d1c] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300">
                      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.highlightTitle}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {project.highlightText}
                    </p>
                  </div>

                  {/* Interactive card action */}
                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:border-indigo-400/50 hover:bg-indigo-500/15 whitespace-nowrap shrink-0"
                    >
                      View Project Details
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b1124] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#060913]/85 text-slate-200 backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 pr-10 text-xs font-medium text-indigo-300">
                <span>{selectedProject.category}</span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span className="text-slate-400">
                  {selectedProject.context}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="text-xs font-semibold tracking-wide text-slate-300 uppercase">
                  Functional Scope &amp; Details
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-xl border border-indigo-400/20 bg-indigo-500/[0.06] p-4">
                <p className="text-xs font-semibold text-indigo-300">
                  {selectedProject.highlightTitle}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {selectedProject.highlightText}
                </p>
              </div>

              <div className="mt-6 flex justify-end border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-white/10 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
