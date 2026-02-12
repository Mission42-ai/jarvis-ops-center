"use client";

import { useSession, signIn } from "next-auth/react";
import { useEffect } from "react";

export function useAuthGuard() {
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.error === "RefreshTokenError") {
      signIn("event-engine");
    }
  }, [session?.error]);
}
