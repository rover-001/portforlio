import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import HeroShowcase from "@/components/HeroShowcase";
import FounderStory from "@/components/FounderStory";
import SelectedWork from "@/components/SelectedWork";
import Footer from "@/components/Footer";
import { FOUNDER } from "@/data/portfolio";

export default function App() {
  useEffect(() => {
    document.title = `${FOUNDER.name} — Founder & Systems Engineer`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", FOUNDER.heroLine);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="app-shell">
        <HeroShowcase />
        <FounderStory />
        <SelectedWork />
        <Footer />
      </main>
    </MotionConfig>
  );
}
