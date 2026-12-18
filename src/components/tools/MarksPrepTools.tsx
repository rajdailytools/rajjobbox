import React, { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  ErrorBanner,
  ResultPanel,
  ToolActions,
  inputClass,
  labelClass,
} from './ToolPrimitives';

/* 7. Exam Percentage Calculator */
export function ExamPercentageCalculator() {
  const [mode, setMode] = useState<'single' | 'multi'>('single');
  const [obtained, setObtained] = useState('435');
  const [maximum, setMaximum] = useState('500');
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Paper 1', obtained: '86', max: '100' },
    { id: 2, name: 'Paper 2', obtained: '79', max: '100' },
    { id: 3, name: 'Paper 3', obtained: '91', max: '100' },
  ]);
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<{ obt: number; tot: number; pct: number } | null>(null);

  const calculate = () => {
    setError(null);
    if (mode === 'single') {
      const o = Number(obtained);
      const m = Number(maximum);
      if (m <= 0 || o < 0 || o > m) {
        setError('Marks obtained must be between 0 and total maximum marks.');
        return;
      }
      setRes({ obt: o, tot: m, pct: (o / m) * 100 });
    } else {
      let sumO = 0;
      let sumM = 0;
      for (const s of subjects) {
        const o = Number(s.obtained);
        const m = Number(s.max);
        if (m <= 0 || o < 0 || o > m) {
          setError(`Check marks for ${s.name || 'each subject'}: obtained cannot exceed max marks.`);
          return;
        }
        sumO += o;
        sumM += m;
      }
      setRes({ obt: sumO, tot: sumM, pct: (sumO / sumM) * 100 });
    }
  };

  const reset = () => {
    setObtained('435');
    setMaximum('500');
    setSubjects([
      { id: 1, name: 'Paper 1', obtained: '86', max: '100' },
      { id: 2, name: 'Paper 2', obtained: '79', max: '100' },
      { id: 3, name: 'Paper 3', obtained: '91', max: '100' },
    ]);
    setError(null);
    setRes(null);
  };

  return (
    <div>
      <div className="inline-flex rounded-lg bg-[#F4F7FF] dark:bg-slate-800 p-1 mb-4 border border-[#DCE4F2] dark:border-slate-700">
        <button
          type="button"
          onClick={() => { setMode('single'); setRes(null); setError(null); }}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${mode === 'single' ? 'bg-white dark:bg-[#101B3D] text-[#101B3D] dark:text-white shadow-sm' : 'text-[#64748B] dark:text-slate-400'}`}
        >
          Single Total
        </button>
        <button
          type="button"
          onClick={() => { setMode('multi'); setRes(null); setError(null); }}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${mode === 'multi' ? 'bg-white dark:bg-[#101B3D] text-[#101B3D] dark:text-white shadow-sm' : 'text-[#64748B] dark:text-slate-400'}`}
        >
          Multi-Subject Sheet
        </button>
      </div>

      {mode === 'single' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Marks Obtained</label>
            <input type="number" min="0" value={obtained} onChange={(e) => setObtained(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Total Maximum Marks</label>
            <input type="number" min="1" value={maximum} onChange={(e) => setMaximum(e.target.value)} className={inputClass} />
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-[#172554] dark:text-slate-200">Subject Marks</span>
            <button
              type="button"
              onClick={() => setSubjects((p) => [...p, { id: Date.now(), name: `Paper ${p.length + 1}`, obtained: '0', max: '100' }])}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#243B75] dark:text-cyan-300 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Subject
            </button>
          </div>
          {subjects.map((sub) => (
            <div key={sub.id} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                value={sub.name}
                onChange={(e) => setSubjects((p) => p.map((x) => (x.id === sub.id ? { ...x, name: e.target.value } : x)))}
                className={`${inputClass} col-span-5`}
                placeholder="Subject"
              />
              <input
                type="number"
                min="0"
                value={sub.obtained}
                onChange={(e) => setSubjects((p) => p.map((x) => (x.id === sub.id ? { ...x, obtained: e.target.value } : x)))}
                className={`${inputClass} col-span-3`}
                placeholder="Obtained"
              />
              <input
                type="number"
                min="1"
                value={sub.max}
                onChange={(e) => setSubjects((p) => p.map((x) => (x.id === sub.id ? { ...x, max: e.target.value } : x)))}
                className={`${inputClass} col-span-3`}
                placeholder="Max"
              />
              <button
                type="button"
                onClick={() => subjects.length > 1 && setSubjects((p) => p.filter((x) => x.id !== sub.id))}
                className="col-span-1 flex justify-center text-slate-400 hover:text-[#DC2626] cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Calculate Percentage" />
      <ErrorBanner message={error} />

      {res && (
        <ResultPanel
          title="Percentage Calculation"
          copyText={`Marks: ${res.obt} / ${res.tot} = ${res.pct.toFixed(2)}%`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Overall Percentage</p>
              <p className="mt-1 text-2xl font-bold text-[#101B3D] dark:text-white font-mono-num">{res.pct.toFixed(2)}%</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Total Marks Scored</p>
              <p className="mt-1 text-2xl font-bold text-[#243B75] dark:text-cyan-300 font-mono-num">{res.obt} / {res.tot}</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Common Classification</p>
              <p className="mt-1 text-lg font-bold text-[#16A34A]">
                {res.pct >= 75 ? 'Distinction (75%+)' : res.pct >= 60 ? 'First Division (60%+)' : res.pct >= 45 ? 'Second Division' : 'Pass / Below 45%'}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#64748B] dark:text-slate-400 font-mono-num">
            Formula: ({res.obt} ÷ {res.tot}) × 100 = {res.pct.toFixed(2)}%
          </p>
        </ResultPanel>
      )}
    </div>
  );
}

/* 8. Marks Calculator */
export function MarksCalculator() {
  const [stages, setStages] = useState([
    { id: 1, label: 'Written Exam', scored: '142', max: '200', weight: '80' },
    { id: 2, label: 'Interview / Practical', scored: '40', max: '50', weight: '20' },
  ]);
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<{ composite: number; totalWeight: number; rawScored: number; rawMax: number } | null>(null);

  const calculate = () => {
    setError(null);
    let composite = 0;
    let totalWeight = 0;
    let rawScored = 0;
    let rawMax = 0;

    for (const st of stages) {
      const s = Number(st.scored);
      const m = Number(st.max);
      const w = Number(st.weight);
      if (m <= 0 || s < 0 || s > m || w < 0) {
        setError(`Invalid values in ${st.label}.`);
        return;
      }
      composite += (s / m) * w;
      totalWeight += w;
      rawScored += s;
      rawMax += m;
    }

    if (Math.abs(totalWeight - 100) > 0.01) {
      setError(`Stage weights currently sum to ${totalWeight}%. Adjust weights to equal 100%.`);
      return;
    }
    setRes({ composite, totalWeight, rawScored, rawMax });
  };

  const reset = () => {
    setStages([
      { id: 1, label: 'Written Exam', scored: '142', max: '200', weight: '80' },
      { id: 2, label: 'Interview / Practical', scored: '40', max: '50', weight: '20' },
    ]);
    setError(null);
    setRes(null);
  };

  return (
    <div>
      <div className="space-y-2.5">
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold text-[#172554] dark:text-slate-200">Exam Stages & Weightage (%)</span>
          <button
            type="button"
            onClick={() => setStages((p) => [...p, { id: Date.now(), label: `Stage ${p.length + 1}`, scored: '0', max: '100', weight: '0' }])}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#243B75] dark:text-cyan-300 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Stage
          </button>
        </div>
        {stages.map((st) => (
          <div key={st.id} className="grid grid-cols-12 gap-2 items-center">
            <input
              type="text"
              value={st.label}
              onChange={(e) => setStages((p) => p.map((x) => (x.id === st.id ? { ...x, label: e.target.value } : x)))}
              className={`${inputClass} col-span-12 sm:col-span-5`}
              placeholder="Stage"
            />
            <input
              type="number"
              min="0"
              value={st.scored}
              onChange={(e) => setStages((p) => p.map((x) => (x.id === st.id ? { ...x, scored: e.target.value } : x)))}
              className={`${inputClass} col-span-4 sm:col-span-2`}
              placeholder="Scored"
            />
            <input
              type="number"
              min="1"
              value={st.max}
              onChange={(e) => setStages((p) => p.map((x) => (x.id === st.id ? { ...x, max: e.target.value } : x)))}
              className={`${inputClass} col-span-4 sm:col-span-2`}
              placeholder="Max"
            />
            <input
              type="number"
              min="0"
              value={st.weight}
              onChange={(e) => setStages((p) => p.map((x) => (x.id === st.id ? { ...x, weight: e.target.value } : x)))}
              className={`${inputClass} col-span-3 sm:col-span-2`}
              placeholder="Weight %"
            />
            <button
              type="button"
              onClick={() => stages.length > 1 && setStages((p) => p.filter((x) => x.id !== st.id))}
              className="col-span-1 flex justify-center text-slate-400 hover:text-[#DC2626] cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Compute Composite Marks" />
      <ErrorBanner message={error} />

      {res && (
        <ResultPanel
          title="Weighted & Raw Marks Summary"
          copyText={`Weighted Composite Score: ${res.composite.toFixed(2)} / 100 (Raw: ${res.rawScored} / ${res.rawMax})`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Weighted Composite Score</p>
              <p className="mt-1 text-2xl font-bold text-[#101B3D] dark:text-white font-mono-num">{res.composite.toFixed(2)} / 100</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Raw Total Across Stages</p>
              <p className="mt-1 text-2xl font-bold text-[#243B75] dark:text-cyan-300 font-mono-num">{res.rawScored} / {res.rawMax}</p>
            </div>
          </div>
        </ResultPanel>
      )}
    </div>
  );
}

/* 9. Grade Calculator */
export function GradeCalculator({
  defaultScale = 'us',
}: {
  defaultScale?: 'us' | 'uk' | 'in';
}) {
  const [scale, setScale] = useState<'us' | 'uk' | 'in'>(defaultScale);
  const [currentScore, setCurrentScore] = useState('84');
  const [finalWeight, setFinalWeight] = useState('30');
  const [targetScore, setTargetScore] = useState('90');
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<{ gradeLabel: string; neededFinal: number } | null>(null);

  useEffect(() => {
    setScale(defaultScale);
    setRes(null);
  }, [defaultScale]);

  const mapGrade = (pct: number, s: 'us' | 'uk' | 'in') => {
    if (s === 'us') {
      if (pct >= 93) return 'A (4.0)';
      if (pct >= 90) return 'A- (3.7)';
      if (pct >= 87) return 'B+ (3.3)';
      if (pct >= 83) return 'B (3.0)';
      if (pct >= 80) return 'B- (2.7)';
      if (pct >= 70) return 'C (2.0)';
      if (pct >= 60) return 'D (1.0)';
      return 'F (0.0)';
    }
    if (s === 'uk') {
      if (pct >= 70) return 'First-Class Honours (1st)';
      if (pct >= 60) return 'Upper Second-Class (2:1)';
      if (pct >= 50) return 'Lower Second-Class (2:2)';
      if (pct >= 40) return 'Third-Class Honours (3rd)';
      return 'Below Pass';
    }
    if (pct >= 90) return 'O / A+ (10 Grade Points)';
    if (pct >= 80) return 'A (9 Grade Points)';
    if (pct >= 70) return 'B+ (8 Grade Points)';
    if (pct >= 60) return 'B (7 Grade Points)';
    if (pct >= 50) return 'C (6 Grade Points)';
    return 'Below 50%';
  };

  const calculate = () => {
    setError(null);
    const cur = Number(currentScore);
    const fw = Number(finalWeight);
    const tgt = Number(targetScore);
    if (cur < 0 || cur > 100 || tgt < 0 || tgt > 100 || fw <= 0 || fw >= 100) {
      setError('Scores must be 0–100 and Final Exam Weight must be between 1% and 99%.');
      return;
    }
    const cw = 100 - fw;
    const neededFinal = (tgt - cur * (cw / 100)) / (fw / 100);
    setRes({ gradeLabel: mapGrade(cur, scale), neededFinal });
  };

  const reset = () => {
    setScale(defaultScale);
    setCurrentScore('84');
    setFinalWeight('30');
    setTargetScore('90');
    setError(null);
    setRes(null);
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className={labelClass}>Grading Standard</label>
          <select value={scale} onChange={(e) => setScale(e.target.value as 'us' | 'uk' | 'in')} className={inputClass}>
            <option value="us">US Letter Grade (A–F)</option>
            <option value="uk">UK Honours Classification</option>
            <option value="in">10-Point University Scale</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Current Coursework Score (%)</label>
          <input type="number" min="0" max="100" value={currentScore} onChange={(e) => setCurrentScore(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Remaining Final Exam Weight (%)</label>
          <input type="number" min="1" max="99" value={finalWeight} onChange={(e) => setFinalWeight(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Target Overall Score (%)</label>
          <input type="number" min="0" max="100" value={targetScore} onChange={(e) => setTargetScore(e.target.value)} className={inputClass} />
        </div>
      </div>

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Calculate Grade & Target" />
      <ErrorBanner message={error} />

      {res && (
        <ResultPanel
          title="Grade & Final Exam Requirement"
          copyText={`Current Standing: ${res.gradeLabel}. Required score on final (${finalWeight}% weight) to reach ${targetScore}%: ${res.neededFinal.toFixed(1)}%.`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Current Standing</p>
              <p className="mt-1 text-xl font-bold text-[#101B3D] dark:text-white">{res.gradeLabel}</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Required Score on Final Exam</p>
              <p className={`mt-1 text-2xl font-bold font-mono-num ${res.neededFinal > 100 ? 'text-[#DC2626]' : 'text-[#16A34A]'}`}>
                {res.neededFinal.toFixed(2)}%
              </p>
              {res.neededFinal > 100 && (
                <p className="mt-1 text-xs text-[#DC2626]">Exceeds 100% without extra credit.</p>
              )}
            </div>
          </div>
        </ResultPanel>
      )}
    </div>
  );
}

/* 10. CGPA to Percentage Converter */
export function CgpaToPercentageConverter({
  defaultFormula = 'cbse95',
}: {
  defaultFormula?: 'cbse95' | 'direct10' | 'vtu075' | 'scale4' | 'scale5';
}) {
  const initialSample = (f: typeof defaultFormula) =>
    f === 'scale4' ? '3.6' : f === 'scale5' ? '4.2' : '8.4';
  const [cgpa, setCgpa] = useState(() => initialSample(defaultFormula));
  const [formula, setFormula] = useState<'cbse95' | 'direct10' | 'vtu075' | 'scale4' | 'scale5' | 'custom'>(defaultFormula);
  const [customMult, setCustomMult] = useState('9.5');
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<{ pct: number; note: string } | null>(null);

  useEffect(() => {
    setFormula(defaultFormula);
    setCgpa(initialSample(defaultFormula));
    setRes(null);
    setError(null);
  }, [defaultFormula]);

  const calculate = () => {
    setError(null);
    const val = Number(cgpa);
    const maxScale = formula === 'scale4' ? 4 : formula === 'scale5' ? 5 : 10;
    if (val <= 0 || val > maxScale) {
      setError(`Enter a valid CGPA between 0.1 and ${maxScale.toFixed(1)} for the selected scale.`);
      return;
    }

    let pct = 0;
    let note = '';
    if (formula === 'cbse95') {
      pct = val * 9.5;
      note = `CGPA (${val}) × 9.5 = ${pct.toFixed(2)}% (CBSE 10-point standard)`;
    } else if (formula === 'direct10') {
      pct = val * 10;
      note = `CGPA (${val}) × 10 = ${pct.toFixed(2)}%`;
    } else if (formula === 'vtu075') {
      pct = (val - 0.75) * 10;
      note = `(${val} − 0.75) × 10 = ${pct.toFixed(2)}%`;
    } else if (formula === 'scale4') {
      pct = (val / 4) * 100;
      note = `(${val} ÷ 4.0) × 100 = ${pct.toFixed(2)}%`;
    } else if (formula === 'scale5') {
      pct = (val / 5) * 100;
      note = `(${val} ÷ 5.0) × 100 = ${pct.toFixed(2)}%`;
    } else {
      const m = Number(customMult);
      if (m <= 0) {
        setError('Custom multiplier must be greater than 0.');
        return;
      }
      pct = val * m;
      note = `CGPA (${val}) × ${m} = ${pct.toFixed(2)}%`;
    }

    setRes({ pct: Math.min(100, Math.max(0, pct)), note });
  };

  const reset = () => {
    setCgpa(initialSample(defaultFormula));
    setFormula(defaultFormula);
    setCustomMult('9.5');
    setError(null);
    setRes(null);
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Your CGPA</label>
          <input type="number" step="0.01" min="0" value={cgpa} onChange={(e) => setCgpa(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Conversion Formula / Scale</label>
          <select value={formula} onChange={(e) => setFormula(e.target.value as typeof formula)} className={inputClass}>
            <option value="cbse95">10-Point: CGPA × 9.5 (CBSE Standard)</option>
            <option value="direct10">10-Point: CGPA × 10</option>
            <option value="vtu075">10-Point: (CGPA − 0.75) × 10</option>
            <option value="scale4">4.0 Scale: (CGPA ÷ 4) × 100</option>
            <option value="scale5">5.0 Scale: (CGPA ÷ 5) × 100</option>
            <option value="custom">Custom Multiplier</option>
          </select>
        </div>
        {formula === 'custom' && (
          <div>
            <label className={labelClass}>Custom Multiplier</label>
            <input type="number" step="0.1" value={customMult} onChange={(e) => setCustomMult(e.target.value)} className={inputClass} />
          </div>
        )}
      </div>

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Convert to Percentage" />
      <ErrorBanner message={error} />

      {res && (
        <ResultPanel title="Equivalent Percentage" copyText={`CGPA ${cgpa} = ${res.pct.toFixed(2)}% (${res.note})`}>
          <p className="text-3xl font-bold text-[#101B3D] dark:text-white font-mono-num">{res.pct.toFixed(2)}%</p>
          <p className="mt-2 text-xs text-[#64748B] dark:text-slate-400 font-mono-num">{res.note}</p>
          <p className="mt-2 text-xs text-[#64748B] dark:text-slate-400">
            Note: Always verify and apply the official CGPA-to-percentage formula issued on your university transcript or exam notification.
          </p>
        </ResultPanel>
      )}
    </div>
  );
}

/* 11. Percentage to CGPA Converter */
export function PercentageToCgpaConverter({
  defaultFormula = 'div95',
}: {
  defaultFormula?: 'div95' | 'div10' | 'scale4' | 'scale5';
}) {
  const [percentage, setPercentage] = useState('79.8');
  const [formula, setFormula] = useState<'div95' | 'div10' | 'scale4' | 'scale5'>(defaultFormula);
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<{ cgpa: number; scale: string; note: string } | null>(null);

  useEffect(() => {
    setFormula(defaultFormula);
    setRes(null);
    setError(null);
  }, [defaultFormula]);

  const calculate = () => {
    setError(null);
    const p = Number(percentage);
    if (p < 0 || p > 100) {
      setError('Percentage must be between 0 and 100.');
      return;
    }

    let cgpa = 0;
    let scale = '10.0';
    let note = '';

    if (formula === 'div95') {
      cgpa = Math.min(10, p / 9.5);
      note = `${p}% ÷ 9.5 = ${cgpa.toFixed(2)} / 10.0`;
    } else if (formula === 'div10') {
      cgpa = p / 10;
      note = `${p}% ÷ 10 = ${cgpa.toFixed(2)} / 10.0`;
    } else if (formula === 'scale4') {
      cgpa = (p / 100) * 4;
      scale = '4.0';
      note = `(${p}% ÷ 100) × 4.0 = ${cgpa.toFixed(2)} / 4.0`;
    } else {
      cgpa = (p / 100) * 5;
      scale = '5.0';
      note = `(${p}% ÷ 100) × 5.0 = ${cgpa.toFixed(2)} / 5.0`;
    }

    setRes({ cgpa, scale, note });
  };

  const reset = () => {
    setPercentage('79.8');
    setFormula(defaultFormula);
    setError(null);
    setRes(null);
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Percentage (%)</label>
          <input type="number" step="0.01" min="0" max="100" value={percentage} onChange={(e) => setPercentage(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Target CGPA Scale</label>
          <select value={formula} onChange={(e) => setFormula(e.target.value as typeof formula)} className={inputClass}>
            <option value="div95">10.0 Scale (Percentage ÷ 9.5)</option>
            <option value="div10">10.0 Scale (Percentage ÷ 10)</option>
            <option value="scale4">4.0 Scale ((Percentage ÷ 100) × 4)</option>
            <option value="scale5">5.0 Scale ((Percentage ÷ 100) × 5)</option>
          </select>
        </div>
      </div>

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Convert to CGPA" />
      <ErrorBanner message={error} />

      {res && (
        <ResultPanel title="Equivalent CGPA" copyText={`${percentage}% = ${res.cgpa.toFixed(2)} / ${res.scale} CGPA`}>
          <p className="text-3xl font-bold text-[#101B3D] dark:text-white font-mono-num">
            {res.cgpa.toFixed(2)} <span className="text-base font-normal text-[#64748B] dark:text-slate-400">/ {res.scale}</span>
          </p>
          <p className="mt-2 text-xs text-[#64748B] dark:text-slate-400 font-mono-num">{res.note}</p>
        </ResultPanel>
      )}
    </div>
  );
}

/* 12. Negative Marking Calculator */
export function NegativeMarkingCalculator() {
  const [totalQuestions, setTotalQuestions] = useState('100');
  const [correct, setCorrect] = useState('72');
  const [wrong, setWrong] = useState('18');
  const [marksPerCorrect, setMarksPerCorrect] = useState('2');
  const [penaltyType, setPenaltyType] = useState<'0.25' | '0.3333' | '0.5' | 'custom'>('0.3333');
  const [customFraction, setCustomFraction] = useState('0.25');
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<{
    attempted: number;
    unattempted: number;
    positive: number;
    deduction: number;
    netScore: number;
    maxMarks: number;
    accuracy: number;
    pct: number;
  } | null>(null);

  const calculate = () => {
    setError(null);
    const tq = Number(totalQuestions);
    const c = Number(correct);
    const w = Number(wrong);
    const mpc = Number(marksPerCorrect);
    const pen = penaltyType === 'custom' ? Number(customFraction) : penaltyType === '0.3333' ? 1 / 3 : Number(penaltyType);

    if (tq <= 0 || c < 0 || w < 0 || c + w > tq || mpc <= 0 || pen < 0) {
      setError('Correct + Wrong answers cannot exceed Total Questions, and marks must be positive.');
      return;
    }

    const attempted = c + w;
    const unattempted = tq - attempted;
    const positive = c * mpc;
    const deduction = w * mpc * pen;
    const netScore = positive - deduction;
    const maxMarks = tq * mpc;
    const accuracy = attempted > 0 ? (c / attempted) * 100 : 0;
    const pct = (netScore / maxMarks) * 100;

    setRes({ attempted, unattempted, positive, deduction, netScore, maxMarks, accuracy, pct });
  };

  const reset = () => {
    setTotalQuestions('100');
    setCorrect('72');
    setWrong('18');
    setMarksPerCorrect('2');
    setPenaltyType('0.3333');
    setCustomFraction('0.25');
    setError(null);
    setRes(null);
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Total Questions</label>
          <input type="number" min="1" value={totalQuestions} onChange={(e) => setTotalQuestions(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Correct Answers</label>
          <input type="number" min="0" value={correct} onChange={(e) => setCorrect(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Wrong Answers</label>
          <input type="number" min="0" value={wrong} onChange={(e) => setWrong(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Marks per Correct Answer</label>
          <input type="number" min="0.5" step="0.5" value={marksPerCorrect} onChange={(e) => setMarksPerCorrect(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Negative Penalty Ratio</label>
          <select value={penaltyType} onChange={(e) => setPenaltyType(e.target.value as typeof penaltyType)} className={inputClass}>
            <option value="0.25">1/4th (0.25 of question marks)</option>
            <option value="0.3333">1/3rd (0.333 of question marks)</option>
            <option value="0.5">1/2 (0.50 of question marks)</option>
            <option value="custom">Custom Ratio</option>
          </select>
        </div>
        {penaltyType === 'custom' && (
          <div>
            <label className={labelClass}>Custom Ratio (e.g. 0.2)</label>
            <input type="number" min="0" step="0.01" value={customFraction} onChange={(e) => setCustomFraction(e.target.value)} className={inputClass} />
          </div>
        )}
      </div>

      <ToolActions onCalculate={calculate} onReset={reset} calculateLabel="Calculate Net Score" />
      <ErrorBanner message={error} />

      {res && (
        <ResultPanel
          title="Negative Marking Score Breakdown"
          copyText={`Net Score: ${res.netScore.toFixed(2)} / ${res.maxMarks} (${res.pct.toFixed(2)}%). Positive: +${res.positive.toFixed(2)}, Deducted: -${res.deduction.toFixed(2)}, Accuracy: ${res.accuracy.toFixed(1)}%.`}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Net Exam Score</p>
              <p className="mt-1 text-2xl font-bold text-[#101B3D] dark:text-white font-mono-num">
                {res.netScore.toFixed(2)} / {res.maxMarks}
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Positive Marks</p>
              <p className="mt-1 text-2xl font-bold text-[#16A34A] font-mono-num">+{res.positive.toFixed(2)}</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Negative Deduction</p>
              <p className="mt-1 text-2xl font-bold text-[#DC2626] font-mono-num">−{res.deduction.toFixed(2)}</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-[#DCE4F2] dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-slate-400">Accuracy Rate</p>
              <p className="mt-1 text-2xl font-bold text-[#243B75] dark:text-cyan-300 font-mono-num">{res.accuracy.toFixed(1)}%</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-[#64748B] dark:text-slate-400">
            Attempted: {res.attempted} of {totalQuestions} ({res.unattempted} unattempted) · Net Percentage: {res.pct.toFixed(2)}%
          </p>
        </ResultPanel>
      )}
    </div>
  );
}
