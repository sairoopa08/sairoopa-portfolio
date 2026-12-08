import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { downloadResumePdf } from '../utils/resumePdf';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b1124] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#080d1c] px-6 py-4">
          <div>
            <p className="text-xs font-medium text-indigo-300">
              Curriculum Vitae
            </p>
            <h3
              id="resume-modal-title"
              className="font-display text-lg font-bold text-white"
            >
              {PROFILE.fullName}
            </h3>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={downloadResumePdf}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:from-indigo-400 hover:to-blue-500 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-7 text-sm text-slate-300">
          {/* Header summary */}
          <div className="border-b border-white/10 pb-5">
            <h4 className="font-display text-2xl font-bold text-white">
              {PROFILE.fullName}
            </h4>
            <p className="mt-1 text-sm font-medium text-indigo-200">
              {PROFILE.headline}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
              <span>{PROFILE.contact.personalEmail}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.contact.collegeEmail}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {PROFILE.contact.phone}
              </span>
              <span aria-hidden="true">·</span>
              <span>GitHub: {PROFILE.contact.githubUsername}</span>
            </div>
          </div>

          {/* Education */}
          <div>
            <h5 className="text-xs font-semibold tracking-wider text-indigo-300 uppercase">
              Education
            </h5>
            <div className="mt-2.5 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div>
                <p className="font-semibold text-white">
                  {PROFILE.education.degree} — {PROFILE.education.specialization}
                </p>
                <p className="text-slate-400">
                  {PROFILE.education.institution}
                </p>
              </div>
              <div className="font-mono text-xs tabular-nums text-slate-300 sm:text-right">
                <p>{PROFILE.education.period}</p>
                <p className="text-indigo-300">CGPA: {PROFILE.education.cgpa}</p>
              </div>
            </div>
          </div>

          {/* Technical Skills & Interests */}
          <div>
            <h5 className="text-xs font-semibold tracking-wider text-indigo-300 uppercase">
              Technical Skills &amp; Interests
            </h5>
            <div className="mt-2.5 space-y-2">
              {PROFILE.technicalSkills.map((group) => (
                <p key={group.id}>
                  <span className="font-semibold text-white">
                    {group.category}:
                  </span>{' '}
                  {group.items.join(', ')}
                </p>
              ))}
              <p>
                <span className="font-semibold text-white">
                  Additional Interests:
                </span>{' '}
                {PROFILE.additionalInterests.map((i) => i.title).join(', ')}
              </p>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h5 className="text-xs font-semibold tracking-wider text-indigo-300 uppercase">
              Projects
            </h5>
            <div className="mt-2.5 space-y-4">
              {PROFILE.projects.map((project) => (
                <div key={project.id}>
                  <p className="font-semibold text-white">
                    {project.title}{' '}
                    <span className="font-normal text-slate-400">
                      · {project.category}
                    </span>
                  </p>
                  <p className="mt-1 text-slate-300">{project.description}</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-400">
                    {project.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Hackathons & Technical Competitions */}
          <div>
            <h5 className="text-xs font-semibold tracking-wider text-indigo-300 uppercase">
              Hackathons &amp; Technical Competitions
            </h5>
            <div className="mt-2.5 space-y-2.5">
              {PROFILE.competitions.map((comp) => (
                <div key={comp.id}>
                  <p className="font-semibold text-white">
                    {comp.title}{' '}
                    <span className="font-normal text-slate-400">
                      · {comp.date}
                    </span>
                  </p>
                  <p className="text-xs text-slate-400">{comp.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Achievements */}
          <div>
            <h5 className="text-xs font-semibold tracking-wider text-indigo-300 uppercase">
              Certifications &amp; Achievements
            </h5>
            <div className="mt-2.5 space-y-2.5">
              {PROFILE.certifications.map((cert) => (
                <div key={cert.id}>
                  <p className="font-semibold text-white">
                    {cert.title}{' '}
                    <span className="font-normal text-slate-400">
                      · {cert.issuer}
                    </span>
                  </p>
                  <p className="text-xs text-slate-400">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Skills & Languages */}
          <div className="grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
            <div>
              <h5 className="text-xs font-semibold tracking-wider text-indigo-300 uppercase">
                Professional Skills
              </h5>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {PROFILE.professionalSkills.join(' · ')}
              </p>
            </div>
            <div>
              <h5 className="text-xs font-semibold tracking-wider text-indigo-300 uppercase">
                Languages
              </h5>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {PROFILE.languages
                  .map((l) => `${l.language} – ${l.proficiency}`)
                  .join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
