"use client";

import { useCommonTranslate } from "@/common/components/translate/hooks/useCommonTranslate";
import { BookOpen, Building2, GraduationCap, UserRound } from "lucide-react";
import Translate from "@/common/components/translate/Translate";
import { LIU_DEPARTMENTS } from "@/lib/departmentShortName";
import { Separator } from "@/components/ui/separator";
import OverviewDetailRow from "./OverviewDetailRow";
import { Course } from "@/common/types";
import { FC } from "react";
import OverviewMainfieldRow from "./OverviewMainfieldRow";

interface OverviewDetailsSectionProps {
  course: Course;
}

const OverviewDetailsSection: FC<OverviewDetailsSectionProps> = ({
  course,
}) => {
  const translate = useCommonTranslate();
  const examiner = course.examiner.trim() === "" ? "N/A" : course.examiner;
  const department = LIU_DEPARTMENTS[course.department] ?? "N/A";
  const level = course.level.trim() === "" ? "N/A" : course.level;
  const mainFields = course.mainField.length > 0 ? course.mainField : [];

  return (
    <section>
      <p className="mb-2 text-sm font-medium text-foreground">
        <Translate text="_course_details" />
      </p>
      <div className="mt-1">
        <OverviewDetailRow
          icon={UserRound}
          label={translate("course_examiner")}
          value={examiner}
        />
        <Separator />
        <OverviewDetailRow
          icon={Building2}
          label={translate("course_department")}
          value={department}
        />
        <Separator />
        <OverviewDetailRow
          icon={GraduationCap}
          label={translate("course_level")}
          value={level}
        />
        <Separator />
        <OverviewMainfieldRow
          icon={BookOpen}
          mainFields={mainFields}
          label={translate("_course_main_fields")}
        />
      </div>
    </section>
  );
};

export default OverviewDetailsSection;
