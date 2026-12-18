import React, { useEffect, useState } from 'react';
import { Download, Plus, Trash2 } from 'lucide-react';
import {
  CURRENCIES,
  ErrorBanner,
  ResultPanel,
  ToolActions,
  inputClass,
  labelClass,
} from './ToolPrimitives';

/* 13. Salary Calculator */
export function SalaryCalculator({ defaultCurrency = 'USD' }: { defaultCurrency?: string }) {
  const [currency, setCurrency] = useState(defaultCurrency);
  const [payBasis, setPayBasis] = useState<'annual' | 'monthly'>('annual');
  const [baseAmount, setBaseAmount] = useState('72000');
  const [bonusAnnual, setBonusAnnual] = useState('4000');
  const [taxRate, setTaxRate] = useState('18');
  const [retirementRate, setRetirementRate] = useState('5');
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<{
    symbol: string;
    annualGross: number;
    monthlyGross: number;
    annualDeductions: number;
    annualNet: number;
    monthlyNet: number;
    weeklyNet: number;
  } | null>(null);

  useEffect(() => {
    setCurrency(defaultCurrency);
    setRes(null);
  }, [defaultCurrency]);

  const calculate = () => {
    setError(null);
    const base = Number(baseAmount);
    const bonus = Number(bonusAnnual);
    const tax = Number(taxRate);
    const ret = Number(retirementRate);

    if (base < 0 || bonus < 0 || tax < 0 || ret < 0 || tax + ret > 90) {
      setError('Enter valid non-negative salary numbers and combined deduction rates below 90%.');
      return;
    }

    const sym = CURRENCIES.find((c) => c.code === currency)?.symbol || '$';
    const annualBase = payBasis === 'annual' ? base : base * 12;
    const annualGross = annualBase + bonus;
    const annualDeductions = annualGross * ((tax + ret) / 100);
    const annualNet = annualGross - annualDeductions;

    setRes({
      symbol: sym,
      annualGross,
      monthlyGross: annualGross / 12,
      annualDeductions,
      annualNet,
      monthlyNet: annualNet / 12,
      weeklyNet: annualNet / 52,
    });
  };

  const reset = () => {
    setCurrency(defaultCurrency);
    setPayBasis('annual');
    setBaseAmount('72000');
    setBonusAnnual('4000');
    setTaxRate('18');
    setRetirementRate('5');
    setError(null);
    setRes(null);
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Country / Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={inputClass}>
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Salary Input Period</label>
          <select value={payBasis} onChange={(e) => setPayBasis(e.target.value as 'annual' | 'monthly')} className={inputClass}>
            <option value="annual">Annual Base Salary</option>
            <option value="monthly">Monthly Base Salary</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Base Salary ({payBasis === 'annual' ? 'Per Year' : 'Per Month'})</label>
          <input type="number" min="0" value={baseAmount} onChange={(e) => setBaseAmount(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Annual Allowances / Bonus</label>
          <input type="number" min="0" value={bonusAnnual} onChange={(e) => setBonusAnnual(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Estimated Income Tax (%)</label>
          <input type="number" min="0" max="80" step="0.5" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Pension / PF / Social Deduction (%)</label>
          <input type="number" min="0" max="50" step="0.5" value={retirementRate} onChange={(e) => setRetirementRate(e.target.value)} className={inputClass} />
        </div>
      </div>

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Calculate Take-Home Pay" />
      <ErrorBanner message={error} />

      {res && (
        <ResultPanel
          title={`Estimated Take-Home Salary (${currency})`}
          copyText={`Annual Gross: ${res.symbol}${res.annualGross.toLocaleString(undefined, { maximumFractionDigits: 2 })} | Annual Net: ${res.symbol}${res.annualNet.toLocaleString(undefined, { maximumFractionDigits: 2 })} | Monthly Net: ${res.symbol}${res.monthlyNet.toLocaleString(undefined, { maximumFractionDigits: 2 })}`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Monthly Take-Home</p>
              <p className="mt-1 text-xl font-bold text-[#16A34A] font-mono-num">
                {res.symbol}{res.monthlyNet.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Annual Take-Home</p>
              <p className="mt-1 text-xl font-bold text-[#101B3D] dark:text-white font-mono-num">
                {res.symbol}{res.annualNet.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Annual Gross</p>
              <p className="mt-1 text-xl font-bold text-[#243B75] dark:text-cyan-300 font-mono-num">
                {res.symbol}{res.annualGross.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Weekly Net Equivalent</p>
              <p className="mt-1 text-xl font-bold text-[#101B3D] dark:text-white font-mono-num">
                {res.symbol}{res.weeklyNet.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#64748B] dark:text-slate-400">
            Calculations use your entered deduction percentages ({Number(taxRate) + Number(retirementRate)}% total). Consult official national tax tables for statutory brackets.
          </p>
        </ResultPanel>
      )}
    </div>
  );
}

/* 14. Hourly to Monthly Salary Converter */
export function HourlyToMonthlySalaryConverter({ defaultCurrency = 'USD' }: { defaultCurrency?: string }) {
  const [currency, setCurrency] = useState(defaultCurrency);
  const [hourlyRate, setHourlyRate] = useState('28');
  const [hoursPerWeek, setHoursPerWeek] = useState('40');
  const [weeksPerYear, setWeeksPerYear] = useState('52');
  const [overtimeHours, setOvertimeHours] = useState('0');
  const [overtimeMult, setOvertimeMult] = useState('1.5');
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<{
    symbol: string;
    daily: number;
    weekly: number;
    biweekly: number;
    monthly: number;
    annual: number;
  } | null>(null);

  useEffect(() => {
    setCurrency(defaultCurrency);
    setRes(null);
  }, [defaultCurrency]);

  const calculate = () => {
    setError(null);
    const rate = Number(hourlyRate);
    const hpw = Number(hoursPerWeek);
    const wpy = Number(weeksPerYear);
    const oth = Number(overtimeHours);
    const otm = Number(overtimeMult);

    if (rate <= 0 || hpw <= 0 || wpy <= 0 || wpy > 53 || oth < 0 || otm < 1) {
      setError('Enter positive hourly rate, hours/week, and weeks/year (1–52).');
      return;
    }

    const sym = CURRENCIES.find((c) => c.code === currency)?.symbol || '$';
    const weekly = rate * hpw + rate * otm * oth;
    const annual = weekly * wpy;
    const monthly = annual / 12;
    const biweekly = weekly * 2;
    const daily = weekly / 5;

    setRes({ symbol: sym, daily, weekly, biweekly, monthly, annual });
  };

  const reset = () => {
    setCurrency(defaultCurrency);
    setHourlyRate('28');
    setHoursPerWeek('40');
    setWeeksPerYear('52');
    setOvertimeHours('0');
    setOvertimeMult('1.5');
    setError(null);
    setRes(null);
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={inputClass}>
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Hourly Wage</label>
          <input type="number" min="0" step="0.5" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Regular Hours / Week</label>
          <input type="number" min="1" max="100" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Paid Weeks / Year</label>
          <input type="number" min="1" max="52" value={weeksPerYear} onChange={(e) => setWeeksPerYear(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Overtime Hours / Week</label>
          <input type="number" min="0" value={overtimeHours} onChange={(e) => setOvertimeHours(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Overtime Rate Multiplier</label>
          <select value={overtimeMult} onChange={(e) => setOvertimeMult(e.target.value)} className={inputClass}>
            <option value="1">1.0x (Standard)</option>
            <option value="1.5">1.5x (Time and a half)</option>
            <option value="2">2.0x (Double time)</option>
          </select>
        </div>
      </div>

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Convert Hourly Wage" />
      <ErrorBanner message={error} />

      {res && (
        <ResultPanel
          title="Equivalent Pay Periods"
          copyText={`Monthly: ${res.symbol}${res.monthly.toFixed(2)} | Annual: ${res.symbol}${res.annual.toFixed(2)} | Weekly: ${res.symbol}${res.weekly.toFixed(2)}`}
        >
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {[
              { label: 'Monthly Average', val: res.monthly },
              { label: 'Annual Gross', val: res.annual },
              { label: 'Bi-Weekly', val: res.biweekly },
              { label: 'Weekly', val: res.weekly },
              { label: 'Daily (5-Day)', val: res.daily },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-[#DCE4F2] dark:border-slate-700">
                <p className="text-xs text-[#64748B] dark:text-slate-400">{item.label}</p>
                <p className="mt-1 text-lg font-bold text-[#101B3D] dark:text-white font-mono-num">
                  {res.symbol}{item.val.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </p>
              </div>
            ))}
          </div>
        </ResultPanel>
      )}
    </div>
  );
}

/* 15. Work Experience Calculator */
interface Tenure {
  id: number;
  role: string;
  start: string;
  end: string;
  current: boolean;
}

export function WorkExperienceCalculator() {
  const todayStr = new Date().toISOString().slice(0, 10);
  const [tenures, setTenures] = useState<Tenure[]>([
    { id: 1, role: 'Role 1', start: '2022-03-01', end: '2024-06-30', current: false },
    { id: 2, role: 'Role 2', start: '2024-08-01', end: todayStr, current: true },
  ]);
  const [mergeOverlaps, setMergeOverlaps] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<{ years: number; months: number; days: number; totalDays: number } | null>(null);

  const calculate = () => {
    setError(null);
    const intervals: { start: number; end: number }[] = [];
    for (const t of tenures) {
      const s = new Date(`${t.start}T00:00:00`);
      const e = new Date(`${(t.current ? todayStr : t.end)}T00:00:00`);
      if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime()) || s > e) {
        setError(`Check start/end dates for ${t.role || 'every role'}: start date cannot be after end date.`);
        return;
      }
      intervals.push({ start: s.getTime(), end: e.getTime() + 86400000 });
    }

    let totalMs = 0;
    if (mergeOverlaps) {
      intervals.sort((a, b) => a.start - b.start);
      const merged: { start: number; end: number }[] = [];
      for (const cur of intervals) {
        const last = merged[merged.length - 1];
        if (!last || cur.start > last.end) merged.push({ ...cur });
        else last.end = Math.max(last.end, cur.end);
      }
      totalMs = merged.reduce((sum, i) => sum + (i.end - i.start), 0);
    } else {
      totalMs = intervals.reduce((sum, i) => sum + (i.end - i.start), 0);
    }

    const totalDays = Math.floor(totalMs / 86400000);
    const years = Math.floor(totalDays / 365.25);
    const remAfterYears = Math.floor(totalDays - years * 365.25);
    const months = Math.floor(remAfterYears / 30.44);
    const days = Math.max(0, Math.round(remAfterYears - months * 30.44));

    setRes({ years, months, days, totalDays });
  };

  const reset = () => {
    setTenures([
      { id: 1, role: 'Role 1', start: '2022-03-01', end: '2024-06-30', current: false },
      { id: 2, role: 'Role 2', start: '2024-08-01', end: todayStr, current: true },
    ]);
    setMergeOverlaps(true);
    setError(null);
    setRes(null);
  };

  return (
    <div>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-[#172554] dark:text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={mergeOverlaps}
              onChange={(e) => setMergeOverlaps(e.target.checked)}
              className="h-4 w-4 accent-[#243B75] dark:accent-[#06B6D4]"
            />
            <span>Merge overlapping employment dates (recommended for official eligibility)</span>
          </label>
          <button
            type="button"
            onClick={() =>
              setTenures((p) => [...p, { id: Date.now(), role: `Role ${p.length + 1}`, start: '2023-01-01', end: todayStr, current: false }])
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#243B75] dark:text-cyan-300 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Employment Period
          </button>
        </div>

        {tenures.map((t) => (
          <div key={t.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center rounded-xl border border-[#DCE4F2] dark:border-slate-700 p-3 bg-white dark:bg-slate-900">
            <input
              type="text"
              value={t.role}
              onChange={(e) => setTenures((p) => p.map((x) => (x.id === t.id ? { ...x, role: e.target.value } : x)))}
              className={`${inputClass} sm:col-span-3`}
              placeholder="Role Title"
            />
            <div className="sm:col-span-3">
              <input
                type="date"
                value={t.start}
                onChange={(e) => setTenures((p) => p.map((x) => (x.id === t.id ? { ...x, start: e.target.value } : x)))}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-3">
              <input
                type="date"
                value={t.current ? todayStr : t.end}
                disabled={t.current}
                onChange={(e) => setTenures((p) => p.map((x) => (x.id === t.id ? { ...x, end: e.target.value } : x)))}
                className={`${inputClass} ${t.current ? 'opacity-60' : ''}`}
              />
            </div>
            <label className="sm:col-span-2 inline-flex items-center gap-1.5 text-xs text-[#64748B] dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={t.current}
                onChange={(e) => setTenures((p) => p.map((x) => (x.id === t.id ? { ...x, current: e.target.checked } : x)))}
                className="h-4 w-4 accent-[#243B75]"
              />
              <span>Current</span>
            </label>
            <button
              type="button"
              onClick={() => tenures.length > 1 && setTenures((p) => p.filter((x) => x.id !== t.id))}
              className="sm:col-span-1 flex justify-end sm:justify-center text-slate-400 hover:text-[#DC2626] cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Calculate Total Experience" />
      <ErrorBanner message={error} />

      {res && (
        <ResultPanel
          title="Cumulative Work Experience"
          copyText={`Total Work Experience: ${res.years} years, ${res.months} months, ${res.days} days (${res.totalDays.toLocaleString()} total days).`}
        >
          <p className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white font-mono-num">
            {res.years} Years, {res.months} Months, {res.days} Days
          </p>
          <p className="mt-2 text-xs text-[#64748B] dark:text-slate-400 font-mono-num">
            Total calendar days: {res.totalDays.toLocaleString()} ({(res.totalDays / 30.44).toFixed(1)} months)
          </p>
        </ResultPanel>
      )}
    </div>
  );
}

/* 16. Notice Period Calculator */
export function NoticePeriodCalculator() {
  const [resignationDate, setResignationDate] = useState(new Date().toISOString().slice(0, 10));
  const [duration, setDuration] = useState('30');
  const [unit, setUnit] = useState<'days' | 'weeks' | 'months'>('days');
  const [leaveOffsetDays, setLeaveOffsetDays] = useState('0');
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<{
    lastDayStr: string;
    weekdayName: string;
    calendarDays: number;
    workingDays: number;
  } | null>(null);

  const calculate = () => {
    setError(null);
    const start = new Date(`${resignationDate}T00:00:00`);
    const dur = Number(duration);
    const offset = Number(leaveOffsetDays);
    if (Number.isNaN(start.getTime()) || dur <= 0 || offset < 0) {
      setError('Enter a valid notice date, positive duration, and non-negative leave offset.');
      return;
    }

    const end = new Date(start);
    if (unit === 'days') end.setDate(end.getDate() + dur);
    else if (unit === 'weeks') end.setDate(end.getDate() + dur * 7);
    else end.setMonth(end.getMonth() + dur);

    end.setDate(end.getDate() - offset);
    if (end < start) {
      setError('Leave offset exceeds the notice period.');
      return;
    }

    const calendarDays = Math.round((end.getTime() - start.getTime()) / 86400000);
    let workingDays = 0;
    const cursor = new Date(start);
    while (cursor <= end) {
      const d = cursor.getDay();
      if (d !== 0 && d !== 6) workingDays++;
      cursor.setDate(cursor.getDate() + 1);
    }

    const weekdayName = end.toLocaleDateString('en-US', { weekday: 'long' });
    const lastDayStr = end.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    setRes({ lastDayStr, weekdayName, calendarDays, workingDays });
  };

  const reset = () => {
    setResignationDate(new Date().toISOString().slice(0, 10));
    setDuration('30');
    setUnit('days');
    setLeaveOffsetDays('0');
    setError(null);
    setRes(null);
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className={labelClass}>Resignation / Notice Date</label>
          <input type="date" value={resignationDate} onChange={(e) => setResignationDate(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Notice Duration</label>
          <input type="number" min="1" value={duration} onChange={(e) => setDuration(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Duration Unit</label>
          <select value={unit} onChange={(e) => setUnit(e.target.value as 'days' | 'weeks' | 'months')} className={inputClass}>
            <option value="days">Days</option>
            <option value="weeks">Weeks</option>
            <option value="months">Calendar Months</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Approved Leave Offset (Days)</label>
          <input type="number" min="0" value={leaveOffsetDays} onChange={(e) => setLeaveOffsetDays(e.target.value)} className={inputClass} />
        </div>
      </div>

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Calculate Last Working Day" />
      <ErrorBanner message={error} />

      {res && (
        <ResultPanel
          title="Notice Period Schedule"
          copyText={`Resignation Date: ${resignationDate} | Last Working Day: ${res.weekdayName}, ${res.lastDayStr} (${res.calendarDays} calendar days, ${res.workingDays} Mon–Fri working days).`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Last Working Day</p>
              <p className="mt-1 text-lg font-bold text-[#101B3D] dark:text-white">{res.lastDayStr}</p>
              <p className="text-xs text-[#243B75] dark:text-cyan-300 font-semibold">{res.weekdayName}</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Calendar Days</p>
              <p className="mt-1 text-2xl font-bold text-[#101B3D] dark:text-white font-mono-num">{res.calendarDays}</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Weekdays (Mon–Fri)</p>
              <p className="mt-1 text-2xl font-bold text-[#101B3D] dark:text-white font-mono-num">{res.workingDays}</p>
            </div>
          </div>
        </ResultPanel>
      )}
    </div>
  );
}

/* 17. Job Application Tracker (Persisted in localStorage) */
interface JobEntry {
  id: string;
  role: string;
  org: string;
  country: string;
  sector: 'Government' | 'Private';
  status: 'Saved' | 'Applied' | 'Assessment' | 'Interview' | 'Offer' | 'Closed';
  deadline: string;
  portalUrl: string;
}

const TRACKER_KEY = 'rajjobbox_application_tracker_v1';

export function JobApplicationTracker({ defaultCountryName = 'India' }: { defaultCountryName?: string }) {
  const [entries, setEntries] = useState<JobEntry[]>(() => {
    try {
      const saved = localStorage.getItem(TRACKER_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [role, setRole] = useState('');
  const [org, setOrg] = useState('');
  const [country, setCountry] = useState(defaultCountryName);
  const [sector, setSector] = useState<'Government' | 'Private'>('Government');
  const [status, setStatus] = useState<JobEntry['status']>('Applied');
  const [deadline, setDeadline] = useState('');
  const [portalUrl, setPortalUrl] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setCountry(defaultCountryName);
  }, [defaultCountryName]);

  useEffect(() => {
    try {
      localStorage.setItem(TRACKER_KEY, JSON.stringify(entries));
    } catch {
      // ignore
    }
  }, [entries]);

  const addEntry = () => {
    setError(null);
    if (!role.trim() || !org.trim()) {
      setError('Enter both Role / Exam Title and Organization.');
      return;
    }
    setEntries((p) => [
      {
        id: String(Date.now()),
        role: role.trim(),
        org: org.trim(),
        country,
        sector,
        status,
        deadline,
        portalUrl: portalUrl.trim(),
      },
      ...p,
    ]);
    setRole('');
    setOrg('');
    setDeadline('');
    setPortalUrl('');
  };

  const updateStatus = (id: string, nextStatus: JobEntry['status']) => {
    setEntries((p) => p.map((e) => (e.id === id ? { ...e, status: nextStatus } : e)));
  };

  const exportCsv = () => {
    const header = 'Role,Organization,Country,Sector,Status,Deadline,PortalURL\n';
    const rows = entries
      .map((e) =>
        [e.role, e.org, e.country, e.sector, e.status, e.deadline, e.portalUrl]
          .map((v) => `"${String(v || '').replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rajjobbox-applications.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const visible = filterStatus === 'All' ? entries : entries.filter((e) => e.status === filterStatus);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Role or Examination Title</label>
          <input type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Policy Analyst / SSC CGL" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Organization / Commission</label>
          <input type="text" value={org} onChange={(e) => setOrg(e.target.value)} placeholder="e.g. Cabinet Office / SSC" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Country</label>
          <select value={country} onChange={(e) => setCountry(e.target.value)} className={inputClass}>
            {['India', 'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Japan', 'United Arab Emirates', 'Singapore', 'Other'].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Sector</label>
          <select value={sector} onChange={(e) => setSector(e.target.value as 'Government' | 'Private')} className={inputClass}>
            <option value="Government">Government / Public</option>
            <option value="Private">Private Sector</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Current Stage</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as JobEntry['status'])} className={inputClass}>
            {['Saved', 'Applied', 'Assessment', 'Interview', 'Offer', 'Closed'].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Deadline / Exam Date (Optional)</label>
          <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className={inputClass} />
        </div>
      </div>
      <div className="mt-3">
        <label className={labelClass}>Official Application URL (Optional)</label>
        <input type="url" value={portalUrl} onChange={(e) => setPortalUrl(e.target.value)} placeholder="https://..." className={inputClass} />
      </div>

      <ToolActions onCalculate={addEntry} onReset={() => setEntries([])} calculateLabel="Add Application" />
      <ErrorBanner message={error} />

      <ResultPanel
        title={`Tracked Applications (${entries.length})`}
        copyText={entries.map((e) => `${e.role} (${e.org}, ${e.country}) — ${e.status}`).join('\n') || 'No applications logged yet.'}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Saved', 'Applied', 'Assessment', 'Interview', 'Offer', 'Closed'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilterStatus(st)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  filterStatus === st
                    ? 'bg-[#243B75] text-white dark:bg-[#06B6D4] dark:text-[#0B1020]'
                    : 'bg-white dark:bg-slate-800 text-[#64748B] dark:text-slate-300 border border-[#DCE4F2] dark:border-slate-700'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
          {entries.length > 0 && (
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#243B75] dark:text-cyan-300 hover:underline cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Export CSV
            </button>
          )}
        </div>

        {visible.length === 0 ? (
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            {entries.length === 0
              ? 'No applications logged yet. Add your first exam form or job application above — everything stays saved locally in your browser.'
              : 'No applications match the selected status filter.'}
          </p>
        ) : (
          <div className="space-y-2.5">
            {visible.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-slate-900 p-4"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-[#101B3D] dark:text-white">{item.role}</p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400">
                    {item.org} · {item.country} · {item.sector}
                    {item.deadline ? ` · Date: ${item.deadline}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) => updateStatus(item.id, e.target.value as JobEntry['status'])}
                    className="rounded-lg border border-[#DCE4F2] dark:border-slate-700 bg-[#F4F7FF] dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-[#172554] dark:text-slate-200"
                  >
                    {['Saved', 'Applied', 'Assessment', 'Interview', 'Offer', 'Closed'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setEntries((p) => p.filter((x) => x.id !== item.id))}
                    aria-label="Delete application"
                    className="p-1.5 text-slate-400 hover:text-[#DC2626] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </ResultPanel>
    </div>
  );
}

/* 18. Resume Score Checklist */
const RESUME_CRITERIA = [
  { id: 'c1', group: 'Contact & Formatting', points: 10, label: 'Professional email, phone/country code, and LinkedIn/portfolio link (no irrelevant personal details if applying in US/UK/CA).' },
  { id: 'c2', group: 'Contact & Formatting', points: 10, label: 'Single-column readable layout with standard headings (Experience, Education, Skills) and clear typography.' },
  { id: 'c3', group: 'Summary & Role Alignment', points: 15, label: 'Concise 2–3 line professional summary tailored to the target job or public-service competency framework.' },
  { id: 'c4', group: 'Summary & Role Alignment', points: 10, label: 'Role-relevant skills and keywords drawn directly from the official job description.' },
  { id: 'c5', group: 'Quantified Impact', points: 20, label: 'Experience bullets start with action verbs and include measurable outcomes (numbers, timeframes, scale).' },
  { id: 'c6', group: 'Quantified Impact', points: 10, label: 'Reverse-chronological work dates verified with exact months and years.' },
  { id: 'c7', group: 'Education & Credentials', points: 15, label: 'Degrees, certifications, and licensing numbers listed accurately with awarding body and year.' },
  { id: 'c8', group: 'Proofreading & Export', points: 10, label: 'Zero spelling/grammar typos and exported in clean selectable PDF (or DOCX if portal specifies).' },
];

export function ResumeScoreChecklist() {
  const [checked, setChecked] = useState<string[]>(['c1', 'c2', 'c7']);

  const toggle = (id: string) => {
    setChecked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  const score = RESUME_CRITERIA.filter((c) => checked.includes(c.id)).reduce((s, c) => s + c.points, 0);
  const missing = RESUME_CRITERIA.filter((c) => !checked.includes(c.id));

  return (
    <div>
      <p className="mb-4 text-xs text-[#64748B] dark:text-slate-400">
        Transparency notice: This checklist evaluates resume completeness against common international hiring practices. It does not guarantee ATS selection or interview invitations.
      </p>

      <div className="space-y-2.5">
        {RESUME_CRITERIA.map((item) => {
          const active = checked.includes(item.id);
          return (
            <label
              key={item.id}
              className="flex items-start gap-3 rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 cursor-pointer hover:border-[#243B75] dark:hover:border-cyan-500 transition-colors"
            >
              <input
                type="checkbox"
                checked={active}
                onChange={() => toggle(item.id)}
                className="mt-1 h-4 w-4 accent-[#243B75] dark:accent-[#06B6D4]"
              />
              <div className="flex-1">
                <p className="text-xs font-semibold text-[#243B75] dark:text-cyan-300">
                  {item.group} · {item.points} pts
                </p>
                <p className="text-sm text-[#172554] dark:text-slate-200 mt-0.5">{item.label}</p>
              </div>
            </label>
          );
        })}
      </div>

      <ToolActions onReset={() => setChecked([])} />

      <ResultPanel
        title="Resume Checklist Completeness"
        copyText={`Resume Checklist Score: ${score}/100. Remaining improvements: ${missing.map((m) => m.label).join(' | ') || 'All checklist items verified.'}`}
      >
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold text-[#101B3D] dark:text-white font-mono-num">{score} / 100</span>
          <span className="text-sm font-medium text-[#64748B] dark:text-slate-400">
            ({checked.length} of {RESUME_CRITERIA.length} checklist criteria verified)
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden my-3">
          <div className="h-full bg-[#16A34A] transition-all duration-200" style={{ width: `${score}%` }} />
        </div>
        {missing.length > 0 ? (
          <div className="mt-3">
            <p className="text-xs font-semibold text-[#172554] dark:text-slate-200 mb-1.5">Recommended Improvements:</p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-[#64748B] dark:text-slate-400">
              {missing.map((m) => (
                <li key={m.id}>{m.label}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-xs font-semibold text-[#16A34A]">All 8 resume checklist criteria verified.</p>
        )}
      </ResultPanel>
    </div>
  );
}
