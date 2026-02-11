"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import type { IssuePriority, IssueCategory } from "@/lib/types";

interface IssueFiltersProps {
  priority: IssuePriority | "all";
  onPriorityChange: (value: IssuePriority | "all") => void;
  category: IssueCategory | "all";
  onCategoryChange: (value: IssueCategory | "all") => void;
  showStalled: boolean;
  onShowStalledChange: (value: boolean) => void;
}

export function IssueFilters({
  priority,
  onPriorityChange,
  category,
  onCategoryChange,
  showStalled,
  onShowStalledChange,
}: IssueFiltersProps) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <Select value={priority} onValueChange={(v) => onPriorityChange(v as IssuePriority | "all")}>
        <SelectTrigger size="sm">
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Priorities</SelectItem>
          <SelectItem value="critical">Critical</SelectItem>
          <SelectItem value="high">High</SelectItem>
          <SelectItem value="medium">Medium</SelectItem>
          <SelectItem value="low">Low</SelectItem>
        </SelectContent>
      </Select>

      <Select value={category} onValueChange={(v) => onCategoryChange(v as IssueCategory | "all")}>
        <SelectTrigger size="sm">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          <SelectItem value="feature">Feature</SelectItem>
          <SelectItem value="bug">Bug</SelectItem>
          <SelectItem value="chore">Chore</SelectItem>
          <SelectItem value="docs">Docs</SelectItem>
        </SelectContent>
      </Select>

      <Button
        variant={showStalled ? "outline" : "ghost"}
        size="sm"
        onClick={() => onShowStalledChange(!showStalled)}
        className="gap-1.5"
      >
        {showStalled ? (
          <EyeIcon className="h-3.5 w-3.5" />
        ) : (
          <EyeOffIcon className="h-3.5 w-3.5" />
        )}
        Stalled
      </Button>
    </div>
  );
}
