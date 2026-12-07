import { socialLinks } from '@/data/navigation'

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-full h-full" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3z" />
    </svg>
  )
}

const icons: Record<string, () => React.JSX.Element> = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
}

/** Klikbare Instagram- og Facebook-ikoner. Linkene styres i data/navigation.ts. */
export function SocialIcons({ className = '', iconClassName = 'w-5 h-5' }: { className?: string; iconClassName?: string }) {
  return (
    <ul className={`flex items-center gap-4 ${className}`}>
      {socialLinks.map((link) => {
        const Icon = icons[link.label]
        return (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Rodfestet på ${link.label}`}
              title={link.label}
              className="block transition-colors hover:text-[#cf4f00]"
            >
              <span className={`block ${iconClassName}`}>{Icon ? <Icon /> : link.label}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
