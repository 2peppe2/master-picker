import { range } from "lodash";

import type { YearAndSemester } from "@/lib/semesterYearTranslations";
import { getTimeEditSemesterRange } from "@/lib/timeEdit";

export type AcademicTerm = YearAndSemester["semester"];

// https://liu.se/en/organisation/liu/lith/terminstider-for-tekniska-hogskolan
const LAST_TEACHING_DAYS: Partial<Record<`${AcademicTerm}${number}`, string>> = {
  HT2026: "20261222",
  VT2027: "20270526",
  HT2027: "20271222",
  VT2028: "20280524",
};
const stockholmDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Stockholm",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export interface CurrentTermTargetArgs {
  startingYear: number;
  visibleSemesters: number[];
  today?: Date;
}

const getFocusCutoff = (term: YearAndSemester) => {
  const end =
    LAST_TEACHING_DAYS[`${term.semester}${term.year}`] ??
    getTimeEditSemesterRange(term).end;
  const year = Number(end.slice(0, 4));
  const month = Number(end.slice(4, 6));
  const day = Number(end.slice(6, 8));
  return Date.UTC(year, month - 1, day + 1);
};

export const getCurrentAcademicTerm = (today = new Date()): YearAndSemester => {
  const [year, month, day] = stockholmDate.format(today).split("-").map(Number);
  const calendarDay = Date.UTC(year, month - 1, day);
  const previousAutumn: YearAndSemester = { year: year - 1, semester: "HT" };
  const spring: YearAndSemester = { year, semester: "VT" };
  const autumn: YearAndSemester = { year, semester: "HT" };

  if (calendarDay < getFocusCutoff(previousAutumn)) return previousAutumn;
  if (calendarDay < getFocusCutoff(spring)) return spring;
  if (calendarDay < getFocusCutoff(autumn)) return autumn;
  return { year: year + 1, semester: "VT" };
};

export const getCurrentTermSemester = ({
  startingYear,
  visibleSemesters,
  today,
}: CurrentTermTargetArgs) => {
  const { year, semester } = getCurrentAcademicTerm(today);
  const relativeSemester =
    (year - startingYear) * 2 + (semester === "HT" ? 0 : -1);

  if (visibleSemesters.length === 0) return relativeSemester;

  return visibleSemesters.reduce((closest, semester) =>
    Math.abs(semester - relativeSemester) < Math.abs(closest - relativeSemester)
      ? semester
      : closest,
  );
};

export const getVisibleSemesters = (
  showBachelorYears: boolean,
  masterPeriod: { start: number; end: number },
) =>
  showBachelorYears
    ? range(0, 10)
    : range(masterPeriod.start - 1, masterPeriod.end);
