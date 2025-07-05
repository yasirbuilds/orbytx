"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";
import { useState, useEffect, useRef } from "react";
import AnimatedBackground from "../animations/AnimatedBackground";
import { Button } from "../global/Button";

const stats = [
  {
    value: "200+ KOLs",
    number: 200,
    suffix: "+ KOLs",
    description: "In Our Network",
  },
  {
    value: "Elite Engineers",
    number: null,
    suffix: "Elite Engineers",
    description: "Scalable Solutions",
  },
  {
    value: "50+ Projects",
    number: 50,
    suffix: "+ Projects",
    description: "Web2, Web3 & AI",
  },
];

const HeroSection = () => {
  const [counters, setCounters] = useState(stats.map(() => 0));
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      const timers: NodeJS.Timeout[] = [];

      stats.forEach((stat, index) => {
        if (stat.number !== null) {
          const duration = 1500; // Reduced to 1.5 seconds
          const steps = 100; // Increased steps for smoother animation

          let currentStep = 0;

          const timer = setInterval(() => {
            currentStep++;
            // Use easing function for smoother animation
            const progress = currentStep / steps;
            const easedProgress = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const currentValue = Math.min(
              Math.floor(stat.number * easedProgress),
              stat.number
            );

            setCounters((prev) => {
              const newCounters = [...prev];
              newCounters[index] = currentValue;
              return newCounters;
            });

            if (currentStep >= steps) {
              clearInterval(timer);
            }
          }, duration / steps);

          timers.push(timer);
        }
      });

      // Cleanup function
      return () => {
        timers.forEach((timer) => clearInterval(timer));
      };
    }
  }, [isVisible]);

  return (
    <section className="relative backdrop-blur-md w-full min-h-screen flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#7A00FF] via-[#00F6FF] to-[#00F6FF]"
      id="home"
    >
      <AnimatedBackground />
      <div className="absolute w-full h-full bg-[url('/bg-hero.png')] opacity-20 bg-cover bg-center" />
      <div className="flex flex-col p-4 md:pt-[200px] pt-[150px] w-full h-full text-center px-4 relative gap-8 z-10">
        <div className="animate-fade-in-up">
          <h1 className="text-white uppercase font-bolg leading-tight tracking-wide">
            <span className="block  md:text-8xl text-3xl mb-4 bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent animate-text-shimmer font-extrabold uppercase">
              Built to Execute.
            </span>
            <span className="block md:text-8xl text-4xl font-bold uppercase tracking-wider">
              Structured to Scale.
            </span>
          </h1>
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <p className="text-white mx-auto md:text-2xl md:w-8/12 font-bold">
            Orbytx delivers integrated execution across marketing, development,
            influencer strategy, public relations, design and content production.
          </p>
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <Button size="lg" variant="primary">
            Book Consultation
          </Button>
        </div>
        <Image src="/logo-transparent.png" alt="logo" width={500} height={500} className="w-full md:hidden h-full object-cover" />
      </div>


      {/* Stats */}
      <div
        ref={statsRef}
        className="w-full p-8 container mx-auto flex flex-col md:flex-row justify-between z-10 gap-10"
      >
        {stats.map((stat, index) => (
          <div key={index} className="text-white">
            <h3 className="2xl:text-4xl text-3xl">
              {stat.number !== null
                ? `${counters[index]}${stat.suffix.replace(/^\d+/, "")}`
                : stat.value}
            </h3>
            <p className="font-bold 2xl:text-xl text-xl mt-2">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
