import { findInsightBySlug } from '../data/insightsData';
import { FAQ_ITEMS, type PageRoute } from '../data/siteData';

const BASE_URL = 'https://www.talentpartnersuk.com';
const CONTACT_EMAIL = 'sim@talentpartnersuk.com';

interface RouteSeoConfig {
  title: string;
  description: string;
  image: string;
  breadcrumbName?: string;
}

const ROUTE_SEO: Record<PageRoute, RouteSeoConfig> = {
  '/': {
    title: 'Talent Partners | Modular & Construction Recruitment UK',
    description:
      'Specialist UK headhunting for Modular & Offsite Construction and Main Contracting, Civils & MEP. Permanent leaders & temporary cover—1 partner per sector.',
    image: `${BASE_URL}/images/hero-recruitment.webp`,
  },
  '/modular-recruitment': {
    title: 'Modular & Offsite Construction Recruitment | Talent Partners',
    description:
      'UK & European headhunting for Volumetric, Panelised, Pods & MMC firms. Permanent DfMA, Factory & Board leaders plus 3–7 day temporary modular site cover.',
    image: `${BASE_URL}/images/modular-hero-pavilion.jpg`,
    breadcrumbName: 'Modular Recruitment',
  },
  '/construction-recruitment': {
    title: 'Construction, Civils & MEP Recruitment | Talent Partners',
    description:
      'Direct headhunting & 3–7 day temporary site cover across Main Contracting, Residential, Civils & MEP. Placing Directors, Senior QSs, Estimators & SMSTS leads.',
    image: `${BASE_URL}/images/construction-site.webp`,
    breadcrumbName: 'Construction Recruitment',
  },
  '/insights': {
    title: 'UK Construction & Modular Market Insights | Talent Partners',
    description:
      'UK Construction & Modular market intelligence, Building Safety Act Gateway 2 briefings, salary benchmarks, and executive hiring strategy from Talent Partners.',
    image: `${BASE_URL}/images/insights-infrastructure.jpg`,
    breadcrumbName: 'Insights',
  },
  '/about': {
    title: 'About Talent Partners | Modular & Construction Search',
    description:
      'Forged in Construction & Offsite. Discover our partner-led headhunting model, strict One Partner Per Sector exclusivity guarantee, and core search values.',
    image: `${BASE_URL}/images/talent-hardhat-select.webp`,
    breadcrumbName: 'About Us',
  },
  '/contact': {
    title: 'Contact Talent Partners | UK Modular & Construction Hub',
    description:
      'Speak directly with Talent Partners via sim@talentpartnersuk.com to check sub-sector exclusivity, brief a Permanent or Temporary role, or register your CV.',
    image: `${BASE_URL}/images/hero-recruitment.webp`,
    breadcrumbName: 'Contact Us',
  },
};

function setMetaTag(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string
) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function buildRouteJsonLd(
  route: PageRoute,
  meta: RouteSeoConfig,
  canonicalUrl: string,
  insightSlug?: string | null
): Record<string, unknown> {
  const graph: Array<Record<string, unknown>> = [];

  if (route === '/') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': `${BASE_URL}/#website` },
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  } else if (route === '/insights' && insightSlug) {
    const resolved = findInsightBySlug(insightSlug);
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Insights',
          item: `${BASE_URL}/insights`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: resolved ? resolved.item.title : 'Article',
          item: canonicalUrl,
        },
      ],
    });
    if (resolved) {
      graph.push({
        '@type': 'Article',
        headline: resolved.item.title,
        description: resolved.item.excerpt,
        image: meta.image,
        author: { '@type': 'Organization', name: 'Talent Partners' },
        publisher: { '@id': `${BASE_URL}/#organization` },
        mainEntityOfPage: canonicalUrl,
      });
    }
  } else {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: meta.breadcrumbName ?? meta.title,
          item: canonicalUrl,
        },
      ],
    });
  }

  if (route === '/modular-recruitment') {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: 'Modular & Offsite Construction Headhunting (Permanent & Temporary)',
      url: canonicalUrl,
      serviceType: [
        'Executive Search',
        'Permanent Manufacturing & DfMA Recruitment',
        'Temporary & Contract Modular Site Delivery',
      ],
      provider: { '@id': `${BASE_URL}/#organization` },
      areaServed: ['GB', 'EU'],
      description: meta.description,
    });
  }

  if (route === '/construction-recruitment') {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: 'Construction, Civils & MEP Headhunting (Permanent & Temporary)',
      url: canonicalUrl,
      serviceType: [
        'Executive Search',
        'Commercial, QS & Pre-Construction Recruitment',
        'Temporary & Contract Site, Civils & MEP Management',
      ],
      provider: { '@id': `${BASE_URL}/#organization` },
      areaServed: ['GB', 'EU'],
      description: meta.description,
    });
  }

  if (route === '/insights' && !insightSlug) {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#insights`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': `${BASE_URL}/#website` },
    });
  }

  if (route === '/about') {
    graph.push({
      '@type': 'AboutPage',
      '@id': `${canonicalUrl}#aboutpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      mainEntity: { '@id': `${BASE_URL}/#organization` },
    });
  }

  if (route === '/contact') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${canonicalUrl}#contactpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      mainEntity: {
        '@type': 'Organization',
        name: 'Talent Partners',
        email: CONTACT_EMAIL,
        url: BASE_URL,
      },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function applyRouteSeo(
  route: PageRoute,
  insightSlug?: string | null
): void {
  const baseMeta = ROUTE_SEO[route];
  let meta = baseMeta;
  let canonicalUrl = `${BASE_URL}${route === '/' ? '/' : route}`;

  if (route === '/insights' && insightSlug) {
    const resolved = findInsightBySlug(insightSlug);
    if (resolved) {
      meta = {
        title: `${resolved.item.title} | Talent Partners Insights`,
        description: resolved.item.excerpt,
        image:
          resolved.type === 'article'
            ? `${BASE_URL}${resolved.item.imageSrc}`
            : `${BASE_URL}/images/insights-infrastructure.jpg`,
      };
      canonicalUrl = `${BASE_URL}/insights/${insightSlug}`;
    }
  }

  document.title = meta.title;

  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaTag(
    'meta[property="og:description"]',
    'property',
    'og:description',
    meta.description
  );
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', meta.image);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMetaTag(
    'meta[name="twitter:description"]',
    'name',
    'twitter:description',
    meta.description
  );
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', meta.image);

  let canonicalEl = document.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', canonicalUrl);

  let scriptEl = document.getElementById(
    'route-jsonld'
  ) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.type = 'application/ld+json';
    scriptEl.id = 'route-jsonld';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(
    buildRouteJsonLd(route, meta, canonicalUrl, insightSlug)
  );
}
