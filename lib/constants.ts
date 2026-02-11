import type { IssueStatus, IssuePriority, IssueCategory, PRStatus, ExecutionPurpose, ExecutionStatus, DeploymentStatus, CompletionStatus } from "./types";

// Pipeline stages for Issue Kanban
export interface PipelineStage {
  key: string;
  label: string;
  statuses: IssueStatus[];
  color: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  { key: "incoming", label: "Incoming", statuses: ["received"], color: "bg-slate-100 text-slate-700 border-slate-200" },
  { key: "triaging", label: "Triaging", statuses: ["accepted"], color: "bg-blue-100 text-blue-700 border-blue-200" },
  { key: "planning", label: "Planning", statuses: ["planRequested", "planCreated"], color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
  { key: "ready", label: "Ready", statuses: ["planApproved"], color: "bg-violet-100 text-violet-700 border-violet-200" },
  { key: "implementing", label: "Implementing", statuses: ["implementing"], color: "bg-amber-100 text-amber-700 border-amber-200" },
  { key: "inReview", label: "In Review", statuses: ["implementationCompleted"], color: "bg-orange-100 text-orange-700 border-orange-200" },
  { key: "done", label: "Done", statuses: ["done"], color: "bg-green-100 text-green-700 border-green-200" },
  { key: "stalled", label: "Stalled", statuses: ["deferred", "rejected", "cancelled", "planRejected", "planFailed", "planEscalated", "implementationFailed", "implementationBlocked"], color: "bg-red-50 text-red-700 border-red-200" },
];

export function getStageForStatus(status: IssueStatus): PipelineStage | undefined {
  return PIPELINE_STAGES.find((stage) => stage.statuses.includes(status));
}

// Status color mappings
export const ISSUE_STATUS_COLORS: Record<IssueStatus, string> = {
  received: "bg-slate-100 text-slate-700",
  accepted: "bg-blue-100 text-blue-700",
  deferred: "bg-gray-100 text-gray-600",
  rejected: "bg-red-100 text-red-700",
  cancelled: "bg-gray-100 text-gray-600",
  planRequested: "bg-indigo-100 text-indigo-700",
  planCreated: "bg-indigo-100 text-indigo-700",
  planApproved: "bg-violet-100 text-violet-700",
  planRejected: "bg-red-100 text-red-700",
  planFailed: "bg-red-100 text-red-700",
  planEscalated: "bg-orange-100 text-orange-700",
  implementing: "bg-amber-100 text-amber-700",
  implementationCompleted: "bg-orange-100 text-orange-700",
  implementationFailed: "bg-red-100 text-red-700",
  implementationBlocked: "bg-red-100 text-red-700",
  done: "bg-green-100 text-green-700",
};

export const PRIORITY_COLORS: Record<IssuePriority, string> = {
  critical: "bg-red-100 text-red-700",
  high: "bg-orange-100 text-orange-700",
  medium: "bg-yellow-100 text-yellow-700",
  low: "bg-slate-100 text-slate-600",
};

export const CATEGORY_COLORS: Record<IssueCategory, string> = {
  feature: "bg-purple-100 text-purple-700",
  bug: "bg-red-100 text-red-700",
  chore: "bg-slate-100 text-slate-600",
  docs: "bg-cyan-100 text-cyan-700",
};

export const PR_STATUS_COLORS: Record<PRStatus, string> = {
  created: "bg-slate-100 text-slate-700",
  reviewRequested: "bg-blue-100 text-blue-700",
  reviewApproved: "bg-green-100 text-green-700",
  changesRequested: "bg-orange-100 text-orange-700",
  changesApplied: "bg-blue-100 text-blue-700",
  approved: "bg-green-100 text-green-700",
  blocked: "bg-red-100 text-red-700",
  pipelineFailed: "bg-red-100 text-red-700",
  reviewFailed: "bg-red-100 text-red-700",
  merged: "bg-purple-100 text-purple-700",
};

export const EXECUTION_PURPOSE_COLORS: Record<ExecutionPurpose, string> = {
  triage: "bg-blue-100 text-blue-700",
  plan: "bg-indigo-100 text-indigo-700",
  implement: "bg-amber-100 text-amber-700",
  review: "bg-green-100 text-green-700",
  changes: "bg-orange-100 text-orange-700",
  chore: "bg-slate-100 text-slate-600",
};

export const EXECUTION_STATUS_COLORS: Record<ExecutionStatus, string> = {
  started: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  failed: "bg-red-100 text-red-700",
};

export const COMPLETION_STATUS_COLORS: Record<CompletionStatus, string> = {
  completed: "bg-green-100 text-green-700",
  escalated: "bg-orange-100 text-orange-700",
  failed: "bg-red-100 text-red-700",
};

export const DEPLOYMENT_STATUS_COLORS: Record<DeploymentStatus, string> = {
  triggered: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  failed: "bg-red-100 text-red-700",
};

// Polling interval
export const POLLING_INTERVAL = 15_000;
