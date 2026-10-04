import { useEffect, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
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
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setPhase("done");
      return;
    }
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
  }, [reduceMotion]);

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

      {/* Single centered car — all tire smoke lives INSIDE this container so it
          is anchored to the rear-wheel contact patches and inherits the launch
          transform (smoke travels with the car). */}
      <div
        className="relative z-[15] w-[86vw] max-w-[760px]"
        style={{
          animation: launching
            ? "car-launch-zoom 0.85s cubic-bezier(0.35,0,0.7,1) both"
            : "car-idle 0.14s linear infinite",
        }}
      >
        {/* Car image + tire smoke share one wrapper so smoke positions resolve
            against the IMAGE height — the rear-tire contact patches sit at the
            image's bottom edge (~2%), and the smoke stays glued to the tires. */}
        <div className="relative">
          {/* Rear-tire smoke. Layer 0 sits behind the bodywork (z-1), layer 1
              in front of the tires (z-20). Every wisp originates at the contact
              patch directly under each rear wheel. */}
          {[0, 1].map((layer) =>
            [26.5, 73.5].map((wheelX, side) => {
              const out = side === 0 ? -1 : 1;
              return (layer === 0
                ? [
                    // small wisps right at the contact patch
                    { size: 9, blur: 7, ox: out * 2, dx: out * 18, dy: 0, a: 0.42, delay: 0 },
                    { size: 6, blur: 5, ox: out * -3, dx: out * 8, dy: 1, a: 0.38, delay: 0.24 },
                    { size: 12, blur: 10, ox: out * 6, dx: out * 30, dy: 0, a: 0.3, delay: 0.46 },
                    { size: 7, blur: 6, ox: out * 9, dx: out * 22, dy: 1, a: 0.28, delay: 0.66 },
                  ]
                : [
                    { size: 6, blur: 4, ox: out * 1, dx: out * 10, dy: 0, a: 0.4, delay: 0.12 },
                    { size: 4.5, blur: 3, ox: out * -2, dx: out * -4, dy: 1, a: 0.32, delay: 0.36 },
                  ]
              ).map((p, i) => (
                <span
                  key={`${layer}-${side}-${i}`}
                  className="pointer-events-none absolute block rounded-full"
                  style={
                    {
                      left: `calc(${wheelX}% + ${p.ox}px)`,
                      bottom: `${21.5 + p.dy}%`,
                      width: `${p.size}%`,
                      aspectRatio: "1 / 1",
                      marginLeft: `${-p.size / 2}%`,
                      // grow upward from the ground so the burst never sinks
                      // below the tire contact patch
                      transformOrigin: "50% 100%",
                      zIndex: layer === 0 ? 1 : 20,
                      // soft, diffuse smoke: no hot core, fades out by 70% radius
                      background: `radial-gradient(circle, rgba(236,236,243,${p.a}) 0%, rgba(224,224,232,${p.a * 0.5}) 38%, rgba(212,212,222,0) 70%)`,
                      filter: `blur(${p.blur}px)`,
                      "--smoke-x": `${p.dx}px`,
                      animation: launching
                        ? `smoke-burst 1.05s cubic-bezier(0.2,0.6,0.3,1) ${i * 0.06 + side * 0.03}s both`
                        : isGo
                          ? `smoke-swell 0.55s ease-out ${p.delay * 0.35}s both`
                          : `smoke-rev 1.4s ease-in-out ${p.delay + side * 0.18}s infinite`,
                    } as CSSProperties
                  }
                />
              ));
            }),
          )}

          <img
            src={carFront}
            alt=""
            role="presentation"
            width={760}
            height={507}
            className={`relative z-10 w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.85)] ${
              launching ? "blur-[1.5px]" : ""
            }`}
          />
        </div>
        {/* wheel rotation (spoke blur over tire faces) */}
        {[26.5, 73.5].map((left, i) => (
          <span
            key={i}
            className="absolute z-[15] h-[13%] w-[8.5%] rounded-full"
            style={{
              left: `${left}%`,
              bottom: "20.5%",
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
