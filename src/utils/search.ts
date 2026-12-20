import {
  getCountryBySlug,
  getPublishedCategories,
  getPublishedCountries,
  getPublishedToolCategories,
  getPublishedTools,
  getToolCategoryBySlug,
} from '../data';
import { AcademicLevel, ToolCategoryFilter, ToolRecord, ToolTypeFilter } from '../types/content';

export type SearchResultType = 'Tool' | 'Country' | 'Category';
export type SortOrder = 'relevant' | 'recent' | 'alpha';

export interface SearchSuggestionItem {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle: string;
  label: string;
  url: string;
  iconName?: string;
  countryCode?: string;
  score: number;
}

export interface ToolSearchFilters {
  query: string;
  countrySlug: string;
  category: string;
  toolCategorySlug?: string;
  toolType: string;
  qualification: string;
  sortBy: SortOrder;
}

export const TOOL_TYPE_OPTIONS: ('All Tools' | ToolTypeFilter)[] = [
  'All Tools',
  'Calculators',
  'Converters',
  'Planners',
  'Trackers',
  'Generators',
  'Checkers',
];

export const ACADEMIC_LEVEL_OPTIONS: AcademicLevel[] = [
  'School',
  'Undergraduate',
  'Graduate',
  'Postgraduate',
  'Professional',
  'Other',
];

export const SEARCH_CATEGORY_ORDER: ToolCategoryFilter[] = [
  'Government Exams',
  'Competitive Exams',
  'Civil Services',
  'Banking',
  'Defence',
  'Police',
  'Railway',
  'Teaching',
  'University Exams',
  'Private Careers',
  'Salary and Finance',
  'Study Planning',
];

export function getAvailableSearchCategories(): ToolCategoryFilter[] {
  const tools = getPublishedTools();
  const present = new Set<ToolCategoryFilter>();
  for (const t of tools) {
    for (const c of t.searchCategories) present.add(c);
  }
  return SEARCH_CATEGORY_ORDER.filter((c) => present.has(c));
}

function getCountryKeywordsForTool(tool: ToolRecord): string {
  const countries = getPublishedCountries();
  const matched =
    tool.countryRelevantSlugs === 'all'
      ? countries
      : countries.filter((c) => tool.countryRelevantSlugs.includes(c.slug));

  return matched
    .map((c) => `${c.name} ${c.displayName || ''} ${c.slug} ${c.code} ${c.currencyCode}`)
    .join(' ')
    .toLowerCase();
}

function scoreToolMatch(tool: ToolRecord, tokens: string[], preferredCountrySlug?: string): number {
  if (tokens.length === 0) {
    let base = tool.popular ? 10 : 5;
    if (
      preferredCountrySlug &&
      (tool.countryRelevantSlugs === 'all' || tool.countryRelevantSlugs.includes(preferredCountrySlug))
    ) {
      base += 4;
    }
    return base;
  }

  const nameLower = tool.name.toLowerCase();
  const descLower = `${tool.shortDescription} ${tool.longDescription}`.toLowerCase();
  const catLower = `${tool.category} ${tool.searchCategories.join(' ')} ${tool.toolType}`.toLowerCase();
  const kwLower = `${tool.keywords.join(' ')} ${tool.qualifications.join(' ')} ${tool.currencyOrUnitSupport || ''}`.toLowerCase();
  const countryLower = getCountryKeywordsForTool(tool);

  const hay = `${nameLower} ${descLower} ${catLower} ${kwLower} ${countryLower}`;
  if (!tokens.every((tok) => hay.includes(tok))) return -1;

  let score = 0;
  for (const tok of tokens) {
    if (nameLower === tok) score += 40;
    else if (nameLower.startsWith(tok)) score += 25;
    else if (nameLower.includes(tok)) score += 18;
    if (catLower.includes(tok)) score += 10;
    if (kwLower.includes(tok)) score += 8;
    if (descLower.includes(tok)) score += 5;
    if (countryLower.includes(tok)) score += 4;
  }

  if (tool.popular) score += 3;
  if (
    preferredCountrySlug &&
    (tool.countryRelevantSlugs === 'all' || tool.countryRelevantSlugs.includes(preferredCountrySlug))
  ) {
    score += 6;
  }
  return score;
}

export function searchTools(
  filters: ToolSearchFilters,
  preferredCountrySlug?: string
): ToolRecord[] {
  const tools = getPublishedTools();
  const resolvedCountry = filters.countrySlug ? getCountryBySlug(filters.countrySlug)?.slug || filters.countrySlug : '';
  const selectedToolCat = filters.toolCategorySlug ? getToolCategoryBySlug(filters.toolCategorySlug) : undefined;
  const q = filters.query.trim().toLowerCase();
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

  const matched: { tool: ToolRecord; score: number }[] = [];

  for (const tool of tools) {
    if (resolvedCountry) {
      const supportsCountry =
        tool.countryRelevantSlugs === 'all' || tool.countryRelevantSlugs.includes(resolvedCountry);
      if (!supportsCountry) continue;
    }

    if (selectedToolCat && !selectedToolCat.toolSlugs.includes(tool.slug)) {
      continue;
    }

    if (filters.category && !tool.searchCategories.includes(filters.category as ToolCategoryFilter)) {
      continue;
    }

    if (filters.toolType && filters.toolType !== 'All Tools' && filters.toolType !== 'All') {
      if (tool.toolType !== filters.toolType) continue;
    }

    if (filters.qualification && filters.qualification !== 'All Levels') {
      if (!tool.qualifications.includes(filters.qualification as AcademicLevel)) continue;
    }

    const score = scoreToolMatch(tool, tokens, resolvedCountry || preferredCountrySlug);
    if (score < 0) continue;

    matched.push({ tool, score });
  }

  if (filters.sortBy === 'alpha') {
    matched.sort((a, b) => a.tool.name.localeCompare(b.tool.name));
  } else if (filters.sortBy === 'recent') {
    matched.sort((a, b) => b.tool.addedOrder - a.tool.addedOrder);
  } else {
    matched.sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name));
  }

  return matched.map((m) => m.tool);
}

export function getAutocompleteSuggestions(
  query: string,
  preferredCountrySlug?: string
): SearchSuggestionItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  const countries = getPublishedCountries();
  const toolCategories = getPublishedToolCategories();
  const categories = getPublishedCategories();
  const tools = getPublishedTools();
  const results: SearchSuggestionItem[] = [];

  for (const tool of tools) {
    const score = scoreToolMatch(tool, tokens, preferredCountrySlug);
    if (score < 0) continue;
    const countryScope =
      tool.countryRelevantSlugs === 'all'
        ? 'Global (10 Countries)'
        : `${tool.countryRelevantSlugs.length} Countries`;
    results.push({
      id: tool.id,
      type: 'Tool',
      title: tool.name,
      subtitle: tool.shortDescription,
      label: `${tool.toolType} · ${tool.searchCategories[0] || tool.category} · ${countryScope}`,
      url: preferredCountrySlug
        ? `/tool/${tool.slug}?country=${encodeURIComponent(preferredCountrySlug)}`
        : `/tool/${tool.slug}`,
      iconName: tool.iconName,
      score: score + 12,
    });
  }

  for (const tc of toolCategories) {
    const hay = `${tc.name} ${tc.shortName} ${tc.description} ${tc.examTypes.join(' ')}`.toLowerCase();
    if (!tokens.every((t) => hay.includes(t))) continue;
    results.push({
      id: tc.id,
      type: 'Category',
      title: tc.name,
      subtitle: tc.description,
      label: `Exam Category · ${tc.toolSlugs.length} ${tc.toolSlugs.length === 1 ? 'Tool' : 'Tools'}`,
      url: `/category/${tc.slug}`,
      iconName: tc.iconName,
      score: tc.name.toLowerCase().startsWith(q) ? 46 : 20,
    });
  }

  for (const c of countries) {
    const hay = `${c.name} ${c.displayName || ''} ${c.slug} ${c.code} ${c.region} ${c.currencyCode} ${c.overview}`.toLowerCase();
    if (!tokens.every((t) => hay.includes(t))) continue;
    results.push({
      id: c.id,
      type: 'Country',
      title: `${c.displayName || c.name} — Exam & Job Tools`,
      subtitle: `${c.region} · ${c.currencyCode} defaults`,
      label: `Country Hub · ${c.name}`,
      url: `/country/${c.slug}`,
      countryCode: c.code,
      score: c.name.toLowerCase().startsWith(q) ? 55 : 22,
    });
  }

  for (const cat of categories) {
    const hay = `${cat.name} ${cat.shortDescription} ${cat.sector}`.toLowerCase();
    if (!tokens.every((t) => hay.includes(t))) continue;
    results.push({
      id: cat.id,
      type: 'Category',
      title: cat.name,
      subtitle: cat.shortDescription,
      label: `Sector · ${cat.sector}`,
      url: `/category/${cat.slug}`,
      iconName: cat.iconName,
      score: cat.name.toLowerCase().startsWith(q) ? 38 : 14,
    });
  }

  results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  return results.slice(0, 8);
}
