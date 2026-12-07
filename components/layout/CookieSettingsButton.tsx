'use client'

import { OPEN_COOKIE_BANNER_EVENT } from './CookieBanner'

/** Åbner cookiebanneret igen, så besøgende kan ændre eller trække deres samtykke tilbage. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_BANNER_EVENT))}
      className={className}
    >
      Cookieindstillinger
    </button>
  )
}
