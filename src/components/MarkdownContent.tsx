import type { ReactNode } from 'react'

type Block =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'blockquote'; text: string }
  | { type: 'code'; lang: string; code: string }
  | { type: 'image'; alt: string; src: string; caption?: string }
  | { type: 'hr' }

function isSafeHref(href: string): boolean {
  return (
    href.startsWith('/') ||
    href.startsWith('https://') ||
    href.startsWith('http://') ||
    href.startsWith('mailto:')
  )
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const tokenRegex =
    /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }

    const token = match[0]
    const key = `${match.index}-${token.length}`

    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>
      )
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={key} className="font-serif italic text-ink">
          {token.slice(1, -1)}
        </em>
      )
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={key}
          className="rounded-sm border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[13px] text-ink"
        >
          {token.slice(1, -1)}
        </code>
      )
    } else if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token)
      if (linkMatch && isSafeHref(linkMatch[2])) {
        const [, label, href] = linkMatch
        const external = href.startsWith('http://') || href.startsWith('https://')
        nodes.push(
          <a
            key={key}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            className="text-accent-ink underline decoration-hairline underline-offset-4 hover:decoration-accent-ink"
          >
            {label}
          </a>
        )
      } else {
        nodes.push(token)
      }
    }

    lastIndex = tokenRegex.lastIndex
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }

  return nodes
}

function parseBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const blocks: Block[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (!trimmed) {
      i++
      continue
    }

    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim()
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      if (i < lines.length) i++
      blocks.push({ type: 'code', lang, code: codeLines.join('\n') })
      continue
    }

    if (trimmed === '---' || trimmed === '***') {
      blocks.push({ type: 'hr' })
      i++
      continue
    }

    const imageMatch = /^!\[([^\]]*)\]\(([^\s)]+)(?:\s+"([^"]+)")?\)$/.exec(
      trimmed
    )
    if (imageMatch && isSafeHref(imageMatch[2])) {
      blocks.push({
        type: 'image',
        alt: imageMatch[1],
        src: imageMatch[2],
        caption: imageMatch[3],
      })
      i++
      continue
    }

    if (trimmed.startsWith('## ')) {
      blocks.push({ type: 'h2', text: trimmed.slice(3).trim() })
      i++
      continue
    }

    if (trimmed.startsWith('### ')) {
      blocks.push({ type: 'h3', text: trimmed.slice(4).trim() })
      i++
      continue
    }

    if (trimmed.startsWith('> ')) {
      const quoteLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2))
        i++
      }
      blocks.push({ type: 'blockquote', text: quoteLines.join(' ') })
      continue
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''))
        i++
      }
      blocks.push({ type: 'ul', items })
      continue
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''))
        i++
      }
      blocks.push({ type: 'ol', items })
      continue
    }

    const paragraphLines: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('> ') &&
      !lines[i].trim().startsWith('![') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      lines[i].trim() !== '---'
    ) {
      paragraphLines.push(lines[i].trim())
      i++
    }
    blocks.push({ type: 'p', text: paragraphLines.join(' ') })
  }

  return blocks
}

interface MarkdownContentProps {
  content: string
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  const blocks = parseBlocks(content)

  return (
    <div className="flex max-w-[62ch] flex-col gap-5 text-[15.5px] leading-[1.75] text-ink-muted">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`
        switch (block.type) {
          case 'h2':
            return (
              <h2
                key={key}
                className="allo-display mt-4 text-[21px] font-semibold tracking-[-0.025em] text-ink"
              >
                {renderInline(block.text)}
              </h2>
            )
          case 'h3':
            return (
              <h3
                key={key}
                className="allo-display mt-2 text-[17.5px] font-semibold tracking-[-0.02em] text-ink"
              >
                {renderInline(block.text)}
              </h3>
            )
          case 'p':
            return <p key={key}>{renderInline(block.text)}</p>
          case 'blockquote':
            return (
              <blockquote
                key={key}
                className="border-l-2 border-accent-ink/50 pl-4 font-serif text-[16px] italic text-ink"
              >
                {renderInline(block.text)}
              </blockquote>
            )
          case 'ul':
            return (
              <ul
                key={key}
                className="flex list-disc flex-col gap-2 pl-5 marker:text-ink-faint"
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item)}</li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol
                key={key}
                className="flex list-decimal flex-col gap-2 pl-5 marker:font-mono marker:text-[13px] marker:text-ink-faint"
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item)}</li>
                ))}
              </ol>
            )
          case 'code':
            return (
              <pre
                key={key}
                className="overflow-x-auto rounded-md border border-hairline bg-surface p-4 font-mono text-[13px] leading-relaxed text-ink"
              >
                <code>{block.code}</code>
              </pre>
            )
          case 'image':
            return (
              <figure key={key} className="my-2 flex flex-col gap-2">
                <img
                  src={block.src}
                  alt={block.alt}
                  loading="lazy"
                  decoding="async"
                  className="max-h-[540px] w-full rounded-md border border-hairline bg-surface object-contain"
                />
                {block.caption && (
                  <figcaption className="font-mono text-[12px] text-ink-faint">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            )
          case 'hr':
            return <hr key={key} className="my-2 border-hairline" />
        }
      })}
    </div>
  )
}
