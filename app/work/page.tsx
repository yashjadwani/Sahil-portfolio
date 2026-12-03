import type { Metadata } from "next";
import ProjectGrid from "@/components/work/ProjectGrid";
import WorkHero from "@/components/work/WorkHero";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected UI/UX and digital experience design projects by Sahil Jadwani — spanning Mobile Apps, Websites, Web App case studies, and Logo Design.",
};

export default function WorkPage() {
  return (
    <div className="pt-28 md:pt-32 pb-24">
      <div className="container-editorial">
        <WorkHero />
        <ProjectGrid />
      </div>
    </div>
  );
}
