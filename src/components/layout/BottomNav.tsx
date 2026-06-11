"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  TrainFront,
  UserRound,
} from "lucide-react";
import { RileysChatDrawer } from "@/components/rileys/RileysChatDrawer";

const sideNavItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tasks", label: "Tasks", icon: ClipboardList },
] as const;

const rightNavItems = [
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/profile", label: "Profile", icon: UserRound },
] as const;

function NavLink({
  href,
  label,
  icon: Icon,
  isActive,
}: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  isActive: boolean;
}) {
  return (
    <li className="min-w-0 flex-1">
      <Link
        href={href}
        className={`flex flex-col items-center gap-0.5 px-1 py-2.5 text-[10px] font-semibold uppercase tracking-wide transition-colors sm:px-2 sm:py-3 sm:text-xs ${
          isActive ? "text-riles-maroon" : "text-gray-500 hover:text-riles-maroon/70"
        }`}
      >
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all ${
            isActive
              ? "bg-riles-maroon text-riles-gold-light shadow-md"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
        </span>
        <span className="truncate">{label}</span>
      </Link>
    </li>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  const [isRileysOpen, setIsRileysOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 border-t-2 border-riles-gold/40 bg-white shadow-[0_-4px_20px_rgba(123,17,19,0.12)]"
        aria-label="Main navigation"
      >
        <ul className="relative mx-auto flex max-w-lg items-end justify-between px-1 pb-[env(safe-area-inset-bottom)] pt-1 sm:px-2">
          {sideNavItems.map((item) => (
            <NavLink key={item.href} {...item} isActive={isActive(item.href)} />
          ))}

          {/* Centerpiece: Rileys rail-track action (between Tasks & Calendar) */}
          <li className="pointer-events-auto flex flex-none flex-col items-center px-1">
            <button
              type="button"
              onClick={() => setIsRileysOpen((open) => !open)}
              aria-label="Toggle Rileys academic dispatcher"
              aria-expanded={isRileysOpen}
              className={`-mt-7 flex h-[3.35rem] w-[3.35rem] items-center justify-center rounded-full border-[3px] border-riles-gold bg-[#7B1113] text-white shadow-[0_4px_20px_rgba(123,17,19,0.45)] ring-2 ring-riles-gold/80 ring-offset-2 ring-offset-white transition hover:scale-105 hover:bg-riles-maroon-dark focus:outline-none focus:ring-2 focus:ring-riles-gold focus:ring-offset-2 active:scale-95 sm:h-14 sm:w-14 ${
                isRileysOpen ? "scale-105 ring-riles-gold" : ""
              }`}
            >
              <TrainFront
                className="h-6 w-6 sm:h-7 sm:w-7"
                strokeWidth={2.5}
                aria-hidden
              />
            </button>
            <span className="mt-1 text-[9px] font-extrabold uppercase tracking-wider text-riles-maroon sm:text-[10px]">
              Rileys
            </span>
          </li>

          {rightNavItems.map((item) => (
            <NavLink key={item.href} {...item} isActive={isActive(item.href)} />
          ))}
        </ul>
      </nav>

      <RileysChatDrawer
        open={isRileysOpen}
        onClose={() => setIsRileysOpen(false)}
      />
    </>
  );
}
