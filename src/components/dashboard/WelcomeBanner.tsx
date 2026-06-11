export function WelcomeBanner() {
  return (
    <section className="overflow-hidden rounded-2xl border-2 border-riles-gold/50 bg-white shadow-sm">
      <div className="bg-gradient-to-r from-riles-maroon to-riles-maroon-dark px-4 py-4 sm:px-5 sm:py-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-riles-gold-light">
          Mabuhay, Isko!
        </p>
        <h2 className="mt-1 text-lg font-bold leading-snug text-white sm:text-xl">
          Let&apos;s conquer today&apos;s pasada
        </h2>
      </div>
      <div className="flex items-center gap-2 border-t border-riles-gold/30 bg-riles-gold/10 px-4 py-2 text-xs text-riles-maroon">
        <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-riles-gold" />
        <span className="font-medium">Commuter mode active — stay on track</span>
      </div>
    </section>
  );
}
