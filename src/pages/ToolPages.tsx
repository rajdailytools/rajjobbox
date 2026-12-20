import React, { useEffect, useState } from 'react';
import { Heart, Info } from 'lucide-react';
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

const ELIGIBILITY_NOTICE_SLUGS = new Set([
  'exam-eligibility-checker',
  'exam-age-limit-calculator',
  'work-experience-calculator',
]);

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'All 18 Tools' }]} onNavigate={onNavigate} />

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#8B35F5] dark:text-[#20D9F2]">
            Free Browser Utilities
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-[#10133F] dark:text-white">
            18 Free Examination &amp; Career Tools
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#5B6488] dark:text-slate-300 max-w-3xl">
            Accurate calculators, converters, study planners, and job trackers running 100% locally in your browser.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-[#5B6488] dark:text-slate-400">
            Country Filter:
          </label>
          <select
            value={selectedCountrySlug}
            onChange={(e) => setSelectedCountrySlug(e.target.value)}
            className="rounded-xl border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] px-3 py-2 text-xs sm:text-sm font-semibold text-[#10133F] dark:text-slate-100"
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
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeGroup === grp
                ? 'bg-gradient-to-r from-[#2836C9] to-[#8B35F5] text-white shadow-[0_6px_18px_-4px_rgba(139,53,245,0.55)]'
                : 'bg-white dark:bg-[#13184A] text-[#10133F] dark:text-slate-200 border border-[#D9D6FE] dark:border-white/15 hover:border-[#8B35F5]'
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
        <h1 className="text-2xl font-bold text-[#10133F] dark:text-white">Tool Not Found</h1>
        <button
          type="button"
          onClick={() => onNavigate('/tools')}
          className="mt-5 rounded-full bg-gradient-to-r from-[#2836C9] to-[#8B35F5] text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
        >
          Browse All 18 Tools
        </button>
      </div>
    );
  }

  const activeCountry = activeCountrySlug ? getCountryBySlug(activeCountrySlug) : undefined;
  const isSaved = bookmarks.includes(tool.slug);
  const showOfficialDisclaimer = ELIGIBILITY_NOTICE_SLUGS.has(tool.slug);
  const related = getPublishedTools()
    .filter((t) => t.slug !== tool.slug && t.category === tool.category)
    .slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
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
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#2836C9] via-[#8B35F5] to-[#B14CFF] text-white flex items-center justify-center shrink-0 shadow-[0_8px_22px_-6px_rgba(139,53,245,0.55)] border border-white/30">
              <IconResolver name={tool.iconName} className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#8B35F5] dark:text-[#20D9F2]">
                {tool.category} · {tool.toolType} · 100% Free
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#10133F] dark:text-white mt-0.5">
                {tool.name}
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-[#5B6488] dark:text-slate-300">
                {tool.longDescription}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(tool.slug)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold border transition-colors shrink-0 cursor-pointer ${
              isSaved
                ? 'bg-pink-50 dark:bg-pink-950/50 border-pink-300 dark:border-pink-700 text-[#EC4899]'
                : 'bg-white dark:bg-[#13184A] border-[#D9D6FE] dark:border-white/15 text-[#10133F] dark:text-white hover:border-[#8B35F5]'
            }`}
          >
            <Heart className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            <span>{isSaved ? 'Saved' : 'Save Tool'}</span>
          </button>
        </div>

        {/* Official Notification Disclaimer for Eligibility / Age / Tenure Tools */}
        {showOfficialDisclaimer && (
          <div className="mb-5 rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/90 dark:bg-amber-950/30 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100">
            <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Important Notice:</strong> This tool evaluates the exact rules and cut-off dates you enter. Final eligibility, reservations, and age relaxations depend solely on the official examination notification and conducting authority rules.
            </span>
          </div>
        )}

        {/* Country Settings Bar inside Tool */}
        <div className="mb-5 rounded-2xl border border-[#D9D6FE] dark:border-white/15 bg-white dark:bg-[#13184A] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#10133F] dark:text-slate-200">
            {activeCountry ? (
              <>
                <CountryFlag code={activeCountry.code} className="w-6 h-4 rounded-[2px]" />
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
            className="rounded-xl border border-[#D9D6FE] dark:border-white/15 bg-[#F0EEFF] dark:bg-[#0D1238] px-3 py-1.5 text-xs font-bold text-[#10133F] dark:text-slate-100"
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
        <div className="rounded-3xl border border-[#D9D6FE] dark:border-white/12 bg-white dark:bg-[#13184A] p-5 sm:p-8 shadow-[0_12px_32px_-12px_rgba(40,54,201,0.2)]">
          <ToolRenderer slug={tool.slug} countrySlug={activeCountry?.slug} />
        </div>
      </div>

      {/* FAQs */}
      {tool.faqs.length > 0 && (
        <section>
          <h2 className="font-display text-xl font-extrabold text-[#10133F] dark:text-white mb-4">
            About {tool.name}
          </h2>
          <FaqAccordion faqs={tool.faqs} />
        </section>
      )}

      {/* Related Tools */}
      {related.length > 0 && (
        <section>
          <h2 className="font-display text-xl font-extrabold text-[#10133F] dark:text-white mb-4">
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
