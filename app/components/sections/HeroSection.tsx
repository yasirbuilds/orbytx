"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";
import { useState, useEffect, useRef } from "react";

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
    <section className="relative w-full 2xl:h-[1700px] h-[930px] sm:h-[1750px] overflow-hidden">
      <div className="h-[597px] bg-[linear-gradient(180deg,rgba(113,18,255,1)_0%,rgba(24,0,61,1)_100%)]" />
      <div className="2xl:h-[1100px] sm:h-[750px]  h-[650px] bg-[#18003d]" />
      <div className="absolute w-full 2xl:h-[1700px] h-[1150px] sm:h-[1750px] bg-[url('/Images/Hero_BG.svg')] bg-cover bg-center">
         <div className="absolute top-0 left-0 w-full h-[1150px]">
          <Image
            src="/rectangle-2.png"
            alt="Rectangle"
            fill
            className="object-cover"
          />
        </div> 

        <div className="absolute w-full h-[1150px] top-0 left-0 bg-[url('/Images/Hero_BG.svg')] bg-cover bg-center opacity-40" />

        <div className="absolute h-[619px] md:top-[520px] top-[600px] left-1/2 -translate-x-1/2 w-full">
          <Image
            src="/artboard-1-copy-7-4x-3.png"
            alt="Artboard copy"
            width={600}
            height={619}
            className="w-full"
          />
        </div>

        <div className="absolute w-full h-[777px] top-[855px] left-0 rounded-[1352px/388.5px] blur-[79.85px] bg-[linear-gradient(135deg,rgba(122,0,255,1)_0%,rgba(0,246,255,1)_100%)]" />
      </div>

      {/* Hero Content - Reduced z-index */}
      <div className="absolute top-[160px] left-0 w-full text-center px-4 md:px-0 z-0 ">
        <p className="text-white 2xl:text-6xl sm:text-4xl text-3xl opacity-100  tracking-[0.1rem] manrope font-bold">
          Built to <span className="2xl:text-6xl sm:text-4xl text-3xl ">Execute</span>
        </p>
        <h1 className="text-white 2xl:text-6xl sm:text-4xl text-4xl md:mt-0 opacity-100  mt-1 manrope font-bold">
          Structured to <span className="2xl:text-6xl sm:text-4xl text-4xl ">Scale</span>
        </h1>
        <p className="roboto px-7 text-white md:text-xl text-lg 2xl:w-8/12 mx-auto mt-8 md:leading-[35px] leading-[30px] manrope">
          Orbytx delivers integrated execution across marketing, development,
          influencer strategy, public relations, design and content production.
        </p>

        <button className="roboto mt-12 bg-[#484ca480] rounded-full border border-solid border-white text-white text-xl px-12 py-3">
          Book Consultation
        </button>
      </div>

      {/* Animated Image - Increased z-index and positioned strategically */}
      {/* <div className="absolute top-32 md:top-28 left-1/2 -translate-x-1/2 md:w-[350px] md:h-[350px] w-[250px] h-[250px] z-40 smooth-float">
        <Image
          src="/Images/Orb_anima.png"
          alt="Rectangle"
          fill
          className="object-cover opacity-60"
          priority
        />
      </div> */}

      {/* 3D Graphics */}
      {/* <div className="absolute 2xl:w-5/12 sm:w-8/12 w-full 2xl:h-[800px] sm:h-[650px] h-[400px] 2xl:bottom-[280px] sm:bottom-[390px] bottom-[700px] left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <Image
          src="/Images/Hero_Orbit_.png"
          alt="Artboard copy"
          fill
          className="object-cover"
        />
      </div> */}

      <div className="absolute top-[530px] -right-72">
        <Image
                  className="md:w-6/12 w-8/12 object-cover"
                  alt="Element shapes glowing"
                  src="/Images/3D.png"
                  width={800}
                  height={600}
                />
      </div>

      <div className="absolute top-[1078px] left-0 w-full h-[671px] hidden 2xl:block">
        <Image src="/ellipse-2.png" alt="Ellipse" fill className="w-full" />
      </div>

      {/* Desktop Stat Images */}
      <div className="absolute bottom-[684px] left-0 w-full justify-center hidden 2xl:flex">
        <div className="absolute left-[250px] w-[220px] h-[300px]">
          <Image src="/Images/Stat_1.png" alt="Image" fill className="" />
        </div>

        <div className="absolute right-[240px] w-[220px] h-[300px]">
          <Image
            src="/Images/Stat_3.png"
            alt="Image"
            fill
            className="object-"
          />
        </div>
      </div>

      <div className="absolute bottom-20 left-0 w-full justify-between px-10 hidden 2xl:flex">
        <div className="relative w-[220px] h-[300px]">
          <Image
            src="/Images/Stat_2.png"
            alt="Image"
            fill
            className="object-"
          />
        </div>

        <div className="relative w-[220px] h-[300px]">
          <Image
            src="/Images/Stat_4.png"
            alt="Image"
            fill
            className="object-"
          />
        </div>
      </div>

      {/* Mobile Stat Images Marquee */}
      <div className="absolute bottom-[400px] sm:bottom-[200px] left-0 w-full hidden">
        <Marquee speed={50} gradient={false} pauseOnHover={true}>
          <div className="mx-4 w-[180px] h-[240px] relative">
            <Image
              src="/Images/Stat_1.png"
              alt="Image"
              fill
              className="object-contain"
            />
          </div>
          <div className="mx-4 w-[180px] h-[240px] relative">
            <Image
              src="/Images/Stat_2.png"
              alt="Image"
              fill
              className="object-contain"
            />
          </div>
          <div className="mx-4 w-[180px] h-[240px] relative">
            <Image
              src="/Images/Stat_3.png"
              alt="Image"
              fill
              className="object-contain"
            />
          </div>
          <div className="mx-4 w-[180px] h-[240px] relative">
            <Image
              src="/Images/Stat_4.png"
              alt="Image"
              fill
              className="object-contain"
            />
          </div>
        </Marquee>
      </div>

      {/* Stats */}
      <div
        ref={statsRef}
        className="absolute bottom-[50px] md:left-0 left-4 w-full flex flex-col md:flex-row justify-center 2xl:space-x-24 gap-10 2xl:gap-0"
      >
        {stats.map((stat, index) => (
          <div key={index} className="text-white">
            <h3 className="2xl:text-4xl text-3xl">
              {stat.number !== null
                ? `${counters[index]}${stat.suffix.replace(/^\d+/, "")}`
                : stat.value}
            </h3>
            <p className="font-medium 2xl:text-xl text-xl mt-2">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
