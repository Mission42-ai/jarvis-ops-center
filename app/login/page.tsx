import { signIn } from "@/auth";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <Bot className="mx-auto h-10 w-10 text-primary" />
          <h1 className="text-2xl font-semibold tracking-tight">
            Jarvis Ops Center
          </h1>
          <p className="text-sm text-muted-foreground">
            Sign in to access the operations dashboard
          </p>
        </div>
        <form
          action={async () => {
            "use server";
            await signIn("event-engine", { redirectTo: "/" });
          }}
        >
          <Button type="submit" className="w-full">
            Sign in with Event Engine
          </Button>
        </form>
      </div>
    </div>
  );
}
