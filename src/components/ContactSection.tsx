import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'
import type { RoutePath } from '@/hooks/useRoute'

function MessengerIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.145 2 11.259c0 2.913 1.454 5.512 3.726 7.21V22l3.405-1.869c.909.252 1.872.388 2.869.388 5.523 0 10-4.145 10-9.26S17.523 2 12 2zm.994 12.473-2.546-2.716-4.969 2.716 5.466-5.802 2.608 2.716 4.907-2.716-5.466 5.802z" />
    </svg>
  )
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2C6.504 2 2.01 6.494 2.01 12.021c0 1.766.461 3.49 1.337 5.01L2 22l5.095-1.336a9.975 9.975 0 0 0 4.936 1.298h.004c5.526 0 10.02-4.494 10.02-10.021C22.055 6.494 17.557 2 12.031 2zm5.818 14.165c-.248.698-1.441 1.336-2.008 1.419-.513.076-1.179.108-1.903-.122-.439-.14-.999-.326-1.718-.637-3.024-1.305-4.999-4.35-5.151-4.552-.152-.202-1.233-1.641-1.233-3.131 0-1.49.78-2.223 1.057-2.526.277-.303.605-.379.806-.379.202 0 .403.002.58.011.186.009.435-.071.681.519.252.606.857 2.094.933 2.246.076.152.126.329.025.531-.101.202-.152.329-.303.505-.152.177-.319.395-.454.531-.151.151-.309.315-.133.618.177.303.785 1.295 1.686 2.099 1.158 1.033 2.134 1.353 2.437 1.504.303.152.48.127.656-.076.177-.202.757-.884.959-1.187.202-.303.403-.253.681-.152.278.101 1.766.833 2.069.985.303.152.505.228.58.354.076.127.076.733-.172 1.431z" />
    </svg>
  )
}

interface ContactSectionProps {
  navigate: (path: RoutePath, hash?: string) => void
  emailCopied: boolean
  onCopyEmail: () => void
}

export function ContactSection({
  navigate,
  emailCopied,
  onCopyEmail,
}: ContactSectionProps) {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="flex scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] flex-col gap-6 border-t border-hairline pt-10"
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-start gap-2 font-mono text-[11.5px] leading-snug text-ink-muted">
          <span
            aria-hidden="true"
            className="mt-[5px] size-1.5 shrink-0 rounded-full bg-status status-pulse"
          />
          <span className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
            <span>Open for projects &amp; roles</span>
            <span aria-hidden="true" className="text-ink-faint/60">
              ·
            </span>
            <span className="text-ink-faint">Replies within 24h</span>
          </span>
        </div>
        <h2
          id="contact-heading"
          className="allo-display text-[22px] font-semibold tracking-[-0.025em] text-ink"
        >
          Start a project or say hello
        </h2>
        <p className="max-w-[56ch] text-[14.5px] text-ink-muted">
          Send a quick message with what you want to build, and I&apos;ll reply
          with a clear scope, timeline, and fixed quote.
        </p>
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
        <a
          href={PROFILE.gmailComposeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-ink bg-ink px-4 font-mono text-[12.5px] text-canvas pressable [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-90 sm:w-auto"
        >
          <Mail className="size-3.5" aria-hidden="true" />
          <span>Open in Gmail</span>
        </a>

        <a
          href={PROFILE.messengerUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-hairline bg-surface px-4 font-mono text-[12.5px] text-ink pressable hover-stone sm:w-auto"
        >
          <MessengerIcon className="size-3.5 shrink-0 text-ink-faint" />
          <span>Messenger</span>
          <ArrowUpRight
            className="size-3 text-ink-faint arrow-nudge-ne"
            aria-hidden="true"
          />
        </a>

        <a
          href={PROFILE.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-hairline bg-surface px-4 font-mono text-[12.5px] text-ink pressable hover-stone sm:w-auto"
        >
          <WhatsAppIcon className="size-3.5 shrink-0 text-ink-faint" />
          <span>WhatsApp</span>
          <ArrowUpRight
            className="size-3 text-ink-faint arrow-nudge-ne"
            aria-hidden="true"
          />
        </a>

        <button
          type="button"
          onClick={onCopyEmail}
          className="inline-grid min-h-11 w-full cursor-pointer place-items-center rounded-md border border-hairline bg-surface px-4 font-mono text-[12.5px] text-ink pressable hover-stone sm:w-auto"
        >
          <span
            aria-hidden={emailCopied}
            className={`col-start-1 row-start-1 inline-flex min-w-0 max-w-full items-center justify-center gap-2 transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100 ${
              emailCopied
                ? 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
                : 'scale-100 opacity-100 blur-0'
            }`}
          >
            <Copy
              className="size-3.5 shrink-0 text-ink-faint"
              aria-hidden="true"
            />
            <span className="truncate">Copy {PROFILE.email}</span>
          </span>
          <span
            aria-hidden={!emailCopied}
            className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100 ${
              emailCopied
                ? 'scale-100 opacity-100 blur-0'
                : 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
            }`}
          >
            <Check
              className="size-3.5 shrink-0 text-status"
              aria-hidden="true"
            />
            <span>Copied email</span>
          </span>
        </button>
      </div>

      <div className="flex flex-col gap-3 border-t border-hairline pt-6 font-mono text-[11.5px] text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:text-[12px]">
        <span>
          © 2026 {PROFILE.name} · {PROFILE.location}
        </span>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 sm:gap-x-4">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center gap-0.5 pressable hover-accent sm:min-h-8"
          >
            <span>GitHub</span>
            <ArrowUpRight className="size-3 arrow-nudge-ne" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center gap-0.5 pressable hover-accent sm:min-h-8"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="size-3 arrow-nudge-ne" />
          </a>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center gap-0.5 pressable hover-accent sm:min-h-8"
          >
            <span>Resume</span>
            <ArrowUpRight className="size-3 arrow-nudge-ne" />
          </a>
          <button
            type="button"
            onClick={() => navigate('/setup', 'colophon')}
            className="inline-flex min-h-11 cursor-pointer items-center pressable hover-accent sm:min-h-8"
          >
            colophon
          </button>
          <a
            href="/llms.txt"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center pressable hover-accent sm:min-h-8"
          >
            llms.txt
          </a>
        </div>
      </div>
    </footer>
  )
}
