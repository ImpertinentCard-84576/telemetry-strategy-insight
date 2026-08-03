/**
 * Recharts-only chart bodies.
 *
 * This module is intentionally isolated so the recharts + d3 + lodash bundle
 * (~100 kB gzipped) can be code-split and loaded lazily, only when the
 * corresponding cards are close to the viewport. Markup and dimensions are
 * identical to the previous inline implementation.
 */
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, ResponsiveContainer,
  XAxis, YAxis, Tooltip, CartesianGrid, ScatterChart, Scatter, ZAxis,
} from "recharts";

const tipStyle: React.CSSProperties = {
  background: "rgba(10,10,10,0.95)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 10,
  fontSize: 12,
  color: "white",
};
const tipItemStyle: React.CSSProperties = { color: "white" };
const tipLabelStyle: React.CSSProperties = { color: "rgba(255,255,255,0.6)" };
const cursorStyle = { stroke: "rgba(255,255,255,0.15)" };
const chartMargin = { top: 8, right: 8, left: -20, bottom: 0 };

/* Deterministic datasets — no Math.random, so SSR and client match exactly. */
const pseudo = (i: number) => ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;

const sparkData = Array.from({ length: 14 }).map((_, i) => ({
  x: i,
  y: Math.round(40 + Math.sin(i / 2) * 18 + i * 3),
}));

const revenue = Array.from({ length: 12 }).map((_, i) => ({
  m: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  rev: 120 + i * 22 + Math.round(Math.sin(i) * 30),
  pred: 110 + i * 26 + Math.round(Math.cos(i) * 18),
}));

const customers = Array.from({ length: 8 }).map((_, i) => ({
  q: `Q${i + 1}`,
  v: 200 + i * 60 + Math.round(pseudo(i) * 40),
}));

const scatter = Array.from({ length: 30 }).map((_, i) => ({
  x: Math.round(pseudo(i + 1) * 100),
  y: Math.round(pseudo(i + 41) * 100),
  z: Math.round(pseudo(i + 91) * 200 + 50),
}));

export function Spark({ id, color }: { id: string; color: string }) {
  return (
    <ResponsiveContainer>
      <AreaChart data={sparkData}>
        <defs>
          <linearGradient id={`g-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.6} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="y" stroke={color} strokeWidth={1.5} fill={`url(#g-${id})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={revenue} margin={chartMargin}>
        <CartesianGrid stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="m" stroke="rgba(255,255,255,0.4)" fontSize={11} />
        <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} />
        <Tooltip contentStyle={tipStyle} itemStyle={tipItemStyle} labelStyle={tipLabelStyle} cursor={cursorStyle} />
        <Line type="monotone" dataKey="rev" stroke="#FF1801" strokeWidth={2.5} dot={false} />
        <Line type="monotone" dataKey="pred" stroke="#00E5FF" strokeWidth={2} strokeDasharray="4 4" dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function CustomerChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={customers} margin={chartMargin}>
        <CartesianGrid stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="q" stroke="rgba(255,255,255,0.4)" fontSize={11} />
        <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} />
        <Tooltip contentStyle={tipStyle} itemStyle={tipItemStyle} labelStyle={tipLabelStyle} cursor={cursorStyle} />
        <Bar dataKey="v" fill="#00E5FF" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function SegmentScatter() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <ScatterChart margin={chartMargin}>
        <CartesianGrid stroke="rgba(255,255,255,0.05)" />
        <XAxis type="number" dataKey="x" stroke="rgba(255,255,255,0.4)" fontSize={11} />
        <YAxis type="number" dataKey="y" stroke="rgba(255,255,255,0.4)" fontSize={11} />
        <ZAxis type="number" dataKey="z" range={[40, 200]} />
        <Tooltip contentStyle={tipStyle} itemStyle={tipItemStyle} labelStyle={tipLabelStyle} cursor={cursorStyle} />
        <Scatter data={scatter} fill="#3B82F6" />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
