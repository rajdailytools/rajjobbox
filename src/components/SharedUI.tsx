import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Heart,
} from 'lucide-react';
import { getToolsForCountry } from '../data';
import { CategoryRecord, CountryRecord, FaqItem, ToolRecord } from '../types/content';
import { CountryFlag } from './CountryFlag';
import { IconResolver } from './IconResolver';

const TOOL_ICON_GRADIENTS: Record<string, string> = {
  'Examination Planning': 'from-[#60A5FA] via-[#8B35F5] to-[#6D28D9]',
  'Marks & Preparation': 'from-[#C084FC] via-[#B14CFF] to-[#4169FF]',
  'Job & Career': 'from-[#38BDF8] via-[#4169FF] to-[#2836C9]',
};

export function Breadcrumbs({
  items,
  onNavigate,
}: {
  items: { label: string; path?: string }[];
  onNavigate: (path: string) => void;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#5B6488] dark:text-slate-400"
    >
      {items.map((item, idx) => (
        <React.Fragment key={`${item.label}-${idx}`}>
          {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" aria-hidden="true" />}
          {item.path ? (
            <a
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.path!);
              }}
              className="hover:text-[#8B35F5] dark:hover:text-[#20D9F2] transition-colors font-medium"
            >
              {item.label}
            </a>
          ) : (
            <span className="font-bold text-[#10133F] dark:text-slate-100">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="space-y-3">
      {faqs.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.question}
            className="rounded-2xl border border-[#D9D6FE] dark:border-white/12 bg-white dark:bg-[#13184A] overflow-hidden shadow-xs"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold text-sm sm:text-base text-[#10133F] dark:text-white hover:bg-[#F0EEFF]/60 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#8B35F5] dark:text-[#20D9F2] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 pt-2 text-sm text-[#5B6488] dark:text-slate-300 leading-relaxed border-t border-[#EDE9FE] dark:border-white/10">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ToolCard({
  tool,
  countrySlug,
  onNavigate,
  bookmarked,
  onToggleBookmark,
}: {
  tool: ToolRecord;
  countrySlug?: string;
  onNavigate: (path: string) => void;
  bookmarked: boolean;
  onToggleBookmark: (slug: string) => void;
}) {
  const toolHref = countrySlug
    ? `/tool/${tool.slug}?country=${encodeURIComponent(countrySlug)}`
    : `/tool/${tool.slug}`;
  const iconGrad = TOOL_ICON_GRADIENTS[tool.category] || 'from-[#60A5FA] via-[#8B35F5] to-[#2836C9]';

  return (
    <div className="group relative rounded-2xl border border-[#D9D6FE] dark:border-white/12 bg-white dark:bg-[#13184A] p-5 shadow-[0_8px_24px_-12px_rgba(40,54,201,0.2)] hover:shadow-[0_14px_32px_-10px_rgba(139,53,245,0.3)] hover:border-[#8B35F5]/60 dark:hover:border-[#20D9F2]/50 transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div
            className={`relative w-12 h-12 rounded-2xl bg-gradient-to-br ${iconGrad} flex items-center justify-center text-white shadow-[0_6px_16px_-4px_rgba(139,53,245,0.5)] border border-white/40 shrink-0`}
          >
            <span className="pointer-events-none absolute inset-0 rounded-2xl rjb-specular" />
            <IconResolver name={tool.iconName} className="w-6 h-6 relative z-10" />
          </div>
          <div className="flex items-center gap-2 text-xs text-[#5B6488] dark:text-slate-400">
            <span className="font-semibold">{tool.toolType}</span>
            <button
              type="button"
              onClick={() => onToggleBookmark(tool.slug)}
              aria-label={bookmarked ? `Remove ${tool.name} from saved` : `Save ${tool.name}`}
              className={`p-1.5 rounded-xl transition-colors cursor-pointer ${
                bookmarked
                  ? 'bg-pink-50 dark:bg-pink-950/50 text-[#EC4899]'
                  : 'text-slate-400 hover:bg-[#F0EEFF] dark:hover:bg-white/10 hover:text-[#8B35F5] dark:hover:text-[#20D9F2]'
              }`}
            >
              <Heart className="w-4 h-4" fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        <p className="mt-3.5 text-[11px] font-bold uppercase tracking-wide text-[#8B35F5] dark:text-[#20D9F2]">
          {tool.category}
        </p>

        <h3 className="mt-1 text-base sm:text-lg font-extrabold text-[#10133F] dark:text-white leading-snug">
          <a
            href={toolHref}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(toolHref);
            }}
            className="hover:text-[#8B35F5] dark:hover:text-[#20D9F2] transition-colors"
          >
            {tool.name}
          </a>
        </h3>
        <p className="mt-2 text-sm text-[#5B6488] dark:text-slate-300 line-clamp-2 leading-relaxed">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#EDE9FE] dark:border-white/10 flex items-center justify-between gap-3">
        <a
          href={toolHref}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(toolHref);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2836C9] dark:text-[#20D9F2] hover:underline whitespace-nowrap shrink-0"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href={toolHref}
          aria-label={`Launch ${tool.name}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(toolHref);
          }}
          className="w-7 h-7 rounded-full bg-[#FFC928] hover:brightness-105 text-[#10133F] flex items-center justify-center shadow-xs transition-transform group-hover:translate-x-0.5 shrink-0"
        >
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
        </a>
      </div>
    </div>
  );
}

/** Compact glossy rounded country tile for the homepage 10-flag strip */
export function CountryFlagTile({
  country,
  isSelected = false,
  onNavigate,
}: {
  country: CountryRecord;
  isSelected?: boolean;
  onNavigate: (path: string) => void;
}) {
  const shortName = country.displayName || country.name;
  return (
    <a
      href={`/country/${country.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(`/country/${country.slug}`);
      }}
      className={`group flex flex-col items-center justify-center gap-2 rounded-2xl px-2 py-3.5 border transition-all text-center ${
        isSelected
          ? 'bg-white dark:bg-[#1A2060] border-[#8B35F5] shadow-[0_10px_24px_-8px_rgba(139,53,245,0.45)] ring-2 ring-[#8B35F5]/25'
          : 'bg-white/95 dark:bg-[#13184A] border-[#D9D6FE] dark:border-white/12 shadow-[0_6px_18px_-10px_rgba(16,19,63,0.2)] hover:-translate-y-0.5 hover:border-[#8B35F5]/60 dark:hover:border-[#20D9F2]/60'
      }`}
    >
      <div className="w-11 h-11 rounded-full bg-[#F0EEFF] dark:bg-white/10 p-1.5 flex items-center justify-center shadow-inner overflow-hidden border border-[#D9D6FE]/70 dark:border-white/15">
        <CountryFlag code={country.code} className="w-8 h-6 rounded-[3px] shadow-xs" />
      </div>
      <span className="text-xs font-bold text-[#10133F] dark:text-white group-hover:text-[#8B35F5] dark:group-hover:text-[#20D9F2] truncate max-w-full">
        {shortName}
      </span>
    </a>
  );
}

export function CategoryCard({
  category,
  itemCountLabel,
  onNavigate,
}: {
  category: CategoryRecord;
  itemCountLabel: string;
  onNavigate: (path: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-[#D9D6FE] dark:border-white/12 bg-white dark:bg-[#13184A] p-5 shadow-xs hover:border-[#8B35F5]/50 dark:hover:border-[#20D9F2]/50 transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2836C9] to-[#8B35F5] flex items-center justify-center text-white shadow-sm">
            <IconResolver name={category.iconName} className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold text-[#5B6488] dark:text-slate-400 font-mono-num">
            {itemCountLabel}
          </span>
        </div>

        <h3 className="mt-4 text-base font-bold text-[#10133F] dark:text-white leading-snug">
          <a
            href={`/category/${category.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/category/${category.slug}`);
            }}
            className="hover:text-[#8B35F5] dark:hover:text-[#20D9F2]"
          >
            {category.name}
          </a>
        </h3>
        <p className="mt-1.5 text-sm text-[#5B6488] dark:text-slate-300 line-clamp-2 leading-relaxed">
          {category.shortDescription}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#EDE9FE] dark:border-white/10">
        <a
          href={`/category/${category.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/category/${category.slug}`);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2836C9] dark:text-[#20D9F2] hover:underline whitespace-nowrap"
        >
          <span>Browse Category</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

export function CountryCard({
  country,
  isSelected = false,
  onNavigate,
}: {
  country: CountryRecord;
  isSelected?: boolean;
  onNavigate: (path: string) => void;
}) {
  const shortName = country.displayName || country.name;
  const toolCount = getToolsForCountry(country.slug).length;

  return (
    <div
      className={`rounded-2xl border bg-white dark:bg-[#13184A] p-4 sm:p-5 shadow-[0_8px_22px_-12px_rgba(40,54,201,0.18)] transition-all flex flex-col justify-between ${
        isSelected
          ? 'border-[#8B35F5] dark:border-[#20D9F2] ring-2 ring-[#8B35F5]/20 dark:ring-[#20D9F2]/25'
          : 'border-[#D9D6FE] dark:border-white/12 hover:border-[#8B35F5]/60 dark:hover:border-[#20D9F2]/60'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <CountryFlag code={country.code} className="w-9 h-6 rounded-[3px] shadow-xs" />
          {isSelected ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#16A34A] dark:text-emerald-400">
              <Check className="w-3.5 h-3.5" />
              Selected
            </span>
          ) : (
            <span className="text-[11px] font-semibold text-[#5B6488] dark:text-slate-400 font-mono-num">
              {toolCount} Tools · {country.currencyCode}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-base sm:text-lg font-extrabold text-[#10133F] dark:text-white leading-snug">
          <a
            href={`/country/${country.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/country/${country.slug}`);
            }}
            className="hover:text-[#8B35F5] dark:hover:text-[#20D9F2]"
          >
            {shortName}
          </a>
        </h3>
        <p className="mt-0.5 text-xs font-medium text-[#5B6488] dark:text-slate-400 truncate">
          {country.name !== shortName ? `${country.name} · ${country.region}` : country.region}
        </p>
        <p className="mt-2 text-xs sm:text-sm text-[#5B6488] dark:text-slate-300 line-clamp-2 leading-relaxed">
          {country.overview}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#EDE9FE] dark:border-white/10 flex items-center justify-between gap-2">
        <a
          href={`/country/${country.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/country/${country.slug}`);
          }}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#2836C9] dark:text-[#20D9F2] hover:underline whitespace-nowrap"
        >
          <span>{shortName} Tools</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
        <a
          href={country.officialJobsPortalUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Official portal for ${country.name}`}
          className="text-[11px] font-medium text-[#5B6488] hover:text-[#2836C9] dark:text-slate-400 dark:hover:text-[#20D9F2] inline-flex items-center gap-1 shrink-0"
        >
          <span>Portal</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
