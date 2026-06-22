export function MissionBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-carbon">
      {/* Blueprint grid */}
      <div className="absolute inset-0 bg-blueprint opacity-40" />
      {/* Ambient glows */}
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,24,1,0.25),transparent_70%)] blur-3xl" />
      <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.18),transparent_70%)] blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.12),transparent_70%)] blur-3xl" />
      {/* Radar rings */}
      <svg className="absolute right-[8%] top-[12%] h-72 w-72 opacity-20" viewBox="0 0 200 200" fill="none">
        {[40, 70, 100].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} stroke="#00E5FF" strokeWidth="0.5" />
        ))}
        <line x1="100" y1="0" x2="100" y2="200" stroke="#00E5FF" strokeWidth="0.3" />
        <line x1="0" y1="100" x2="200" y2="100" stroke="#00E5FF" strokeWidth="0.3" />
      </svg>
      {/* Particles */}
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-white/40"
          style={{
            top: `${(i * 53) % 100}%`,
            left: `${(i * 37) % 100}%`,
            animation: `float-particle ${8 + (i % 6)}s ease-in-out ${i * 0.4}s infinite`,
          }}
        />
      ))}
      {/* Top + bottom red glow edges */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF1801]/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00E5FF]/40 to-transparent" />
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#000_100%)]" />
    </div>
  );
}
