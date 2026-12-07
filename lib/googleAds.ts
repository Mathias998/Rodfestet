/**
 * Google Ads-konverteringer.
 *
 * LEAD_CONVERSION_LABEL er etiketten fra konverteringshandlingen
 * "Henvendelse via formular" i Google Ads (Mål → Konverteringer →
 * Henvendelse via formular → Tagkonfiguration → "send_to": 'AW-18481050156/<etiket>').
 * Så længe den er tom, sendes kun den almindelige generate_lead-hændelse.
 */
export const GOOGLE_ADS_ID = 'AW-18481050156'
export const LEAD_CONVERSION_LABEL = process.env.NEXT_PUBLIC_GADS_LEAD_LABEL ?? ''

type Gtag = (...args: unknown[]) => void

function getGtag(): Gtag | undefined {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  return typeof gtag === 'function' ? gtag : undefined
}

/** Normaliser et dansk telefonnummer til E.164 (+45xxxxxxxx), som Google kræver. */
function toE164(phone: string): string | undefined {
  const digits = phone.replace(/[^\d+]/g, '')
  if (!digits) return undefined
  if (digits.startsWith('+')) return digits
  if (digits.startsWith('0045')) return `+${digits.slice(2)}`
  if (digits.length === 8) return `+45${digits}`
  return undefined
}

/**
 * Registrér en henvendelse fra kontaktformularen.
 * Kaldes kun når afsendelsen lykkedes. Respekterer cookiesamtykket:
 * Consent Mode v2 sørger for, at e-mail/telefon (udvidede konverteringer)
 * kun bruges, når den besøgende har sagt ja (ad_user_data = granted).
 */
export function trackLeadConversion(user: { email?: string; phone?: string }) {
  const gtag = getGtag()
  if (!gtag) return

  const phone = user.phone ? toE164(user.phone) : undefined
  if (user.email || phone) {
    gtag('set', 'user_data', {
      ...(user.email ? { email: user.email.trim().toLowerCase() } : {}),
      ...(phone ? { phone_number: phone } : {}),
    })
  }

  gtag('event', 'generate_lead', { form_id: 'kontaktformular' })

  if (LEAD_CONVERSION_LABEL) {
    gtag('event', 'conversion', {
      send_to: `${GOOGLE_ADS_ID}/${LEAD_CONVERSION_LABEL}`,
      value: 1.0,
      currency: 'DKK',
    })
  }
}
