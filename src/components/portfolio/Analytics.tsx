import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Activity, BarChart3, Database, LineChart as LineIcon, Sparkles, TrendingUp,
} from "lucide-react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, ResponsiveContainer,
  XAxis, YAxis, Tooltip, CartesianGrid, ScatterChart, Scatter, ZAxis,
} from "recharts";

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

const sparkData = Array.from({ length: 14 }).map((_, i) => ({
  x: i,
  y: Math.round(40 + Math.sin(i / 2) * 18 + i * 3),
}));

const stats = [
  { label: "Projects Completed", value: 87, suffix: "+", growth: "+24%", icon: BarChart3, color: "#FF1801" },
  { label: "Dashboards Built", value: 142, suffix: "", growth: "+18%", icon: LineIcon, color: "#00E5FF" },
  { label: "SQL Queries", value: 12400, suffix: "+", growth: "+32%", icon: Database, color: "#3B82F6" },
  { label: "Datasets Processed", value: 350, suffix: "+", growth: "+12%", icon: Activity, color: "#00FF88" },
  { label: "Revenue Impact", value: 4.8, suffix: "M", prefix: "$", growth: "+41%", icon: TrendingUp, color: "#FF1801" },
  { label: "Business Insights", value: 220, suffix: "+", growth: "+27%", icon: Sparkles, color: "#00E5FF" },
];

export function LiveAnalytics() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="LIVE TELEMETRY"
          title="Live Analytics Panel"
          subtitle="Real-time performance metrics from the data engineering pit wall."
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

function StatCard({ stat, inView, delay }: { stat: typeof stats[number]; inView: boolean; delay: number }) {
  const count = useCount(stat.value, inView);
  const Icon = stat.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="glass group relative overflow-hidden p-5 transition-all hover:-translate-y-1 hover:border-[#FF1801]/30 hover:shadow-[0_0_40px_rgba(255,24,1,0.15)]"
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
        <div className="h-10 w-20 shrink-0">
          <ResponsiveContainer>
            <AreaChart data={sparkData}>
              <defs>
                <linearGradient id={`g-${stat.label}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={stat.color} stopOpacity={0.6} />
                  <stop offset="100%" stopColor={stat.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="y" stroke={stat.color} strokeWidth={1.5} fill={`url(#g-${stat.label})`} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}

/* ============== Dashboards ============== */
const revenue = Array.from({ length: 12 }).map((_, i) => ({
  m: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  rev: 120 + i * 22 + Math.round(Math.sin(i) * 30),
  pred: 110 + i * 26 + Math.round(Math.cos(i) * 18),
}));
const customers = Array.from({ length: 8 }).map((_, i) => ({
  q: `Q${i + 1}`,
  v: 200 + i * 60 + Math.round(Math.random() * 40),
}));
const scatter = Array.from({ length: 30 }).map(() => ({
  x: Math.round(Math.random() * 100),
  y: Math.round(Math.random() * 100),
  z: Math.round(Math.random() * 200 + 50),
}));

export function Dashboards() {
  return (
    <section id="dashboards" className="relative px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="MISSION DASHBOARDS"
          title="Analytics Command Center"
          subtitle="Production-grade dashboards engineered for clarity, speed, and decision velocity."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Revenue + Prediction */}
          <ChartCard className="lg:col-span-2" title="Revenue · Actual vs Predicted" badge="LIVE" badgeColor="#FF1801">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={revenue} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="m" stroke="rgba(255,255,255,0.4)" fontSize={11} />
                <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} />
                <Tooltip contentStyle={tipStyle} itemStyle={tipItemStyle} labelStyle={tipLabelStyle} cursor={{ stroke: "rgba(255,255,255,0.15)" }} />
                <Line type="monotone" dataKey="rev" stroke="#FF1801" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="pred" stroke="#00E5FF" strokeWidth={2} strokeDasharray="4 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* KPI cards */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            {[
              { l: "Conversion", v: "8.42%", d: "+1.4 pp", c: "#00FF88" },
              { l: "Latency p95", v: "212ms", d: "-18ms", c: "#00E5FF" },
              { l: "Forecast MAPE", v: "3.1%", d: "-0.4%", c: "#FF1801" },
            ].map((k) => (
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
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={customers} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="q" stroke="rgba(255,255,255,0.4)" fontSize={11} />
                <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} />
                <Tooltip contentStyle={tipStyle} itemStyle={tipItemStyle} labelStyle={tipLabelStyle} cursor={{ stroke: "rgba(255,255,255,0.15)" }} />
                <Bar dataKey="v" fill="#00E5FF" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Segment Scatter" badge="ML" badgeColor="#3B82F6">
            <ResponsiveContainer width="100%" height={220}>
              <ScatterChart margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" dataKey="x" stroke="rgba(255,255,255,0.4)" fontSize={11} />
                <YAxis type="number" dataKey="y" stroke="rgba(255,255,255,0.4)" fontSize={11} />
                <ZAxis type="number" dataKey="z" range={[40, 200]} />
                <Tooltip contentStyle={tipStyle} itemStyle={tipItemStyle} labelStyle={tipLabelStyle} cursor={{ stroke: "rgba(255,255,255,0.15)" }} />
                <Scatter data={scatter} fill="#3B82F6" />
              </ScatterChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Activity Heatmap" badge="7D" badgeColor="#00FF88">
            <div className="grid grid-cols-12 gap-1.5 p-2">
              {Array.from({ length: 84 }).map((_, i) => {
                // Deterministic pseudo-random so SSR and client render identically.
                const v = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
                const a = 0.1 + v * 0.85;
                const c = v > 0.7 ? "0,229,255" : v > 0.4 ? "59,130,246" : "255,24,1";
                return (
                  <div
                    key={i}
                    className="aspect-square rounded-[3px]"
                    style={{ background: `rgba(${c},${a})` }}
                  />
                );
              })}
            </div>
          </ChartCard>
        </div>
      </div>
    </section>
  );
}

const tipStyle: React.CSSProperties = {
  background: "rgba(10,10,10,0.95)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 10,
  fontSize: 12,
  color: "white",
};
const tipItemStyle: React.CSSProperties = { color: "white" };
const tipLabelStyle: React.CSSProperties = { color: "rgba(255,255,255,0.6)" };

function ChartCard({
  children, title, badge, badgeColor, className = "",
}: { children: React.ReactNode; title: string; badge?: string; badgeColor?: string; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`glass group p-5 transition-all duration-500 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] ${className}`}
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
      <div className="transition-transform duration-500 ease-out group-hover:scale-[1.01]">
        {children}
      </div>
    </motion.div>
  );
}

/* ============== Section Heading ============== */
export function SectionHeading({
  eyebrow, title, subtitle,
}: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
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
}
