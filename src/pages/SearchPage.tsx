import React, { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { getCountryBySlug, getPublishedCountries } from '../data';
import {
  ACADEMIC_LEVEL_OPTIONS,
  getAvailableSearchCategories,
  searchTools,
  SortOrder,
  TOOL_TYPE_OPTIONS,
  ToolSearchFilters,
} from '../utils/search';
import { Breadcrumbs, CountryCard, ToolCard } from '../components/SharedUI';

export function SearchPage({
  initialQuery = '',
  initialCountry = '',
  initialCategory = '',
  initialToolType = 'All Tools',
  initialQualification = '',
  preferredCountry = '',
  onChangePreferredCountry,
  bookmarks,
  onToggleBookmark,
  onNavigate,
}: {
  initialQuery?: string;
  initialCountry?: string;
  initialCategory?: string;
  initialToolType?: string;
  initialQualification?: string;
  preferredCountry?: string;
  onChangePreferredCountry: (slug: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
  onNavigate: (path: string) => void;
}) {
  const countries = getPublishedCountries();
  const availableCategories = getAvailableSearchCategories();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(true);

  const resolvedInitialCountry = initialCountry
    ? getCountryBySlug(initialCountry)?.slug || ''
    : preferredCountry || '';

  const [filters, setFilters] = useState<ToolSearchFilters>({
    query: initialQuery,
    countrySlug: resolvedInitialCountry,
    category: initialCategory,
    toolType: initialToolType || 'All Tools',
    qualification: initialQualification,
    sortBy: 'relevant',
  });

  const results = searchTools(filters, preferredCountry);
  const selectedCountry = filters.countrySlug ? getCountryBySlug(filters.countrySlug) : undefined;

  const activeFilters: { key: keyof ToolSearchFilters; label: string }[] = [];
  if (filters.countrySlug && selectedCountry) {
    activeFilters.push({ key: 'countrySlug', label: `Country: ${selectedCountry.displayName || selectedCountry.name}` });
  }
  if (filters.category) {
    activeFilters.push({ key: 'category', label: `Category: ${filters.category}` });
  }
  if (filters.toolType && filters.toolType !== 'All Tools') {
    activeFilters.push({ key: 'toolType', label: `Type: ${filters.toolType}` });
  }
  if (filters.qualification) {
    activeFilters.push({ key: 'qualification', label: `Level: ${filters.qualification}` });
  }

  const clearOneFilter = (key: keyof ToolSearchFilters) => {
    setFilters((prev) => ({
      ...prev,
      [key]: key === 'toolType' ? 'All Tools' : '',
    }));
  };

  const resetAll = () => {
    setFilters({
      query: '',
      countrySlug: '',
      category: '',
      toolType: 'All Tools',
      qualification: '',
      sortBy: 'relevant',
    });
  };

  const selectCls =
    'w-full rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#0B1020] px-3 py-2.5 text-sm text-[#172554] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Tool Search' }]} onNavigate={onNavigate} />

      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-[#101B3D] dark:text-white">
            Find Job, Exam &amp; Career Tools
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#64748B] dark:text-slate-300">
            Filter all 18 free interactive calculators, converters, planners, and trackers by country, category, tool type, and academic level.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="md:hidden inline-flex items-center gap-2 rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#101B3D] px-4 py-2 text-sm font-semibold text-[#101B3D] dark:text-white cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#243B75] dark:text-[#06B6D4]" />
          <span>{mobileFiltersOpen ? 'Hide Filters' : 'Show Filters'}</span>
        </button>
      </div>

      {/* Filter Panel */}
      <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-5 sm:p-6 mb-8 space-y-4">
        <div className="relative flex items-center">
          <Search className="w-5 h-5 text-[#243B75] dark:text-[#06B6D4] absolute left-3.5" aria-hidden="true" />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
            placeholder="Search job tools, exam calculators, eligibility and career tools..."
            aria-label="Filter tools by keyword"
            className="w-full rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-[#F4F7FF] dark:bg-[#0B1020] pl-11 pr-10 py-3 text-sm sm:text-base text-[#101B3D] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => setFilters((f) => ({ ...f, query: '' }))}
              aria-label="Clear search query"
              className="absolute right-3 p-1 text-slate-400 hover:text-[#101B3D] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className={`${mobileFiltersOpen ? 'grid' : 'hidden md:grid'} grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3`}>
          <div>
            <label className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">
              Country
            </label>
            <select
              value={filters.countrySlug}
              onChange={(e) => setFilters((f) => ({ ...f, countrySlug: e.target.value }))}
              className={selectCls}
            >
              <option value="">All Countries</option>
              {countries.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.displayName || c.name} ({c.currencyCode})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
              className={selectCls}
            >
              <option value="">All Categories</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">
              Tool Type
            </label>
            <select
              value={filters.toolType}
              onChange={(e) => setFilters((f) => ({ ...f, toolType: e.target.value }))}
              className={selectCls}
            >
              {TOOL_TYPE_OPTIONS.map((tt) => (
                <option key={tt} value={tt}>
                  {tt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">
              Academic Level
            </label>
            <select
              value={filters.qualification}
              onChange={(e) => setFilters((f) => ({ ...f, qualification: e.target.value }))}
              className={selectCls}
            >
              <option value="">All Levels</option>
              {ACADEMIC_LEVEL_OPTIONS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">
              Sort By
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters((f) => ({ ...f, sortBy: e.target.value as SortOrder }))}
              className={selectCls}
            >
              <option value="relevant">Most Relevant</option>
              <option value="recent">Recently Added</option>
              <option value="alpha">Alphabetical (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Preferred Country & Clear Controls */}
        <div className="pt-3 border-t border-[#DCE4F2] dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-[#64748B] dark:text-slate-400">
              Remember My Country:
            </span>
            <select
              value={preferredCountry}
              onChange={(e) => {
                const next = e.target.value;
                onChangePreferredCountry(next);
                setFilters((f) => ({ ...f, countrySlug: next }));
              }}
              aria-label="Remember My Country preference"
              className="rounded-lg border border-[#DCE4F2] dark:border-slate-700 bg-[#F4F7FF] dark:bg-[#0B1020] px-2.5 py-1.5 text-xs font-semibold text-[#172554] dark:text-slate-100"
            >
              <option value="">All Countries (No Preference)</option>
              {countries.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.displayName || c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {activeFilters.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {activeFilters.map((af) => (
                  <button
                    key={af.key}
                    type="button"
                    onClick={() => clearOneFilter(af.key)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#DCE4F2] dark:border-slate-700 bg-[#F4F7FF] dark:bg-slate-800 px-2.5 py-1 font-medium text-[#243B75] dark:text-[#06B6D4] cursor-pointer"
                  >
                    <span>{af.label}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={resetAll}
              className="rounded-xl border border-[#DCE4F2] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#243B75] dark:text-[#06B6D4] hover:bg-[#F4F7FF] dark:hover:bg-slate-800 cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#64748B] dark:text-slate-400 font-mono-num">
          Showing {results.length} matching {results.length === 1 ? 'tool' : 'tools'}
          {selectedCountry ? ` for ${selectedCountry.displayName || selectedCountry.name}` : ''}
        </p>
        {selectedCountry && (
          <a
            href={`/country/${selectedCountry.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/country/${selectedCountry.slug}`);
            }}
            className="text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline"
          >
            Open {selectedCountry.displayName || selectedCountry.name} Tools Hub →
          </a>
        )}
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-10 text-center">
          <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">No Matching Tools Found</h2>
          <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400 max-w-md mx-auto">
            Try clearing one or more filters or searching with broader keywords like salary, CGPA, age limit, negative marking, or study timetable.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-5 rounded-xl bg-[#243B75] text-white dark:bg-[#06B6D4] dark:text-[#0B1020] px-5 py-2.5 text-sm font-semibold cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {results.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              countrySlug={filters.countrySlug || preferredCountry || undefined}
              onNavigate={onNavigate}
              bookmarked={bookmarks.includes(tool.slug)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      )}

      {/* Quick Country Hubs when query matches or browsing */}
      {!filters.countrySlug && (
        <section className="mt-14 pt-10 border-t border-[#DCE4F2] dark:border-slate-800">
          <h2 className="text-xl font-bold text-[#101B3D] dark:text-white mb-4">
            Browse Tools by Country
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {countries.map((c) => (
              <CountryCard
                key={c.id}
                country={c}
                isSelected={preferredCountry === c.slug}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
