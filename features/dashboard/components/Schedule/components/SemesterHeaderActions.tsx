"use client";

import { useCommonTranslate } from "@/common/components/translate/hooks/useCommonTranslate";
import { Button } from "@/components/ui/button";
import type { YearAndSemester } from "@/lib/semesterYearTranslations";
import { cn } from "@/lib/utils";
import { ChevronRightIcon } from "lucide-react";
import { useState, type ComponentProps } from "react";
import SemesterSettingsModal from "./SemesterSettingsModal";
import TimeEditSemesterButton from "./TimeEditSemesterButton";

interface SemesterHeaderActionsProps {
  semester: number;
  term: YearAndSemester["semester"];
  semesterYear: number;
  periods: ComponentProps<typeof TimeEditSemesterButton>["periods"];
  isExpanded: boolean;
  onToggle: () => void;
}

const SemesterHeaderActions = ({
  semester,
  term,
  semesterYear,
  periods,
  isExpanded,
  onToggle,
}: SemesterHeaderActionsProps) => {
  const translate = useCommonTranslate();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="ml-2 flex shrink-0 items-center gap-1 sm:ml-4">
      <TimeEditSemesterButton
        periods={periods}
        semester={term}
        year={semesterYear}
      />
      <SemesterSettingsModal
        semester={semester}
        isOpen={isSettingsOpen}
        onOpenChange={setIsSettingsOpen}
      />
      {/* Phones keep the expander with the other row actions instead of
          inside the title, which stays cramped on narrow screens. */}
      <Button
        variant="ghost"
        size="icon"
        className="size-(--touch-sm) hover:bg-accent sm:hidden"
        aria-expanded={isExpanded}
        aria-label={translate("_semester_label", { s: semester + 1 })}
        onClick={onToggle}
      >
        <ChevronRightIcon
          className={cn(
            "size-4 text-muted-foreground transition-transform",
            "duration-300",
            isExpanded && "rotate-90",
          )}
        />
      </Button>
    </div>
  );
};

export default SemesterHeaderActions;
