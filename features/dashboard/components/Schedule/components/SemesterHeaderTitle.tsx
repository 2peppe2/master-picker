"use client";

import Translate from "@/common/components/translate/Translate";
import { CardTitle } from "@/components/ui/card";
import { CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { YearAndSemester } from "@/lib/semesterYearTranslations";
import { cn } from "@/lib/utils";
import { ChevronRightIcon, TriangleAlert } from "lucide-react";

interface SemesterHeaderTitleProps {
  targetSemester: number;
  term: YearAndSemester["semester"];
  semesterYear: number;
  credits: number;
  hasWildcardWarning: boolean;
  compatibleTargetCount: number | undefined;
  onToggle: () => void;
}

const SemesterHeaderTitle = ({
  targetSemester,
  term,
  semesterYear,
  credits,
  hasWildcardWarning,
  compatibleTargetCount,
  onToggle,
}: SemesterHeaderTitleProps) => (
  <CardTitle className="min-w-0 flex-1">
    <CollapsibleTrigger
      type="button"
      onClick={onToggle}
      className={cn(
        "group/trigger flex w-full min-w-0 cursor-pointer",
        "select-none flex-col items-start gap-y-0.5",
        "rounded-md pr-1 text-left focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring",
        "sm:flex-row sm:flex-wrap sm:items-center sm:gap-3",
      )}
    >
      <span
        className={cn(
          "flex w-full min-w-0 items-center gap-2",
          "sm:w-auto sm:gap-3",
        )}
      >
        {hasWildcardWarning && (
          <TooltipProvider>
            <Tooltip delayDuration={200}>
              <TooltipTrigger asChild>
                <TriangleAlert
                  className={cn(
                    "size-4 shrink-0 animate-pulse",
                    "text-yellow-500 sm:size-5",
                  )}
                />
              </TooltipTrigger>
              <TooltipContent>
                <Translate text="_wildcard_warning_text" />
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
        <span className="min-w-0 truncate text-sm font-bold sm:text-base">
          <Translate text="_semester_label" args={{ s: targetSemester }} />,{" "}
          {term}{" "}
          {semesterYear}
        </span>
      </span>
      <span
        className={cn(
          "flex min-w-0 flex-wrap items-center gap-2",
          "sm:contents",
        )}
      >
        <span
          className={cn(
            "text-xs text-muted-foreground sm:text-sm",
            credits > 30 ? "text-destructive" : "text-primary",
          )}
        >
          <Translate text="_semester_credits" args={{ credits }} />
        </span>
        {compatibleTargetCount !== undefined && (
          <span
            className={cn(
              "rounded-full border border-cyan-400/60",
              "bg-cyan-500/10 px-2 py-0.5 text-xs font-medium",
              "text-cyan-600 dark:text-cyan-300",
            )}
          >
            <Translate
              text="_drag_available_slots"
              args={{ count: compatibleTargetCount }}
            />
          </span>
        )}
      </span>
      <ChevronRightIcon
        className={cn(
          "hidden size-4 text-muted-foreground transition-transform",
          "duration-300",
          "group-data-[state=open]/trigger:rotate-90",
          "group-hover/header:text-foreground sm:block sm:size-5",
        )}
      />
    </CollapsibleTrigger>
  </CardTitle>
);

export default SemesterHeaderTitle;
