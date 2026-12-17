import React, { useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { getPublishedCategories, getPublishedCountries } from '../data';
import { executeSearch, SearchFilters } from '../utils/search';
import { Breadcrumbs } from '../components/SharedUI';

export function SearchPage({
  initialQuery = '',
  initialCountry = '',
  initialType = 'All',
  onNavigate,
}: {
  initialQuery?: string;
  initialCountry?: string;
  initialType?: string;
  onNavigate: (path: string) => void;
}) {
  const countries = getPublishedCountries();
  const categories = getPublishedCategories();

  const [filters, setFilters] = useState<SearchFilters>({
    query: initialQuery,
    countrySlug: initialCountry,
    categorySlug: '',
    sector: '',
    qualification: '',
    examType: '',
    contentType: initialType || 'All',
    year: '',
  });

  const results = executeSearch(filters);

  const resetAll = () => {
    setFilters({
      query: '',
      countrySlug: '',
      categorySlug: '',
      sector: '',
      qualification: '',
      examType: '',
      contentType: 'All',
      year: '',
    });
  };

  const selectCls =
    'w-full rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#0B1020] px-3 py-2 text-sm text-[#172554] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Global Search' }]} onNavigate={onNavigate} />

      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-[#101B3D] dark:text-white">
          Global Search &amp; Opportunity Finder
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-[#64748B] dark:text-slate-300">
          Search across published countries, examinations, categories, and all 18 career tools with live filters.
        </p>
      </div>

      {/* Filter Panel */}
      <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-5 sm:p-6 mb-8 space-y-4">
        <div className="relative flex items-center">
          <Search className="w-5 h-5 text-[#243B75] dark:text-[#06B6D4] absolute left-3.5" />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
            placeholder="Search by country, exam name, organization, category, tool, or qualification..."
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">Content Type</label>
            <select
              value={filters.contentType}
              onChange={(e) => setFilters((f) => ({ ...f, contentType: e.target.value }))}
              className={selectCls}
            >
              <option value="All">All Content Types</option>
              <option value="Country">Countries</option>
              <option value="Examination">Examinations</option>
              <option value="Category">Exam Categories</option>
              <option value="Tool">Tools (18)</option>
              <option value="Article">Articles</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">Country</label>
            <select
              value={filters.countrySlug}
              onChange={(e) => setFilters((f) => ({ ...f, countrySlug: e.target.value }))}
              className={selectCls}
            >
              <option value="">All Countries</option>
              {countries.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">Examination Category</label>
            <select
              value={filters.categorySlug}
              onChange={(e) => setFilters((f) => ({ ...f, categorySlug: e.target.value }))}
              className={selectCls}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">Sector (Gov / Private)</label>
            <select
              value={filters.sector}
              onChange={(e) => setFilters((f) => ({ ...f, sector: e.target.value }))}
              className={selectCls}
            >
              <option value="">All Sectors</option>
              <option value="Government">Government / Public</option>
              <option value="Academic & Licensing">Academic &amp; Licensing</option>
              <option value="Private">Private Sector</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">Exam Type</label>
            <select
              value={filters.examType}
              onChange={(e) => setFilters((f) => ({ ...f, examType: e.target.value }))}
              className={selectCls}
            >
              <option value="">All Exam Types</option>
              <option value="Competitive Exam">Competitive Exam</option>
              <option value="Recruitment Selection">Recruitment Selection</option>
              <option value="Licensing & Certification">Licensing &amp; Certification</option>
              <option value="Entrance Exam">Entrance Exam</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1">Qualification Keyword</label>
            <input
              type="text"
              value={filters.qualification}
              onChange={(e) => setFilters((f) => ({ ...f, qualification: e.target.value }))}
              placeholder="e.g. Bachelor, Medical, Degree"
              className={selectCls}
            />
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={resetAll}
              className="w-full rounded-xl border border-[#DCE4F2] dark:border-slate-700 px-4 py-2 text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:bg-[#F4F7FF] dark:hover:bg-slate-800 cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="mb-4 text-sm font-medium text-[#64748B] dark:text-slate-400 font-mono-num">
        Showing {results.length} matching {results.length === 1 ? 'result' : 'results'}
      </div>

      {/* Results List */}
      {results.length === 0 ? (
        <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-10 text-center">
          <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">No Matching Results Found</h2>
          <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400 max-w-md mx-auto">
            Try clearing one or more filters, or search with broader keywords like a country name, exam acronym, or calculator name.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-5 rounded-xl bg-[#243B75] text-white dark:bg-[#06B6D4] dark:text-[#0B1020] px-5 py-2.5 text-sm font-semibold cursor-pointer"
          >
            Clear Search &amp; Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map((item) => (
            <a
              key={`${item.type}-${item.id}`}
              href={item.url}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.url);
              }}
              className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-5 hover:border-[#243B75] dark:hover:border-[#06B6D4] transition-colors flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#243B75] dark:text-[#06B6D4]">
                  {item.type}
                  {item.sector ? ` · ${item.sector}` : ''}
                </p>
                <h2 className="mt-1 text-base font-bold text-[#101B3D] dark:text-white truncate">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#64748B] dark:text-slate-400 line-clamp-2">
                  {item.subtitle}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#243B75] dark:text-[#06B6D4] shrink-0" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
