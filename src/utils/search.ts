import {
  getPublishedArticles,
  getPublishedCategories,
  getPublishedCountries,
  getPublishedExams,
  getPublishedTools,
} from '../data';
import { SectorType } from '../types/content';

export type SearchResultType = 'Country' | 'Examination' | 'Category' | 'Tool' | 'Article';

export interface SearchResultItem {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle: string;
  url: string;
  countrySlug?: string;
  categorySlug?: string;
  sector?: SectorType;
  qualification?: string;
  examType?: string;
  publishedYear?: number;
  keywords: string;
}

export interface SearchFilters {
  query: string;
  countrySlug: string;
  categorySlug: string;
  sector: string;
  qualification: string;
  examType: string;
  contentType: string;
  year: string;
}

export function buildSearchIndex(): SearchResultItem[] {
  const countries = getPublishedCountries();
  const categories = getPublishedCategories();
  const exams = getPublishedExams();
  const tools = getPublishedTools();
  const articles = getPublishedArticles();

  const items: SearchResultItem[] = [];

  for (const c of countries) {
    items.push({
      id: c.id,
      type: 'Country',
      title: c.name,
      subtitle: `${c.region} · ${c.officialJobsPortalName}`,
      url: `/country/${c.slug}`,
      countrySlug: c.slug,
      keywords: `${c.name} ${c.code} ${c.region} ${c.officialJobsPortalName} ${c.overview} ${c.popularQualifications.join(' ')}`.toLowerCase(),
    });
  }

  for (const cat of categories) {
    items.push({
      id: cat.id,
      type: 'Category',
      title: cat.name,
      subtitle: `${cat.sector} · ${cat.shortDescription}`,
      url: `/category/${cat.slug}`,
      categorySlug: cat.slug,
      sector: cat.sector,
      keywords: `${cat.name} ${cat.shortDescription} ${cat.sector}`.toLowerCase(),
    });
  }

  for (const ex of exams) {
    const countryName = countries.find((c) => c.slug === ex.countrySlug)?.name || '';
    items.push({
      id: ex.id,
      type: 'Examination',
      title: ex.title,
      subtitle: `${countryName} · ${ex.conductingOrganization}`,
      url: `/exam/${ex.slug}`,
      countrySlug: ex.countrySlug,
      categorySlug: ex.categorySlug,
      sector: ex.sector,
      qualification: ex.qualification,
      examType: ex.examType,
      publishedYear: ex.publishedYear,
      keywords: `${ex.title} ${ex.shortName} ${countryName} ${ex.conductingOrganization} ${ex.qualification} ${ex.examType} ${ex.overview}`.toLowerCase(),
    });
  }

  for (const t of tools) {
    items.push({
      id: t.id,
      type: 'Tool',
      title: t.name,
      subtitle: `${t.category} · ${t.shortDescription}`,
      url: `/tool/${t.slug}`,
      keywords: `${t.name} ${t.category} ${t.shortDescription} ${t.longDescription}`.toLowerCase(),
    });
  }

  for (const a of articles) {
    const countryName = countries.find((c) => c.slug === a.countrySlug)?.name || '';
    items.push({
      id: a.id,
      type: 'Article',
      title: a.title,
      subtitle: `${countryName} · ${a.introduction}`,
      url: `/article/${a.slug}`,
      countrySlug: a.countrySlug,
      categorySlug: a.categorySlug,
      publishedYear: a.publishedAt ? new Date(a.publishedAt).getFullYear() : undefined,
      keywords: `${a.title} ${a.introduction} ${countryName}`.toLowerCase(),
    });
  }

  return items;
}

export function executeSearch(filters: SearchFilters): SearchResultItem[] {
  const index = buildSearchIndex();
  const q = filters.query.trim().toLowerCase();
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

  return index.filter((item) => {
    if (tokens.length > 0) {
      const hay = `${item.title.toLowerCase()} ${item.subtitle.toLowerCase()} ${item.keywords}`;
      if (!tokens.every((tok) => hay.includes(tok))) return false;
    }
    if (filters.contentType && filters.contentType !== 'All' && item.type !== filters.contentType) {
      return false;
    }
    if (filters.countrySlug && item.countrySlug !== filters.countrySlug) {
      return false;
    }
    if (filters.categorySlug && item.categorySlug !== filters.categorySlug) {
      return false;
    }
    if (filters.sector && item.sector !== filters.sector) {
      return false;
    }
    if (filters.qualification) {
      const qVal = (item.qualification || '').toLowerCase();
      if (!qVal.includes(filters.qualification.toLowerCase())) return false;
    }
    if (filters.examType && item.examType !== filters.examType) {
      return false;
    }
    if (filters.year && String(item.publishedYear || '') !== filters.year) {
      return false;
    }
    return true;
  });
}
