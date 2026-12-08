import { PROFILE } from '../data/portfolio';

export function Footer() {
  const { contact } = PROFILE;

  return (
    <footer className="border-t border-white/10 bg-[#050811] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-white">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            B.Tech CSE (AI &amp; ML) · BVRIT Hyderabad · {PROFILE.eventContext}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400"
        >
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#hackathons" className="transition-colors hover:text-white">
            Hackathons
          </a>
          <a
            href={`mailto:${contact.personalEmail}`}
            className="transition-colors hover:text-white"
          >
            Email
          </a>
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            GitHub
          </a>
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            LinkedIn
          </a>
        </nav>

        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} {PROFILE.fullName}
        </p>
      </div>
    </footer>
  );
}
