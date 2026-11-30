import { VehicleModel } from '@/config/vehicles';
import { SITE_CONFIG } from '@/config/seo';

export function buildAutoDealerJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    '@id': `${SITE_CONFIG.domain}/#organization`,
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.domain,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      postalCode: SITE_CONFIG.address.zip,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.region,
      addressCountry: SITE_CONFIG.address.country,
    },
    areaServed: 'DE',
  };
}

export function buildVehicleProductJsonLd(vehicle: VehicleModel) {
  const url = `${SITE_CONFIG.domain}/wohnwagen/${vehicle.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: vehicle.name,
    description: vehicle.tagline,
    brand: {
      '@type': 'Brand',
      name: vehicle.brand,
    },
    image: `${SITE_CONFIG.domain}${vehicle.heroImage}`,
    sku: vehicle.slug.toUpperCase(),
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Fahrhöhe eingeklappt', value: `${vehicle.dimensions.heightDrivingM} m` },
      { '@type': 'PropertyValue', name: 'Breite im Fahrzustand', value: `${vehicle.dimensions.widthDrivingM} m` },
      { '@type': 'PropertyValue', name: 'Zulässiges Gesamtgewicht', value: `${vehicle.weights.maxWeightKg} kg` },
      { '@type': 'PropertyValue', name: 'Schlafplätze', value: `${vehicle.sleeps}` },
    ],
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'EUR',
      ...(vehicle.isPriceVisible && vehicle.basePriceEur > 0
        ? { price: vehicle.basePriceEur }
        : { availability: 'https://schema.org/PreOrder' }),
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@id': `${SITE_CONFIG.domain}/#organization`,
      },
    },
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function buildTechArticleJsonLd(params: {
  title: string;
  description: string;
  slug: string;
  dateModified: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: params.title,
    description: params.description,
    url: `${SITE_CONFIG.domain}/ratgeber/${params.slug}`,
    dateModified: params.dateModified,
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
    },
    publisher: {
      '@id': `${SITE_CONFIG.domain}/#organization`,
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.domain}${item.path}`,
    })),
  };
}
