import { ArrowLeft, ArrowRight } from 'lucide-react'
import { MarkdownContent } from '@/components/MarkdownContent'
import { getBlogSlug, type RoutePath } from '@/hooks/useRoute'
import { POSTS, formatPostDate, getPostBySlug } from '@/lib/posts'

interface BlogPageProps {
  route: RoutePath
  navigate: (path: RoutePath, hash?: string) => void
}

export function BlogPage({ route, navigate }: BlogPageProps) {
  const slug = getBlogSlug(route)

  if (slug) {
    const post = getPostBySlug(slug)

    if (!post) {
      return (
        <div className="flex flex-col gap-6 pb-20">
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="-mt-7 -mb-2 inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 pr-2 font-mono text-[12px] text-ink-muted editorial-hover hover-accent pressable lg:-mt-3"
          >
            <ArrowLeft className="size-3.5" />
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

    return (
      <article className="flex flex-col gap-8 pb-20">
        <header className="flex flex-col gap-4">
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="-mt-7 -mb-2 inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 pr-2 font-mono text-[12px] text-ink-muted editorial-hover hover-accent pressable lg:-mt-3"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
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
          </div>
        </header>

        <div className="pt-1">
          <MarkdownContent content={post.content} />
        </div>

        <footer className="border-t border-hairline pt-6">
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 pr-2 font-mono text-[12px] text-ink-muted editorial-hover hover-accent pressable"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to all notes</span>
          </button>
        </footer>
      </article>
    )
  }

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
          Essays and notes on software, shipping real systems, and how I think
          about work and building things.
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
                className="group flex w-full cursor-pointer flex-col gap-1.5 py-5 text-left pressable sm:grid sm:grid-cols-[120px_1fr] sm:gap-6"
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
                    <span className="text-[15.5px] font-medium text-ink editorial-hover group-hover:text-accent-ink">
                      {post.title}
                    </span>
                    <ArrowRight
                      className="size-3.5 shrink-0 text-ink-faint arrow-nudge-e group-hover:text-accent-ink"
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
