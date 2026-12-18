import React, { useState } from 'react';
import { ArrowRight, Bookmark, Check, ChevronDown, ChevronRight, ExternalLink } from 'lucide-react';
import { getToolsForCountry } from '../data';
import { CategoryRecord, CountryRecord, FaqItem, ToolRecord } from '../types/content';
import { CountryFlag } from './CountryFlag';
import { IconResolver } from './IconResolver';

export function Breadcrumbs({
  items,
  onNavigate,
}: {
  items: { label: string; path?: string }[];
  onNavigate: (path: string) => void;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#64748B] dark:text-slate-400">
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
              className="hover:text-[#243B75] dark:hover:text-[#06B6D4] transition-colors"
            >
              {item.label}
            </a>
          ) : (
            <span className="font-semibold text-[#172554] dark:text-slate-200">{item.label}</span>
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
            className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-sm sm:text-base text-[#101B3D] dark:text-white hover:bg-[#F4F7FF]/60 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#243B75] dark:text-[#06B6D4] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 pt-1 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed border-t border-[#DCE4F2]/60 dark:border-slate-800">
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

  return (
    <div className="group rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-5 sm:p-6 shadow-xs hover:border-[#243B75]/40 dark:hover:border-[#06B6D4]/50 transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#F4F7FF] dark:bg-slate-800/90 flex items-center justify-center text-[#243B75] dark:text-[#06B6D4]">
            <IconResolver name={tool.iconName} className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-slate-400">
            <span>{tool.toolType}</span>
            <button
              type="button"
              onClick={() => onToggleBookmark(tool.slug)}
              aria-label={bookmarked ? `Remove ${tool.name} bookmark` : `Bookmark ${tool.name}`}
              className={`p-1 rounded-md transition-colors cursor-pointer ${
                bookmarked ? 'text-[#EAB308]' : 'text-slate-400 hover:text-[#243B75] dark:hover:text-[#06B6D4]'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        <p className="mt-3.5 text-xs font-medium text-[#243B75] dark:text-[#06B6D4]">
          {tool.category}
        </p>

        <h3 className="mt-1 text-base sm:text-lg font-bold text-[#101B3D] dark:text-white leading-snug">
          <a
            href={toolHref}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(toolHref);
            }}
            className="hover:text-[#243B75] dark:hover:text-[#06B6D4] transition-colors"
          >
            {tool.name}
          </a>
        </h3>
        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 line-clamp-2 leading-relaxed">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#DCE4F2] dark:border-slate-800 flex items-center justify-between gap-3">
        <a
          href={toolHref}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(toolHref);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline whitespace-nowrap shrink-0"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <span className="text-[11px] font-semibold tracking-wide text-[#64748B] dark:text-slate-400">
          100% FREE
        </span>
      </div>
    </div>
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
    <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-5 shadow-xs hover:border-[#243B75]/40 dark:hover:border-[#06B6D4]/50 transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="w-10 h-10 rounded-xl bg-[#F4F7FF] dark:bg-slate-800/90 flex items-center justify-center text-[#243B75] dark:text-[#06B6D4]">
            <IconResolver name={category.iconName} className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-[#64748B] dark:text-slate-400 font-mono-num">
            {itemCountLabel}
          </span>
        </div>

        <h3 className="mt-4 text-base font-bold text-[#101B3D] dark:text-white leading-snug">
          <a
            href={`/category/${category.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/category/${category.slug}`);
            }}
            className="hover:text-[#243B75] dark:hover:text-[#06B6D4]"
          >
            {category.name}
          </a>
        </h3>
        <p className="mt-1.5 text-sm text-[#64748B] dark:text-slate-300 line-clamp-2 leading-relaxed">
          {category.shortDescription}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#DCE4F2] dark:border-slate-800">
        <a
          href={`/category/${category.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/category/${category.slug}`);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline whitespace-nowrap"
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
      className={`rounded-2xl border bg-white dark:bg-[#101B3D] p-4 sm:p-5 shadow-xs transition-all flex flex-col justify-between ${
        isSelected
          ? 'border-[#243B75] dark:border-[#06B6D4] ring-1 ring-[#243B75]/30 dark:ring-[#06B6D4]/40'
          : 'border-[#DCE4F2] dark:border-slate-800 hover:border-[#243B75]/50 dark:hover:border-[#06B6D4]/50'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <CountryFlag code={country.code} className="w-9 h-6" />
          {isSelected ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#16A34A] dark:text-emerald-400">
              <Check className="w-3.5 h-3.5" />
              Selected
            </span>
          ) : (
            <span className="text-[11px] text-[#64748B] dark:text-slate-400 font-mono-num">
              {toolCount} Tools · {country.currencyCode}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-base sm:text-lg font-bold text-[#101B3D] dark:text-white leading-snug">
          <a
            href={`/country/${country.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/country/${country.slug}`);
            }}
            className="hover:text-[#243B75] dark:hover:text-[#06B6D4]"
          >
            {shortName}
          </a>
        </h3>
        <p className="mt-0.5 text-xs font-medium text-[#64748B] dark:text-slate-400 truncate">
          {country.name !== shortName ? `${country.name} · ${country.region}` : country.region}
        </p>
        <p className="mt-2 text-xs sm:text-sm text-[#64748B] dark:text-slate-300 line-clamp-2 leading-relaxed">
          {country.overview}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#DCE4F2] dark:border-slate-800 flex items-center justify-between gap-2">
        <a
          href={`/country/${country.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/country/${country.slug}`);
          }}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline whitespace-nowrap"
        >
          <span>{shortName} Tools</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
        <a
          href={country.officialJobsPortalUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Official portal for ${country.name}`}
          className="text-[11px] text-[#64748B] hover:text-[#243B75] dark:text-slate-400 dark:hover:text-[#06B6D4] inline-flex items-center gap-1 shrink-0"
        >
          <span>Portal</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
