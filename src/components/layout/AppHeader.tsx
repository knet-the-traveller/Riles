import { TransitLogo } from "@/components/ui/TransitLogo";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-riles-gold bg-riles-maroon shadow-md">
      <div className="mx-auto flex max-w-lg items-center gap-3 px-4 py-3 sm:px-6">
        <TransitLogo className="h-11 w-11 shrink-0 drop-shadow-sm" />
        <div className="min-w-0 flex-1">
          <h1 className="font-extrabold tracking-[0.2em] text-white text-xl sm:text-2xl">
            RILES
          </h1>
          <p className="truncate text-xs font-medium text-riles-gold-light sm:text-sm">
            Keep It On Track!
          </p>
        </div>
        <div
          className="hidden h-8 w-1 rounded-full bg-riles-gold/60 sm:block"
          aria-hidden
        />
        <div className="hidden flex-col items-end text-right text-[10px] uppercase tracking-wider text-white/80 sm:flex">
          <span className="font-semibold text-riles-gold-light">LRT/MRT</span>
          <span>Iskomyuter Mode</span>
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-riles-gold via-riles-gold-light to-riles-gold" />
    </header>
  );
}
