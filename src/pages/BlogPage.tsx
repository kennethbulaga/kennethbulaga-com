import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react'
import { MarkdownContent } from '@/components/MarkdownContent'
import { getBlogSlug, type RoutePath } from '@/hooks/useRoute'
import { POSTS, formatPostDate, getPostBySlug } from '@/lib/posts'
import { cn } from '@/lib/utils'

interface BlogPageProps {
  route: RoutePath
  navigate: (path: RoutePath, hash?: string) => void
}

export function BlogPage({ route, navigate }: BlogPageProps) {
  const slug = getBlogSlug(route)
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null)
  const copyTimerRef = useRef<number | null>(null)
  const markdownCopied = slug !== null && copiedSlug === slug

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  if (slug) {
    const post = getPostBySlug(slug)

    if (!post) {
      return (
        <div className="flex flex-col gap-6 pb-20">
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="group -mt-7 -mb-2 inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 pr-2 font-mono text-[12px] text-ink-muted pressable hover-accent lg:-mt-3"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
            <span>Blog</span>
          </button>

          <h1
            id="page-heading"
            tabIndex={-1}
            className="allo-display text-[28px] leading-[1.15] font-semibold tracking-[-0.03em] text-ink outline-none sm:text-[32px]"
          >
            Post not found
          </h1>
          <p className="max-w-[54ch] text-[15px] text-ink-muted">
            No published post matches <code className="font-mono text-[13px]">/blog/{slug}</code>.
          </p>
        </div>
      )
    }

    const handleCopyMarkdown = () => {
      const markdown = `# ${post.title}\n\n${post.content}\n`
      const onCopied = () => {
        setCopiedSlug(post.slug)
        if (copyTimerRef.current !== null) {
          window.clearTimeout(copyTimerRef.current)
        }
        copyTimerRef.current = window.setTimeout(() => {
          setCopiedSlug(null)
          copyTimerRef.current = null
        }, 1800)
      }

      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(markdown).then(onCopied).catch(onCopied)
      } else {
        onCopied()
      }
    }

    return (
      <article className="flex flex-col gap-8 pb-20">
        <header
          className="hero-enter flex flex-col gap-4"
          style={
            {
              '--hero-delay': '0ms',
              '--hero-duration': '320ms',
              '--hero-y': '6px',
            } as CSSProperties
          }
        >
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="group -mt-7 -mb-2 inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 pr-2 font-mono text-[12px] text-ink-muted pressable hover-accent lg:-mt-3"
          >
            <ArrowLeft
              className="size-3.5 transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
              aria-hidden="true"
            />
            <span>All notes</span>
          </button>

          <div className="flex flex-col gap-3">
            <h1
              id="page-heading"
              tabIndex={-1}
              className="allo-display text-[30px] leading-[1.12] font-semibold tracking-[-0.03em] text-ink text-balance outline-none sm:text-[36px]"
            >
              {post.title}
            </h1>

            {post.description && (
              <p className="max-w-[58ch] text-[15.5px] leading-relaxed text-ink-muted">
                {post.description}
              </p>
            )}
          </div>

          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-y border-hairline py-3 font-mono text-[12px] text-ink-faint tabular-nums">
            <div className="flex items-center gap-2">
              {post.date && (
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              )}
              <span aria-hidden="true" className="text-ink-faint/50">
                ·
              </span>
              <span>{post.readingMinutes} min read</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {post.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm bg-stone px-2 py-0.5 text-[11px] text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={handleCopyMarkdown}
                aria-label={markdownCopied ? 'Copied markdown' : 'Copy post as markdown'}
                className="inline-grid min-h-11 cursor-pointer items-center justify-items-end text-ink-muted pressable hover-accent sm:min-h-9"
              >
                <span
                  aria-hidden={markdownCopied}
                  className={cn(
                    'col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100',
                    markdownCopied
                      ? 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
                      : 'scale-100 opacity-100 blur-0'
                  )}
                >
                  <Copy className="size-3" aria-hidden="true" />
                  <span>Copy .md</span>
                </span>
                <span
                  aria-hidden={!markdownCopied}
                  className={cn(
                    'col-start-1 row-start-1 inline-flex items-center gap-1.5 text-ink transition-[opacity,filter,transform] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transition-[opacity] motion-reduce:blur-none motion-reduce:scale-100',
                    markdownCopied
                      ? 'scale-100 opacity-100 blur-0'
                      : 'pointer-events-none scale-[0.96] opacity-0 blur-[2px] select-none'
                  )}
                >
                  <Check className="size-3 text-accent-ink" aria-hidden="true" />
                  <span>Copied .md</span>
                </span>
              </button>
            </div>
          </div>
        </header>

        <div className="pt-1">
          <MarkdownContent content={post.content} />
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="group inline-flex min-h-11 cursor-pointer items-center gap-1.5 pr-2 font-mono text-[12px] text-ink-muted pressable hover-accent"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
            <span>Back to all notes</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/', 'contact')}
            className="group inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-mono text-[12px] font-medium text-accent-ink pressable [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
          >
            <span>Start a project</span>
            <ArrowRight className="size-3.5 arrow-nudge-e" aria-hidden="true" />
          </button>
        </footer>
      </article>
    )
  }

  return (
    <div className="flex flex-col gap-8 pb-20">
      <div
        className="hero-enter flex flex-col gap-4"
        style={
          {
            '--hero-delay': '0ms',
            '--hero-duration': '320ms',
            '--hero-y': '6px',
          } as CSSProperties
        }
      >
        <button
          type="button"
          onClick={() => navigate('/')}
          className="group -mt-7 -mb-2 inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 pr-2 font-mono text-[12px] text-ink-muted pressable hover-accent lg:-mt-3"
        >
          <ArrowLeft className="size-3.5 transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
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
          Notes on things I&apos;ve built, shipped, and learned along the way.
          {POSTS.length === 0 ? ' Nothing published yet.' : ''}
        </p>
      </div>

      {POSTS.length > 0 && (
        <ul className="flex flex-col divide-y divide-hairline border-t border-hairline">
          {POSTS.map((post) => (
            <li key={post.slug}>
              <button
                type="button"
                onClick={() => navigate(`/blog/${post.slug}`)}
                className="group flex w-full cursor-pointer flex-col gap-1.5 py-5 text-left pressable sm:grid sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-6"
              >
                <div className="flex items-center gap-2 font-mono text-[12px] text-ink-faint tabular-nums sm:flex-col sm:items-start sm:gap-0.5">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span aria-hidden="true" className="text-ink-faint/50 sm:hidden">
                    ·
                  </span>
                  <span className="text-[11px] text-ink-faint/80">
                    {post.readingMinutes} min read
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[15.5px] font-medium text-ink editorial-hover group-active:text-accent-ink [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-accent-ink">
                      {post.title}
                    </span>
                    <ArrowRight
                      className="size-3.5 shrink-0 text-ink-faint arrow-nudge-e group-active:text-accent-ink [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-accent-ink"
                      aria-hidden="true"
                    />
                  </div>
                  {post.description && (
                    <p className="max-w-[56ch] text-[14px] text-ink-muted">
                      {post.description}
                    </p>
                  )}
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
