import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";

const items = [
  { id: "home", label: "Home" },
  { id: "quick-facts", label: "Facts" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "skills-evidence", label: "Evidence" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "dashboards", label: "Dashboards" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // rAF-throttled so scrolling never queues extra work per scroll event
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 30);
      });
    };
    setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    firstMobileLinkRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-3"
    >
      <nav
        aria-label="Primary"
        className={`glass-strong flex w-full max-w-6xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 transition-[border-color,box-shadow] duration-300 ${
          scrolled ? "border-white/15" : "border-white/10"
        }`}
      >
        <a href="#home" aria-label="Kiran Raja — go to top" className="flex min-h-11 items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:ring-telemetry focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#FF1801] to-[#7a0a00] text-xs font-display font-black text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_2px_8px_rgba(0,0,0,0.4)]">
            DA
          </span>
          <span className="font-display text-sm font-bold tracking-[0.18em] text-white">
            Kiran<span className="text-ferrari">.</span>Raja
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {items.map((it) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                className="relative inline-flex min-h-10 items-center rounded-md px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70 transition-colors hover:text-white focus-visible:text-white after:absolute after:left-2.5 after:right-2.5 after:bottom-1 after:h-px after:scale-x-0 after:bg-white/60 after:transition-transform hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:transition-none"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>


        <div className="flex items-center gap-2">
          <a
            href="/resume.pdf"
            download="Resume.pdf"
            className="group hidden min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF1801]/40 hover:bg-white/[0.08] hover:text-white focus-visible:border-ferrari sm:flex motion-reduce:transform-none motion-reduce:transition-none"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>
          <button
            ref={menuButtonRef}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/5 text-white focus-visible:border-telemetry lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          id="mobile-nav"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong absolute top-full mt-2 w-[calc(100%-1.5rem)] max-w-6xl rounded-2xl p-3 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-1">
            {items.map((it) => (
              <li key={it.id}>
                <a
                  ref={it.id === items[0].id ? firstMobileLinkRef : undefined}
                  onClick={() => setOpen(false)}
                  href={`#${it.id}`}
                  className="flex min-h-11 items-center rounded-lg px-3 py-2.5 text-xs uppercase tracking-wider text-white/85 hover:bg-white/5 hover:text-white focus-visible:bg-white/5 focus-visible:text-white"
                >
                  {it.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
