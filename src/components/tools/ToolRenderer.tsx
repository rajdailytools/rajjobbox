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

export function ToolRenderer({ slug }: { slug: string }) {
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
      return <GradeCalculator />;
    case 'cgpa-to-percentage-converter':
      return <CgpaToPercentageConverter />;
    case 'percentage-to-cgpa-converter':
      return <PercentageToCgpaConverter />;
    case 'negative-marking-calculator':
      return <NegativeMarkingCalculator />;
    case 'salary-calculator':
      return <SalaryCalculator />;
    case 'hourly-to-monthly-salary-converter':
      return <HourlyToMonthlySalaryConverter />;
    case 'work-experience-calculator':
      return <WorkExperienceCalculator />;
    case 'notice-period-calculator':
      return <NoticePeriodCalculator />;
    case 'job-application-tracker':
      return <JobApplicationTracker />;
    case 'resume-score-checklist':
      return <ResumeScoreChecklist />;
    default:
      return null;
  }
}
