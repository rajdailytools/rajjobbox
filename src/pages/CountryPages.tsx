import React, { useState } from 'react';
import { Check, ExternalLink, Globe2, Search, X } from 'lucide-react';
import {
  getCategoriesForCountry,
  getCountryBySlug,
  getPublishedCountries,
  getToolsForCountry,
} from '../data';
import {
  ACADEMIC_LEVEL_OPTIONS,
  getAvailableSearchCategories,
  searchTools,
  TOOL_TYPE_OPTIONS,
} from '../utils/search';
import { CountryFlag } from '../components/CountryFlag';
import {
  Breadcrumbs,
  CategoryCard,
  CountryCard,
  FaqAccordion,
  ToolCard,
} from '../components/SharedUI';

export function CountriesPage({
  preferredCountry = '',
  onChangePreferredCountry,
  onNavigate,
}: {
  preferredCountry?: string;
  onChangePreferredCountry: (slug: string) => void;
  onNavigate: (path: string) => void;
}) {
  const countries = getPublishedCountries();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Countries' }]} onNavigate={onNavigate} />

      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#8B35F5] dark:text-[#20D9F2]">
            10 Launch Countries
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-[#10133F] dark:text-white">
            Explore Exam &amp; Job Tools by Country
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#5B6488] dark:text-slate-300 max-w-3xl">
            Browse all {countries.length} supported countries with localized currency defaults, grading scales, relevant tools, and official recruitment gateways.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="countries-remember-select"
            className="text-xs font-bold text-[#5B6488] dark:text-slate-400"
          >
            Remember My Country:
          </label>
          <select
            id="countries-remember-select"
            value={preferredCountry}
            onChange={(e) => onChangePreferredCountry(e.target.value)}
            className="rounded-xl border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] px-3 py-2 text-xs sm:text-sm font-semibold text-[#10133F] dark:text-slate-100"
          >
            <option value="">All Countries</option>
            {countries.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.displayName || c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {countries.map((country) => (
          <CountryCard
            key={country.id}
            country={country}
            isSelected={preferredCountry === country.slug}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  );
}

export function CountryDetailPage({
  slug,
  preferredCountry = '',
  onChangePreferredCountry,
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: {
  slug: string;
  preferredCountry?: string;
  onChangePreferredCountry: (slug: string) => void;
  onNavigate: (path: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}) {
  const country = getCountryBySlug(slug);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [toolType, setToolType] = useState('All Tools');
  const [qualification, setQualification] = useState('');

  if (!country) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#101B3D] dark:text-white">Country Not Found</h1>
        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
          This country tools section is not available yet.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/countries')}
          className="mt-5 rounded-xl bg-[#243B75] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
        >
          Browse All Countries
        </button>
      </div>
    );
  }

  const shortName = country.displayName || country.name;
  const isPreferred = preferredCountry === country.slug;
  const allCountryTools = getToolsForCountry(country.slug);
  const filteredTools =
    query || category || (toolType && toolType !== 'All Tools') || qualification
      ? searchTools(
          {
            query,
            countrySlug: country.slug,
            category,
            toolType,
            qualification,
            sortBy: 'relevant',
          },
          country.slug
        )
      : allCountryTools;

  const categories = getCategoriesForCountry(country.slug);
  const searchCategories = getAvailableSearchCategories();
  const otherCountries = getPublishedCountries()
    .filter((c) => c.slug !== country.slug)
    .slice(0, 5);

  const selectCls =
    'w-full rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-[#F4F7FF] dark:bg-[#0B1020] px-3 py-2 text-xs sm:text-sm text-[#172554] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Countries', path: '/countries' },
            { label: shortName },
          ]}
          onNavigate={onNavigate}
        />

        {/* Country Overview Header */}
        <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <CountryFlag code={country.code} className="w-14 h-9" />
              <div>
                <p className="text-xs font-semibold text-[#243B75] dark:text-[#06B6D4]">
                  {country.region} · Default Currency: {country.currencyCode} ({country.currencySymbol.trim()}) · {allCountryTools.length} Relevant Tools
                </p>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#101B3D] dark:text-white mt-0.5">
                  {country.name} – Job, Exam &amp; Career Tools
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onChangePreferredCountry(isPreferred ? '' : country.slug)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isPreferred
                  ? 'bg-[#16A34A] text-white'
                  : 'border border-[#DCE4F2] dark:border-slate-700 bg-[#F4F7FF] dark:bg-slate-800 text-[#172554] dark:text-slate-100 hover:border-[#243B75]'
              }`}
            >
              {isPreferred && <Check className="w-3.5 h-3.5" />}
              <span>{isPreferred ? `Saved as Preferred (${shortName})` : `Remember ${shortName}`}</span>
            </button>
          </div>

          <p className="mt-4 text-base text-[#172554] dark:text-slate-200 leading-relaxed max-w-4xl">
            {country.overview}
          </p>
          <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400 leading-relaxed max-w-4xl">
            {country.systemNotes}
          </p>

          <div className="mt-6 pt-5 border-t border-[#DCE4F2] dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-[#64748B] dark:text-slate-300">
              Official National Jobs Gateway:{' '}
              <span className="font-semibold text-[#101B3D] dark:text-white">{country.officialJobsPortalName}</span>
            </div>
            <a
              href={country.officialJobsPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#243B75] hover:bg-[#101B3D] dark:bg-[#06B6D4] dark:text-[#0B1020] text-white px-4 py-2 text-xs font-semibold transition-colors"
            >
              <span>Official {shortName} Jobs Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Country-Specific Tools + Live Country Filter */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white">
              Available Tools in {shortName} ({filteredTools.length})
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">
              Opening any tool from this page pre-configures {country.currencyCode} and local grading defaults automatically.
            </p>
          </div>
          <a
            href={`/search?country=${country.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/search?country=${country.slug}`);
            }}
            className="text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline whitespace-nowrap"
          >
            Open in Global Search →
          </a>
        </div>

        {/* Country-scoped Search & Filter Controls */}
        <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-4 sm:p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-[#243B75] dark:text-[#06B6D4] absolute left-3" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${shortName} tools...`}
              className="w-full rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-[#F4F7FF] dark:bg-[#0B1020] pl-9 pr-8 py-2 text-xs sm:text-sm text-[#172554] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear country search"
                className="absolute right-2.5 text-slate-400 hover:text-[#101B3D] dark:hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectCls} aria-label="Filter by category">
            <option value="">All Categories</option>
            {searchCategories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select value={toolType} onChange={(e) => setToolType(e.target.value)} className={selectCls} aria-label="Filter by tool type">
            {TOOL_TYPE_OPTIONS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          <select value={qualification} onChange={(e) => setQualification(e.target.value)} className={selectCls} aria-label="Filter by academic level">
            <option value="">All Academic Levels</option>
            {ACADEMIC_LEVEL_OPTIONS.map((lvl) => (
              <option key={lvl} value={lvl}>{lvl}</option>
            ))}
          </select>
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-8 text-center">
            <p className="font-semibold text-[#101B3D] dark:text-white">No tools match your selected filters in {shortName}.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('');
                setToolType('All Tools');
                setQualification('');
              }}
              className="mt-4 rounded-xl bg-[#243B75] text-white dark:bg-[#06B6D4] dark:text-[#0B1020] px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              Reset Country Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((t) => (
              <ToolCard
                key={t.id}
                tool={t}
                countrySlug={country.slug}
                onNavigate={onNavigate}
                bookmarked={bookmarks.includes(t.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        )}
      </section>

      {/* Country Tool Categories */}
      <section>
        <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
          {shortName} Examination &amp; Career Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              itemCountLabel={cat.sector}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>

      {/* FAQs */}
      {country.faqs.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-[#101B3D] dark:text-white mb-4">
            {shortName} Tools FAQs
          </h2>
          <FaqAccordion faqs={country.faqs} />
        </section>
      )}

      {/* Related Countries */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Globe2 className="w-5 h-5 text-[#243B75] dark:text-[#06B6D4]" />
          <h2 className="text-xl font-bold text-[#101B3D] dark:text-white">Explore Other Country Hubs</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {otherCountries.map((c) => (
            <CountryCard
              key={c.id}
              country={c}
              isSelected={preferredCountry === c.slug}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
