import { findInsightBySlug } from '../data/insightsData';
import { FAQ_ITEMS, type PageRoute } from '../data/siteData';

const BASE_URL = 'https://talent-partners-mmc.web.app';
const CONTACT_EMAIL = 'sim@talentpartnersuk.com';

interface RouteSeoConfig {
  title: string;
  description: string;
  image: string;
  breadcrumbName?: string;
}

const ROUTE_SEO: Record<PageRoute, RouteSeoConfig> = {
  '/': {
    title:
      'Talent Partners | Get Ready: Get Set — Permanent & Temporary Modular & Construction Recruitment',
    description:
      'Talent Partners is a specialist UK & European headhunting consultancy placing Permanent leaders and Temporary staff across Modular & Offsite Construction and Main Contracting, Civils & MEP under a strict One Partner Per Sub-Sector Exclusivity Guarantee.',
    image: `${BASE_URL}/images/hero-recruitment.webp`,
  },
  '/modular-recruitment': {
    title:
      'Modular & Offsite Construction Recruitment | Permanent & Temporary | Talent Partners',
    description:
      'Specialist executive search and temporary site recruitment for Volumetric (Cat 1), Panelised (Cat 2), Pods/MEP and MMC manufacturers. Placing Plant Directors, Heads of DfMA, BOPAS/NHBC QA Managers, CPCS Appointed Persons, and Modular Site Managers.',
    image: `${BASE_URL}/images/modular-hero-pavilion.jpg`,
    breadcrumbName: 'Modular Recruitment',
  },
  '/construction-recruitment': {
    title:
      'Construction, Civils & MEP Recruitment | Permanent & Temporary | Talent Partners',
    description:
      'Direct headhunting and 3–7 day temporary site cover across Tier-1 & Regional Main Contracting, Residential/BTR, Civil Engineering, and MEP. Placing Construction Directors, Senior QSs (JCT/NEC4), Estimators, and SMSTS/MCIOB Site Leaders.',
    image: `${BASE_URL}/images/construction-site.webp`,
    breadcrumbName: 'Construction Recruitment',
  },
  '/insights': {
    title:
      'Industry Intelligence & Insights | UK Construction & Modular Recruitment | Talent Partners',
    description:
      'UK Construction & Modular/Offsite market reports, Building Safety Act Gateway 2 analysis, salary benchmarks, and leadership talent intelligence from Talent Partners.',
    image: `${BASE_URL}/images/insights-infrastructure.jpg`,
    breadcrumbName: 'Insights',
  },
  '/about': {
    title: 'About Us | Forged in Construction & Offsite | Talent Partners',
    description:
      'Built by construction and recruitment specialists—learn about our partner-led search model, strict One Organisation Per Sector exclusivity guarantee, strategic difference, and core values.',
    image: `${BASE_URL}/images/talent-hardhat-select.webp`,
    breadcrumbName: 'About Us',
  },
  '/contact': {
    title: 'Contact Us | sim@talentpartnersuk.com | Talent Partners',
    description:
      'Contact Talent Partners directly via sim@talentpartnersuk.com to check sub-sector exclusivity availability, submit a Permanent or Temporary search brief, or join our confidential talent network.',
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
