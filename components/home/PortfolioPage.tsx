import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import SelectedWork from "@/components/home/SelectedWork";
import AboutPreview from "@/components/home/AboutPreview";
import AboutDetails from "@/components/about/AboutDetails";
import ExperiencePageClient from "@/components/experience/ExperiencePageClient";
import ContactPageClient from "@/components/contact/ContactPageClient";
import WorkHero from "@/components/work/WorkHero";
import ProjectGrid from "@/components/work/ProjectGrid";
import CaseStudyProvider from "@/components/work/CaseStudyProvider";

export default function PortfolioPage() {
  return (
    <CaseStudyProvider>
      <div id="top">
        <Hero />
        <Marquee />
        <SelectedWork />
        <section id="work" className="scroll-mt-24 py-20 md:py-28">
          <div className="container-editorial">
            <WorkHero />
            <ProjectGrid />
          </div>
        </section>
        <section id="about" className="scroll-mt-24">
          <AboutPreview />
          <AboutDetails />
        </section>
        <ExperiencePageClient />
        <ContactPageClient />
      </div>
    </CaseStudyProvider>
  );
}
