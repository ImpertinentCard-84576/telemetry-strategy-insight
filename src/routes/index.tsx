import { createFileRoute } from "@tanstack/react-router";
import profileImg from "@/assets/profile.png";
import { MissionBackground } from "@/components/portfolio/Background";
import { RaceStartLoader } from "@/components/portfolio/RaceStartLoader";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { LiveAnalytics, Dashboards } from "@/components/portfolio/Analytics";
import { About, QuickFacts, Skills, SkillsEvidence, Projects, Experience, Blog, Contact, Footer } from "@/components/portfolio/Sections";
import { AskAssistant } from "@/components/portfolio/AskAssistant";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kiran Raja-Data Analytics Portfolio" },
      { name: "description", content: "Portfolio of an Associate — Data Analytics working with SQL, Python, Power BI, and Excel to deliver dashboards, reports, and business insights." },
      { property: "og:title", content: "Kiran Raja-Data Analytics Portfolio" },
      { property: "og:description", content: "Associate — Data Analytics. SQL, Python, Power BI, Excel — engineered for clarity and speed." },
    ],
    // Preload the hero portrait (the LCP candidate) so it starts downloading
    // with the document instead of after the JS bundle evaluates.
    links: [
      { rel: "preload", as: "image", href: profileImg, fetchPriority: "high" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-dvh text-white">
      <RaceStartLoader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to main content
      </a>
      <MissionBackground />
      <Navbar />
      <main id="main">
        <Hero />
        <QuickFacts />
        <About />
        <LiveAnalytics />
        <Skills />
        <SkillsEvidence />
        <Experience />
        <Projects />
        <Dashboards />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <AskAssistant />
    </div>
  );
}
