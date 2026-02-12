"use client";

import { useSession, signOut } from "next-auth/react";
import { LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthGuard } from "@/hooks/use-auth-guard";

export function UserMenu() {
  const { data: session } = useSession();
  useAuthGuard();

  if (!session?.user) return null;

  return (
    <div className="flex items-center gap-2 px-3 py-2">
      <User className="h-4 w-4 shrink-0 text-muted-foreground" />
      <span className="flex-1 truncate text-sm text-muted-foreground">
        {session.user.email}
      </span>
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 shrink-0"
        onClick={() => signOut({ callbackUrl: "/login" })}
        aria-label="Sign out"
      >
        <LogOut className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}
