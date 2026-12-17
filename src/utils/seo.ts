import { FaqItem } from '../types/content';

const SITE_ORIGIN = 'https://rajjobbox.online';

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  breadcrumbs?: { name: string; path: string }[];
  faqs?: FaqItem[];
  schemaType?: 'WebPage' | 'WebApplication' | 'Article';
  appName?: string;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyPageSeo(config: SeoConfig) {
  const cleanPath = config.path.startsWith('/') ? config.path : `/${config.path}`;
  const canonicalUrl = `${SITE_ORIGIN}${cleanPath === '/' ? '/' : cleanPath}`;

  document.title = config.title;
  setMetaTag('name', 'description', config.description);
  setMetaTag('property', 'og:title', config.title);
  setMetaTag('property', 'og:description', config.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('name', 'twitter:title', config.title);
  setMetaTag('name', 'twitter:description', config.description);

  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', canonicalUrl);

  // Inject page-level JSON-LD (Breadcrumbs, FAQPage, WebApplication)
  const existing = document.getElementById('rjb-dynamic-jsonld');
  if (existing) existing.remove();

  const graph: Record<string, unknown>[] = [];

  if (config.breadcrumbs && config.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: config.breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: `${SITE_ORIGIN}${b.path}`,
      })),
    });
  }

  if (config.faqs && config.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: config.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  }

  if (config.schemaType === 'WebApplication' && config.appName) {
    graph.push({
      '@type': 'WebApplication',
      name: config.appName,
      url: canonicalUrl,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'All',
      description: config.description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    });
  }

  if (graph.length > 0) {
    const script = document.createElement('script');
    script.id = 'rjb-dynamic-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
    document.head.appendChild(script);
  }
}
