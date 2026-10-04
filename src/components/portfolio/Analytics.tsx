import { motion, useInView } from "framer-motion";
import { lazy, memo, Suspense, useEffect, useRef, useState } from "react";
import {
  Activity, BarChart3, Database, LineChart as LineIcon, Sparkles, TrendingUp,
} from "lucide-react";
import { useNearViewport } from "@/hooks/use-near-viewport";

/* Recharts is code-split: ~100 kB gzip that never blocks first paint. */
const Spark = lazy(() => import("./Charts").then((m) => ({ default: m.Spark })));
const RevenueChart = lazy(() => import("./Charts").then((m) => ({ default: m.RevenueChart })));
const CustomerChart = lazy(() => import("./Charts").then((m) => ({ default: m.CustomerChart })));
const SegmentScatter = lazy(() => import("./Charts").then((m) => ({ default: m.SegmentScatter })));

function useCount(target: number, inView: boolean, duration = 1500) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      setVal(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, inView, duration]);
  return val;
}

const stats = [
  { label: "Projects Completed", value: 87, suffix: "+", growth: "+24%", icon: BarChart3, color: "#FF1801" },
  { label: "Dashboards Built", value: 142, suffix: "", growth: "+18%", icon: LineIcon, color: "#00E5FF" },
  { label: "SQL Queries", value: 12400, suffix: "+", growth: "+32%", icon: Database, color: "#3B82F6" },
  { label: "Datasets Processed", value: 350, suffix: "+", growth: "+12%", icon: Activity, color: "#00FF88" },
  { label: "Revenue Impact", value: 4.8, suffix: "M", prefix: "$", growth: "+41%", icon: TrendingUp, color: "#FF1801" },
  { label: "Business Insights", value: 220, suffix: "+", growth: "+27%", icon: Sparkles, color: "#00E5FF" },
];

const hidden = { opacity: 0, y: 24 };
const shown = { opacity: 1, y: 0 };
const empty = {};

export function LiveAnalytics() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="LIVE TELEMETRY"
          title="Live Analytics Panel"
          subtitle="Portfolio metrics at a glance."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((s, i) => (
            <StatCard key={s.label} stat={s} inView={inView} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

const StatCard = memo(function StatCard({
  stat, inView, delay,
}: { stat: typeof stats[number]; inView: boolean; delay: number }) {
  const count = useCount(stat.value, inView);
  const Icon = stat.icon;
  const spark = useNearViewport<HTMLDivElement>("200px");
  return (
    <motion.div
      initial={hidden}
      animate={inView ? shown : empty}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="glass group relative overflow-hidden p-5 transition-all hover:-translate-y-1 hover:border-[#FF1801]/30 hover:shadow-[0_0_40px_rgba(255,24,1,0.15)] motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="flex items-start justify-between">
        <div
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5"
          style={{ boxShadow: `0 0 24px ${stat.color}33` }}
        >
          <Icon className="h-4 w-4" style={{ color: stat.color }} />
        </div>
        <span className="rounded-md border border-[#00FF88]/30 bg-[#00FF88]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#00FF88]">
          {stat.growth}
        </span>
      </div>
      <div className="mt-5 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <div className="font-display text-3xl font-black text-white tabular-nums">
            {stat.prefix}
            {stat.value < 10 ? (count / 10).toFixed(1) : count.toLocaleString()}
            {stat.suffix}
          </div>
          <div className="mt-1 text-xs uppercase tracking-wider text-white/60">{stat.label}</div>
        </div>
        <div ref={spark.ref} className="h-10 w-20 shrink-0">
          {spark.near && (
            <Suspense fallback={null}>
              <Spark id={stat.label} color={stat.color} />
            </Suspense>
          )}
        </div>
      </div>
    </motion.div>
  );
});

/* ============== Dashboards ============== */
export function Dashboards() {
  return (
    <section id="dashboards" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="MISSION DASHBOARDS"
          title="Analytics Command Center"
          subtitle="Sample dashboards built for clarity and speed."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Revenue + Prediction */}
          <ChartCard className="lg:col-span-2" title="Revenue · Actual vs Predicted" badge="LIVE" badgeColor="#FF1801">
            <LazyChart height={260}>
              <RevenueChart />
            </LazyChart>
          </ChartCard>

          {/* KPI cards */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            {kpis.map((k) => (
              <div key={k.l} className="glass flex items-center justify-between p-4">
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-white/50">{k.l}</div>
                  <div className="mt-1 font-display text-2xl font-bold text-white tabular-nums">{k.v}</div>
                </div>
                <div className="font-mono text-xs font-semibold" style={{ color: k.c }}>{k.d}</div>
              </div>
            ))}
          </div>

          <ChartCard title="Customer Growth" badge="QoQ" badgeColor="#00E5FF">
            <LazyChart height={220}>
              <CustomerChart />
            </LazyChart>
          </ChartCard>

          <ChartCard title="Segment Scatter" badge="ML" badgeColor="#3B82F6">
            <LazyChart height={220}>
              <SegmentScatter />
            </LazyChart>
          </ChartCard>

          <ChartCard title="Activity Heatmap" badge="7D" badgeColor="#00FF88">
            <div className="grid grid-cols-12 gap-1.5 p-2">
              {heatmap.map((cell, i) => (
                <div key={i} className="aspect-square rounded-[3px]" style={cell} />
              ))}
            </div>
          </ChartCard>
        </div>
      </div>
    </section>
  );
}

const kpis = [
  { l: "Conversion", v: "8.42%", d: "+1.4 pp", c: "#00FF88" },
  { l: "Latency p95", v: "212ms", d: "-18ms", c: "#00E5FF" },
  { l: "Forecast MAPE", v: "3.1%", d: "-0.4%", c: "#FF1801" },
];

/* Precomputed once at module scope — deterministic so SSR and client match. */
const heatmap: React.CSSProperties[] = Array.from({ length: 84 }).map((_, i) => {
  const v = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
  const a = (0.1 + v * 0.85).toFixed(3);
  const c = v > 0.7 ? "0,229,255" : v > 0.4 ? "59,130,246" : "255,24,1";
  // backgroundColor (not the `background` shorthand) with a rounded alpha keeps
  // the SSR string byte-identical to the client's computed value.
  return { backgroundColor: `rgba(${c},${a})` };
});

/**
 * Reserves the chart's exact height and only mounts the recharts bundle when
 * the card approaches the viewport — identical visuals, zero layout shift.
 */
function LazyChart({ height, children }: { height: number; children: React.ReactNode }) {
  const { ref, near } = useNearViewport<HTMLDivElement>("400px");
  return (
    <div ref={ref} style={{ height }}>
      {near && <Suspense fallback={null}>{children}</Suspense>}
    </div>
  );
}

const ChartCard = memo(function ChartCard({
  children, title, badge, badgeColor, className = "",
}: { children: React.ReactNode; title: string; badge?: string; badgeColor?: string; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={hidden}
      animate={inView ? shown : empty}
      transition={{ duration: 0.6 }}
      className={`glass group p-5 transition-all duration-500 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] motion-reduce:transform-none motion-reduce:transition-none ${className}`}
    >
      <div className="mb-3 flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00FF88] shadow-[0_0_8px_rgba(0,255,136,0.8)]" />
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">{title}</h3>
        </div>
        {badge && (
          <span
            className="rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider"
            style={{
              borderColor: `${badgeColor}55`,
              background: `${badgeColor}15`,
              color: badgeColor,
            }}
          >
            {badge}
          </span>
        )}
      </div>
      <div
        role="img"
        aria-label={`${title} chart`}
        className="transition-transform duration-500 ease-out group-hover:scale-[1.01] motion-reduce:transform-none motion-reduce:transition-none"
      >
        {children}
      </div>
    </motion.div>
  );
});

/* ============== Section Heading ============== */
export const SectionHeading = memo(function SectionHeading({
  eyebrow, title, subtitle,
}: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={shown}
      viewport={headingViewport}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-start"
    >
      <div className="flex items-center gap-2">
        <span className="h-px w-8 bg-ferrari" />
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-ferrari">
          {eyebrow}
        </span>
      </div>
      <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">{subtitle}</p>
      )}
    </motion.div>
  );
});

const headingViewport = { once: true, margin: "-80px" } as const;
