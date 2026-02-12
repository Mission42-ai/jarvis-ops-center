"use client";

import { Bot } from "lucide-react";
import { NavLinks } from "./nav-links";
import { MobileNav } from "./mobile-nav";
import { UserMenu } from "./user-menu";
import { Separator } from "@/components/ui/separator";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:border-r lg:bg-card">
        <div className="flex items-center gap-2 px-4 h-14">
          <Bot className="h-5 w-5 text-primary" />
          <span className="font-semibold text-sm">Jarvis Ops Center</span>
        </div>
        <Separator />
        <div className="flex-1 px-3 py-4">
          <NavLinks />
        </div>
        <Separator />
        <UserMenu />
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile header */}
        <header className="flex items-center justify-between h-14 px-4 border-b lg:hidden">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary" />
            <span className="font-semibold text-sm">Jarvis Ops</span>
          </div>
          <div className="flex items-center gap-1">
            <UserMenu />
            <MobileNav />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
