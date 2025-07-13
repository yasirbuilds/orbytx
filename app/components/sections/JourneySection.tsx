"use client";

import React, { useRef } from 'react';
import ChipsSequence from '../animations/ChipsSequence';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const JourneySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const point1Ref = useRef<HTMLParagraphElement>(null);
  const point2Ref = useRef<HTMLParagraphElement>(null);
  const point3Ref = useRef<HTMLParagraphElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);

  // Register GSAP plugins
  if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  useGSAP(() => {
    if (!sectionRef.current) return;

    // 1. TITLE REVEAL Animation
    if (titleRef.current) {
      gsap.set(titleRef.current, { y: 100, opacity: 0 });
      gsap.to(titleRef.current, {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1
        }
      });
    }

    // 2. JOURNEY POINTS Sequential Animation
    const journeyPoints = [point1Ref.current, point2Ref.current, point3Ref.current];
    const journeyLines = sectionRef.current.querySelectorAll('.journey-line');
    
    journeyPoints.forEach((point, index) => {
      if (point) {
        gsap.set(point, { x: index % 2 === 0 ? -50 : 50, opacity: 0 });
        
        gsap.to(point, {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: point,
            start: "top 85%",
            end: "bottom 15%",
            scrub: 1
          }
        });

        // Animate connecting lines
        if (journeyLines[index]) {
          gsap.set(journeyLines[index], { scaleY: 0, transformOrigin: "top center" });
          gsap.to(journeyLines[index], {
            scaleY: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: point,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          });
        }
      }
    });

    // 3. CHIPS SEQUENCE Enhancement
    if (chipsRef.current) {
      gsap.set(chipsRef.current, { scale: 0.8, opacity: 0.7 });
      
      gsap.to(chipsRef.current, {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: chipsRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1
        }
      });

      // Add rotation animation
      gsap.to(chipsRef.current, {
        rotation: 360,
        duration: 20,
        ease: "none",
        repeat: -1,
        scrollTrigger: {
          trigger: chipsRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 2
        }
      });
    }

    // 4. BACKGROUND GLOW Animation
    const glowElement = sectionRef.current.querySelector('.journey-glow');
    if (glowElement) {
      gsap.to(glowElement, {
        scale: 1.2,
        opacity: 0.8,
        duration: 4,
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

    // 5. GRADIENT TEXT Animation
    const gradientTexts = sectionRef.current.querySelectorAll('.gradient-text');
    gradientTexts.forEach(text => {
      gsap.set(text, { backgroundPosition: "0% center", backgroundSize: "200%" });
      gsap.to(text, {
        backgroundPosition: "200% center",
        duration: 3,
        ease: "none",
        repeat: -1,
        scrollTrigger: {
          trigger: text,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
    });

    // 6. JOURNEY POINTS Hover Effects
    journeyPoints.forEach((point) => {
      if (point) {
        point.addEventListener('mouseenter', () => {
          gsap.to(point, {
            scale: 1.05,
            y: -10,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        point.addEventListener('mouseleave', () => {
          gsap.to(point, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="bg-[#18003D] text-white py-16 relative overflow-hidden" id="journey" ref={sectionRef}>
      {/* Enhanced Background Glow */}
      <div className="absolute inset-0 journey-glow">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#7A00FF]/30 to-[#00F6FF]/20 rounded-full blur-3xl"></div>
      </div>

      <h2 className="uppercase md:text-6xl text-4xl text-center leading-[1.3] mb-16 relative z-10" ref={titleRef}>
        <span className="mont-reg">
          Start your journey.
          <br />
          Create the
        </span>
        <br />
        <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent gradient-text">
          extraordinary.
        </span>
      </h2>

      <div className="relative flex justify-between md:justify-center items-center px-4 text-xs md:text-lg md:gap-32 gap-10 md:-mb-8">
        <p className="relative flex flex-col justify-center text-right md:w-3/12 cursor-pointer transition-transform duration-300 hover:scale-105" ref={point1Ref}>
          Producing visual systems and branded content for high-stakes launches.
          <svg className="absolute md:translate-y-[80px] translate-y-[60px] md:translate-x-[-200px] translate-x-[-100px] top-0 right-0 journey-line" width="13" height="120" viewBox="0 0 13 181" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.00012 0.0751953V179.075" stroke="white" strokeOpacity="0.2" strokeWidth="0.5" />
            <circle cx="6.82843" cy="174.41" r="4.36396" transform="rotate(-45 6.82843 174.41)" fill="white" />
          </svg>
        </p>
        <p className="relative flex flex-col justify-center md:w-3/12 cursor-pointer transition-transform duration-300 hover:scale-105" ref={point2Ref}>
          Launching a new product with complete design, development and
          go-to-market.
          <svg className="absolute md:translate-y-[100px] translate-y-[60px] md:translate-x-[-250px] translate-x-[-100px] top-0 right-0 journey-line" width="13" height="150" viewBox="0 0 13 181" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.00012 0.0751953V179.075" stroke="white" strokeOpacity="0.2" strokeWidth="0.5" />
            <circle cx="6.82843" cy="174.41" r="4.36396" transform="rotate(-45 6.82843 174.41)" fill="white" />
          </svg>
        </p>
      </div>
      
      <div className="flex relative justify-center items-center py-16" ref={chipsRef}>
        <ChipsSequence
          width={600}
          height={600}
          className="rounded-lg aspect-square object-cover"
          start="top 80%" 
          end="bottom 20%" 
          scrub={1} 
        />
      </div>
      
      <div className="relative text-xs md:text-lg text-center w-5/12 mx-auto cursor-pointer transition-transform duration-300 hover:scale-105" ref={point3Ref}>
        <svg className="absolute translate-y-[-130px] md:translate-x-[-350px] translate-x-[-100px] top-0 right-0 journey-line" width="13" height="120" viewBox="0 0 13 181" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="6.82843" cy="6.41" r="4.36396" transform="rotate(-45 6.82843 6.41)" fill="white" />
          <path d="M7.00012 0.0751953V179.075" stroke="white" strokeOpacity="0.2" strokeWidth="0.5" />
        </svg>
        <p>Developing internal tools, AI products or Web3 integrations.</p>
      </div>
    </section>
  );
};

export default JourneySection;
