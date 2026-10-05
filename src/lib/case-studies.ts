// Shared case-study data: rendered by the Projects section and used to ground the AI assistant.
export type Project = {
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

export const projects: Project[] = [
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
