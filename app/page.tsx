import ExecutionSection from "./components/sections/ExecutionSection";
import FeatureSection from "./components/sections/FeatureSection";
import FounderSection from "./components/sections/FounderSection";
import HeroSection from "./components/sections/HeroSection";
import ServiceSection from "./components/sections/ServiceSection";
import TechSection from "./components/sections/TechSection";
import ArticlesSection from "./components/sections/ArticlesSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FounderSection />
      <TechSection />
      <ServiceSection />
      <ExecutionSection />
      <FeatureSection />
      <ArticlesSection />
    </div>
  );
}
