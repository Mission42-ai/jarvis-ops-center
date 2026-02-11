export type DeploymentStatus = "triggered" | "completed" | "failed";

export type DeploymentEnvironment = "production" | "staging" | "preview";

export interface Deployment {
  id: string;
  url: string;
  prRef: string;
  status: DeploymentStatus;
  commitSha: string;
  createdAt: string;
  environment: DeploymentEnvironment;
  duration?: number;
  deploymentUrl?: string;
  error?: string;
}
