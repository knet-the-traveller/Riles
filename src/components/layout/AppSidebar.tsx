"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  UserRound,
} from "lucide-react";
import { TransitLogo } from "@/components/ui/TransitLogo";

const mainNavItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tasks", label: "Tasks", icon: ClipboardList },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  // 🎯 ADD THIS NEW RUNWAY ENTRY RIGHT HERE 👇
  { href: "/rileys-ai", label: "Rileys AI Hub", icon: Bot }, 
] as const;



interface AppSidebarProps {
  isRileysOpen: boolean;
  onToggleRileys: () => void;
}

function SidebarNavLink({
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
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold uppercase tracking-wide transition ${
        isActive
          ? "bg-riles-gold/20 text-riles-gold-light shadow-inner"
          : "text-white/85 hover:bg-white/10 hover:text-white"
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
          isActive ? "bg-riles-gold text-riles-maroon" : "bg-white/10 text-riles-gold-light"
        }`}
      >
        <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
      </span>
      {label}
    </Link>
  );
}

export function AppSidebar({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isRileysOpen,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onToggleRileys,
}: AppSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <aside
      className="fixed left-0 top-0 z-50 flex h-screen w-64 shrink-0 flex-col border-r border-riles-gold/30 bg-[#7B1113] shadow-lg"
      aria-label="Application sidebar"
    >
      <div className="border-b border-riles-gold/25 px-4 py-5">
        <div className="flex items-center gap-3">
          <TransitLogo className="h-11 w-11 shrink-0 drop-shadow-sm" />
          <div className="min-w-0">
            <p className="font-extrabold tracking-[0.18em] text-white text-lg">
              RILES
            </p>
            <p className="text-xs font-medium text-riles-gold-light">
              Keep It On Track!
            </p>
          </div>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
        {mainNavItems.map((item) => (
          <SidebarNavLink
            key={item.href}
            {...item}
            isActive={isActive(item.href)}
          />
        ))}


      </nav>

      <div className="border-t border-riles-gold/25 p-3">
        <SidebarNavLink
          href="/profile"
          label="Profile"
          icon={UserRound}
          isActive={isActive("/profile")}
        />
      </div>
    </aside>
  );
}
