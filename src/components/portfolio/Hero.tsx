import { motion } from "framer-motion";
  import { useState } from "react";
  import { ArrowRight, Download, Github, Linkedin, Mail, MessageSquare } from "lucide-react";
  import profileImg from "@/assets/profile.png";

  const quickFacts = [
    { label: "Role", value: "Associate — Data Analytics" },
    { label: "Analytics Exp.", value: "1+ year (incl. 7-mo internship)" },
    { label: "Core Stack", value: "SQL · Python · Power BI · Excel" },
    { label: "Delivers", value: "Dashboards & KPI reporting" },
  ];

  const techs = [
    "SQL", "Python", "Power BI", "Excel",
    "Pandas", "DAX", "Power Query", "Data Visualization",
  ];


  const socialLinks = [
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/kiran-raja-k-b91975179/", color: "hover:border-[#0A66C2]/50", external: true },
    { icon: Github, label: "GitHub", href: "https://github.com/ImpertinentCard-84576", color: "hover:border-white/25", external: true },
    { icon: Mail, label: "kiranraja164@gmail.com", href: "mailto:kiranraja164@gmail.com", color: "hover:border-ferrari/50", external: false },
  ];

  export function Hero() {
    return (
      <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        {/* Subtle ambient lighting */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-[10%] top-[20%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,24,1,0.08),transparent_65%)] blur-3xl" />
          <div className="absolute right-[10%] bottom-[12%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.06),transparent_65%)] blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          {/* LEFT — Intro */}
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white/70"
            >
              <span className="relative h-2 w-2 rounded-full bg-[#00FF88]" />
              Associate — Data Analytics · Open to opportunities
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="space-y-4"
            >
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
                Data Analyst · SQL · Python · Power BI · Excel
              </p>
              <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-tight text-white">
                Kiran Raja K
              </h1>
              <p className="max-w-xl text-[17px] leading-[1.55] text-white/85 sm:text-lg">
                I turn raw business data into decisions. I write{" "}
                <span className="text-white">SQL</span> to build reporting datasets, analyse them in{" "}
                <span className="text-white">Python</span>, and ship{" "}
                <span className="text-white">Power BI</span> and{" "}
                <span className="text-white">Excel</span> dashboards that leaders actually use — currently
                full-time as an Associate — Data Analytics.
              </p>
            </motion.div>


            {/* Quick facts */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {quickFacts.map((f) => (
                <div
                  key={f.label}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5"
                >
                  <div className="font-mono text-[10px] uppercase tracking-widest text-white/45">{f.label}</div>
                  <div className="mt-0.5 text-sm font-semibold text-white">{f.value}</div>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-telemetry focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] focus-visible:border-telemetry motion-reduce:transform-none motion-reduce:transition-none"
              >
                <MessageSquare className="h-4 w-4" />
                Contact Me
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] focus-visible:border-telemetry motion-reduce:transform-none motion-reduce:transition-none"
                aria-label="View resume"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
              <a
                href="/portfolio.pdf"
                download="Kiran-Raja-Portfolio.pdf"
                className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] focus-visible:border-telemetry motion-reduce:transform-none motion-reduce:transition-none"
                aria-label="Download portfolio and case studies as PDF"
              >
                <Download className="h-4 w-4" />
                Portfolio PDF
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-6 flex flex-wrap items-center gap-2"
            >
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-white/80 transition-all hover:-translate-y-0.5 hover:border-white/20 hover:text-white focus-visible:border-telemetry motion-reduce:transform-none motion-reduce:transition-none ${s.color}`}
                >
                  <s.icon className="h-4 w-4" />
                  {s.label}
                </a>
              ))}
            </motion.div>

            {/* Tech stack */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {techs.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/70"
                >
                  {t}
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Profile Card */}
          <ProfileCard />
        </div>
      </section>
    );
  }

  function ProfileCard() {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        className="group relative mx-auto w-full max-w-[380px] lg:max-w-[420px]"
        whileHover={{ y: -3 }}
      >
        {/* Cleaner card — lighter border, generous padding */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 shadow-[0_18px_50px_-28px_rgba(0,0,0,0.7)] transition-[border-color,box-shadow] duration-300 group-hover:border-white/20 group-hover:shadow-[0_22px_60px_-26px_rgba(0,0,0,0.8)]">
          <div className="relative mx-auto aspect-square w-full max-w-[258px] lg:max-w-[290px]">
            {/* 1px accent ring — subtle, not heavy */}
            <div className="absolute -inset-1 rounded-full border border-ferrari/25" />
            <div className="absolute inset-0 overflow-hidden rounded-full border border-white/12 shadow-[0_6px_22px_-14px_rgba(0,0,0,0.55)]">
              {/* Profile image — use a single full-resolution image */}
              <img
                src={profileImg}
                alt="Professional portrait"
                width={768}
                height={768}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="absolute inset-0 h-full w-full rounded-full object-cover"
              />
            </div>
          </div>

          <div className="mt-7 text-center">
            <h2 id="profile-name" className="font-display text-xl font-bold tracking-tight text-white">Kiran Raja K</h2>
            <p id="profile-role" className="mt-1.5 text-sm font-medium text-white/65">Associate — Data Analytics</p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00FF88]" />
              Currently full-time
            </div>
          </div>
        </div>
      </motion.div>
    );
  }