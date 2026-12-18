import React, { useEffect, useState } from 'react';
import { getCountryBySlug, getPublishedCountries, getPublishedTools, getToolBySlug, getToolsForCountry } from '../data';
import { CountryFlag } from '../components/CountryFlag';
import { Breadcrumbs, FaqAccordion, ToolCard } from '../components/SharedUI';
import { ToolRenderer } from '../components/tools/ToolRenderer';
import { IconResolver } from '../components/IconResolver';

const TOOL_GROUPS = [
  'All',
  'Examination Planning',
  'Marks & Preparation',
  'Job & Career',
] as const;

export function ToolsPage({
  preferredCountry = '',
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: {
  preferredCountry?: string;
  onNavigate: (path: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}) {
  const [activeGroup, setActiveGroup] = useState<(typeof TOOL_GROUPS)[number]>('All');
  const [selectedCountrySlug, setSelectedCountrySlug] = useState(preferredCountry);

  useEffect(() => {
    setSelectedCountrySlug(preferredCountry);
  }, [preferredCountry]);

  const countries = getPublishedCountries();
  const baseTools = selectedCountrySlug ? getToolsForCountry(selectedCountrySlug) : getPublishedTools();
  const visible = activeGroup === 'All' ? baseTools : baseTools.filter((t) => t.category === activeGroup);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'All 18 Tools' }]} onNavigate={onNavigate} />

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101B3D] dark:text-white">
            18 Free Examination &amp; Career Tools
          </h1>
          <p className="mt-2 text-base text-[#64748B] dark:text-slate-300 max-w-3xl">
            Accurate calculators, converters, study planners, and job trackers running 100% locally in your browser.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
            Country Filter:
          </label>
          <select
            value={selectedCountrySlug}
            onChange={(e) => setSelectedCountrySlug(e.target.value)}
            className="rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-[#101B3D] px-3 py-2 text-xs sm:text-sm font-medium text-[#172554] dark:text-slate-100"
          >
            <option value="">All Countries (18 Tools)</option>
            {countries.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.displayName || c.name} ({c.currencyCode})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {TOOL_GROUPS.map((grp) => (
          <button
            key={grp}
            type="button"
            onClick={() => setActiveGroup(grp)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeGroup === grp
                ? 'bg-[#243B75] text-white dark:bg-[#06B6D4] dark:text-[#0B1020]'
                : 'bg-white dark:bg-[#101B3D] text-[#172554] dark:text-slate-200 border border-[#DCE4F2] dark:border-slate-800 hover:border-[#243B75]'
            }`}
          >
            {grp}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((tool) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            countrySlug={selectedCountrySlug || undefined}
            onNavigate={onNavigate}
            bookmarked={bookmarks.includes(tool.slug)}
            onToggleBookmark={onToggleBookmark}
          />
        ))}
      </div>
    </div>
  );
}

export function ToolDetailPage({
  slug,
  initialCountrySlug = '',
  preferredCountry = '',
  onNavigate,
  bookmarks,
  onToggleBookmark,
}: {
  slug: string;
  initialCountrySlug?: string;
  preferredCountry?: string;
  onNavigate: (path: string) => void;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
}) {
  const tool = getToolBySlug(slug);
  const countries = getPublishedCountries();
  const [activeCountrySlug, setActiveCountrySlug] = useState(
    initialCountrySlug || preferredCountry || ''
  );

  useEffect(() => {
    setActiveCountrySlug(initialCountrySlug || preferredCountry || '');
  }, [slug, initialCountrySlug, preferredCountry]);

  if (!tool) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#101B3D] dark:text-white">Tool Not Found</h1>
        <button
          type="button"
          onClick={() => onNavigate('/tools')}
          className="mt-5 rounded-xl bg-[#243B75] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
        >
          Browse All 18 Tools
        </button>
      </div>
    );
  }

  const activeCountry = activeCountrySlug ? getCountryBySlug(activeCountrySlug) : undefined;
  const related = getPublishedTools()
    .filter((t) => t.slug !== tool.slug && t.category === tool.category)
    .slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            ...(activeCountry
              ? [{ label: activeCountry.displayName || activeCountry.name, path: `/country/${activeCountry.slug}` }]
              : [{ label: 'Tools', path: '/tools' }]),
            { label: tool.name },
          ]}
          onNavigate={onNavigate}
        />

        {/* Tool Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#243B75] dark:bg-[#06B6D4] text-white dark:text-[#0B1020] flex items-center justify-center shrink-0">
              <IconResolver name={tool.iconName} className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#243B75] dark:text-[#06B6D4]">
                {tool.category} · {tool.toolType} · 100% Free
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#101B3D] dark:text-white mt-0.5">
                {tool.name}
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-[#64748B] dark:text-slate-300">
                {tool.longDescription}
              </p>
            </div>
          </div>
        </div>

        {/* Country Settings Bar inside Tool */}
        <div className="mb-5 rounded-xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#172554] dark:text-slate-200">
            {activeCountry ? (
              <>
                <CountryFlag code={activeCountry.code} className="w-6 h-4" />
                <span>
                  Country Context: <strong>{activeCountry.displayName || activeCountry.name}</strong> ({activeCountry.currencyCode})
                </span>
              </>
            ) : (
              <span>Country Defaults: <strong>Global / Standard</strong> (Switch country anytime)</span>
            )}
          </div>
          <select
            value={activeCountry?.slug || ''}
            onChange={(e) => setActiveCountrySlug(e.target.value)}
            aria-label="Apply country defaults to tool"
            className="rounded-lg border border-[#DCE4F2] dark:border-slate-700 bg-[#F4F7FF] dark:bg-[#0B1020] px-3 py-1.5 text-xs font-semibold text-[#172554] dark:text-slate-100"
          >
            <option value="">Global Defaults (USD / Standard)</option>
            {countries.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.displayName || c.name} ({c.currencyCode})
              </option>
            ))}
          </select>
        </div>

        {/* Interactive Workspace Card */}
        <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-5 sm:p-8 shadow-xs">
          <ToolRenderer slug={tool.slug} countrySlug={activeCountry?.slug} />
        </div>
      </div>

      {/* FAQs */}
      {tool.faqs.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-[#101B3D] dark:text-white mb-4">
            About {tool.name}
          </h2>
          <FaqAccordion faqs={tool.faqs} />
        </section>
      )}

      {/* Related Tools */}
      {related.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-[#101B3D] dark:text-white mb-4">
            Related {tool.category} Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((rt) => (
              <ToolCard
                key={rt.id}
                tool={rt}
                countrySlug={activeCountry?.slug}
                onNavigate={onNavigate}
                bookmarked={bookmarks.includes(rt.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
