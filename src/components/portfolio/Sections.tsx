import { motion, useInView, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { memo, useRef, useState } from "react";
import {
  Award, BarChart3, Briefcase, Code, Database, Download, ExternalLink, Github, GraduationCap, Lightbulb, Mail,
  MapPin, Send, Table, Trophy, User, Linkedin, Twitter, ArrowUpRight, Target, Wrench,
} from "lucide-react";
import { SectionHeading } from "./Analytics";

const careerProfile = [
  { icon: Target, label: "Current Role", value: "Associate — Data Analytics · Full-Time" },
  { icon: Briefcase, label: "Experience", value: "7-month Data Analyst Internship → Associate" },
  { icon: BarChart3, label: "What I Own", value: "Dashboards, KPI reporting & stakeholder analysis" },
  { icon: Award, label: "Availability", value: "Employed full-time · open to strong opportunities", highlight: true },
];

const technicalStack = [
  { category: "Query & Programming", accent: "#FF1801", items: ["SQL", "Python", "Pandas"] },
  { category: "Business Intelligence", accent: "#00E5FF", items: ["Power BI", "DAX", "Power Query"] },
  { category: "Spreadsheet Analysis", accent: "#3B82F6", items: ["Excel", "Pivot Tables", "XLOOKUP"] },
];

const coreCapabilities = [
  "SQL Reporting & Joins",
  "Exploratory Data Analysis",
  "Power BI Dashboards",
  "KPI & Business Reporting",
  "Data Cleaning & Validation",
  "Stakeholder Insight Delivery",
];

const portfolioSummary = [
  { icon: Briefcase, label: "Business Case Studies", value: "4" },
  { icon: BarChart3, label: "Dashboards Built", value: "3" },
  { icon: Database, label: "Core Tools", value: "SQL · Python · Power BI" },
  { icon: Trophy, label: "Documented Impact", value: "$3.6M+" },
];

export function About() {
  return (
    <section id="about" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="DRIVER PROFILE"
          title="Analytics Profile"
          subtitle="Role, stack, and the analytics work I deliver — at a glance."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Career Profile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="glass flex flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/15"
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-ferrari">
              <User className="h-3.5 w-3.5" /> Career Profile
            </div>
            <ul className="mt-5 flex-1 space-y-3">
              {careerProfile.map(({ icon: Icon, label, value, highlight }) => (
                <li key={label} className="flex items-start gap-3 border-b border-white/5 pb-3 last:border-0 last:pb-0">
                  <div className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5 ${highlight ? "text-[#00FF88]" : "text-telemetry"}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-widest text-white/65">{label}</div>
                    <div className={`mt-0.5 text-sm font-medium leading-snug ${highlight ? "text-[#00FF88]" : "text-white"}`}>{value}</div>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Technical Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="glass flex flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/15"
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-telemetry">
              <Database className="h-3.5 w-3.5" /> Technical Stack
            </div>
            <div className="mt-5 flex-1 space-y-4">
              {technicalStack.map((g) => (
                <div key={g.category}>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: g.accent }} />
                    <h3 className="text-[11px] font-semibold uppercase tracking-widest text-white/70">{g.category}</h3>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {g.items.map((item) => (
                      <span key={item} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[12px] font-medium text-white/80">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Core Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass flex flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/15"
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#00FF88]">
              <Target className="h-3.5 w-3.5" /> Core Capabilities
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {coreCapabilities.map((cap) => (
                <span key={cap} className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[12px] font-medium text-white/80 transition-colors hover:border-white/20 hover:bg-white/[0.08]">
                  <span className="h-1 w-1 rounded-full bg-[#00FF88]" />
                  {cap}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Portfolio Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="glass flex flex-col p-5 lg:col-span-3 transition-all duration-300 hover:-translate-y-1 hover:border-white/15"
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/60">
              <BarChart3 className="h-3.5 w-3.5" /> Portfolio Summary
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {portfolioSummary.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/20">
                  <Icon className="h-4 w-4 text-ferrari" />
                  <div className="mt-2 font-display text-xl font-bold text-white tabular-nums">{value}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-white/50">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ============ Recruiter Quick Facts ============ */
const quickFactsData: { label: string; value: string; sub?: string; isStatus?: boolean }[] = [
  { label: "Role", value: "Associate — Data Analytics", sub: "Full-time · reporting & BI" },
  { label: "Analytics Experience", value: "1+ year", sub: "7-month internship → Associate" },
  { label: "Primary Stack", value: "SQL · Python", sub: "Joins, CTEs, window functions, Pandas" },
  { label: "BI & Reporting", value: "Power BI · Excel", sub: "DAX, Power Query, pivot models" },
  { label: "Dashboards Built", value: "3 production dashboards", sub: "KPI, sales & operations reporting" },
  { label: "Reporting Cadence", value: "Weekly & monthly packs", sub: "Delivered to business stakeholders" },
  { label: "Location", value: "Remote / Hybrid", sub: "Open to relocation" },
  { label: "Availability", value: "Open to opportunities", sub: "Currently employed full-time", isStatus: true },

];

export function QuickFacts() {
  return (
    <section id="quick-facts" className="relative px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="RECRUITER BRIEF"
          title="Quick Facts"
          subtitle="Everything a hiring team needs in five seconds."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {quickFactsData.map((f) => (
            <div
              key={f.label}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-300 hover:border-white/20"
            >
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/65">
                {f.isStatus && <span className="h-1.5 w-1.5 rounded-full bg-[#00FF88]" />}
                {f.label}
              </div>
              <div className="mt-2 text-sm font-semibold text-white sm:text-[15px]">{f.value}</div>
              {f.sub && (
                <div className="mt-1 text-[11px] text-white/50">{f.sub}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Skills (grouped) ============ */
const skillGroups: { category: string; accent: string; items: string[] }[] = [
  { category: "Data Analysis", accent: "#FF1801", items: ["Exploratory Analysis", "Statistical Testing", "A/B Testing", "Forecasting", "Cohort Analysis"] },
  { category: "Business Intelligence", accent: "#00E5FF", items: ["Power BI", "Tableau", "Looker", "Data Modeling", "DAX"] },
  { category: "Programming", accent: "#3B82F6", items: ["Python", "Pandas", "NumPy", "scikit-learn", "R"] },
  { category: "Database", accent: "#00FF88", items: ["SQL", "PostgreSQL", "Snowflake", "BigQuery", "dbt"] },
  { category: "Visualization", accent: "#FF1801", items: ["Matplotlib", "Plotly", "Seaborn", "Dashboard Design", "Storytelling"] },
  { category: "Workflow & Tools", accent: "#00E5FF", items: ["Excel", "Git", "Airflow", "Jupyter", "Notion"] },
];

export function Skills() {
  return (
    <section id="skills" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="CORE STACK"
          title="Skills by Discipline"
          subtitle="Grouped by the work each tool delivers."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <motion.div
              key={g.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="glass p-5 transition-colors duration-300 hover:border-white/15"
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: g.accent }} />
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
                  {g.category}
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[12px] font-medium text-white/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Skills Evidence ============ */
const skillsEvidence = [
  {
    skill: "SQL",
    icon: Database,
    color: "#FF1801",
    evidence: ["Joins", "CTEs", "Window Functions", "Aggregations", "Data Cleaning"],
  },
  {
    skill: "Power BI",
    icon: BarChart3,
    color: "#00E5FF",
    evidence: ["DAX", "Power Query", "Data Modeling", "Interactive Dashboards"],
  },
  {
    skill: "Excel",
    icon: Table,
    color: "#3B82F6",
    evidence: ["Pivot Tables", "XLOOKUP", "Power Query", "Dashboarding"],
  },
  {
    skill: "Python",
    icon: Code,
    color: "#00FF88",
    evidence: ["Pandas", "Data Cleaning", "EDA", "Visualization"],
  },
];

export function SkillsEvidence() {
  return (
    <section id="skills-evidence" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="TECHNICAL EVIDENCE"
          title="Skills Evidence"
          subtitle="Specific techniques and methods applied per tool."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillsEvidence.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.skill}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass group flex flex-col p-5 transition-all duration-500 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5"
                    style={{ boxShadow: `0 0 20px ${s.color}33` }}
                  >
                    <Icon className="h-4 w-4" style={{ color: s.color }} />
                  </div>
                  <div className="font-display text-base font-bold uppercase tracking-wider text-white">{s.skill}</div>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {s.evidence.map((e) => (
                    <li key={e} className="flex items-start gap-2 text-sm text-white/70">
                      <span className="mt-1.5 h-1 w-1 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============ Projects — Case Studies ============ */
type Project = {
  t: string;
  tagline: string;
  problem: string;
  dataset: string;
  tools: string[];
  analysis: string;
  insight: string;
  impact: { v: string; l: string }[];
  domain: string;
  accent: string;
  g: string;
  viz: "line" | "bar" | "area" | "scatter";
  featured?: boolean;
  headline?: string;
};

const projects: Project[] = [
  {
    t: "Revenue Forecasting Engine",
    tagline: "Quarterly revenue prediction across 12 SKUs",
    problem: "Finance lacked a reliable 90-day forward view, leading to inventory overspend and missed quarterly guidance.",
    dataset: "4.2M order rows · 36 months · 12 product lines · 8 regions",
    tools: ["Python", "Prophet", "SQL", "Airflow", "dbt"],
    analysis: "Built seasonal decomposition models with holiday regressors; backtested 24 weekly cohorts; deployed via Airflow with drift monitoring.",
    insight: "Promo-driven demand peaks were under-forecast by 18% — a one-week pull-forward signal predicted 73% of stockouts.",
    impact: [
      { v: "96.9%", l: "Accuracy" },
      { v: "$2.4M", l: "Inventory saved" },
      { v: "-31%", l: "Stockouts" },
    ],
    domain: "FINANCE · FORECASTING",
    accent: "#FF1801",
    g: "linear-gradient(135deg,#FF1801,#7a0a00)",
    viz: "line",
    featured: true,
    headline: "Saved $2.4M in inventory at 96.9% forecast accuracy",
  },
  {
    t: "Executive Sales Dashboard",
    tagline: "Real-time C-suite reporting across 14 sources",
    problem: "Weekly executive packs took 16 analyst-hours to assemble and were stale by Monday morning.",
    dataset: "14 source systems · 220 measures · 5-year history · refreshed hourly",
    tools: ["Power BI", "DAX", "SQL Server", "Azure"],
    analysis: "Modeled a star schema in Azure, wrote 80+ DAX measures, designed role-based row-level security for 9 business units.",
    insight: "Two regions accounted for 64% of margin variance — a previously unmeasured channel-mix effect.",
    impact: [
      { v: "-87%", l: "Reporting time" },
      { v: "9", l: "BU rollouts" },
      { v: "<2s", l: "Query p95" },
    ],
    domain: "BI · EXECUTIVE",
    accent: "#00E5FF",
    g: "linear-gradient(135deg,#00E5FF,#0a4a5a)",
    viz: "bar",
    headline: "Cut executive reporting time by 87% across 9 business units",
  },
  {
    t: "Customer Churn ML",
    tagline: "Production classifier surfacing at-risk accounts",
    problem: "Account managers found out about churn after it happened, with no early-warning system on a $40M ARR base.",
    dataset: "1.1M customer-months · 180 features · 24-month label window",
    tools: ["Python", "XGBoost", "MLflow", "FastAPI"],
    analysis: "Engineered behavioral and billing features; tuned gradient-boosted classifier; deployed scoring API with SHAP explanations.",
    insight: "Support-ticket sentiment in the last 14 days outperformed usage decay as the strongest churn signal.",
    impact: [
      { v: "$1.2M", l: "ARR retained" },
      { v: "0.91", l: "ROC-AUC" },
      { v: "+34%", l: "Save rate" },
    ],
    domain: "MACHINE LEARNING",
    accent: "#3B82F6",
    g: "linear-gradient(135deg,#3B82F6,#1a3a7a)",
    viz: "area",
    headline: "Retained $1.2M ARR with a 0.91 ROC-AUC churn classifier",
  },
  {
    t: "Supply Chain Telemetry",
    tagline: "Global logistics control tower · 220+ KPIs",
    problem: "Operations had no single view of in-transit risk across 6 carriers and 40 distribution centers.",
    dataset: "9M shipment events · 6 carrier feeds · 40 DCs · 30s refresh",
    tools: ["Tableau", "Snowflake", "dbt", "Kafka"],
    analysis: "Built event-stream models in dbt; designed an exception-first Tableau workspace with drill-paths to shipment level.",
    insight: "73% of late deliveries clustered into 4 lane-carrier pairs — a fixable contractual problem, not a network one.",
    impact: [
      { v: "-22%", l: "Late shipments" },
      { v: "30s", l: "Latency" },
      { v: "220+", l: "KPIs tracked" },
    ],
    domain: "OPERATIONS · LOGISTICS",
    accent: "#00FF88",
    g: "linear-gradient(135deg,#00FF88,#0a5a3a)",
    viz: "scatter",
    headline: "Reduced late shipments by 22% across 40 distribution centers",
  },
];

export function Projects() {
  const laneRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: laneRef,
    offset: ["start 85%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 30, mass: 0.4 });

  const featured = projects.filter((p) => p.featured);
  const regular = projects.filter((p) => !p.featured);
  const ordered = [...featured, ...regular];

  return (
    <section id="projects" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="RACE LOG"
          title="Featured Case Studies"
          subtitle="Business impact first — problem, solution, and measurable outcome."
        />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { v: "4", l: "Case Studies" },
            { v: "$3.6M+", l: "Business Impact" },
            { v: "96.9%", l: "Peak Accuracy" },
            { v: "220+", l: "KPIs Tracked" },
          ].map((s) => (
            <div key={s.l} className="glass p-4">
              <div className="font-display text-2xl font-black text-ferrari tabular-nums">{s.v}</div>
              <div className="mt-1 text-[10px] uppercase tracking-widest text-white/50">{s.l}</div>
            </div>
          ))}
        </div>

        {/* ===== Pit lane ===== */}
        <div ref={laneRef} className="relative mt-12 pl-8 sm:pl-12 lg:pl-16">
          {/* Track */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-2 w-[14px] sm:left-3 lg:left-4">
            {/* Asphalt */}
            <div className="absolute inset-y-0 left-1/2 w-[14px] -translate-x-1/2 rounded-full bg-gradient-to-b from-white/[0.07] via-white/[0.04] to-transparent ring-1 ring-inset ring-white/[0.06]" />
            {/* Dashed centre line */}
            <div
              className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 opacity-40"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, rgba(255,255,255,0.5) 0 10px, transparent 10px 24px)",
              }}
            />
            {/* Scroll-driven progress line */}
            <motion.div
              className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 origin-top rounded-full"
              style={{
                scaleY: reduce ? 1 : progress,
                background: "linear-gradient(to bottom, #FF1801, #00E5FF)",
                boxShadow: "0 0 10px rgba(255,24,1,0.35)",
              }}
            />
            {/* Moving track-line accent */}
            {!reduce && (
              <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 overflow-hidden">
                <div className="animate-lane-sweep absolute left-0 h-24 w-full bg-gradient-to-b from-transparent via-white/70 to-transparent" />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-8 lg:gap-10">
            {ordered.map((p, i) => (
              <PitStop key={p.t} p={p} index={projects.indexOf(p)} order={i} reduce={!!reduce} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PitStop({ p, index, order, reduce }: { p: Project; index: number; order: number; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [18, -18]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className="relative"
    >
      {/* Station marker */}
      <div aria-hidden className="pointer-events-none absolute top-8 -left-8 sm:-left-12 lg:-left-16">
        <div className="relative flex items-center" style={{ height: 0 }}>
          <span
            className={`absolute left-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:left-[12px] lg:left-[16px] ${
              p.featured ? "h-4 w-4" : "h-2.5 w-2.5"
            }`}
            style={{
              background: p.accent,
              boxShadow: `0 0 0 3px rgba(5,5,5,0.9), 0 0 12px ${p.accent}66`,
            }}
          />
          <span
            className="absolute left-[9px] h-px -translate-y-1/2 sm:left-[12px] lg:left-[16px]"
            style={{
              width: p.featured ? 34 : 26,
              background: `linear-gradient(90deg, ${p.accent}99, transparent)`,
            }}
          />
        </div>
      </div>

      {/* Station label */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, delay: order * 0.05 }}
        className="mb-2.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45"
      >
        <span style={{ color: p.accent }}>PIT {String(index + 1).padStart(2, "0")}</span>
        <span className="h-px w-6 bg-white/15" />
        <span>{p.featured ? "Main Stop" : "Secondary Stop"}</span>
      </motion.div>

      <motion.article
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-70px" }}
        transition={{ duration: 0.55, delay: order * 0.07, ease: [0.16, 1, 0.3, 1] }}
        className={`glass group relative flex w-full flex-col overflow-hidden p-0 transition-all duration-500 hover:-translate-y-1 hover:border-white/18 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)] ${
          p.featured ? "lg:min-h-[620px]" : "lg:ml-10 lg:min-h-[580px] lg:max-w-[920px]"
        }`}
        style={{ "--project-accent": p.accent } as React.CSSProperties}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-70 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `linear-gradient(90deg, transparent, ${p.accent}, transparent)` }}
        />
        <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
          {/* Dashboard preview */}
          <div
            className={`relative shrink-0 p-2.5 ${
              p.featured ? "lg:w-[48%]" : "lg:w-[42%]"
            }`}
          >
            <div
              className={`relative w-full overflow-hidden rounded-xl ring-1 ring-inset ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_32px_-14px_rgba(0,0,0,0.75)] ${
                p.featured ? "aspect-[16/10] lg:aspect-auto lg:h-full" : "aspect-[16/9] lg:aspect-auto lg:h-full"
              }`}
              style={{ background: p.g }}
            >
              <div className="absolute inset-0 scale-100 transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                <DashboardPreview viz={p.viz} accent={p.accent} />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
              {/* Top chrome */}
              <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 rounded-md border border-white/15 bg-black/50 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-white/90 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00FF88]/80" />
                  {p.domain}
                </div>
                <div className="flex items-center gap-1.5">
                  {p.featured && (
                    <div
                      className="rounded-md border px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest backdrop-blur"
                      style={{
                        borderColor: `${p.accent}66`,
                        background: `${p.accent}1f`,
                        color: p.accent,
                      }}
                    >
                      ★ Featured
                    </div>
                  )}
                  <div className="rounded-md border border-white/15 bg-black/50 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-white/60 backdrop-blur">
                    Case {String(index + 1).padStart(2, "0")}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="flex min-w-0 flex-1 flex-col px-5 pb-5 pt-2 sm:px-6 sm:pb-6 lg:p-6">
            {/* Title */}
            <div>
              <h3
                className={`font-display font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[var(--project-accent)] ${p.featured ? "text-2xl" : "text-xl"}`}
              >
                {p.t}
              </h3>
              <p className="mt-1 text-sm leading-snug text-white/55">{p.tagline}</p>
              {p.headline && (
                <p
                  className="mt-3 rounded-lg border-l-2 bg-white/[0.02] px-3 py-2 text-sm font-medium leading-snug text-white/85"
                  style={{ borderColor: p.accent }}
                >
                  {p.headline}
                </p>
              )}
            </div>

            {/* Impact */}
            <div className="mt-5">
              <SectionLabel icon={Trophy} label="Business Impact" />
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {p.impact.map((k, ki) => (
                  <div
                    key={k.l}
                    className={`rounded-lg border px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ${ki === 0 ? "" : "border-white/10 bg-white/[0.03]"}`}
                    style={ki === 0 ? { borderColor: `${p.accent}55`, background: `${p.accent}12` } : undefined}
                  >
                    <div
                      className={`font-display font-black tabular-nums leading-none ${ki === 0 ? (p.featured ? "text-xl" : "text-lg") : "text-lg"}`}
                      style={{ color: p.accent }}
                    >
                      {k.v}
                    </div>
                    <div className="mt-1.5 font-mono text-[9px] uppercase tracking-widest text-white/65">
                      {k.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Business case */}
            <div className="mt-5 border-t border-white/5 pt-5">
              <SectionLabel icon={Target} label="Business Case" />
              <dl className="mt-2.5 space-y-2.5">
                <CaseRow icon={Target} label="Problem" color={p.accent}>{p.problem}</CaseRow>
                <CaseRow icon={Wrench} label="Solution" color={p.accent}>{p.analysis}</CaseRow>
                <CaseRow icon={Lightbulb} label="Insight" color={p.accent}>{p.insight}</CaseRow>
              </dl>
              <div className="mt-2.5 flex items-start gap-1.5 font-mono text-[10px] leading-snug text-white/65">
                <Database className="mt-px h-3 w-3 shrink-0" />
                <span>{p.dataset}</span>
              </div>
            </div>

            {/* Tools */}
            <div className="mt-5">
              <SectionLabel icon={Wrench} label="Tools" />
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {p.tools.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] font-medium tracking-wide text-white/80 transition-colors hover:border-white/20 hover:bg-white/[0.08]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs — disabled until real destinations are wired up */}
            <div className="mt-auto flex items-center gap-2 border-t border-white/5 pt-5">
              <button
                type="button"
                disabled
                title="Code repository coming soon"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-3 text-xs font-semibold text-white/40 cursor-not-allowed"
              >
                <Github className="h-3.5 w-3.5" /> Code
              </button>
              <button
                type="button"
                disabled
                title="Live demo coming soon"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-3 text-xs font-semibold text-white/40 cursor-not-allowed"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Live
              </button>
              <button
                type="button"
                disabled
                title="Case study coming soon"
                className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-xs font-semibold text-white/40 cursor-not-allowed"
              >
                Case Study <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function SectionLabel({ icon: Icon, label }: { icon: typeof Target; label: string }) {
  return (
    <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/65">
      <Icon className="h-3 w-3" />
      {label}
    </div>
  );
}

function CaseRow({
  icon: Icon, label, color, children,
}: { icon: typeof Target; label: string; color: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[72px_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[80px_minmax(0,1fr)]">
      <dt className="flex items-center gap-1.5 pt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
        <Icon className="h-3 w-3 shrink-0" style={{ color }} />
        <span className="truncate">{label}</span>
      </dt>
      <dd className="min-w-0 break-words text-[13px] leading-snug text-white/80">{children}</dd>
    </div>
  );
}

const DashboardPreview = memo(function DashboardPreview({ viz, accent }: { viz: Project["viz"]; accent: string }) {
  return (
    <div className="absolute inset-0">
      {/* grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.08) 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* axis */}
      <div className="absolute inset-x-6 bottom-8 h-px bg-white/25" />
      <div className="absolute bottom-8 left-6 top-12 w-px bg-white/25" />

      {viz === "line" && (
        <svg aria-hidden focusable="false" className="absolute inset-0 h-full w-full" viewBox="0 0 400 220" preserveAspectRatio="none">
          <path d="M30 170 L 70 150 L 110 155 L 150 120 L 190 130 L 230 95 L 270 100 L 310 70 L 350 60 L 380 45"
                stroke="white" strokeOpacity="0.55" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
          <path d="M30 180 L 70 160 L 110 165 L 150 130 L 190 140 L 230 105 L 270 110 L 310 78 L 350 65 L 380 52"
                stroke={accent} strokeWidth="2.5" fill="none" />
        </svg>
      )}
      {viz === "bar" && (
        <svg aria-hidden focusable="false" className="absolute inset-0 h-full w-full" viewBox="0 0 400 220" preserveAspectRatio="none">
          {[60, 90, 75, 120, 100, 145, 130, 170, 155, 190].map((h, i) => (
            <rect key={i} x={30 + i * 36} y={200 - h} width="22" height={h} rx="3"
                  fill={accent} fillOpacity={0.85} />
          ))}
        </svg>
      )}
      {viz === "area" && (
        <svg aria-hidden focusable="false" className="absolute inset-0 h-full w-full" viewBox="0 0 400 220" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`a-${accent}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.55" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M30 180 L 70 150 L 110 165 L 150 110 L 190 130 L 230 80 L 270 95 L 310 60 L 350 75 L 380 50 L 380 200 L 30 200 Z"
                fill={`url(#a-${accent})`} />
          <path d="M30 180 L 70 150 L 110 165 L 150 110 L 190 130 L 230 80 L 270 95 L 310 60 L 350 75 L 380 50"
                stroke={accent} strokeWidth="2" fill="none" />
        </svg>
      )}
      {viz === "scatter" && (
        <svg aria-hidden focusable="false" className="absolute inset-0 h-full w-full" viewBox="0 0 400 220" preserveAspectRatio="none">
          {Array.from({ length: 28 }).map((_, i) => {
            const x = 40 + ((i * 53) % 330);
            const y = 40 + ((i * 91) % 150);
            const r = 3 + ((i * 7) % 6);
            return <circle key={i} cx={x} cy={y} r={r} fill={accent} fillOpacity={0.55 + (i % 4) * 0.1} />;
          })}
        </svg>
      )}

      {/* floating KPI tile */}
      <div className="absolute right-4 top-4 rounded-md border border-white/20 bg-black/55 px-2.5 py-1.5 backdrop-blur">
        <div className="font-mono text-[9px] uppercase tracking-widest text-white/55">Trend</div>
        <div className="font-display text-sm font-bold text-white tabular-nums">+18.4%</div>
      </div>
    </div>
  );
});


/* ============ Experience / Timeline ============ */
const timeline: { y: string; t: string; o: string; i: typeof Briefcase; c: string; d: string; a?: string[] }[] = [
  { y: "Current", t: "Associate — Data Analytics", o: "Full-Time", i: Briefcase, c: "#FF1801",
    d: "Owns recurring business reporting and dashboard delivery for stakeholder teams.",
    a: [
      "Builds and maintains Power BI dashboards used for weekly and monthly business reviews",
      "Writes SQL for reporting datasets — joins, CTEs and window functions",
      "Automates recurring Excel reporting, cutting manual prep time each cycle",
      "Translates analysis into clear recommendations for non-technical stakeholders",
    ] },
  { y: "Completed", t: "Data Analyst Intern", o: "7 Months", i: Briefcase, c: "#00E5FF",
    d: "End-to-end analytics delivery; promoted into the Associate — Data Analytics role.",
    a: [
      "Cleaned and validated raw business datasets before analysis",
      "Ran exploratory analysis in Python (Pandas) to surface trends and outliers",
      "Delivered first dashboard set adopted by the reporting team",
    ] },
  { y: "Certified", t: "Microsoft Data Visualization with Power BI", o: "Certification", i: Award, c: "#00E5FF",
    d: "Microsoft certification covering Power BI dashboard design, modeling, and reporting." },
  { y: "Certified", t: "Microsoft Data Analysis with Excel", o: "Certification", i: Award, c: "#3B82F6",
    d: "Microsoft certification covering Excel-based data analysis, pivots, and reporting." },
  { y: "Graduated", t: "Bachelor of Engineering", o: "Degree", i: GraduationCap, c: "#00FF88",
    d: "Undergraduate engineering degree — foundation in analytical and structured problem-solving." },
];


export function Experience() {
  return (
    <section id="experience" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="STINT HISTORY"
          title="Experience & Milestones"
          subtitle="Achievements by role, plus education and certifications."
        />
        <div className="relative mt-12">
          {/* Vertical rail — sits at x=12px (center of the 24px icon column) */}
          <div className="absolute left-3 top-3 bottom-3 w-px bg-gradient-to-b from-[#FF1801] via-[#00E5FF] to-transparent" aria-hidden />
          <ul className="space-y-8">
            {timeline.map((t, i) => {
              const Icon = t.i;
              return (
                <motion.li
                  key={t.t + i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative flex items-start gap-5 pl-10 sm:pl-12"
                >
                  {/* Icon — absolutely positioned so its 24px width sits on x=0..24 (center=12) matching the rail */}
                  <div
                    className="absolute left-0 top-1 grid h-6 w-6 place-items-center rounded-full border-2 bg-[#0a0a0a]"
                    style={{ borderColor: t.c, boxShadow: `0 0 16px ${t.c}88` }}
                  >
                    <Icon className="h-3 w-3" style={{ color: t.c }} />
                  </div>
                  <div className="glass w-full p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-widest" style={{ color: t.c }}>
                        {t.y}
                      </span>
                      <span className="text-[11px] text-white/55">·</span>
                      <span className="text-xs text-white/60">{t.o}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">{t.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{t.d}</p>
                    {t.a && (
                      <ul className="mt-3 space-y-1.5 border-t border-white/5 pt-3">
                        {t.a.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[13px] leading-snug text-white/75">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: t.c }} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                  </div>
                </motion.li>
              );
            })}
          </ul>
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
            <motion.div
              key={p.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass block p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-telemetry">Article {i + 1}</span>
                <span className="text-[10px] text-white/65">{p.r} read</span>
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-white">{p.t}</h3>
              <p className="mt-2 text-sm text-white/60">{p.d}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/50">
                Coming soon
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Contact ============ */
const EMAIL = "kiranraja164@gmail.com";

const contactChannels: {
  icon: typeof Mail; label: string; value: string; href: string; download?: string; external?: boolean;
}[] = [
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/kiran-raja-k-b91975179", href: "https://www.linkedin.com/in/kiran-raja-k-b91975179/", external: true },
  { icon: Github, label: "GitHub", value: "github.com/ImpertinentCard-84576", href: "https://github.com/ImpertinentCard-84576", external: true },
  { icon: Download, label: "Resume", value: "Download PDF", href: "/resume.pdf", download: "Resume.pdf" },
];

type FormStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof values, string>>>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  const update = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof typeof values, string>> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Enter a valid email address.";
    if (!values.message.trim()) next.message = "Please write a short message.";
    else if (values.message.trim().length < 10) next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    if (!validate()) return;
    setStatus("submitting");
    try {
      const subject = encodeURIComponent(values.subject.trim() || `Message from ${values.name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
      );
      // Open the user's mail client as a reliable, dependency-free transport.
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      setTimeout(() => {
        setStatus("success");
        setValues({ name: "", email: "", subject: "", message: "" });
      }, 400);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="RADIO CHECK"
          title="Open the Comms"
          subtitle="Currently working as Associate — Data Analytics. Open to conversations, collaborations, and questions. Reply within 24 hours."
        />

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {contactChannels.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                {...(c.download ? { download: c.download } : {})}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="glass flex flex-col p-4 transition-all hover:-translate-y-0.5 hover:border-white/20"
              >
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-white/50">
                  <Icon className="h-3.5 w-3.5 text-ferrari" />
                  {c.label}
                </div>
                <div className="mt-2 text-sm font-semibold text-white">{c.value}</div>
              </motion.a>
            );
          })}
        </div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          noValidate
          className="glass-strong mt-8 grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 sm:p-8"
        >
          <Field label="Name" name="name" required value={values.name} onChange={update("name")} error={errors.name} placeholder="Lewis Hamilton" />
          <Field label="Email" name="email" type="email" required value={values.email} onChange={update("email")} error={errors.email} placeholder="you@team.com" />
          <Field label="Subject" name="subject" value={values.subject} onChange={update("subject")} placeholder="Strategy debrief" className="sm:col-span-2" />
          <div className="sm:col-span-2">
            <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-widest text-white/50">
              Message <span className="text-ferrari">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={values.message}
              onChange={update("message")}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              placeholder="Tell me about the race you're trying to win…"
              className={`mt-2 w-full resize-none rounded-xl border bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/55 outline-none transition-all focus:bg-white/10 ${
                errors.message ? "border-ferrari/60 focus:border-ferrari" : "border-white/10 focus:border-[#FF1801]/60 focus:shadow-[0_0_30px_rgba(255,24,1,0.2)]"
              }`}
            />
            {errors.message && (
              <p id="message-error" className="mt-1.5 text-xs text-ferrari" role="alert">{errors.message}</p>
            )}
          </div>
          <div className="sm:col-span-2 flex flex-wrap items-center justify-end gap-4">
            {status === "success" && (
              <p className="mr-auto text-xs font-medium text-[#00FF88]" role="status">
                Message ready in your mail client — thanks for reaching out.
              </p>
            )}
            {status === "error" && (
              <p className="mr-auto text-xs font-medium text-ferrari" role="alert">
                Something went wrong. Please email {EMAIL} directly.
              </p>
            )}
            <button
              type="submit"
              disabled={status === "submitting"}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#FF2818] to-[#c01400] px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_24px_-10px_rgba(255,24,1,0.55)] transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
            >
              <Send className={`h-4 w-4 transition-transform ${status === "submitting" ? "animate-pulse" : "group-hover:translate-x-0.5"}`} />
              {status === "submitting" ? "Sending…" : "Send Message"}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  label, className = "", error, name, ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; className?: string; error?: string; name: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="font-mono text-[11px] uppercase tracking-widest text-white/50">
        {label} {rest.required && <span className="text-ferrari">*</span>}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        {...rest}
        className={`mt-2 w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/55 outline-none transition-all focus:bg-white/10 ${
          error ? "border-ferrari/60 focus:border-ferrari" : "border-white/10 focus:border-[#FF1801]/60 focus:shadow-[0_0_24px_rgba(255,24,1,0.2)]"
        }`}
      />
      {error && <p id={`${name}-error`} className="mt-1.5 text-xs text-ferrari" role="alert">{error}</p>}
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
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { i: Linkedin, l: "LinkedIn", href: "https://www.linkedin.com/in/kiran-raja-k-b91975179/", external: true },
            { i: Github, l: "GitHub", href: "https://github.com/ImpertinentCard-84576", external: true },
            { i: Twitter, l: "X", href: "https://x.com/", external: true },
            { i: Mail, l: "Email", href: "mailto:kiranraja164@gmail.com" },
            { i: Download, l: "Resume", href: "/resume.pdf", download: "Resume.pdf" },
          ].map(({ i: Icon, l, href, external, download }) => (
            <a
              key={l}
              href={href}
              aria-label={l}
              {...(download ? { download } : {})}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white/70 transition-all hover:-translate-y-0.5 hover:border-[#FF1801]/40 hover:text-white hover:shadow-[0_0_20px_rgba(255,24,1,0.35)]"
            >
              <Icon className="h-3.5 w-3.5" />
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
