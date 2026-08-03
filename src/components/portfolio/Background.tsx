import { memo } from "react";

export const MissionBackground = memo(function MissionBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-carbon">
      {/* Fine carbon weave on top of base */}
      <div className="absolute inset-0 bg-carbon-fine opacity-40" />
      {/* Subtle noise grain */}
      <div className="absolute inset-0 bg-noise opacity-[0.35] mix-blend-overlay" />
      {/* Blueprint grid (masked center-out) */}
      <div className="absolute inset-0 bg-blueprint opacity-50" />

      {/* Ambient glows — drifting */}
      <div className="absolute -top-40 -left-40 h-[560px] w-[560px] animate-drift rounded-full bg-[radial-gradient(circle,rgba(255,24,1,0.28),transparent_70%)] blur-3xl" />
      <div
        className="absolute top-1/3 -right-40 h-[640px] w-[640px] animate-drift rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.2),transparent_70%)] blur-3xl"
        style={{ animationDelay: "-8s", animationDuration: "34s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[520px] w-[520px] animate-drift rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.16),transparent_70%)] blur-3xl"
        style={{ animationDelay: "-14s", animationDuration: "40s" }}
      />

      {/* Radar rings */}
      <svg className="absolute right-[8%] top-[12%] h-72 w-72 opacity-20" viewBox="0 0 200 200" fill="none">
        {[40, 70, 100].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} stroke="#00E5FF" strokeWidth="0.5" />
        ))}
        <line x1="100" y1="0" x2="100" y2="200" stroke="#00E5FF" strokeWidth="0.3" />
        <line x1="0" y1="100" x2="200" y2="100" stroke="#00E5FF" strokeWidth="0.3" />
      </svg>

      {/* Particles — denser, varied sizes & hues */}
      {Array.from({ length: 36 }).map((_, i) => {
        const size = (i % 4 === 0 ? 2 : 1) + (i % 3 === 0 ? 0.5 : 0);
        const hue = i % 5 === 0 ? "#FF1801" : i % 3 === 0 ? "#00E5FF" : "rgba(255,255,255,0.55)";
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              top: `${(i * 53) % 100}%`,
              left: `${(i * 37) % 100}%`,
              width: `${size}px`,
              height: `${size}px`,
              background: hue,
              boxShadow: `0 0 ${size * 4}px ${hue}`,
              opacity: 0.55,
              animation: `float-particle ${9 + (i % 7)}s ease-in-out ${i * 0.35}s infinite`,
            }}
          />
        );
      })}

      {/* Diagonal scanline sweep */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF1801]/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00E5FF]/50 to-transparent" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#000_110%)]" />
    </div>
  );
});
