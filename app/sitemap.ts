import type { MetadataRoute } from 'next'
import { inspirationItems } from '@/data/inspiration'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://rodfestet.dk'
  const now = new Date()

  return [
    { url: base,                          lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/inspiration`,          lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/om-os`,               lastModified: now, changeFrequency: 'yearly',  priority: 0.6 },
    { url: `${base}/kontakt`,             lastModified: now, changeFrequency: 'yearly',  priority: 0.7 },
    { url: `${base}/cookies`,             lastModified: now, changeFrequency: 'yearly',  priority: 0.2 },
    // Inspiration-undersider kommer automatisk med, når de er markeret klar: true
    ...inspirationItems
      .filter((item) => item.klar)
      .map((item) => ({
        url: `${base}/inspiration/${item.slug}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      })),
  ]
}
