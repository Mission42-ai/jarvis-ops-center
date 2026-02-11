"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ExecutionPurpose, ExecutionStatus, SourceAggregate } from "@/lib/types";

const PURPOSES: ExecutionPurpose[] = ["triage", "plan", "implement", "review", "changes", "chore"];
const STATUSES: ExecutionStatus[] = ["started", "completed", "failed"];
const SOURCE_AGGREGATES: SourceAggregate[] = ["Issue", "PullRequest", "Deployment"];

interface ExecutionFiltersProps {
  purpose: string;
  status: string;
  sourceAggregate: string;
  onPurposeChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onSourceAggregateChange: (value: string) => void;
}

export function ExecutionFilters({
  purpose,
  status,
  sourceAggregate,
  onPurposeChange,
  onStatusChange,
  onSourceAggregateChange,
}: ExecutionFiltersProps) {
  return (
    <div className="flex items-center gap-3">
      <Select value={purpose} onValueChange={onPurposeChange}>
        <SelectTrigger size="sm">
          <SelectValue placeholder="Purpose" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Purposes</SelectItem>
          {PURPOSES.map((p) => (
            <SelectItem key={p} value={p}>
              {p}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={status} onValueChange={onStatusChange}>
        <SelectTrigger size="sm">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Statuses</SelectItem>
          {STATUSES.map((s) => (
            <SelectItem key={s} value={s}>
              {s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={sourceAggregate} onValueChange={onSourceAggregateChange}>
        <SelectTrigger size="sm">
          <SelectValue placeholder="Source" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Sources</SelectItem>
          {SOURCE_AGGREGATES.map((sa) => (
            <SelectItem key={sa} value={sa}>
              {sa}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
