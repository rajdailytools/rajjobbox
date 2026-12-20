import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  getCountryBySlug,
  getPublishedCountries,
  getPublishedToolCategories,
} from '../data';
import { POPULAR_SEARCH_SUGGESTIONS } from '../data/toolCategories';
import {
  getAvailableSearchCategories,
  getAutocompleteSuggestions,
  searchTools,
  SortOrder,
  TOOL_TYPE_OPTIONS,
} from '../utils/search';
import { CountryFlag } from './CountryFlag';
import { IconResolver } from './IconResolver';

const RECENT_SEARCHES_KEY = 'rajjobbox_recent_searches_v1';
const DEFAULT_PLACEHOLDER = 'Search exam tools, calculators or categories...';

function loadRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string').slice(0, 6) : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(term: string): string[] {
  const cleaned = term.trim();
  if (!cleaned) return loadRecentSearches();
  const prev = loadRecentSearches().filter((s) => s.toLowerCase() !== cleaned.toLowerCase());
  const next = [cleaned, ...prev].slice(0, 6);
  try {
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

export function GlobalSearchBar({
  onNavigate,
  initialQuery = '',
  preferredCountry = '',
  onChangePreferredCountry,
  placeholder = DEFAULT_PLACEHOLDER,
  showFilterButton = false,
}: {
  onNavigate: (path: string) => void;
  initialQuery?: string;
  preferredCountry?: string;
  onChangePreferredCountry?: (slug: string) => void;
  placeholder?: string;
  showFilterButton?: boolean;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => loadRecentSearches());

  const [filterCountry, setFilterCountry] = useState(preferredCountry);
  const [filterToolCategory, setFilterToolCategory] = useState('');
  const [filterExamType, setFilterExamType] = useState('');
  const [filterToolType, setFilterToolType] = useState('All Tools');
  const [filterSort, setFilterSort] = useState<SortOrder>('relevant');

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setFilterCountry(preferredCountry);
  }, [preferredCountry]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const countries = getPublishedCountries();
  const toolCategories = getPublishedToolCategories();
  const examTypes = getAvailableSearchCategories();
  const suggestions = getAutocompleteSuggestions(query, filterCountry || preferredCountry);
  const activeCountryObj = (filterCountry || preferredCountry)
    ? getCountryBySlug(filterCountry || preferredCountry)
    : undefined;

  const activeFilterCount = [
    filterCountry,
    filterToolCategory,
    filterExamType,
    filterToolType !== 'All Tools' ? filterToolType : '',
    filterSort !== 'relevant' ? filterSort : '',
  ].filter(Boolean).length;

  const previewMatchCount = searchTools(
    {
      query,
      countrySlug: filterCountry,
      category: filterExamType,
      toolCategorySlug: filterToolCategory,
      toolType: filterToolType,
      qualification: '',
      sortBy: filterSort,
    },
    filterCountry || preferredCountry
  ).length;

  const buildSearchUrl = (qStr: string) => {
    const params = new URLSearchParams();
    if (qStr.trim()) params.set('q', qStr.trim());
    if (filterCountry) params.set('country', filterCountry);
    if (filterToolCategory) params.set('toolCategory', filterToolCategory);
    if (filterExamType) params.set('category', filterExamType);
    if (filterToolType && filterToolType !== 'All Tools') params.set('type', filterToolType);
    if (filterSort && filterSort !== 'relevant') params.set('sort', filterSort);
    const qs = params.toString();
    return qs ? `/search?${qs}` : '/search';
  };

  const runSearch = (qStr: string) => {
    if (qStr.trim()) {
      setRecentSearches(saveRecentSearch(qStr));
    }
    setOpen(false);
    onNavigate(buildSearchUrl(qStr));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(query);
  };

  const clearRecent = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem(RECENT_SEARCHES_KEY);
    } catch {
      // ignore
    }
  };

  const selectCls =
    'w-full rounded-xl border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#0D1238] px-3 py-2 text-xs sm:text-sm font-medium text-[#10133F] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#8B35F5]';

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
        <form
          onSubmit={handleSubmit}
          role="search"
          className="relative flex-1 flex items-center gap-2 rounded-full border-2 border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] shadow-[0_8px_28px_-10px_rgba(40,54,201,0.22)] focus-within:border-[#8B35F5] focus-within:ring-4 focus-within:ring-[#8B35F5]/15 px-4 sm:px-5 py-2 sm:py-2.5 transition-all"
        >
          <Search className="w-5 h-5 text-[#10133F] dark:text-[#20D9F2] shrink-0" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            placeholder={placeholder}
            aria-label="Search exam tools, calculators or categories"
            className="flex-1 min-w-0 bg-transparent text-sm sm:text-[15px] text-[#10133F] dark:text-white placeholder:text-[#66709A] dark:placeholder:text-slate-400 focus:outline-none"
          />
          {activeCountryObj && !showFilterButton && (
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#2836C9] dark:text-[#20D9F2] pr-1 whitespace-nowrap shrink-0">
              <CountryFlag code={activeCountryObj.code} className="w-4 h-3" />
              {activeCountryObj.displayName || activeCountryObj.name}
            </span>
          )}
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setOpen(false);
              }}
              aria-label="Clear search"
              className="p-1.5 rounded-full text-slate-400 hover:bg-[#F0EEFF] dark:hover:bg-white/10 hover:text-[#10133F] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          {!showFilterButton && (
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-[#2836C9] to-[#8B35F5] hover:opacity-95 text-white px-5 py-2 text-xs sm:text-sm font-bold transition-opacity whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              Search
            </button>
          )}
        </form>

        {showFilterButton && (
          <button
            type="button"
            onClick={() => {
              setFiltersOpen((v) => !v);
              setOpen(false);
            }}
            aria-expanded={filtersOpen}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#8B35F5] to-[#4169FF] hover:brightness-110 text-white px-6 py-3 sm:py-3.5 text-sm font-bold shadow-[0_10px_24px_-6px_rgba(139,53,245,0.65)] border border-white/30 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="ml-0.5 w-5 h-5 rounded-full bg-[#FFC928] text-[#10133F] text-[11px] font-extrabold inline-flex items-center justify-center font-mono-num">
                {activeFilterCount}
              </span>
            )}
          </button>
        )}
      </div>

      {/* Expandable Inline Filters Panel */}
      {showFilterButton && filtersOpen && (
        <div className="mt-3 rounded-2xl border border-[#D9D6FE] dark:border-white/15 bg-white/95 dark:bg-[#13184A]/95 backdrop-blur-md p-4 sm:p-5 shadow-[0_16px_40px_-12px_rgba(16,19,63,0.28)] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wide text-[#5B6488] dark:text-slate-300 mb-1">
                Country
              </label>
              <select
                value={filterCountry}
                onChange={(e) => {
                  setFilterCountry(e.target.value);
                  onChangePreferredCountry?.(e.target.value);
                }}
                className={selectCls}
              >
                <option value="">All 10 Countries</option>
                {countries.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.displayName || c.name} ({c.currencyCode})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wide text-[#5B6488] dark:text-slate-300 mb-1">
                Tool Category
              </label>
              <select
                value={filterToolCategory}
                onChange={(e) => setFilterToolCategory(e.target.value)}
                className={selectCls}
              >
                <option value="">All 15 Categories</option>
                {toolCategories.map((tc) => (
                  <option key={tc.slug} value={tc.slug}>
                    {tc.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wide text-[#5B6488] dark:text-slate-300 mb-1">
                Exam Type
              </label>
              <select
                value={filterExamType}
                onChange={(e) => setFilterExamType(e.target.value)}
                className={selectCls}
              >
                <option value="">All Exam Types</option>
                {examTypes.map((et) => (
                  <option key={et} value={et}>
                    {et}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wide text-[#5B6488] dark:text-slate-300 mb-1">
                Tool Type
              </label>
              <select
                value={filterToolType}
                onChange={(e) => setFilterToolType(e.target.value)}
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
              <label className="block text-[11px] font-bold uppercase tracking-wide text-[#5B6488] dark:text-slate-300 mb-1">
                Sort
              </label>
              <select
                value={filterSort}
                onChange={(e) => setFilterSort(e.target.value as SortOrder)}
                className={selectCls}
              >
                <option value="relevant">Most Relevant</option>
                <option value="recent">Recently Added</option>
                <option value="alpha">Alphabetical (A–Z)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#D9D6FE]/70 dark:border-white/10">
            <span className="text-xs font-semibold text-[#5B6488] dark:text-slate-300 font-mono-num">
              {previewMatchCount} matching {previewMatchCount === 1 ? 'tool' : 'tools'} ready
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFilterCountry('');
                  setFilterToolCategory('');
                  setFilterExamType('');
                  setFilterToolType('All Tools');
                  setFilterSort('relevant');
                }}
                className="rounded-xl border border-[#D9D6FE] dark:border-white/15 px-3.5 py-2 text-xs font-bold text-[#2836C9] dark:text-[#20D9F2] hover:bg-[#F0EEFF] dark:hover:bg-white/10 cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => runSearch(query)}
                className="rounded-xl bg-gradient-to-r from-[#2836C9] to-[#8B35F5] text-white px-4 py-2 text-xs font-bold shadow-sm hover:brightness-110 cursor-pointer"
              >
                Apply Filters ({previewMatchCount}) →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Autocomplete / Recent / Popular Dropdown */}
      {open && (
        <div className="absolute left-0 right-0 top-full mt-2 z-40 rounded-2xl border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] shadow-[0_20px_50px_-15px_rgba(16,19,63,0.35)] overflow-hidden text-left">
          {query.trim().length > 0 ? (
            suggestions.length === 0 ? (
              <div className="p-5 text-center space-y-2">
                <p className="text-sm font-semibold text-[#10133F] dark:text-white">
                  No matching tools or categories for &ldquo;{query}&rdquo;
                </p>
                <p className="text-xs text-[#5B6488] dark:text-slate-400">
                  Try keywords like Age Calculator, Eligibility, CGPA, Negative Marking, or Salary.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#EDE9FE] dark:divide-white/10 max-h-[380px] overflow-y-auto">
                {suggestions.map((item) => (
                  <li key={`${item.type}-${item.id}`}>
                    <a
                      href={item.url}
                      onClick={(e) => {
                        e.preventDefault();
                        saveRecentSearch(query);
                        setRecentSearches(loadRecentSearches());
                        setOpen(false);
                        onNavigate(item.url);
                      }}
                      className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F0EEFF] dark:hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {item.countryCode ? (
                          <div className="w-9 h-9 rounded-xl bg-[#F0EEFF] dark:bg-white/10 flex items-center justify-center shrink-0">
                            <CountryFlag code={item.countryCode} className="w-6 h-4" />
                          </div>
                        ) : (
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2836C9] to-[#8B35F5] text-white flex items-center justify-center shrink-0 shadow-xs">
                            <IconResolver name={item.iconName || 'Wrench'} className="w-4 h-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#10133F] dark:text-white truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] font-semibold text-[#8B35F5] dark:text-[#20D9F2] truncate">
                            {item.label}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#8B35F5] dark:text-[#20D9F2] shrink-0" />
                    </a>
                  </li>
                ))}
                <li className="bg-[#F6F4FF] dark:bg-[#0D1238]">
                  <button
                    type="button"
                    onClick={() => runSearch(query)}
                    className="w-full px-4 py-2.5 text-left text-xs font-bold text-[#2836C9] dark:text-[#20D9F2] hover:underline cursor-pointer"
                  >
                    View all filtered results for &ldquo;{query}&rdquo; →
                  </button>
                </li>
              </ul>
            )
          ) : (
            <div className="p-4 space-y-4">
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5B6488] dark:text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      Recent Searches
                    </span>
                    <button
                      type="button"
                      onClick={clearRecent}
                      className="text-[11px] font-semibold text-[#8B35F5] dark:text-[#20D9F2] hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setQuery(term);
                          runSearch(term);
                        }}
                        className="rounded-xl border border-[#D9D6FE] dark:border-white/15 bg-[#F6F4FF] dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#10133F] dark:text-slate-100 hover:border-[#8B35F5] cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5B6488] dark:text-slate-400 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#FFC928]" />
                  Popular Searches
                </span>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCH_SUGGESTIONS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setQuery(term);
                        runSearch(term);
                      }}
                      className="rounded-xl border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#0D1238] px-3 py-1.5 text-xs font-semibold text-[#2836C9] dark:text-[#20D9F2] hover:bg-[#F0EEFF] dark:hover:bg-white/10 cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
