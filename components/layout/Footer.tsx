import Link from 'next/link'
import { contactInfo } from '@/data/navigation'
import { SocialIcons } from '@/components/ui/SocialIcons'
import { CookieSettingsButton } from './CookieSettingsButton'

export function Footer() {
  const year = new Date().getFullYear()
  const linkClass = 'hover:text-[#D9CCB3]/70 transition-colors'

  return (
    <footer className="border-t border-[#D9CCB3]/10">
      <div className="container-site py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#D9CCB3]/40 tracking-wide">
        <p>© Rodfestet {year}</p>
        <nav aria-label="Juridisk" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/cookies" className={linkClass}>
            Cookiepolitik
          </Link>
          <CookieSettingsButton className={linkClass} />
        </nav>
        <div className="flex items-center gap-5">
          <SocialIcons className="text-[#D9CCB3]/60" iconClassName="w-5 h-5" />
          <p>CVR {contactInfo.cvr}</p>
        </div>
      </div>
    </footer>
  )
}
