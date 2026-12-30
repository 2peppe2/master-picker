"use client";

import { useStartingYear } from "@/features/dashboard/state/preferences/hooks/useStartingYear";
import { compatibleTargetCountAtom } from "@/features/dashboard/state/drag/atoms";
import {
  isSemesterExpandedAtom,
  toggleSemesterAtom,
} from "@/features/dashboard/state/semester-ui/atoms";
import {
  semesterAtom,
  WILDCARD_BLOCK_START,
} from "@/features/dashboard/state/schedule/atoms";
import { cn } from "@/lib/utils";
import { relativeSemesterToYearAndSemester } from "@/lib/semesterYearTranslations";
import { useAtomValue, useSetAtom } from "jotai";
import type { FC } from "react";
import { useMemo } from "react";
import SemesterHeaderActions from "./SemesterHeaderActions";
import SemesterHeaderTitle from "./SemesterHeaderTitle";

interface SemesterHeaderProps {
  semester: number;
}

const SemesterHeader: FC<SemesterHeaderProps> = ({ semester }) => {
  const toggleSemester = useSetAtom(toggleSemesterAtom);
  const startingYear = useStartingYear();
  const periods = useAtomValue(semesterAtom(semester));
  const targetSemester = semester + 1;
  const isExpanded = useAtomValue(isSemesterExpandedAtom(targetSemester));
  const compatibleTargetCount = useAtomValue(
    compatibleTargetCountAtom(semester),
  );
  const credits = useMemo(() => {
    const courses = new Set(periods.flat().filter((course) => course !== null));
    return [...courses].reduce((total, course) => total + course.credits, 0);
  }, [periods]);
  const hasWildcardWarning = useMemo(
    () =>
      periods.some((period) =>
        period.some((course, index) => {
          if (index < WILDCARD_BLOCK_START || course === null) return false;
          return course.CourseOccasion.some((occasion) =>
            occasion.periods.some(({ blocks }) => blocks.length > 0),
          );
        }),
      ),
    [periods],
  );
  const { year: semesterYear, semester: term } =
    relativeSemesterToYearAndSemester(startingYear, semester);
  const handleToggle = () => toggleSemester(targetSemester);

  return (
    <div
      className={cn(
        "group/header flex items-start justify-between gap-2",
        "sm:items-center",
      )}
    >
      <SemesterHeaderTitle
        targetSemester={targetSemester}
        term={term}
        semesterYear={semesterYear}
        credits={credits}
        hasWildcardWarning={hasWildcardWarning}
        compatibleTargetCount={compatibleTargetCount}
        onToggle={handleToggle}
      />
      <SemesterHeaderActions
        semester={semester}
        term={term}
        semesterYear={semesterYear}
        periods={periods}
        isExpanded={isExpanded}
        onToggle={handleToggle}
      />
    </div>
  );
};

export default SemesterHeader;
