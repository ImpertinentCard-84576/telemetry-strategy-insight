import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Award, Briefcase, ExternalLink, Github, GraduationCap, Mail,
  MapPin, Send, Trophy, User, Linkedin, Twitter,
} from "lucide-react";
import { SectionHeading } from "./Analytics";

/* ============ About ============ */
export function About() {
  return (
    <section id="about" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="DRIVER PROFILE" title="About the Engineer" />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="glass lg:col-span-2 p-6 sm:p-8">
            <p className="text-base leading-relaxed text-white/80 sm:text-lg">
              I'm a Data Analyst with a Formula 1 mindset — every decision is a millisecond,
              every dataset a strategic asset. I build production-grade pipelines, ship
              executive dashboards that ship revenue, and translate noisy telemetry into
              clear, defensible business strategy.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
              From SQL warehouses to ML forecasting, I work across the full analytics stack —
              architecting data models, designing visual systems, and partnering with
              executives to turn information into competitive advantage.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { l: "Experience", v: "6+ yrs" },
                { l: "Industries", v: "8" },
                { l: "Stakeholders", v: "120+" },
                { l: "Models Shipped", v: "40+" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="font-display text-xl font-bold text-white">{s.v}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-widest text-white/50">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-ferrari">
              <User className="h-3.5 w-3.5" /> Bio Card
            </div>
            <ul className="mt-5 space-y-4 text-sm text-white/80">
              {[
                { i: MapPin, l: "Location", v: "Remote · Worldwide" },
                { i: Briefcase, l: "Role", v: "Sr. Data Analyst" },
                { i: GraduationCap, l: "Education", v: "MSc Data Science" },
                { i: Mail, l: "Email", v: "hello@missionctrl.io" },
              ].map(({ i: Icon, l, v }) => (
                <li key={l} className="flex items-center gap-3 border-b border-white/5 pb-3 last:border-0">
                  <Icon className="h-4 w-4 shrink-0 text-telemetry" />
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-widest text-white/40">{l}</div>
                    <div className="truncate text-white">{v}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ Skills (telemetry bars) ============ */
const skills = [
  { n: "SQL", v: 95, c: "#FF1801" },
  { n: "Python", v: 92, c: "#00E5FF" },
  { n: "Power BI", v: 90, c: "#3B82F6" },
  { n: "Tableau", v: 88, c: "#00FF88" },
  { n: "Excel", v: 94, c: "#FF1801" },
  { n: "Machine Learning", v: 85, c: "#00E5FF" },
  { n: "Statistics", v: 89, c: "#3B82F6" },
];

export function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section ref={ref} id="skills" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="POWER UNIT"
          title="Skills · Telemetry Output"
          subtitle="Calibrated performance across the analytics stack."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {skills.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass group p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold uppercase tracking-wider text-white">{s.n}</span>
                <span className="font-mono text-xs font-semibold tabular-nums" style={{ color: s.c }}>
                  {s.v}%
                </span>
              </div>
              <div className="relative mt-3 h-2 overflow-hidden rounded-full bg-white/5">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.05)_0_1px,transparent_1px_10%)]" />
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${s.v}%` } : {}}
                  transition={{ duration: 1.2, delay: 0.2 + i * 0.06, ease: "easeOut" }}
                  className="relative h-full rounded-full transition-all group-hover:brightness-125"
                  style={{
                    background: `linear-gradient(90deg, ${s.c}, ${s.c}aa)`,
                    boxShadow: `0 0 18px ${s.c}88`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Projects ============ */
const projects = [
  {
    t: "Revenue Forecasting Engine",
    d: "Time-series forecasting platform predicting quarterly revenue across 12 product lines with 96.9% accuracy.",
    s: ["Python", "Prophet", "SQL", "Airflow"],
    g: "linear-gradient(135deg,#FF1801,#7a0a00)",
  },
  {
    t: "Executive Sales Dashboard",
    d: "Real-time Power BI dashboard consolidating 14 data sources for C-suite decisions. Cut reporting time 87%.",
    s: ["Power BI", "DAX", "SQL Server"],
    g: "linear-gradient(135deg,#00E5FF,#0a4a5a)",
  },
  {
    t: "Customer Churn ML",
    d: "Production gradient-boosted classifier surfacing at-risk accounts. Retained $1.2M ARR in first quarter.",
    s: ["Python", "XGBoost", "MLflow"],
    g: "linear-gradient(135deg,#3B82F6,#1a3a7a)",
  },
  {
    t: "Supply Chain Telemetry",
    d: "Tableau control tower tracking 220+ KPIs across global logistics. Live latency under 30 seconds.",
    s: ["Tableau", "Snowflake", "dbt"],
    g: "linear-gradient(135deg,#00FF88,#0a5a3a)",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="RACE LOG"
          title="Featured Projects"
          subtitle="Selected work from the pit lane."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass group overflow-hidden p-0 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,24,1,0.15)]"
            >
              <div className="relative p-2.5">
                <div
                  className="relative aspect-[16/9] w-full overflow-hidden rounded-xl ring-1 ring-inset ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_24px_-12px_rgba(0,0,0,0.7)]"
                  style={{ background: p.g }}
                >
                  <div className="absolute inset-0 scale-100 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.25),transparent_50%)]" />
                    <div className="absolute inset-0 bg-blueprint opacity-20" />
                    <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 400 200" fill="none">
                      <path d="M0 150 Q 80 40 160 110 T 320 80 T 400 130" stroke="white" strokeWidth="1.5" fill="none" />
                    </svg>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute left-3 top-3 rounded-md border border-white/20 bg-black/50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-white backdrop-blur">
                    Lap {String(i + 1).padStart(2, "0")}
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6 pt-3">
                <h3 className="font-display text-lg font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-ferrari">{p.t}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/65">{p.d}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.s.map((tag) => (
                    <span key={tag} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[10px] font-medium tracking-wide text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-2">
                  <a className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]" href="#">
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                  <a className="inline-flex items-center gap-1.5 rounded-lg border border-[#FF1801]/40 bg-[#FF1801]/10 px-3 py-2 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#FF1801]/20" href="#">
                    <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Experience / Timeline ============ */
const timeline = [
  { y: "2024 — Now", t: "Senior Data Analyst", o: "Apex Analytics", i: Briefcase, c: "#FF1801",
    d: "Leading data strategy for a $200M product portfolio. Built executive dashboards and ML revenue models." },
  { y: "2022 — 2024", t: "Data Analyst II", o: "Northwind Group", i: Briefcase, c: "#00E5FF",
    d: "Architected the central reporting warehouse. Cut weekly reporting cycles from 2 days to 90 minutes." },
  { y: "2021", t: "MSc Data Science", o: "Imperial College", i: GraduationCap, c: "#3B82F6",
    d: "Distinction. Thesis on probabilistic forecasting in retail demand." },
  { y: "2023", t: "Google Advanced Data Analytics", o: "Certification", i: Award, c: "#00FF88",
    d: "Completed full specialization with hands-on capstone." },
  { y: "2024", t: "Awwwards · Analytics Site of the Year", o: "Recognition", i: Trophy, c: "#FF1801",
    d: "Honored for a public-sector transparency dashboard." },
];

export function Experience() {
  return (
    <section id="experience" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="STINT HISTORY"
          title="Experience & Milestones"
          subtitle="Career timeline · education · certifications · achievements."
        />
        <div className="relative mt-12 pl-8 sm:pl-12">
          <div className="absolute left-2 top-0 h-full w-px bg-gradient-to-b from-[#FF1801] via-[#00E5FF] to-transparent sm:left-4" />
          {timeline.map((t, i) => {
            const Icon = t.i;
            return (
              <motion.div
                key={t.t + i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative mb-8 last:mb-0"
              >
                <div
                  className="absolute -left-[26px] grid h-6 w-6 place-items-center rounded-full border-2 bg-[#0a0a0a] sm:-left-[34px]"
                  style={{ borderColor: t.c, boxShadow: `0 0 16px ${t.c}88` }}
                >
                  <Icon className="h-3 w-3" style={{ color: t.c }} />
                </div>
                <div className="glass p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-widest" style={{ color: t.c }}>
                      {t.y}
                    </span>
                    <span className="text-[11px] text-white/40">·</span>
                    <span className="text-xs text-white/60">{t.o}</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">{t.t}</h3>
                  <p className="mt-2 text-sm text-white/65">{t.d}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============ Blog ============ */
const posts = [
  { t: "Building Forecasts Engineers Trust", d: "Designing forecasting systems with explainable confidence intervals.", r: "8 min" },
  { t: "Power BI at Pit-Wall Speed", d: "Performance patterns for sub-second enterprise dashboards.", r: "6 min" },
  { t: "SQL Patterns for Telemetry Data", d: "Window functions, gaps & islands, and high-cardinality joins.", r: "11 min" },
];
export function Blog() {
  return (
    <section id="blog" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="DEBRIEF" title="Field Notes & Articles" />
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {posts.map((p, i) => (
            <motion.a
              key={p.t}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass group block p-5 transition-all hover:-translate-y-1 hover:border-[#00E5FF]/40 hover:shadow-[0_0_30px_rgba(0,229,255,0.18)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-telemetry">Article {i + 1}</span>
                <span className="text-[10px] text-white/40">{p.r} read</span>
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-white group-hover:text-telemetry">{p.t}</h3>
              <p className="mt-2 text-sm text-white/60">{p.d}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-white/80">
                Read more <ExternalLink className="h-3 w-3" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Contact ============ */
export function Contact() {
  return (
    <section id="contact" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="RADIO CHECK"
          title="Open the Comms"
          subtitle="Have a project, role, or strategy challenge? Send a transmission."
        />
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          onSubmit={(e) => e.preventDefault()}
          className="glass-strong mt-12 grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 sm:p-8"
        >
          <Field label="Name" placeholder="Lewis Hamilton" />
          <Field label="Email" type="email" placeholder="you@team.com" />
          <Field label="Subject" placeholder="Strategy debrief" className="sm:col-span-2" />
          <div className="sm:col-span-2">
            <label className="font-mono text-[11px] uppercase tracking-widest text-white/50">Message</label>
            <textarea
              rows={5}
              placeholder="Tell me about the race you're trying to win…"
              className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-all focus:border-[#FF1801]/60 focus:bg-white/10 focus:shadow-[0_0_30px_rgba(255,24,1,0.2)]"
            />
          </div>
          <div className="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF1801] to-[#c01400] px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white shadow-[0_0_30px_rgba(255,24,1,0.5)] transition-all hover:scale-[1.03] hover:shadow-[0_0_50px_rgba(255,24,1,0.8)]"
            >
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              Send Transmission
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, className = "", ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; className?: string }) {
  return (
    <div className={className}>
      <label className="font-mono text-[11px] uppercase tracking-widest text-white/50">{label}</label>
      <input
        {...rest}
        className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-all focus:border-[#FF1801]/60 focus:bg-white/10 focus:shadow-[0_0_24px_rgba(255,24,1,0.2)]"
      />
    </div>
  );
}

/* ============ Footer ============ */
export function Footer() {
  return (
    <footer className="relative border-t border-white/5 px-5 py-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-[#FF1801] font-display text-[10px] font-black text-white">DA</span>
          <span className="font-mono text-xs uppercase tracking-widest text-white/50">
            © {new Date().getFullYear()} Mission Control · Built for Speed
          </span>
        </div>
        <div className="flex items-center gap-2">
          {[
            { i: Linkedin, l: "LinkedIn" },
            { i: Github, l: "GitHub" },
            { i: Twitter, l: "X" },
            { i: Mail, l: "Email" },
          ].map(({ i: Icon, l }) => (
            <a
              key={l}
              href="#"
              aria-label={l}
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition-all hover:-translate-y-0.5 hover:border-[#FF1801]/40 hover:text-white hover:shadow-[0_0_20px_rgba(255,24,1,0.35)]"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
