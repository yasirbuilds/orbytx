import { Metadata } from 'next'
import FeatureSection from "./components/sections/FeatureSection";
import FounderSection from "./components/sections/FounderSection";
import HeroSection from "./components/sections/HeroSection";
import ServiceSection from "./components/sections/ServiceSection";
import TechSection from "./components/sections/TechSection";
import JourneySection from "./components/sections/JourneySection";
import StructuredData, { generateOrganizationData, generateWebsiteData } from "./components/seo/StructuredData";
import LLMMetadata from "./components/seo/LLMMetadata";

export const metadata: Metadata = {
  title: 'Revolutionary Digital Solutions & Innovation',
  description: 'Orbytx delivers cutting-edge digital solutions, innovative technology services, and transformative business strategies. Web2, Web3, AI development with 200+ KOL network.',
  keywords: [
    'digital solutions',
    'web3 development',
    'ai development', 
    'blockchain solutions',
    'digital marketing',
    'tech consulting',
    'software development',
    'innovation strategy'
  ],
  openGraph: {
    title: 'Orbyt-X - Revolutionary Digital Solutions & Innovation',
    description: 'Built to Execute, Structured to Scale. Your execution partner for Web2, Web3, and AI projects.',
    type: 'website',
    url: 'https://orbyt-x.com',
    images: [
      {
        url: '/Images/Hero_BG.svg',
        width: 1200,
        height: 630,
        alt: 'Orbyt-X Digital Solutions'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Orbyt-X - Revolutionary Digital Solutions & Innovation',
    description: 'Built to Execute, Structured to Scale. Your execution partner for Web2, Web3, and AI projects.',
    images: ['/Images/Hero_BG.svg']
  },
  alternates: {
    canonical: 'https://orbyt-x.com'
  }
}

export default function Home() {
  return (
    <>
      {/* Structured Data for SEO */}
      <StructuredData data={generateOrganizationData()} />
      <StructuredData data={generateWebsiteData()} />
      <LLMMetadata section="home" />
      
      <div>
        <HeroSection />
        <FounderSection />
        <TechSection />
        <ServiceSection />
        <JourneySection />
        <FeatureSection />
      </div>
    </>
  );
}
