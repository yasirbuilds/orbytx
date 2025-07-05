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
  const [isLoaded, setIsLoaded] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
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
          const duration = 2000;
          const steps = 60;
          let currentStep = 0;

          const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;
            const easedProgress = 1 - Math.pow(1 - progress, 4);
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

      return () => {
        timers.forEach((timer) => clearInterval(timer));
      };
    }
  }, [isVisible]);

  return (
    <section 
      className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#18003d] via-[#18003d] to-black"
      id="home"
    >
      <AnimatedBackground />

      {/* Main Hero Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12 md:py-20 relative z-10">
        {/* Hero Text Section */}
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <div 
            className="animate-fade-in-up"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s ease-out'
            }}
          >
            <h1 className="text-white font-bold leading-tight tracking-wide">
              <span className="block text-2xl md:text-4xl lg:text-5xl xl:text-6xl mb-3 bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent animate-text-shimmer font-extrabold uppercase">
                Built to Execute
              </span>
              <span className="block text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-black bg-gradient-to-r from-purple-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent uppercase tracking-wider">
                Structured to Scale
              </span>
            </h1>
          </div>

          <div 
            className="animate-fade-in-up"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s ease-out 0.3s'
            }}
          >
            <p className="text-white text-lg md:text-xl lg:text-2xl max-w-4xl mx-auto leading-relaxed opacity-90 font-medium">
              Orbytx delivers integrated execution across marketing, development,
              influencer strategy, public relations, design and content production.
            </p>
          </div>

          <div 
            className="animate-fade-in-up"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s ease-out 0.6s'
            }}
          >
            <Button variant="primary" size="lg" className="text-xl px-12 py-4">
              Book Consultation
            </Button>
          </div>
        </div>

        {/* Logo Section */}
        <div 
          className="mt-16 md:mt-24 w-full max-w-4xl mx-auto"
          style={{
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease-out 0.9s'
          }}
        >
          <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px]">
            <Image 
              src="/logo-transparent.png" 
              alt="Orbytx Logo" 
              fill
              className="object-contain opacity-80 hover:opacity-100 transition-opacity duration-500"
              priority
            />
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div
        ref={statsRef}
        className="w-full px-4 py-8 md:py-12 relative z-10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center text-white"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `all 0.7s ease-out ${index * 200}ms`
                }}
              >
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
                  {stat.number !== null
                    ? `${counters[index]}${stat.suffix.replace(/^\d+/, "")}`
                    : stat.value}
                </h3>
                <p className="text-lg md:text-xl font-medium text-gray-300 opacity-90">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center animate-pulse">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
