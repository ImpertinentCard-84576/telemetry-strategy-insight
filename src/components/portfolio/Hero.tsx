import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, MessageSquare } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const quickFacts = [
  { label: "Role", value: "Senior Data Analyst" },
  { label: "Experience", value: "6+ years" },
  { label: "Location", value: "Remote / Worldwide" },
  { label: "Focus", value: "BI · ML · Strategy" },
];

const techs = [
  "SQL", "Python", "Power BI", "Tableau", "Excel",
  "Machine Learning", "Statistics", "Data Visualization",
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Ambient lighting */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[8%] top-[18%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,24,1,0.10),transparent_65%)] blur-3xl" />
        <div className="absolute right-[6%] bottom-[8%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.08),transparent_65%)] blur-3xl" />
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 lg:grid-cols-2 lg:gap-10 lg:px-8">
        {/* LEFT */}
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/70 backdrop-blur"
          >
            <span className="relative h-2 w-2 rounded-full bg-[#00FF88]" />
            Available for Data & Analytics roles
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="mb-4"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">Senior Data Analyst · Open to Work</p>
            <h1 className="font-display text-[clamp(2.25rem,6vw,4.75rem)] font-black leading-[1.02] tracking-tight text-white">
              Turning{" "}
              <span className="text-ferrari drop-shadow-[0_0_18px_rgba(255,24,1,0.35)]">data</span> into
              <br className="hidden sm:block" />{" "}
              measurable business outcomes.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            I help product, finance, and operations teams make confident decisions with{" "}
            <span className="text-white">SQL, Python, Power BI, Tableau,</span> and{" "}
            <span className="text-white">Machine Learning</span> — shipping dashboards and models that move revenue, cost, and risk.
          </motion.p>

          {/* Quick facts */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {quickFacts.map((f) => (
              <div
                key={f.label}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 backdrop-blur"
              >
                <div className="font-mono text-[10px] uppercase tracking-widest text-white/45">{f.label}</div>
                <div className="mt-0.5 text-sm font-semibold text-white">{f.value}</div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#FF2818] to-[#c01400] px-5 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_4px_12px_-2px_rgba(255,24,1,0.35),0_2px_4px_rgba(0,0,0,0.35)] transition-[transform,box-shadow,background] duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_20px_-4px_rgba(255,24,1,0.45),0_2px_6px_rgba(0,0,0,0.4)] active:translate-y-0 active:scale-[0.99]"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]"
            >
              <MessageSquare className="h-4 w-4" />
              Contact Me
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]"
              aria-label="Download resume"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white/80 transition-all hover:-translate-y-0.5 hover:border-[#0A66C2]/50 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-[#0A66C2]" />
              LinkedIn
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white/80 transition-all hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="mailto:hello@missionctrl.io"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white/80 transition-all hover:-translate-y-0.5 hover:border-[#FF1801]/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
              hello@missionctrl.io
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {techs.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 backdrop-blur"
              >
                {t}
              </span>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Telemetry Scanner */}
        <TelemetryScanner />
      </div>
    </section>
  );
}

function TelemetryScanner() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
      className="relative mx-auto aspect-square w-full max-w-[480px]"
    >
      {/* Soft outer halo */}
      <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(255,24,1,0.12),transparent_60%)] blur-2xl" />
      {/* Static ring */}
      <div className="absolute -inset-2 rounded-full border border-[#FF1801]/20" />
      {/* Slow outer ring */}
      <div className="absolute inset-0 rounded-full border border-dashed border-white/15" style={{ animation: "spin-slow 90s linear infinite" }} />
      {/* Mid ring with ticks — static */}
      <svg className="absolute inset-4" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="96" stroke="rgba(0,229,255,0.4)" strokeWidth="0.6" strokeDasharray="2 4" />
        {Array.from({ length: 60 }).map((_, i) => (
          <line
            key={i}
            x1="100" y1="4" x2="100" y2={i % 5 === 0 ? "12" : "8"}
            stroke={i % 5 === 0 ? "#FF1801" : "rgba(255,255,255,0.3)"}
            strokeWidth={i % 5 === 0 ? "1.2" : "0.6"}
            transform={`rotate(${i * 6} 100 100)`}
          />
        ))}
      </svg>
      {/* Inner static ring */}
      <div className="absolute inset-10 rounded-full border border-[#FF1801]/30" />
      {/* Profile image — telemetry frame */}
      <div className="group absolute inset-[18%] overflow-hidden rounded-full border border-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08),inset_0_0_30px_rgba(0,0,0,0.55),0_0_60px_rgba(255,24,1,0.25)] transition-all duration-500 hover:border-white/25 hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12),inset_0_0_30px_rgba(0,0,0,0.5),0_0_80px_rgba(255,24,1,0.35)]">
        <img
          src={profileImg}
          alt="Data Analyst portrait"
          width={768}
          height={768}
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FF1801]/20 via-transparent to-[#00E5FF]/10" />
        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
      </div>

      {/* HUD labels */}
      {[
        { t: "RPM 14.2K", top: "8%", left: "50%", color: "text-ferrari" },
        { t: "v 318 km/h", top: "50%", left: "92%", color: "text-telemetry" },
        { t: "ERS 86%", top: "92%", left: "50%", color: "text-neon" },
        { t: "GEAR 7", top: "50%", left: "2%", color: "text-white" },
      ].map((l) => (
        <div
          key={l.t}
          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-md border border-white/15 bg-black/70 px-2 py-1 font-mono text-[10px] tracking-wider backdrop-blur ${l.color}`}
          style={{ top: l.top, left: l.left }}
        >
          {l.t}
        </div>
      ))}

      {/* Corner brackets */}
      {["top-0 left-0 border-l-2 border-t-2", "top-0 right-0 border-r-2 border-t-2", "bottom-0 left-0 border-l-2 border-b-2", "bottom-0 right-0 border-r-2 border-b-2"].map((c) => (
        <span key={c} className={`absolute h-6 w-6 border-[#FF1801]/60 ${c}`} />
      ))}
    </motion.div>
  );
}
