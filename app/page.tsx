import FeatureSection from "./components/sections/FeatureSection";
import FounderSection from "./components/sections/FounderSection";
import HeroSection from "./components/sections/HeroSection";
import ServiceSection from "./components/sections/ServiceSection";
import TechSection from "./components/sections/TechSection";
import JourneySection from "./components/sections/JourneySection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FounderSection />
       <TechSection />
      <ServiceSection />
      <JourneySection />
      <FeatureSection />
    </div>
  );
}
