export type IssueStatus =
  | "received"
  | "accepted"
  | "deferred"
  | "rejected"
  | "cancelled"
  | "planRequested"
  | "planCreated"
  | "planApproved"
  | "planRejected"
  | "planFailed"
  | "planEscalated"
  | "implementing"
  | "implementationCompleted"
  | "implementationFailed"
  | "implementationBlocked"
  | "done";

export type IssuePriority = "critical" | "high" | "medium" | "low";

export type IssueCategory = "feature" | "bug" | "chore" | "docs";

export interface Issue {
  id: string;
  url: string;
  body: string;
  repo: string;
  title: string;
  author: string;
  labels: string;
  status: IssueStatus;
  createdAt: string;
  updatedAt?: string;
  issueNumber: number;
  lastCommentBody?: string;
  lastCommentAuthor?: string;
  category: IssueCategory;
  priority: IssuePriority;
  lastReason?: string;
  lastExecutionId?: string;
  steps?: string;
  branch?: string;
  approach?: string;
  estimatedSteps?: number;
  currentStepIndex?: number;
  summary?: string;
  prRef?: string;
}
