import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/seo';
import { VEHICLE_LIST } from '@/config/vehicles';
import { RATGEBER, RECHNER } from '@/config/content';

const LAST_CONTENT_UPDATE = new Date('2026-11-30');

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain;
  return [
    { url: `${base}/`, lastModified: LAST_CONTENT_UPDATE, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/wohnwagen`, lastModified: LAST_CONTENT_UPDATE, changeFrequency: 'weekly', priority: 0.9 },
    ...VEHICLE_LIST.map((v) => ({
      url: `${base}/wohnwagen/${v.slug}`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      images: [`${base}${v.heroImage}`, `${base}${v.drivingStateImage}`, `${base}${v.livingStateImage}`],
    })),
    ...RECHNER.map((r) => ({
      url: `${base}${r.href}`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${base}/ratgeber`, lastModified: LAST_CONTENT_UPDATE, changeFrequency: 'monthly', priority: 0.7 },
    ...RATGEBER.map((r) => ({
      url: `${base}/ratgeber/${r.slug}`,
      lastModified: new Date(r.dateModified),
      changeFrequency: 'monthly' as const,
      priority: r.slug === 'e-autos-anhaengelasten' ? 0.8 : 0.7,
    })),
  ];
}
