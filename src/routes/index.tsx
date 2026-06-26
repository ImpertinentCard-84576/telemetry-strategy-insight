import { createFileRoute } from "@tanstack/react-router";
import { MissionBackground } from "@/components/portfolio/Background";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { LiveAnalytics, Dashboards } from "@/components/portfolio/Analytics";
import { About, QuickFacts, Skills, SkillsEvidence, Projects, Experience, Blog, Contact, Footer } from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mission Control — Data Analyst Portfolio" },
      { name: "description", content: "Formula 1 telemetry-inspired portfolio of a Data Analyst turning raw data into winning business decisions." },
      { property: "og:title", content: "Mission Control — Data Analyst Portfolio" },
      { property: "og:description", content: "SQL, Python, Power BI, Tableau, and Machine Learning, engineered for clarity and speed." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen text-white">
      <MissionBackground />
      <Navbar />
      <main>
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
    </div>
  );
}
