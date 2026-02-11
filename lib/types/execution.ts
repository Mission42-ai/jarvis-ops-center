export type ExecutionPurpose =
  | "triage"
  | "plan"
  | "implement"
  | "review"
  | "changes"
  | "chore";

export type ExecutionStatus = "started" | "completed" | "failed";

export type CompletionStatus = "completed" | "escalated" | "failed";

export type SourceAggregate = "Issue" | "PullRequest" | "Deployment";

export interface Execution {
  id: string;
  cost: number;
  repo: string;
  model: string;
  branch: string;
  prompt: string;
  status: ExecutionStatus;
  purpose: ExecutionPurpose;
  summary: string;
  duration: number;
  createdAt: string;
  sourceRef: string;
  outputData: string;
  tokensUsed: number;
  sourceAggregate: SourceAggregate;
  completionStatus: CompletionStatus;
  error?: string;
}
