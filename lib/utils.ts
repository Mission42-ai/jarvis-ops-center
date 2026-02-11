import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCost(cost: number | undefined | null): string {
  const n = Number(cost) || 0;
  if (n === 0) return "$0.00";
  if (n < 0.01) return `$${n.toFixed(4)}`;
  return `$${n.toFixed(2)}`;
}

export function formatDuration(ms: number | undefined | null): string {
  const n = Number(ms) || 0;
  if (n < 1000) return `${n}ms`;
  const seconds = Math.floor(n / 1000);
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds}s`;
}

export function formatTokens(tokens: number | undefined | null): string {
  const n = Number(tokens) || 0;
  if (n === 0) return "0";
  if (n < 1000) return String(n);
  return `${(n / 1000).toFixed(1)}k`;
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return "just now";
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

export function parseSteps(steps: string | undefined): { title: string; description?: string }[] {
  if (!steps) return [];

  // Try JSON parse first
  try {
    const parsed = JSON.parse(steps);
    if (Array.isArray(parsed)) {
      return parsed.map((step: { title?: string; description?: string }) => ({
        title: step.title || "",
        description: step.description,
      }));
    }
  } catch {
    // Not JSON, parse as numbered text
  }

  // Parse numbered text format: "1. Step title\n2. Step title"
  const lines = steps.split("\n").filter((l) => l.trim());
  return lines.map((line) => ({
    title: line.replace(/^\d+\.\s*/, "").trim(),
  }));
}
