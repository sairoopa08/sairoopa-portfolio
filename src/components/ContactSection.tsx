import { FormEvent, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { downloadResumePdf } from '../utils/resumePdf';
import { MotionReveal } from './MotionReveal';
import { ResumeModal } from './ResumeModal';

export function ContactSection() {
  const { contact } = PROFILE;
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState(
    'Connecting via Hack with Hyderabad 4.0 Portfolio'
  );
  const [message, setMessage] = useState('');

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleDraftEmail = (e: FormEvent) => {
    e.preventDefault();
    const bodyLines = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      '',
      message.trim() ||
        'Hello Sai Roopa, I reviewed your portfolio and would like to connect.',
    ]
      .filter((line, idx) => idx !== 0 || line !== '')
      .join('\n');

    const mailtoUrl = `mailto:${contact.personalEmail}?subject=${encodeURIComponent(
      subject.trim() || 'Portfolio Inquiry'
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="bg-[#070b18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-indigo-300 uppercase">
              05. Get in Touch
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Let&apos;s Connect &amp; Collaborate
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Open to hackathon collaborations, technical discussions, learning
              opportunities, and connecting with fellow developers and judges at{' '}
              <span className="font-medium text-white">
                {PROFILE.eventContext}
              </span>
              .
            </p>
            <div className="mt-4 flex flex-col gap-2.5 text-sm text-slate-300">
              <div className="flex flex-wrap items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                <span className="text-slate-400">Personal Email:</span>
                <a
                  href={`mailto:${contact.personalEmail}`}
                  className="font-medium text-indigo-300 underline decoration-indigo-400/40 underline-offset-4 transition-colors hover:text-indigo-200 hover:decoration-indigo-300"
                >
                  {contact.personalEmail}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Code2 className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                <span className="text-slate-400">GitHub Username:</span>
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-indigo-300 underline decoration-indigo-400/40 underline-offset-4 transition-colors hover:text-indigo-200 hover:decoration-indigo-300"
                >
                  {contact.githubUsername}
                </a>
              </div>
            </div>
          </div>
        </MotionReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct Contact Channels */}
          <MotionReveal delay={0.05} className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#0b1124] p-6 sm:p-8">
              <div className="border-b border-white/10 pb-5">
                <p className="text-xs font-medium text-indigo-300">
                  Direct Contact Information
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {contact.name}
                </h3>
              </div>

              <div className="mt-6 space-y-4">
                {/* Personal Email */}
                <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#080d1c] p-4 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Personal Email</p>
                      <a
                        href={`mailto:${contact.personalEmail}`}
                        className="mt-0.5 block break-all text-sm font-medium text-white transition-colors hover:text-indigo-300"
                      >
                        {contact.personalEmail}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('personalEmail', contact.personalEmail)
                    }
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/40 hover:bg-white/[0.08]"
                    aria-label="Copy personal email address"
                  >
                    {copiedKey === 'personalEmail' ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-indigo-300"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* College Email */}
                <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#080d1c] p-4 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">College Email</p>
                      <a
                        href={`mailto:${contact.collegeEmail}`}
                        className="mt-0.5 block truncate text-sm font-medium text-white transition-colors hover:text-indigo-300"
                      >
                        {contact.collegeEmail}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('collegeEmail', contact.collegeEmail)
                    }
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/40 hover:bg-white/[0.08]"
                    aria-label="Copy college email address"
                  >
                    {copiedKey === 'collegeEmail' ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-indigo-300"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#080d1c] p-4 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Phone</p>
                      <a
                        href={contact.phoneHref}
                        className="mt-0.5 block font-mono text-sm font-medium tabular-nums text-white transition-colors hover:text-indigo-300"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', contact.phone)}
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/40 hover:bg-white/[0.08]"
                    aria-label="Copy phone number"
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-indigo-300"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* GitHub */}
                <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#080d1c] p-4 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">GitHub Username</p>
                      <a
                        href={contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block font-mono text-sm font-medium text-white transition-colors hover:text-indigo-300"
                      >
                        {contact.githubUsername}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy('github', contact.githubUsername)}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/40 hover:bg-white/[0.08]"
                      aria-label="Copy GitHub username"
                    >
                      {copiedKey === 'github' ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-indigo-300"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                    <a
                      href={contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-indigo-300 transition-colors hover:border-indigo-400/40 hover:bg-white/[0.08] whitespace-nowrap"
                    >
                      Open
                    </a>
                  </div>
                </div>

                {/* LinkedIn */}
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#080d1c] p-4 transition-colors duration-150 hover:border-indigo-400/45 hover:bg-[#0c1329]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/10 text-blue-300">
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">LinkedIn Profile</p>
                      <p className="mt-0.5 truncate text-sm font-medium text-white transition-colors group-hover:text-indigo-300">
                        {contact.linkedinLabel}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-indigo-300 whitespace-nowrap">
                    Open Profile
                  </span>
                </a>
              </div>

              {/* Resume Download & Preview Bar */}
              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-semibold text-white">Resume</p>
                  <p className="text-xs text-slate-400">
                    Download PDF or view formatted summary
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-indigo-400/50 hover:bg-white/[0.08] whitespace-nowrap shrink-0"
                  >
                    <FileText className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                    View Resume
                  </button>
                  <button
                    type="button"
                    onClick={downloadResumePdf}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:from-indigo-400 hover:to-blue-500 whitespace-nowrap shrink-0"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download Resume
                  </button>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Direct Email Composer CTA */}
          <MotionReveal delay={0.1} className="lg:col-span-5">
            <form
              onSubmit={handleDraftEmail}
              className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d142b] to-[#0a0f21] p-6 sm:p-8"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Send an Email
                </h3>
                <p className="mt-1.5 text-sm text-slate-400">
                  Compose a quick message to{' '}
                  <span className="text-slate-200">{contact.personalEmail}</span>{' '}
                  and open it in your default email client.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Jane Doe"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060913]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060913]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write a brief note regarding Hack with Hyderabad 4.0, projects, or collaboration..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-[#060913]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400/60 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-950/50 transition-all duration-150 hover:from-indigo-400 hover:to-blue-500"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Open in Email Client
              </button>
            </form>
          </MotionReveal>
        </div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
