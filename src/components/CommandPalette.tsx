import {
  ArrowUpRight,
  BookOpen,
  Copy,
  Download,
  FolderOpen,
  Laptop,
  Layers,
  Monitor,
  Moon,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'
import { PROFILE, PROJECTS, SIDE_PROJECTS } from '@/data/portfolio'
import { POSTS, formatPostDate } from '@/lib/posts'
import type { RoutePath } from '@/hooks/useRoute'
import type { ThemePreference } from '@/hooks/useTheme'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  navigate: (path: RoutePath, hash?: string) => void
  onCopyEmail: () => void
  onThemeChange: (next: ThemePreference) => void
  soundOn: boolean
  onToggleSound: () => void
}

export function CommandPalette({
  open,
  onOpenChange,
  navigate,
  onCopyEmail,
  onThemeChange,
  soundOn,
  onToggleSound,
}: CommandPaletteProps) {
  const run = (fn: () => void) => {
    onOpenChange(false)
    fn()
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Command Palette"
      description="Jump to pages, sections, projects, or theme actions."
      showCloseButton
    >
      <Command className="bg-surface">
        <CommandInput placeholder="Search projects, stack, or jump..." />
        <CommandList>
          <CommandEmpty className="font-mono text-[12px] text-ink-faint">
            No matching commands.
          </CommandEmpty>

          <CommandGroup heading="Pages">
            <CommandItem onSelect={() => run(() => navigate('/'))}>
              <FolderOpen />
              <span>Overview</span>
              <CommandShortcut>G H</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => run(() => navigate('/projects'))}>
              <Layers />
              <span>Projects</span>
              <CommandShortcut>G P</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => run(() => navigate('/setup'))}>
              <Laptop />
              <span>Setup</span>
              <CommandShortcut>G S</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => run(() => navigate('/blog'))}>
              <BookOpen />
              <span>Blog</span>
              <CommandShortcut>G B</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Sections">
            <CommandItem
              onSelect={() => run(() => navigate('/', 'projects'))}
            >
              <span>Projects</span>
            </CommandItem>
            <CommandItem
              keywords={['faq', 'services', 'pricing', 'website', 'hire', 'business']}
              onSelect={() => run(() => navigate('/', 'work'))}
            >
              <span>Working together &amp; FAQ</span>
            </CommandItem>
            <CommandItem
              onSelect={() => run(() => navigate('/', 'experience'))}
            >
              <span>Experience</span>
            </CommandItem>
            <CommandItem
              keywords={['message', 'inquiry', 'email', 'hire', 'project']}
              onSelect={() => run(() => navigate('/', 'contact'))}
            >
              <span>Contact / Start a project</span>
            </CommandItem>
            <CommandItem onSelect={() => run(() => navigate('/', 'about'))}>
              <span>About</span>
            </CommandItem>
            <CommandItem
              onSelect={() => run(() => navigate('/setup', 'colophon'))}
            >
              <span>Colophon</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Projects">
            {PROJECTS.map((project) => (
              <CommandItem
                key={project.id}
                keywords={[
                  project.category,
                  project.caseStudy.role,
                  ...project.caseStudy.stack,
                  ...(project.id === 'laagdvo'
                    ? ['automation', 'ai', 'telegram', 'scraper', 'bot', 'scout']
                    : []),
                  ...(project.id === 'specengine'
                    ? ['pc', 'builder', 'quote', 'pareto', 'solver', 'excel', 'messenger', 'viber']
                    : []),
                ]}
                onSelect={() => run(() => navigate('/projects', project.id))}
              >
                <span>{project.name}</span>
                <CommandShortcut>{project.year}</CommandShortcut>
              </CommandItem>
            ))}
            {SIDE_PROJECTS.map((item) => (
              <CommandItem
                key={item.id}
                keywords={[item.stackTag, item.tagline]}
                onSelect={() => run(() => navigate('/projects', 'more-work'))}
              >
                <span>{item.name}</span>
                <CommandShortcut>{item.stackTag}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          {POSTS.length > 0 && (
            <>
              <CommandSeparator />

              <CommandGroup heading="Blog">
                {POSTS.map((post) => (
                  <CommandItem
                    key={post.slug}
                    onSelect={() => run(() => navigate(`/blog/${post.slug}`))}
                  >
                    <BookOpen />
                    <span className="truncate">{post.title}</span>
                    <CommandShortcut>
                      {formatPostDate(post.date)}
                    </CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}

          <CommandSeparator />

          <CommandGroup heading="Actions & Theme">
            <CommandItem onSelect={() => run(onCopyEmail)}>
              <Copy />
              <span className="truncate">Copy email ({PROFILE.email})</span>
            </CommandItem>
            <CommandItem
              onSelect={() =>
                run(() => {
                  window.open(PROFILE.messengerUrl, '_blank', 'noreferrer')
                })
              }
            >
              <ArrowUpRight />
              <span>Message on Messenger</span>
            </CommandItem>
            <CommandItem
              onSelect={() =>
                run(() => {
                  window.open(PROFILE.whatsappUrl, '_blank', 'noreferrer')
                })
              }
            >
              <ArrowUpRight />
              <span>Message on WhatsApp</span>
            </CommandItem>
            <CommandItem
              onSelect={() =>
                run(() => {
                  const link = document.createElement('a')
                  link.href = '/kenneth-bulaga.vcf'
                  link.download = 'kenneth-bulaga.vcf'
                  document.body.appendChild(link)
                  link.click()
                  document.body.removeChild(link)
                })
              }
            >
              <Download />
              <span>Download vCard (.vcf)</span>
            </CommandItem>
            <CommandItem
              onSelect={() =>
                run(() => {
                  window.open(PROFILE.resumeUrl, '_blank', 'noreferrer')
                })
              }
            >
              <ArrowUpRight />
              <span>Open Resume</span>
            </CommandItem>
            <CommandItem
              onSelect={() =>
                run(() => {
                  window.open(PROFILE.linkedinUrl, '_blank', 'noreferrer')
                })
              }
            >
              <ArrowUpRight />
              <span>Open LinkedIn</span>
            </CommandItem>
            <CommandItem
              onSelect={() =>
                run(() => {
                  window.open(PROFILE.githubUrl, '_blank', 'noreferrer')
                })
              }
            >
              <ArrowUpRight />
              <span>Open GitHub</span>
            </CommandItem>
            <CommandItem onSelect={() => run(onToggleSound)}>
              {soundOn ? <Volume2 /> : <VolumeX />}
              <span>{soundOn ? 'Mute UI sounds' : 'Enable UI sounds'}</span>
              <CommandShortcut>{soundOn ? 'ON' : 'OFF'}</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => run(() => onThemeChange('light'))}>
              <Sun />
              <span>Light theme</span>
            </CommandItem>
            <CommandItem onSelect={() => run(() => onThemeChange('dark'))}>
              <Moon />
              <span>Dark theme</span>
            </CommandItem>
            <CommandItem onSelect={() => run(() => onThemeChange('system'))}>
              <Monitor />
              <span>System theme</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  )
}
