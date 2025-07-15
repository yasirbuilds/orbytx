"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const features = [
  {
    title: "Cross-Stack Experts",
    description:
      "Producing visual systems and branded content for high-stakes launches.",
  },
  {
    title: "End-to-End Execution",
    description:
      "One partner for everything strategy, development, and marketing.",
  },
  {
    title: "Proven Track Record",
    description: "We've helped companies scale and succeed across industries.",
  },
  {
    title: "Strategic Network",
    description:
      "Connect with influencers, investors, and key industry players.",
  },
];

const FeatureSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  // Register GSAP plugins
  if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  useGSAP(() => {
    if (!sectionRef.current) return;

    const glowElement = sectionRef.current.querySelector('.features-glow');
    if (glowElement) {
      gsap.to(glowElement, {
        opacity: 0.6,
        scale: 1.1,
        duration: 3,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true,
        scrollTrigger: {
          trigger: glowElement,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="py-16 2xl:px-[122px] px-4 bg-[#0B001B] relative overflow-hidden" id="features" ref={sectionRef}>
      {/* Background Glow */}
      <div className="absolute inset-0 features-glow">
        <div className="absolute left-1/4 top-1/4 w-[400px] h-[400px] bg-[#7A00FF]/20 rounded-full blur-3xl"></div>
        <div className="absolute right-1/4 bottom-1/4 w-[300px] h-[300px] bg-[#00F6FF]/15 rounded-full blur-3xl"></div>
      </div>

      <div className="flex flex-col md: w-[300px] relative z-10">
        <h2 className="text-white pb-8 md:pb-5 md:text-6xl text-3xl uppercase w-fit" ref={titleRef}>
          Scope
        </h2>
        <div className="h-1 bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] w-full" ref={progressBarRef} />
      </div>
      
      <div className="flex flex-col justify-between gap-8 mt-10 relative z-10" ref={featuresRef}>
        {features.map((feature, index) => (
          <div key={index} className="text-white flex flex-col gap-2 pb-5 feature-item cursor-pointer">
            <h3 className="md:text-2xl text-2xl">
              {feature.title}
            </h3>
            <p className="mt-3 md:leading-[27px] text-sm w-10/12">
              {feature.description}
            </p>
            <div className="relative w-full">
              <div className="h-[1px] bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] w-full feature-progress" />
              <div className="h-[10px] w-[10px] aspect-square hidden md:block absolute bottom-[-5px] right-0 bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] gradient-dot" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;
