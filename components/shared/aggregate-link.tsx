import Link from "next/link";

interface AggregateLinkProps {
  type: "issue" | "pull-request" | "execution" | "deployment";
  id: string;
  label: string;
  className?: string;
}

const PREFIX_MAP = {
  issue: "/issues",
  "pull-request": "/pull-requests",
  execution: "/executions",
  deployment: "/deployments",
} as const;

export function AggregateLink({ type, id, label, className }: AggregateLinkProps) {
  return (
    <Link
      href={`${PREFIX_MAP[type]}/${id}`}
      className={`text-sm text-blue-600 hover:text-blue-800 hover:underline ${className ?? ""}`}
    >
      {label}
    </Link>
  );
}
