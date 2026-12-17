import React, { useState } from 'react';
import { ArrowRight, Bookmark, ChevronDown, ChevronRight, ExternalLink } from 'lucide-react';
import { CategoryRecord, CountryRecord, ExamRecord, FaqItem, ToolRecord, VerificationTag } from '../types/content';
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
        <React.Fragment key={item.label}>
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

export function VerificationText({ status }: { status: VerificationTag }) {
  const cls =
    status === 'Confirmed'
      ? 'text-[#16A34A] dark:text-emerald-400'
      : status === 'Not verified yet'
      ? 'text-[#DC2626] dark:text-red-400'
      : 'text-[#243B75] dark:text-[#06B6D4]';
  return <span className={`text-xs font-semibold ${cls}`}>{status}</span>;
}

export function ToolCard({
  tool,
  onNavigate,
  bookmarked,
  onToggleBookmark,
}: {
  tool: ToolRecord;
  onNavigate: (path: string) => void;
  bookmarked: boolean;
  onToggleBookmark: (slug: string) => void;
}) {
  return (
    <div className="group rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-5 sm:p-6 shadow-xs hover:border-[#243B75]/40 dark:hover:border-[#06B6D4]/50 transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#F4F7FF] dark:bg-slate-800/90 flex items-center justify-center text-[#243B75] dark:text-[#06B6D4]">
            <IconResolver name={tool.iconName} className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-slate-400">
            <span>{tool.category}</span>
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

        <h3 className="mt-4 text-base sm:text-lg font-bold text-[#101B3D] dark:text-white leading-snug">
          <a
            href={`/tool/${tool.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/tool/${tool.slug}`);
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
          href={`/tool/${tool.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/tool/${tool.slug}`);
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
  onNavigate,
}: {
  country: CountryRecord;
  onNavigate: (path: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-5 shadow-xs hover:border-[#243B75]/40 dark:hover:border-[#06B6D4]/50 transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-3">
          <CountryFlag code={country.code} className="w-9 h-6" />
          <span className="text-xs text-[#64748B] dark:text-slate-400 font-mono-num">
            {country.categorySlugs.length} Categories · {country.currencyCode}
          </span>
        </div>

        <h3 className="mt-3.5 text-base sm:text-lg font-bold text-[#101B3D] dark:text-white">
          <a
            href={`/country/${country.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/country/${country.slug}`);
            }}
            className="hover:text-[#243B75] dark:hover:text-[#06B6D4]"
          >
            {country.name}
          </a>
        </h3>
        <p className="mt-1 text-xs font-medium text-[#64748B] dark:text-slate-400">
          {country.region} · {country.officialJobsPortalName}
        </p>
        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 line-clamp-2 leading-relaxed">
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
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline whitespace-nowrap"
        >
          <span>Explore {country.name}</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href={country.officialJobsPortalUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Official portal for ${country.name}`}
          className="text-xs text-[#64748B] hover:text-[#243B75] dark:text-slate-400 dark:hover:text-[#06B6D4] inline-flex items-center gap-1"
        >
          <span>Official</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

export function ExamCard({
  exam,
  countryName,
  onNavigate,
}: {
  exam: ExamRecord;
  countryName: string;
  onNavigate: (path: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-[#DCE4F2] dark:border-slate-800 bg-white dark:bg-[#101B3D] p-5 shadow-xs hover:border-[#243B75]/40 dark:hover:border-[#06B6D4]/50 transition-colors flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-slate-400">
          <span className="font-semibold text-[#243B75] dark:text-[#06B6D4]">{countryName}</span>
          <span aria-hidden="true">·</span>
          <span>{exam.sector}</span>
          <span aria-hidden="true">·</span>
          <VerificationText status={exam.importantDates.verification === 'Confirmed' ? 'Confirmed' : 'Not verified yet'} />
        </div>

        <h3 className="mt-2.5 text-base sm:text-lg font-bold text-[#101B3D] dark:text-white leading-snug">
          <a
            href={`/exam/${exam.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/exam/${exam.slug}`);
            }}
            className="hover:text-[#243B75] dark:hover:text-[#06B6D4]"
          >
            {exam.title}
          </a>
        </h3>
        <p className="mt-1 text-xs font-medium text-[#64748B] dark:text-slate-400">
          {exam.conductingOrganization}
        </p>
        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 line-clamp-2 leading-relaxed">
          {exam.overview}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#DCE4F2] dark:border-slate-800 flex items-center justify-between gap-2">
        <a
          href={`/exam/${exam.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/exam/${exam.slug}`);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#243B75] dark:text-[#06B6D4] hover:underline whitespace-nowrap"
        >
          <span>Exam Details</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <span className="text-xs text-[#64748B] dark:text-slate-400 truncate max-w-[140px]">
          {exam.qualification}
        </span>
      </div>
    </div>
  );
}
