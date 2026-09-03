import { useEffect, useState } from "react";

/**
 * F1 race-start loader: five red lights illuminate one-by-one, hold,
 * then "lights out" — a fast fade into the portfolio. Initial load only.
 * Total on-screen time ≈ 2.4s. Pure opacity/transform animations.
 */
export function RaceStartLoader() {
  const [phase, setPhase] = useState<"lights" | "out" | "done">("lights");

  useEffect(() => {
    // 5 lights × 220ms stagger = last light on at ~880ms; hold, then lights out.
    const outTimer = window.setTimeout(() => setPhase("out"), 1900);
    const doneTimer = window.setTimeout(() => setPhase("done"), 2450);
    // Lock scroll while the loader covers the page.
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.clearTimeout(outTimer);
      window.clearTimeout(doneTimer);
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase === "done") document.documentElement.style.overflow = "";
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-carbon transition-opacity duration-500 ease-out ${
        phase === "out" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Start-light gantry */}
      <div
        className={`flex items-center gap-3 rounded-2xl border border-white/10 bg-black/60 px-6 py-5 transition-transform duration-500 ease-out sm:gap-4 sm:px-8 ${
          phase === "out" ? "-translate-y-3 scale-95" : "translate-y-0 scale-100"
        }`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="h-8 w-8 rounded-full border border-white/10 transition-colors duration-150 sm:h-10 sm:w-10"
            style={{
              backgroundColor: phase === "out" ? "rgba(255,255,255,0.04)" : undefined,
              animation:
                phase === "lights"
                  ? `start-light-on 0.15s ease-out ${i * 0.22}s both`
                  : undefined,
            }}
          />
        ))}
      </div>
      <p
        className={`mt-6 font-mono text-[10px] uppercase tracking-[0.35em] text-white/50 transition-opacity duration-300 ${
          phase === "out" ? "opacity-0" : "opacity-100"
        }`}
      >
        {phase === "out" ? "Lights out" : "Mission Control"}
      </p>
    </div>
  );
}
