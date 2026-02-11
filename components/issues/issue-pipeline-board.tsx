"use client";

import { useMemo, useState } from "react";
import { PIPELINE_STAGES } from "@/lib/constants";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import type { Issue, IssuePriority, IssueCategory } from "@/lib/types";
import { IssuePipelineColumn } from "./issue-pipeline-column";
import { IssueFilters } from "./issue-filters";

interface IssuePipelineBoardProps {
  issues: Issue[];
}

export function IssuePipelineBoard({ issues }: IssuePipelineBoardProps) {
  const [priority, setPriority] = useState<IssuePriority | "all">("all");
  const [category, setCategory] = useState<IssueCategory | "all">("all");
  const [showStalled, setShowStalled] = useState(false);

  const filtered = useMemo(() => {
    return issues.filter((issue) => {
      if (priority !== "all" && issue.priority !== priority) return false;
      if (category !== "all" && issue.category !== category) return false;
      return true;
    });
  }, [issues, priority, category]);

  const stages = showStalled
    ? PIPELINE_STAGES
    : PIPELINE_STAGES.filter((s) => s.key !== "stalled");

  const issuesByStage = useMemo(() => {
    const map = new Map<string, Issue[]>();
    for (const stage of PIPELINE_STAGES) {
      map.set(stage.key, []);
    }
    for (const issue of filtered) {
      const stage = PIPELINE_STAGES.find((s) => s.statuses.includes(issue.status));
      if (stage) {
        map.get(stage.key)!.push(issue);
      }
    }
    return map;
  }, [filtered]);

  return (
    <div className="space-y-4">
      <IssueFilters
        priority={priority}
        onPriorityChange={setPriority}
        category={category}
        onCategoryChange={setCategory}
        showStalled={showStalled}
        onShowStalledChange={setShowStalled}
      />

      <ScrollArea className="w-full">
        <div className="flex gap-4 pb-4" style={{ height: "calc(100vh - 220px)" }}>
          {stages.map((stage) => (
            <IssuePipelineColumn
              key={stage.key}
              stage={stage}
              issues={issuesByStage.get(stage.key) ?? []}
            />
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
