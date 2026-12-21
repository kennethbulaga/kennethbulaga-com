import { ArrowLeft } from 'lucide-react'
import type { RoutePath } from '@/hooks/useRoute'

interface BlogPageProps {
  navigate: (path: RoutePath, hash?: string) => void
}

export function BlogPage({ navigate }: BlogPageProps) {
  return (
    <div className="flex flex-col gap-8 pb-20">
      <div className="flex flex-col gap-4">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="-mt-7 -mb-2 inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 pr-2 font-mono text-[12px] text-ink-muted editorial-hover hover-accent pressable lg:-mt-3"
        >
          <ArrowLeft className="size-3.5" />
          <span>Overview</span>
        </button>

        <h1
          id="page-heading"
          tabIndex={-1}
          className="allo-display text-[32px] leading-[1.1] font-semibold tracking-[-0.03em] text-ink outline-none sm:text-[36px]"
        >
          Blog
        </h1>
        <p className="max-w-[58ch] text-[15px] text-ink-muted">
          Essays and notes on software, psychology, and personal philosophy,
          mostly about how I think, work, and build things. Nothing published
          yet.
        </p>
      </div>
    </div>
  )
}
