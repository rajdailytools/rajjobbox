import { getCountryBySlug } from '../../data';
import {
  DailyStudyPlanner,
  ExamAgeLimitCalculator,
  ExamCountdownCalculator,
  ExamEligibilityChecker,
  StudyTimeCalculator,
  StudyTimetableGenerator,
} from './ExamPlanningTools';
import {
  CgpaToPercentageConverter,
  ExamPercentageCalculator,
  GradeCalculator,
  MarksCalculator,
  NegativeMarkingCalculator,
  PercentageToCgpaConverter,
} from './MarksPrepTools';
import {
  HourlyToMonthlySalaryConverter,
  JobApplicationTracker,
  NoticePeriodCalculator,
  ResumeScoreChecklist,
  SalaryCalculator,
  WorkExperienceCalculator,
} from './JobCareerTools';

export function ToolRenderer({ slug, countrySlug }: { slug: string; countrySlug?: string }) {
  const country = countrySlug ? getCountryBySlug(countrySlug) : undefined;
  const defaultCurrency = country?.currencyCode || 'USD';
  const defaultGradeScale = country?.defaultGradeScale || 'us';
  const defaultCgpaFormula = country?.defaultCgpaFormula || 'cbse95';
  const defaultPctFormula =
    defaultCgpaFormula === 'scale4'
      ? 'scale4'
      : defaultCgpaFormula === 'scale5'
      ? 'scale5'
      : defaultCgpaFormula === 'direct10'
      ? 'div10'
      : 'div95';

  switch (slug) {
    case 'exam-age-limit-calculator':
      return <ExamAgeLimitCalculator />;
    case 'exam-eligibility-checker':
      return <ExamEligibilityChecker />;
    case 'exam-countdown-calculator':
      return <ExamCountdownCalculator />;
    case 'study-time-calculator':
      return <StudyTimeCalculator />;
    case 'study-timetable-generator':
      return <StudyTimetableGenerator />;
    case 'daily-study-planner':
      return <DailyStudyPlanner />;
    case 'exam-percentage-calculator':
      return <ExamPercentageCalculator />;
    case 'marks-calculator':
      return <MarksCalculator />;
    case 'grade-calculator':
      return <GradeCalculator defaultScale={defaultGradeScale} />;
    case 'cgpa-to-percentage-converter':
      return <CgpaToPercentageConverter defaultFormula={defaultCgpaFormula} />;
    case 'percentage-to-cgpa-converter':
      return <PercentageToCgpaConverter defaultFormula={defaultPctFormula} />;
    case 'negative-marking-calculator':
      return <NegativeMarkingCalculator />;
    case 'salary-calculator':
      return <SalaryCalculator defaultCurrency={defaultCurrency} />;
    case 'hourly-to-monthly-salary-converter':
      return <HourlyToMonthlySalaryConverter defaultCurrency={defaultCurrency} />;
    case 'work-experience-calculator':
      return <WorkExperienceCalculator />;
    case 'notice-period-calculator':
      return <NoticePeriodCalculator />;
    case 'job-application-tracker':
      return <JobApplicationTracker defaultCountryName={country?.name || 'India'} />;
    case 'resume-score-checklist':
      return <ResumeScoreChecklist />;
    default:
      return null;
  }
}
