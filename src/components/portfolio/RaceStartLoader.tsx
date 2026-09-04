import { useEffect, useState, type CSSProperties } from "react";
import carFront from "@/assets/race-car-front.png";

type Phase = "lights" | "go" | "launch" | "done";

/** Deterministic timeline (ms from mount) */
const T_GO = 1400;
const T_LAUNCH = 1850;
const T_DONE = 2750;
const T_FALLBACK = 3400;

/**
 * Cinematic race-start loader: five red lights, green GO, then one centered
 * single-seater launches toward the viewer with smoke and motion blur.
 * Runs once on initial load; a fallback timer guarantees reveal.
 */
export function RaceStartLoader() {
  const [phase, setPhase] = useState<Phase>("lights");

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const timers = [
      window.setTimeout(() => setPhase("go"), T_GO),
      window.setTimeout(() => setPhase("launch"), T_LAUNCH),
      window.setTimeout(() => setPhase("done"), T_DONE),
      // Guaranteed reveal even if a phase transition is delayed/dropped.
      window.setTimeout(() => setPhase("done"), T_FALLBACK),
    ];
    return () => {
      timers.forEach(window.clearTimeout);
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase === "done") document.documentElement.style.overflow = "";
  }, [phase]);

  if (phase === "done") return null;

  const isGo = phase === "go" || phase === "launch";
  const launching = phase === "launch";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-carbon transition-opacity ease-out ${
        launching
          ? "pointer-events-none opacity-0 delay-[480ms] duration-[420ms]"
          : "opacity-100 duration-[450ms]"
      }`}
    >
      {/* ambient track lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_75%,rgba(255,255,255,0.06),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(to_top,rgba(255,255,255,0.05),transparent)]" />

      {/* Start-light gantry */}
      <div
        className={`absolute top-[8%] z-20 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/60 px-6 py-4 transition-transform duration-500 ease-out sm:gap-4 sm:px-8 ${
          launching ? "-translate-y-4 scale-95" : "translate-y-0 scale-100"
        }`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="h-7 w-7 rounded-full border border-white/10 sm:h-9 sm:w-9"
            style={
              isGo
                ? {
                    backgroundColor: "#00FF88",
                    boxShadow: "0 0 20px rgba(0,255,136,0.65)",
                  }
                : {
                    animation: `start-light-on 0.15s ease-out ${i * 0.22}s both`,
                  }
            }
          />
        ))}
      </div>
      <p
        className={`absolute top-[calc(8%+4.5rem)] z-20 font-mono text-[10px] uppercase tracking-[0.35em] transition-opacity duration-200 ${
          isGo ? "text-neon" : "text-white/50"
        } ${launching ? "opacity-0" : "opacity-100"}`}
      >
        {isGo ? "Go" : "Mission Control"}
      </p>

      {/* Tire smoke — layered clusters behind each rear wheel, below the car (z-10) */}
      <div
        className="pointer-events-none absolute left-1/2 z-10 w-[86vw] max-w-[760px] -translate-x-1/2"
        style={{ bottom: "9%", height: "32%" }}
      >
        {[22, 78].map((wheelX, side) => (
          <div
            key={side}
            className="absolute"
            style={{ left: `${wheelX}%`, bottom: 0, transform: "translateX(-50%)" }}
          >
            {/* wide ground cloud */}
            <span
              className="absolute bottom-0 h-[70px] w-[260px] -translate-x-1/2 rounded-full bg-white/20 blur-2xl sm:h-[90px] sm:w-[340px]"
              style={
                {
                  "--smoke-o": isGo ? 0.42 : 0.26,
                  animation: launching
                    ? `smoke-burst 0.9s ease-out ${side * 0.04}s both`
                    : `smoke-ground ${isGo ? 1.1 : 1.8}s ease-in-out ${side * 0.3}s infinite`,
                } as CSSProperties
              }
            />
            {/* layered rising puffs */}
            {[
              { size: 130, blur: "blur-xl", o: 0.4, dx: side === 0 ? -46 : 46, delay: 0 },
              { size: 90, blur: "blur-lg", o: 0.5, dx: side === 0 ? -26 : 26, delay: 0.18 },
              { size: 60, blur: "blur-md", o: 0.55, dx: side === 0 ? 12 : -12, delay: 0.36 },
              { size: 180, blur: "blur-2xl", o: 0.26, dx: side === 0 ? -70 : 70, delay: 0.5 },
            ].map((p, i) => (
              <span
                key={i}
                className={`absolute bottom-2 -translate-x-1/2 rounded-full bg-white/25 ${p.blur}`}
                style={
                  {
                    width: p.size,
                    height: p.size,
                    "--smoke-o": launching ? 0.75 : isGo ? p.o + 0.15 : p.o * 0.7,
                    "--smoke-x": `${p.dx}px`,
                    animation: launching
                      ? `smoke-burst 0.85s cubic-bezier(0.2,0.6,0.3,1) ${i * 0.06 + side * 0.03}s both`
                      : isGo
                        ? `smoke-swell 0.7s ease-out ${p.delay * 0.4}s both`
                        : `smoke-rev 1.5s ease-in-out ${p.delay + side * 0.2}s infinite`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        ))}
      </div>

      {/* Single centered car */}
      <div
        className="relative z-[15] w-[86vw] max-w-[760px]"
        style={{
          animation: launching
            ? "car-launch-zoom 0.85s cubic-bezier(0.35,0,0.7,1) both"
            : "car-idle 0.14s linear infinite",
        }}
      >
        <img
          src={carFront}
          alt=""
          role="presentation"
          width={760}
          height={507}
          className={`w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.85)] ${
            launching ? "blur-[1.5px]" : ""
          }`}
        />
        {/* wheel rotation (spoke blur over tire faces) */}
        {[26.5, 73.5].map((left, i) => (
          <span
            key={i}
            className="absolute h-[13%] w-[8.5%] rounded-full"
            style={{
              left: `${left}%`,
              bottom: "16%",
              transform: "translateX(-50%)",
              opacity: launching ? 0.32 : 0.2,
              backgroundImage:
                "conic-gradient(from 0deg, rgba(255,255,255,0.3) 0 10deg, transparent 10deg 60deg, rgba(255,255,255,0.22) 60deg 70deg, transparent 70deg 120deg)",
              animation: launching
                ? "wheel-spin 0.1s linear infinite"
                : "wheel-spin 0.45s linear infinite",
              filter: launching ? "blur(3px)" : "blur(1.5px)",
            }}
          />
        ))}

        {/* ground reflection */}
        <div className="mx-auto mt-[-2%] h-6 w-3/4 rounded-full bg-white/10 blur-xl" />
      </div>

      {/* Speed lines on launch */}
      {launching && (
        <div className="pointer-events-none absolute inset-0 z-[5]">
          {[22, 38, 55, 70, 84].map((top, i) => (
            <span
              key={i}
              className="absolute left-1/2 h-px w-[60vw] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              style={{
                top: `${top}%`,
                animation: `speed-streak 0.55s cubic-bezier(0.2,0.6,0.2,1) ${i * 0.05}s both`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
