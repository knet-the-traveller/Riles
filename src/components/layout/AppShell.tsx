"use client";

import { useState } from "react";
import { AppSidebar } from "./AppSidebar";
import { RileysChatContent } from "@/components/rileys/RileysChatContent";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [isRileysOpen, setIsRileysOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#FDFBF7]">
      <AppSidebar
        isRileysOpen={isRileysOpen}
        onToggleRileys={() => setIsRileysOpen((o) => !o)}
      />

      <div className="flex min-w-0 flex-1 pl-64">
        <div
          className={`flex shrink-0 overflow-hidden transition-[width] duration-300 ease-out ${
            isRileysOpen ? "w-80" : "w-0"
          }`}
        >
          {isRileysOpen && (
            <RileysChatContent
              open={isRileysOpen}
              onClose={() => setIsRileysOpen(false)}
              variant="dock"
            />
          )}
        </div>

        <main className="min-w-0 flex-1 overflow-y-auto bg-[#FDFBF7] p-6 lg:p-8">
          {children}
        </main>
      </div>

      {isRileysOpen && (
        <button
          type="button"
          className="fixed inset-0 left-64 z-40 bg-black/20 lg:hidden"
          aria-label="Close Rileys panel"
          onClick={() => setIsRileysOpen(false)}
        />
      )}
    </div>
  );
}
