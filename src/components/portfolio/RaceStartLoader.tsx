import { useEffect, useState } from "react";

/**
 * Generic open-wheel single-seater silhouette (no team branding / logos),
 * low rear/side cinematic angle. Pure SVG strokes/fills, inherits palette.
 */
function RaceCar({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 90"
      className={className}
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      {/* rear wing */}
      <rect x="6" y="8" width="34" height="7" rx="2" fill="rgba(255,255,255,0.85)" />
      <rect x="2" y="8" width="5" height="26" rx="2" fill="rgba(255,255,255,0.55)" />
      <rect x="12" y="17" width="20" height="5" rx="2" fill="rgba(255,255,255,0.4)" />
      {/* engine cover / shark fin */}
      <path
        d="M34 26 L96 30 Q112 31 118 40 L122 52 L34 52 Z"
        fill="rgba(255,255,255,0.22)"
      />
      {/* halo */}
      <path
        d="M96 30 Q116 22 128 34"
        fill="none"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* sidepod + nose taper to front */}
      <path
        d="M30 52 L132 52 Q168 52 196 58 L212 62 L212 66 L30 66 Z"
        fill="rgba(255,255,255,0.5)"
      />
      {/* front wing */}
      <rect x="200" y="64" width="18" height="5" rx="2" fill="rgba(255,255,255,0.8)" />
      <rect x="214" y="60" width="5" height="12" rx="2" fill="rgba(255,255,255,0.5)" />
      {/* floor / diffuser line */}
      <rect x="26" y="66" width="120" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />
      {/* wheels */}
      <g className="loader-wheel" style={{ transformOrigin: "46px 70px" }}>
        <circle cx="46" cy="70" r="19" fill="rgba(255,255,255,0.92)" />
        <circle cx="46" cy="70" r="8" fill="rgba(0,0,0,0.85)" />
        <path d="M46 62 L46 78 M38 70 L54 70" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
      </g>
      <g className="loader-wheel" style={{ transformOrigin: "176px 72px" }}>
        <circle cx="176" cy="72" r="16" fill="rgba(255,255,255,0.92)" />
        <circle cx="176" cy="72" r="7" fill="rgba(0,0,0,0.85)" />
        <path d="M176 65 L176 79 M169 72 L183 72" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
      </g>
    </svg>
  );
}

/**
 * Cinematic F1-style race-start loader: five red lights illuminate one-by-one
 * while two single-seaters rev on the grid; on "lights out" the cars launch
 * forward with a motion-blur transition into the portfolio. Initial load only.
 * Total on-screen time ≈ 2.5s. Pure opacity/transform animations.
 */
export function RaceStartLoader() {
  const [phase, setPhase] = useState<"lights" | "out" | "done">("lights");

  useEffect(() => {
    // 5 lights × 220ms stagger = last light on at ~880ms; hold, then lights out.
    const outTimer = window.setTimeout(() => setPhase("out"), 1900);
    const doneTimer = window.setTimeout(() => setPhase("done"), 2500);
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

  const launching = phase === "out";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-carbon transition-opacity duration-500 ease-out ${
        launching ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Start-light gantry */}
      <div
        className={`relative z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/60 px-6 py-5 transition-transform duration-500 ease-out sm:gap-4 sm:px-8 ${
          launching ? "-translate-y-3 scale-95" : "translate-y-0 scale-100"
        }`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="h-8 w-8 rounded-full border border-white/10 transition-colors duration-150 sm:h-10 sm:w-10"
            style={{
              backgroundColor: launching ? "rgba(255,255,255,0.04)" : undefined,
              animation:
                phase === "lights"
                  ? `start-light-on 0.15s ease-out ${i * 0.22}s both`
                  : undefined,
            }}
          />
        ))}
      </div>
      <p
        className={`relative z-10 mt-6 font-mono text-[10px] uppercase tracking-[0.35em] text-white/50 transition-opacity duration-300 ${
          launching ? "opacity-0" : "opacity-100"
        }`}
      >
        {launching ? "Lights out" : "Mission Control"}
      </p>

      {/* Starting grid scene — low rear/side cinematic angle */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[46vh] sm:h-[52vh]">
        {/* track surface gradient */}
        <div className="absolute inset-x-0 bottom-0 h-full bg-[linear-gradient(to_top,rgba(255,255,255,0.06),transparent_65%)]" />
        {/* perspective grid lines */}
        <div
          className="absolute inset-x-[-20%] bottom-0 h-full opacity-[0.14]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(100deg, rgba(255,255,255,0.35) 0 1px, transparent 1px 90px), repeating-linear-gradient(to top, rgba(255,255,255,0.25) 0 1px, transparent 1px 56px)",
            maskImage: "linear-gradient(to top, black 30%, transparent 90%)",
            WebkitMaskImage: "linear-gradient(to top, black 30%, transparent 90%)",
          }}
        />
        {/* horizon glow */}
        <div className="absolute inset-x-0 bottom-[38%] h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        {/* speed streaks on launch */}
        {launching && (
          <div className="absolute inset-0">
            {[18, 30, 44, 58].map((bottom, i) => (
              <span
                key={i}
                className="absolute left-[8%] h-px w-40 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                style={{
                  bottom: `${bottom}%`,
                  animation: `speed-streak 0.6s cubic-bezier(0.2, 0.6, 0.2, 1) ${i * 0.06}s both`,
                }}
              />
            ))}
          </div>
        )}

        {/* Car B — far lane (right), slightly behind */}
        <div
          className="absolute right-[10%] bottom-[34%] w-44 opacity-70 sm:w-56"
          style={{
            animation: launching
              ? "car-launch 0.6s cubic-bezier(0.3, 0.7, 0.3, 1) 0.04s both"
              : "car-rev 0.12s linear infinite",
          }}
        >
          <RaceCar className="w-full drop-shadow-[0_10px_24px_rgba(0,0,0,0.7)]" />
        </div>

        {/* Car A — near lane (left), foreground hero car */}
        <div className="absolute left-[4%] bottom-[8%] w-64 sm:left-[8%] sm:w-96">
          {/* motion-blur ghost trail */}
          {launching && (
            <div
              className="absolute inset-0"
              style={{ animation: "launch-ghost 0.6s ease-out both" }}
            >
              <RaceCar className="w-full opacity-40 blur-[2px]" />
            </div>
          )}
          <div
            style={{
              animation: launching
                ? "car-launch 0.6s cubic-bezier(0.3, 0.7, 0.3, 1) both"
                : "car-rev 0.12s linear infinite",
            }}
          >
            <RaceCar className="w-full drop-shadow-[0_14px_32px_rgba(0,0,0,0.8)]" />
          </div>
          {/* heat shimmer under the car while revving */}
          {!launching && (
            <div className="mx-auto mt-1 h-3 w-3/4 animate-pulse rounded-full bg-white/10 blur-md" />
          )}
        </div>
      </div>
    </div>
  );
}
