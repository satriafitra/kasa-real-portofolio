import { DesktopIcon, MoonIcon, SunIcon } from '@phosphor-icons/react'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'

const icons = { system: DesktopIcon, light: SunIcon, dark: MoonIcon }

export function ThemeToggle({ className }) {
  const { preference, next, cycle } = useTheme()
  const Icon = icons[preference]

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Theme: ${preference}. Switch to ${next}.`}
      title={`Theme: ${preference}`}
      className={cn(
        'grid size-11 place-items-center transition-colors duration-200 hover:text-accent-text active:text-muted',
        className,
      )}
    >
      <Icon size={24} aria-hidden="true" />
    </button>
  )
}
