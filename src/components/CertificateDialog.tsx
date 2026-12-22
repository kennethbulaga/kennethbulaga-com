import { ArrowUpRight } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export interface ActiveCertificate {
  label: string
  href: string
  org: string
  width?: number
  height?: number
}

interface CertificateDialogProps {
  certificate: ActiveCertificate | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CertificateDialog({
  certificate,
  open,
  onOpenChange,
}: CertificateDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain border-hairline bg-surface p-4 pt-12 shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] sm:max-w-2xl sm:p-5 sm:pt-12 dark:shadow-none">
        {certificate && (
          <div className="flex flex-col gap-3">
            <div className="flex h-[min(68dvh,560px)] w-full items-center justify-center overflow-hidden rounded-md border border-hairline bg-stone/40 p-2 dark:bg-surface">
              <img
                src={certificate.href}
                alt={`${certificate.label} from ${certificate.org}`}
                width={certificate.width}
                height={certificate.height}
                decoding="async"
                className="size-full rounded-sm bg-white object-contain"
              />
            </div>

            <div className="flex flex-wrap items-end justify-between gap-3 pt-1">
              <DialogHeader className="gap-1 text-left">
                <DialogDescription className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-faint">
                  {certificate.org}
                </DialogDescription>
                <DialogTitle className="allo-display text-[20px] leading-snug font-semibold capitalize tracking-[-0.025em] text-ink">
                  {certificate.label}
                </DialogTitle>
              </DialogHeader>

              <a
                href={certificate.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-11 items-center gap-1 font-mono text-[12px] text-accent-ink editorial-hover hover:underline sm:min-h-8"
              >
                <span>open full size</span>
                <ArrowUpRight className="size-3.5 arrow-nudge-ne" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
