import { useEffect } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Copy,
  FolderOpen,
  Laptop,
  Monitor,
  Moon,
  Sun,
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
import { PROFILE, PROJECTS, type ProjectItem } from '@/data/portfolio'
import type { RoutePath } from '@/hooks/useRoute'
import type { ThemePreference } from '@/hooks/useTheme'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  navigate: (path: RoutePath, hash?: string) => void
  onSelectProject: (project: ProjectItem) => void
  onCopyEmail: () => void
  onThemeChange: (next: ThemePreference) => void
}

export function CommandPalette({
  open,
  onOpenChange,
  navigate,
  onSelectProject,
  onCopyEmail,
  onThemeChange,
}: CommandPaletteProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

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
        <CommandInput placeholder="Jump to a page, project, or action..." />
        <CommandList>
          <CommandEmpty className="font-mono text-[12px] text-ink-faint">
            No matching commands.
          </CommandEmpty>

          <CommandGroup heading="Pages">
            <CommandItem onSelect={() => run(() => navigate('/'))}>
              <FolderOpen />
              <span>Overview</span>
              <CommandShortcut>/</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => run(() => navigate('/setup'))}>
              <Laptop />
              <span>Setup</span>
              <CommandShortcut>/setup</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => run(() => navigate('/blog'))}>
              <BookOpen />
              <span>Blog</span>
              <CommandShortcut>/blog</CommandShortcut>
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
              onSelect={() => run(() => navigate('/', 'experience'))}
            >
              <span>Experience</span>
            </CommandItem>
            <CommandItem onSelect={() => run(() => navigate('/', 'about'))}>
              <span>About</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Projects">
            {PROJECTS.map((project) => (
              <CommandItem
                key={project.id}
                onSelect={() => run(() => onSelectProject(project))}
              >
                <span>{project.name}</span>
                <CommandShortcut>{project.year}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Actions & Theme">
            <CommandItem onSelect={() => run(onCopyEmail)}>
              <Copy />
              <span className="truncate">Copy email ({PROFILE.email})</span>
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
