import React, { useEffect, useState } from 'react';
import { CheckCircle2, Plus, Trash2, XCircle, AlertTriangle } from 'lucide-react';
import {
  ErrorBanner,
  ResultPanel,
  ToolActions,
  inputClass,
  labelClass,
} from './ToolPrimitives';

function diffYMD(start: Date, end: Date) {
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
    days += prevMonth.getDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  const totalDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return { years, months, days, totalDays };
}

/* 1. Exam Age Limit Calculator */
export function ExamAgeLimitCalculator() {
  const [dob, setDob] = useState('2000-06-15');
  const [refDate, setRefDate] = useState('2027-01-01');
  const [minAge, setMinAge] = useState('18');
  const [maxAge, setMaxAge] = useState('30');
  const [relaxation, setRelaxation] = useState('0');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    years: number;
    months: number;
    days: number;
    totalDays: number;
    effectiveMax: number;
    minAgeVal: number;
    eligible: boolean;
    reason: string;
  } | null>(null);

  const calculate = () => {
    setError(null);
    if (!dob || !refDate) {
      setError('Please enter both your Date of Birth and the Official Cut-off Date.');
      return;
    }
    const d1 = new Date(`${dob}T00:00:00`);
    const d2 = new Date(`${refDate}T00:00:00`);
    if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime())) {
      setError('Invalid date provided.');
      return;
    }
    if (d1 > d2) {
      setError('Date of birth cannot be later than the official cut-off date.');
      return;
    }
    const minV = Number(minAge);
    const maxV = Number(maxAge);
    const relV = Number(relaxation);
    if (minV < 0 || maxV <= 0 || relV < 0 || minV > maxV) {
      setError('Please verify minimum age, maximum age, and relaxation values.');
      return;
    }
    const { years, months, days, totalDays } = diffYMD(d1, d2);
    const effectiveMax = maxV + relV;

    let eligible = true;
    let reason = 'Within the notified minimum and maximum age bounds.';
    if (years < minV) {
      eligible = false;
      reason = `Below the minimum age of ${minV} years on ${refDate}.`;
    } else if (years > effectiveMax || (years === effectiveMax && (months > 0 || days > 0))) {
      eligible = false;
      reason = `Exceeds the effective upper age limit of ${effectiveMax} years on ${refDate}.`;
    }

    setResult({
      years,
      months,
      days,
      totalDays,
      effectiveMax,
      minAgeVal: minV,
      eligible,
      reason,
    });
  };

  const reset = () => {
    setDob('2000-06-15');
    setRefDate('2027-01-01');
    setMinAge('18');
    setMaxAge('30');
    setRelaxation('0');
    setError(null);
    setResult(null);
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className={labelClass} htmlFor="age-dob">Date of Birth</label>
          <input id="age-dob" type="date" value={dob} onChange={(e) => setDob(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="age-ref">Official Cut-off / Reference Date</label>
          <input id="age-ref" type="date" value={refDate} onChange={(e) => setRefDate(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="age-min">Official Minimum Age (Years)</label>
          <input id="age-min" type="number" min="0" value={minAge} onChange={(e) => setMinAge(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="age-max">Official Base Maximum Age (Years)</label>
          <input id="age-max" type="number" min="1" value={maxAge} onChange={(e) => setMaxAge(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="age-relax">Applicable Relaxation (Years, Optional)</label>
          <input id="age-relax" type="number" min="0" value={relaxation} onChange={(e) => setRelaxation(e.target.value)} className={inputClass} />
        </div>
      </div>

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Check Age Eligibility" />
      <ErrorBanner message={error} />

      {result && (
        <ResultPanel
          title="Age Calculation Result"
          copyText={`Exact Age on ${refDate}: ${result.years}y ${result.months}m ${result.days}d (${result.totalDays} days). Status: ${result.eligible ? 'Eligible' : 'Not Eligible'} (${result.minAgeVal}–${result.effectiveMax} yrs).`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Exact Age on Cut-off Date</p>
              <p className="mt-1 text-xl font-bold text-[#101B3D] dark:text-white font-mono-num">
                {result.years}y {result.months}m {result.days}d
              </p>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400 font-mono-num">
                {result.totalDays.toLocaleString()} total days
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Notified Age Window</p>
              <p className="mt-1 text-xl font-bold text-[#243B75] dark:text-cyan-300 font-mono-num">
                {result.minAgeVal} – {result.effectiveMax} Years
              </p>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                Includes {relaxation || 0} yr relaxation
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Eligibility Status</p>
              <div className="mt-1 flex items-center gap-2">
                {result.eligible ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
                    <span className="text-lg font-bold text-[#16A34A]">Eligible</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-[#DC2626]" />
                    <span className="text-lg font-bold text-[#DC2626]">Outside Limit</span>
                  </>
                )}
              </div>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">{result.reason}</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-[#64748B] dark:text-slate-400">
            Step-by-step: Age is computed chronologically from {dob} to {refDate}. Effective Upper Limit = Base Max ({maxAge}) + Relaxation ({relaxation || 0}) = {result.effectiveMax} years.
          </p>
        </ResultPanel>
      )}
    </div>
  );
}

/* 2. Exam Eligibility Checker */
const EDU_LEVELS = [
  { rank: 1, label: 'Secondary / High School (10th)' },
  { rank: 2, label: 'Higher Secondary / Diploma (12th)' },
  { rank: 3, label: 'Bachelor Degree (Undergraduate)' },
  { rank: 4, label: 'Master / Postgraduate Degree' },
  { rank: 5, label: 'Doctoral / Professional License' },
];

export function ExamEligibilityChecker() {
  const [examName, setExamName] = useState('Target Examination');
  const [reqMinAge, setReqMinAge] = useState('21');
  const [reqMaxAge, setReqMaxAge] = useState('32');
  const [reqEduRank, setReqEduRank] = useState('3');
  const [reqMinScore, setReqMinScore] = useState('50');
  const [reqMaxAttempts, setReqMaxAttempts] = useState('6');
  const [reqCitizenship, setReqCitizenship] = useState('Required');

  const [userAge, setUserAge] = useState('24');
  const [userEduRank, setUserEduRank] = useState('3');
  const [userScore, setUserScore] = useState('68');
  const [userAttempts, setUserAttempts] = useState('1');
  const [userCitizenshipMet, setUserCitizenshipMet] = useState('yes');

  const [error, setError] = useState<string | null>(null);
  const [checks, setChecks] = useState<{ label: string; detail: string; pass: boolean }[] | null>(null);

  const calculate = () => {
    setError(null);
    const minA = Number(reqMinAge);
    const maxA = Number(reqMaxAge);
    const uA = Number(userAge);
    const rScore = Number(reqMinScore);
    const uScore = Number(userScore);
    const rAtt = Number(reqMaxAttempts);
    const uAtt = Number(userAttempts);

    if (minA < 0 || maxA < minA || uA <= 0) {
      setError('Please enter valid official age bounds and your current age.');
      return;
    }
    if (rScore < 0 || rScore > 100 || uScore < 0 || uScore > 100) {
      setError('Percentages must be between 0 and 100.');
      return;
    }
    if (rAtt < 0 || uAtt < 0) {
      setError('Attempt counts cannot be negative.');
      return;
    }

    const reqEduLabel = EDU_LEVELS.find((e) => String(e.rank) === reqEduRank)?.label || '';
    const userEduLabel = EDU_LEVELS.find((e) => String(e.rank) === userEduRank)?.label || '';

    const items = [
      {
        label: 'Age Requirement',
        detail: `Your age (${uA}) vs official range (${minA}–${maxA} years)`,
        pass: uA >= minA && uA <= maxA,
      },
      {
        label: 'Educational Qualification',
        detail: `Your level (${userEduLabel}) vs required (${reqEduLabel})`,
        pass: Number(userEduRank) >= Number(reqEduRank),
      },
      {
        label: 'Minimum Qualifying Percentage',
        detail: `Your score (${uScore}%) vs required (${rScore}%)`,
        pass: uScore >= rScore,
      },
      {
        label: 'Attempt Limit',
        detail:
          rAtt === 0
            ? 'No attempt cap specified (Unlimited)'
            : `Attempts used (${uAtt}) vs maximum allowed (${rAtt})`,
        pass: rAtt === 0 ? true : uAtt < rAtt,
      },
      {
        label: 'Nationality / Residency Rule',
        detail: `Official rule: ${reqCitizenship}`,
        pass: reqCitizenship === 'Not restricted' || userCitizenshipMet === 'yes',
      },
    ];
    setChecks(items);
  };

  const reset = () => {
    setExamName('Target Examination');
    setReqMinAge('21');
    setReqMaxAge('32');
    setReqEduRank('3');
    setReqMinScore('50');
    setReqMaxAttempts('6');
    setReqCitizenship('Required');
    setUserAge('24');
    setUserEduRank('3');
    setUserScore('68');
    setUserAttempts('1');
    setUserCitizenshipMet('yes');
    setError(null);
    setChecks(null);
  };

  const allPass = checks ? checks.every((c) => c.pass) : false;

  return (
    <div>
      <div className="mb-4">
        <label className={labelClass} htmlFor="el-exam-name">Examination / Recruitment Name</label>
        <input id="el-exam-name" type="text" value={examName} onChange={(e) => setExamName(e.target.value)} className={inputClass} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#DCE4F2] dark:border-slate-700 p-4 space-y-3 bg-white dark:bg-slate-900">
          <h4 className="text-sm font-bold text-[#101B3D] dark:text-white">1. Official Notification Requirements</h4>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Min Age (Yrs)</label>
              <input type="number" min="0" value={reqMinAge} onChange={(e) => setReqMinAge(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Max Age (Yrs)</label>
              <input type="number" min="1" value={reqMaxAge} onChange={(e) => setReqMaxAge(e.target.value)} className={inputClass} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Minimum Required Qualification</label>
            <select value={reqEduRank} onChange={(e) => setReqEduRank(e.target.value)} className={inputClass}>
              {EDU_LEVELS.map((ed) => (
                <option key={ed.rank} value={ed.rank}>{ed.label}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Min Qualifying %</label>
              <input type="number" min="0" max="100" value={reqMinScore} onChange={(e) => setReqMinScore(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Max Attempts (0 = Unlimited)</label>
              <input type="number" min="0" value={reqMaxAttempts} onChange={(e) => setReqMaxAttempts(e.target.value)} className={inputClass} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Citizenship / Residency Rule</label>
            <select value={reqCitizenship} onChange={(e) => setReqCitizenship(e.target.value)} className={inputClass}>
              <option value="Required">Specific Citizenship / Residency Required</option>
              <option value="Not restricted">Open / International Applicants Permitted</option>
            </select>
          </div>
        </div>

        <div className="rounded-xl border border-[#DCE4F2] dark:border-slate-700 p-4 space-y-3 bg-white dark:bg-slate-900">
          <h4 className="text-sm font-bold text-[#101B3D] dark:text-white">2. Your Candidate Profile</h4>
          <div>
            <label className={labelClass}>Your Age on Cut-off Date (Years)</label>
            <input type="number" min="1" value={userAge} onChange={(e) => setUserAge(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Your Highest Completed Qualification</label>
            <select value={userEduRank} onChange={(e) => setUserEduRank(e.target.value)} className={inputClass}>
              {EDU_LEVELS.map((ed) => (
                <option key={ed.rank} value={ed.rank}>{ed.label}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Your Score (%)</label>
              <input type="number" min="0" max="100" value={userScore} onChange={(e) => setUserScore(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Previous Attempts Used</label>
              <input type="number" min="0" value={userAttempts} onChange={(e) => setUserAttempts(e.target.value)} className={inputClass} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Do You Meet Citizenship / Residency Criteria?</label>
            <select value={userCitizenshipMet} onChange={(e) => setUserCitizenshipMet(e.target.value)} className={inputClass}>
              <option value="yes">Yes, I meet the official rule</option>
              <option value="no">No / Unsure</option>
            </select>
          </div>
        </div>
      </div>

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Check Eligibility" />
      <ErrorBanner message={error} />

      {checks && (
        <ResultPanel
          title={`Eligibility Summary — ${examName}`}
          copyText={`${examName}: ${allPass ? 'All entered criteria met' : 'One or more criteria not met'}. ${checks.map((c) => `${c.label}: ${c.pass ? 'PASS' : 'FAIL'}`).join('; ')}`}
        >
          <div className="mb-4 flex items-center gap-2.5">
            {allPass ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
                <span className="font-bold text-[#16A34A]">All Entered Official Criteria Met</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-5 h-5 text-[#DC2626]" />
                <span className="font-bold text-[#DC2626]">Action Needed: Criteria Mismatch Detected</span>
              </>
            )}
          </div>
          <div className="divide-y divide-[#DCE4F2] dark:divide-slate-700 rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-slate-900">
            {checks.map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                <div>
                  <p className="font-semibold text-[#101B3D] dark:text-white">{item.label}</p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400">{item.detail}</p>
                </div>
                <span className={`font-semibold whitespace-nowrap shrink-0 ${item.pass ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                  {item.pass ? 'Pass' : 'Does Not Meet'}
                </span>
              </div>
            ))}
          </div>
        </ResultPanel>
      )}
    </div>
  );
}

/* 3. Exam Countdown Calculator */
export function ExamCountdownCalculator() {
  const [title, setTitle] = useState('Upcoming Examination');
  const [targetDate, setTargetDate] = useState('2027-05-15');
  const [targetTime, setTargetTime] = useState('09:00');
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);

  const target = new Date(`${targetDate}T${targetTime || '09:00'}:00`);
  const valid = !Number.isNaN(target.getTime());
  const diffMs = valid ? target.getTime() - now.getTime() : 0;
  const isPast = diffMs <= 0;
  const totalHours = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60)));
  const totalDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const weeks = Math.floor(totalDays / 7);
  const remDays = totalDays % 7;
  const approxMonths = (totalDays / 30.44).toFixed(1);

  const handleValidate = () => {
    setError(null);
    if (!targetDate || !valid) {
      setError('Please pick a valid target exam date.');
      return;
    }
    if (isPast) {
      setError('Selected date and time is in the past. Choose an upcoming exam date.');
    }
  };

  const reset = () => {
    setTitle('Upcoming Examination');
    setTargetDate('2027-05-15');
    setTargetTime('09:00');
    setError(null);
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={labelClass} htmlFor="cd-title">Exam / Deadline Label</label>
          <input id="cd-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cd-date">Target Date</label>
          <input id="cd-date" type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cd-time">Start Time</label>
          <input id="cd-time" type="time" value={targetTime} onChange={(e) => setTargetTime(e.target.value)} className={inputClass} />
        </div>
      </div>

      <ToolActions onCalculate={handleValidate} onReset={reset} calculateLabel="Update Countdown" />
      <ErrorBanner message={error} />

      {valid && !isPast && (
        <ResultPanel
          title={`Countdown to ${title}`}
          copyText={`${title} (${targetDate}): ${totalDays} days (${weeks} weeks, ${remDays} days) / ${totalHours.toLocaleString()} hours remaining.`}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Days Remaining</p>
              <p className="mt-1 text-2xl font-bold text-[#101B3D] dark:text-white font-mono-num">{totalDays}</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Weeks + Days</p>
              <p className="mt-1 text-2xl font-bold text-[#243B75] dark:text-cyan-300 font-mono-num">{weeks}w {remDays}d</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Approx. Months</p>
              <p className="mt-1 text-2xl font-bold text-[#101B3D] dark:text-white font-mono-num">{approxMonths}</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Total Hours Left</p>
              <p className="mt-1 text-2xl font-bold text-[#101B3D] dark:text-white font-mono-num">{totalHours.toLocaleString()}</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-[#64748B] dark:text-slate-400">
            Milestone check: Halfway revision checkpoint falls in {Math.floor(totalDays / 2)} days. Final 2-week mock buffer begins in {Math.max(0, totalDays - 14)} days.
          </p>
        </ResultPanel>
      )}
    </div>
  );
}

/* 4. Study Time Calculator */
export function StudyTimeCalculator() {
  const [totalTopics, setTotalTopics] = useState('45');
  const [hoursPerTopic, setHoursPerTopic] = useState('3');
  const [revisionMultiplier, setRevisionMultiplier] = useState('1.3');
  const [daysLeft, setDaysLeft] = useState('60');
  const [restDaysPerWeek, setRestDaysPerWeek] = useState('1');
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<{
    baseHours: number;
    totalHours: number;
    activeDays: number;
    hoursPerDay: number;
    hoursPerWeek: number;
    paceLabel: string;
  } | null>(null);

  const calculate = () => {
    setError(null);
    const topics = Number(totalTopics);
    const hpt = Number(hoursPerTopic);
    const mult = Number(revisionMultiplier);
    const days = Number(daysLeft);
    const rest = Number(restDaysPerWeek);

    if (topics <= 0 || hpt <= 0 || days <= 0 || mult < 1 || rest < 0 || rest > 6) {
      setError('Enter positive values for topics, hours, and days, and rest days between 0 and 6.');
      return;
    }

    const baseHours = topics * hpt;
    const totalHours = baseHours * mult;
    const activeDays = Math.max(1, Math.round(days * ((7 - rest) / 7)));
    const hoursPerDay = totalHours / activeDays;
    const hoursPerWeek = hoursPerDay * (7 - rest);

    let paceLabel = 'Sustainable Pace';
    if (hoursPerDay > 8) paceLabel = 'Very Intensive — Consider Increasing Timeline or Prioritizing Core Topics';
    else if (hoursPerDay > 5) paceLabel = 'Focused Full-Time Preparation';
    else if (hoursPerDay <= 2) paceLabel = 'Comfortable Part-Time Pace';

    setRes({ baseHours, totalHours, activeDays, hoursPerDay, hoursPerWeek, paceLabel });
  };

  const reset = () => {
    setTotalTopics('45');
    setHoursPerTopic('3');
    setRevisionMultiplier('1.3');
    setDaysLeft('60');
    setRestDaysPerWeek('1');
    setError(null);
    setRes(null);
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Total Syllabus Topics / Chapters</label>
          <input type="number" min="1" value={totalTopics} onChange={(e) => setTotalTopics(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Average Hours per Topic</label>
          <input type="number" min="0.5" step="0.5" value={hoursPerTopic} onChange={(e) => setHoursPerTopic(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Revision & Mock Multiplier</label>
          <select value={revisionMultiplier} onChange={(e) => setRevisionMultiplier(e.target.value)} className={inputClass}>
            <option value="1">1.0x (First pass only)</option>
            <option value="1.3">1.3x (+30% Revision)</option>
            <option value="1.5">1.5x (+50% Revision & Mocks)</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Days Remaining Until Exam</label>
          <input type="number" min="1" value={daysLeft} onChange={(e) => setDaysLeft(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Rest Days per Week</label>
          <input type="number" min="0" max="6" value={restDaysPerWeek} onChange={(e) => setRestDaysPerWeek(e.target.value)} className={inputClass} />
        </div>
      </div>

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Calculate Study Load" />
      <ErrorBanner message={error} />

      {res && (
        <ResultPanel
          title="Study Load Analysis"
          copyText={`Total Study Required: ${res.totalHours.toFixed(1)} hrs across ${res.activeDays} active days = ${res.hoursPerDay.toFixed(2)} hrs/day (${res.hoursPerWeek.toFixed(1)} hrs/week).`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Required Daily Study</p>
              <p className="mt-1 text-2xl font-bold text-[#101B3D] dark:text-white font-mono-num">{res.hoursPerDay.toFixed(2)} hrs/day</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Total Syllabus + Revision</p>
              <p className="mt-1 text-2xl font-bold text-[#243B75] dark:text-cyan-300 font-mono-num">{res.totalHours.toFixed(1)} hrs</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Active Study Days</p>
              <p className="mt-1 text-2xl font-bold text-[#101B3D] dark:text-white font-mono-num">{res.activeDays} days</p>
            </div>
          </div>
          <p className="mt-4 text-sm font-medium text-[#172554] dark:text-slate-200">Assessment: {res.paceLabel}</p>
          <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
            Formula: ({totalTopics} topics × {hoursPerTopic} hrs × {revisionMultiplier} revision factor) ÷ {res.activeDays} active days = {res.hoursPerDay.toFixed(2)} hours per study day.
          </p>
        </ResultPanel>
      )}
    </div>
  );
}

/* 5. Study Timetable Generator */
interface SubjectInput {
  id: number;
  name: string;
  weight: number;
}

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function StudyTimetableGenerator() {
  const [subjects, setSubjects] = useState<SubjectInput[]>([
    { id: 1, name: 'Core Paper / General Studies', weight: 3 },
    { id: 2, name: 'Quantitative & Reasoning', weight: 2 },
    { id: 3, name: 'Language & Writing', weight: 1 },
  ]);
  const [dailyHours, setDailyHours] = useState('4');
  const [startHour, setStartHour] = useState('08:00');
  const [restDay, setRestDay] = useState('Sunday');
  const [error, setError] = useState<string | null>(null);
  const [schedule, setSchedule] = useState<{ day: string; slots: string }[] | null>(null);

  const addSubject = () => {
    setSubjects((prev) => [...prev, { id: Date.now(), name: `Subject ${prev.length + 1}`, weight: 1 }]);
  };

  const removeSubject = (id: number) => {
    if (subjects.length <= 1) return;
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  };

  const generate = () => {
    setError(null);
    const hrs = Number(dailyHours);
    if (hrs <= 0 || hrs > 16) {
      setError('Daily study hours must be between 0.5 and 16.');
      return;
    }
    const validSubjects = subjects.filter((s) => s.name.trim() && s.weight > 0);
    if (validSubjects.length === 0) {
      setError('Add at least one subject with a positive priority weight.');
      return;
    }

    const totalWeight = validSubjects.reduce((acc, s) => acc + s.weight, 0);
    const [sh, sm] = startHour.split(':').map(Number);
    const startMins = (Number.isFinite(sh) ? sh : 8) * 60 + (Number.isFinite(sm) ? sm : 0);

    const fmtTime = (mins: number) => {
      const m = mins % 1440;
      const hh = String(Math.floor(m / 60)).padStart(2, '0');
      const mm = String(m % 60).padStart(2, '0');
      return `${hh}:${mm}`;
    };

    const generated = DAYS_OF_WEEK.map((day, idx) => {
      if (day === restDay) {
        return { day, slots: 'Rest, light revision, and weekly review' };
      }
      // Rotate subject order by day for variety
      const rotated = [...validSubjects.slice(idx % validSubjects.length), ...validSubjects.slice(0, idx % validSubjects.length)];
      let cursor = startMins;
      const parts = rotated.map((sub) => {
        const subMins = Math.max(30, Math.round(((sub.weight / totalWeight) * hrs * 60) / 15) * 15);
        const startStr = fmtTime(cursor);
        const endStr = fmtTime(cursor + subMins);
        cursor += subMins + 15; // 15-min break
        return `${sub.name} (${startStr}–${endStr})`;
      });
      return { day, slots: parts.join(' · ') };
    });

    setSchedule(generated);
  };

  const reset = () => {
    setSubjects([
      { id: 1, name: 'Core Paper / General Studies', weight: 3 },
      { id: 2, name: 'Quantitative & Reasoning', weight: 2 },
      { id: 3, name: 'Language & Writing', weight: 1 },
    ]);
    setDailyHours('4');
    setStartHour('08:00');
    setRestDay('Sunday');
    setError(null);
    setSchedule(null);
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div>
          <label className={labelClass}>Daily Study Hours</label>
          <input type="number" min="1" max="16" step="0.5" value={dailyHours} onChange={(e) => setDailyHours(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Daily Start Time</label>
          <input type="time" value={startHour} onChange={(e) => setStartHour(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Weekly Rest / Review Day</label>
          <select value={restDay} onChange={(e) => setRestDay(e.target.value)} className={inputClass}>
            <option value="None">No Rest Day</option>
            {DAYS_OF_WEEK.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2.5 mb-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#172554] dark:text-slate-200">Subjects & Priority Weight</span>
          <button
            type="button"
            onClick={addSubject}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#243B75] dark:text-cyan-300 hover:underline cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Subject
          </button>
        </div>
        {subjects.map((sub) => (
          <div key={sub.id} className="grid grid-cols-12 gap-2 items-center">
            <input
              type="text"
              value={sub.name}
              onChange={(e) =>
                setSubjects((prev) => prev.map((s) => (s.id === sub.id ? { ...s, name: e.target.value } : s)))
              }
              placeholder="Subject name"
              className={`${inputClass} col-span-7 sm:col-span-8`}
            />
            <select
              value={sub.weight}
              onChange={(e) =>
                setSubjects((prev) => prev.map((s) => (s.id === sub.id ? { ...s, weight: Number(e.target.value) } : s)))
              }
              className={`${inputClass} col-span-4 sm:col-span-3`}
            >
              <option value={1}>Weight: 1 (Normal)</option>
              <option value={2}>Weight: 2 (High)</option>
              <option value={3}>Weight: 3 (Priority)</option>
            </select>
            <button
              type="button"
              onClick={() => removeSubject(sub.id)}
              aria-label="Remove subject"
              className="col-span-1 flex items-center justify-center p-2 text-slate-400 hover:text-[#DC2626] cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <ToolActions onCalculate={generate} onReset={reset} calculateLabel="Generate Timetable" />
      <ErrorBanner message={error} />

      {schedule && (
        <ResultPanel
          title="Weekly Study Timetable (with 15-min breaks)"
          copyText={schedule.map((row) => `${row.day}: ${row.slots}`).join('\n')}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#DCE4F2] dark:border-slate-700 text-xs text-[#64748B] dark:text-slate-400">
                  <th className="py-2 pr-4 font-semibold">Day</th>
                  <th className="py-2 font-semibold">Scheduled Blocks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE4F2] dark:divide-slate-700/70">
                {schedule.map((row) => (
                  <tr key={row.day}>
                    <td className="py-3 pr-4 font-semibold text-[#101B3D] dark:text-white whitespace-nowrap">{row.day}</td>
                    <td className="py-3 text-[#172554] dark:text-slate-200 font-mono-num text-xs sm:text-sm">{row.slots}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ResultPanel>
      )}
    </div>
  );
}

/* 6. Daily Study Planner (Persisted in localStorage) */
interface StudyTask {
  id: string;
  subject: string;
  topic: string;
  minutes: number;
  priority: 'High' | 'Medium' | 'Low';
  done: boolean;
}

const PLANNER_KEY = 'rajjobbox_daily_study_planner_v1';

const DEFAULT_TASKS: StudyTask[] = [
  { id: 't1', subject: 'Core Concepts', topic: 'Read chapter & annotate summary notes', minutes: 60, priority: 'High', done: false },
  { id: 't2', subject: 'Practice Set', topic: 'Timed 30-question accuracy drill', minutes: 45, priority: 'Medium', done: false },
];

export function DailyStudyPlanner() {
  const [tasks, setTasks] = useState<StudyTask[]>(() => {
    try {
      const saved = localStorage.getItem(PLANNER_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_TASKS;
    } catch {
      return DEFAULT_TASKS;
    }
  });
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [minutes, setMinutes] = useState('45');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('High');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(PLANNER_KEY, JSON.stringify(tasks));
    } catch {
      // ignore storage error
    }
  }, [tasks]);

  const addTask = () => {
    setError(null);
    if (!subject.trim() || !topic.trim()) {
      setError('Enter both a subject and a study topic.');
      return;
    }
    const mins = Number(minutes);
    if (mins <= 0) {
      setError('Target minutes must be positive.');
      return;
    }
    setTasks((prev) => [
      ...prev,
      { id: String(Date.now()), subject: subject.trim(), topic: topic.trim(), minutes: mins, priority, done: false },
    ]);
    setSubject('');
    setTopic('');
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const resetAll = () => {
    setTasks(DEFAULT_TASKS);
    setError(null);
  };

  const totalMinutes = tasks.reduce((s, t) => s + t.minutes, 0);
  const doneMinutes = tasks.filter((t) => t.done).reduce((s, t) => s + t.minutes, 0);
  const pct = totalMinutes > 0 ? Math.round((doneMinutes / totalMinutes) * 100) : 0;

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-3">
          <label className={labelClass}>Subject</label>
          <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Economics" className={inputClass} />
        </div>
        <div className="sm:col-span-5">
          <label className={labelClass}>Study Target / Task</label>
          <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Fiscal Policy Notes" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>Minutes</label>
          <input type="number" min="5" value={minutes} onChange={(e) => setMinutes(e.target.value)} className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value as StudyTask['priority'])} className={inputClass}>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      <ToolActions onCalculate={addTask} onReset={resetAll} calculateLabel="Add Study Task" />
      <ErrorBanner message={error} />

      <ResultPanel
        title={`Today's Study Plan (${doneMinutes} / ${totalMinutes} mins completed · ${pct}%)`}
        copyText={tasks.map((t) => `[${t.done ? 'x' : ' '}] ${t.subject}: ${t.topic} (${t.minutes}m, ${t.priority})`).join('\n')}
      >
        <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden mb-4">
          <div className="h-full bg-[#06B6D4] transition-all duration-200" style={{ width: `${pct}%` }} />
        </div>
        {tasks.length === 0 ? (
          <p className="text-sm text-[#64748B] dark:text-slate-400">No study tasks scheduled yet. Add a task above.</p>
        ) : (
          <div className="space-y-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#DCE4F2] dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3"
              >
                <label className="flex items-start gap-3 cursor-pointer flex-1 min-w-0">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                    className="mt-1 h-4 w-4 accent-[#243B75] dark:accent-[#06B6D4]"
                  />
                  <div className="min-w-0">
                    <p className={`text-sm font-semibold ${task.done ? 'line-through text-slate-400' : 'text-[#101B3D] dark:text-white'}`}>
                      {task.subject} — {task.topic}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-slate-400 font-mono-num">
                      {task.minutes} mins · {task.priority} Priority
                    </p>
                  </div>
                </label>
                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  aria-label="Delete study task"
                  className="p-1.5 text-slate-400 hover:text-[#DC2626] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </ResultPanel>
    </div>
  );
}
