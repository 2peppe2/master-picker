"use client";

import { cn } from "@/lib/utils";

import CourseTranslate from "@/common/components/translate/CourseTranslate";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";
import { FC } from "react";

interface OverviewMainfieldRowProps {
  label: string;
  mainFields: string[];
  icon: LucideIcon;
}

const OverviewMainfieldRow: FC<OverviewMainfieldRowProps> = ({
  label,
  mainFields,
  icon: Icon,
}) => (
  <div
    className={cn(
      "grid grid-cols-1 gap-1 py-2.5 text-sm",
      "min-[360px]:grid-cols-[7rem_minmax(0,1fr)]",
      "min-[360px]:gap-5",
    )}
  >
    <div className="text-muted-foreground inline-flex items-center gap-1.5">
      <Icon className="size-3.5 shrink-0" />
      <span>{label}</span>
    </div>
    <div className="flex flex-wrap gap-1.5">
      {mainFields.length > 0 ? (
        mainFields.map((field) => (
          <Badge
            key={field}
            variant="outline"
            className="rounded-md px-2 py-0.5 text-2xs"
          >
            <CourseTranslate text={field} />
          </Badge>
        ))
      ) : (
        <p className="text-foreground">N/A</p>
      )}
    </div>
  </div>
);

export default OverviewMainfieldRow;
