import type { Metadata } from "next";
import PortfolioPage from "@/components/home/PortfolioPage";

export const metadata: Metadata = {
  title: "Sahil Jadwani — UI/UX & Digital Experience Designer",
  description:
    "I transform complex ideas into intuitive, meaningful and visually compelling digital experiences. UI/UX Designer based in India.",
};

export default function HomePage() {
  return <PortfolioPage />;
}
