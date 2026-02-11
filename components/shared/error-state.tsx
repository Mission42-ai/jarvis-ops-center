import { AlertCircle } from "lucide-react";

interface ErrorStateProps {
  message?: string;
}

export function ErrorState({ message = "Something went wrong." }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <AlertCircle className="h-12 w-12 text-destructive/50 mb-4" />
      <h3 className="text-sm font-medium text-destructive">Error</h3>
      <p className="text-sm text-muted-foreground mt-1">{message}</p>
    </div>
  );
}
