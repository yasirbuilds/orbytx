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

    // 1. TITLE AND PROGRESS BAR Animation
    if (titleRef.current && progressBarRef.current) {
      gsap.set(titleRef.current, { x: -100, opacity: 0 });
      gsap.set(progressBarRef.current, { scaleX: 0, transformOrigin: "left center" });

      const titleTl = gsap.timeline({
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1
        }
      });

      titleTl.to(titleRef.current, {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      }).to(progressBarRef.current, {
        scaleX: 1,
        duration: 1.5,
        ease: "power2.out"
      }, 0.5);
    }

    // 2. STAGGERED FEATURES Animation
    if (featuresRef.current) {
      const featureItems = featuresRef.current.querySelectorAll('.feature-item');
      
      featureItems.forEach((feature, index) => {
        gsap.set(feature, { y: 60, opacity: 0 });
        
        gsap.to(feature, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: feature,
            start: "top 90%",
            end: "bottom 10%",
            scrub: 1
          }
        });

        // Individual progress bars for each feature
        const progressBar = feature.querySelector('.feature-progress');
        if (progressBar) {
          gsap.set(progressBar, { scaleX: 0, transformOrigin: "left center" });
          gsap.to(progressBar, {
            scaleX: 1,
            duration: 1.5,
            ease: "power2.out",
            delay: index * 0.2,
            scrollTrigger: {
              trigger: feature,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          });
        }

        // Gradient dot animation
        const gradientDot = feature.querySelector('.gradient-dot');
        if (gradientDot) {
          gsap.set(gradientDot, { scale: 0, opacity: 0 });
          gsap.to(gradientDot, {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
            delay: index * 0.1 + 0.8,
            scrollTrigger: {
              trigger: feature,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          });

          // Continuous pulse animation
          gsap.to(gradientDot, {
            scale: 1.2,
            opacity: 0.8,
            duration: 2,
            ease: "power2.inOut",
            repeat: -1,
            yoyo: true,
            delay: index * 0.5
          });
        }
      });
    }

    // 3. INTERACTIVE HOVER EFFECTS
    const featureItems = sectionRef.current.querySelectorAll('.feature-item');
    featureItems.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        gsap.to(item, {
          scale: 1.02,
          y: -5,
          duration: 0.3,
          ease: "power2.out"
        });

        const progressBar = item.querySelector('.feature-progress');
        if (progressBar) {
          gsap.to(progressBar, {
            scaleX: 1.1,
            duration: 0.3,
            ease: "power2.out"
          });
        }
      });

      item.addEventListener('mouseleave', () => {
        gsap.to(item, {
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out"
        });

        const progressBar = item.querySelector('.feature-progress');
        if (progressBar) {
          gsap.to(progressBar, {
            scaleX: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        }
      });
    });

    // 4. BACKGROUND GLOW Effect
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
