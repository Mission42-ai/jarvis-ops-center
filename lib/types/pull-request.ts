export type PRStatus =
  | "created"
  | "reviewRequested"
  | "reviewApproved"
  | "changesRequested"
  | "changesApplied"
  | "approved"
  | "blocked"
  | "pipelineFailed"
  | "reviewFailed"
  | "merged";

export interface PullRequest {
  id: string;
  url: string;
  repo: string;
  title: string;
  branch: string;
  status: PRStatus;
  prNumber: number;
  createdAt: string;
  issueRefs: string;
  baseBranch: string;
  lastExecutionId?: string;
  lastReviewComments?: string;
  mergedBy?: string;
  mergeCommit?: string;
}
