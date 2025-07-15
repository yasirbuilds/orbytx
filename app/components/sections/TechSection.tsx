"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const TechSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const techImageRef = useRef<HTMLImageElement>(null);
  const heading1Ref = useRef<HTMLHeadingElement>(null);
  const heading2Ref = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  // Register GSAP plugins
  if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  useGSAP(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 1,
        onUpdate: self => {
          // Dynamic glow effect based on scroll progress
          const progress = self.progress;
          const glowElement = sectionRef.current?.querySelector('.tech-glow');
          if (glowElement) {
            gsap.set(glowElement, {
              opacity: 0.3 + (progress * 0.4),
              scale: 1 + (progress * 0.5)
            });
          }
        }
      }
    });

    // 1. TECH IMAGE 3D Animation
    if (techImageRef.current) {
      gsap.set(techImageRef.current, {
        rotationY: 15,
        rotationX: 5,
        scale: 0.8,
        opacity: 0
      });

      tl.to(techImageRef.current, {
        rotationY: 0,
        rotationX: 0,
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out"
      }, 0);

      // Continuous floating animation
      gsap.to(techImageRef.current, {
        y: -20,
        duration: 3,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true
      });
    }

    // 2. HEADING ANIMATIONS
    if (heading1Ref.current) {
      gsap.set(heading1Ref.current, { x: -100, opacity: 0 });
      tl.to(heading1Ref.current, {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      }, 0.3);
    }

    if (heading2Ref.current) {
      gsap.set(heading2Ref.current, { x: 100, opacity: 0 });
      tl.to(heading2Ref.current, {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      }, 0.5);
    }

    // 3. PARAGRAPH REVEAL
    if (paragraphRef.current) {
      gsap.set(paragraphRef.current, { y: 50, opacity: 0 });
      tl.to(paragraphRef.current, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      }, 0.8);
    }

    // 4. MARQUEE LOGOS Animation
    const marqueeLogos = sectionRef.current.querySelectorAll('.marquee-logo');
    marqueeLogos.forEach((logo) => {
      gsap.set(logo, { scale: 0.8, opacity: 0.7 });
      
      gsap.to(logo, {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: logo,
          start: "left center",
          end: "right center",
          scrub: 1
        }
      });
    });

    // 5. BACKGROUND GRADIENT Animation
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

    // 6. STATS MARQUEE Interaction
    if (marqueeRef.current) {
      const statImages = marqueeRef.current.querySelectorAll('img');
      statImages.forEach((img) => {
        gsap.set(img, { filter: "grayscale(0.5)" });
        
        img.addEventListener('mouseenter', () => {
          gsap.to(img, {
            filter: "grayscale(0)",
            scale: 1.1,
            duration: 0.3,
            ease: "power2.out"
          });
        });
        
        img.addEventListener('mouseleave', () => {
          gsap.to(img, {
            filter: "grayscale(0.5)",
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="relative py-10 w-full bg-[#18003D] overflow-hidden" id="about-tech" ref={sectionRef}>
      {/* Animated Background Glow */}
      <div className="absolute inset-0 tech-glow">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#7A00FF]/20 rounded-full blur-3xl"></div>
      </div>

      <div className=" flex flex-col items-center overflow-hidden">
        {/* Partner Logos */}
        <div className="">
          <Marquee speed={50} gradient={false} pauseOnHover={true}>
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Binance cryptocurrency exchange logo"
              src="/Brands/OKX.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="OKX cryptocurrency exchange logo"
              src="/Brands/Bitget.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Bybit cryptocurrency exchange logo"
              src="/Brands/Bybit.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Bitget cryptocurrency exchange logo"
              src="/Brands/Group_28.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Truth Foundation partner logo"
              src="/Brands/NETFLIX.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Netflix streaming platform logo"
              src="/Brands/Red_Bull.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Starz Play streaming platform logo"
              src="/Brands/STARZ.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Red Bull energy drink brand logo"
              src="/Brands/TRUTH_SOCIAL.svg"
              width={120}
              height={54}
            />
           
            {/* Repeat for seamless loop */}
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Binance cryptocurrency exchange logo"
              src="/Brands/OKX.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="OKX cryptocurrency exchange logo"
              src="/Brands/Bitget.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Bybit cryptocurrency exchange logo"
              src="/Brands/Bybit.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Bitget cryptocurrency exchange logo"
              src="/Brands/Group_28.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Truth Foundation partner logo"
              src="/Brands/NETFLIX.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Netflix streaming platform logo"
              src="/Brands/Red_Bull.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Starz Play streaming platform logo"
              src="/Brands/STARZ.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[80px] h-[54px] object-contain mx-8 marquee-logo"
              alt="Red Bull energy drink brand logo"
              src="/Brands/TRUTH_SOCIAL.svg"
              width={120}
              height={54}
            />
          </Marquee>
        </div>
        <div className="container px-4 md:px-20 mx-auto grid grid-cols-1 md:grid-cols-4 items-center justify-center">
        <div className="mt-12">
          <h2 className="uppercase text-4xl text-center md:text-left md:text-6xl leading-[1.3] mb-6 text-white" ref={heading1Ref}>
            <span className="mont-reg">Tech moves</span>
            <br />
            <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent gradient-text">
              fast.
            </span>
          </h2>
        </div>
        <div className="flex md:col-span-2 justify-center">
        <Image
          ref={techImageRef}
          className=" w-full md:col-span-2 mt-2 max-w-[400px] object-contain"
          alt="3D technology visualization showing innovation and speed"
          src="/Img/3D_Glass.png"
          width={2000}
          height={2000}
        />
        </div>

        <div className="mt-10 relative">
          <h2 className="uppercase md:w-[200px] text-4xl text-center md:text-left md:text-6xl leading-[1.3] mb-6 text-white" ref={heading2Ref}>
            <span className="mont-reg">WE 
            Move</span>
            <br />
            <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent gradient-text">
              FASTER.
            </span>
          </h2>
          <div className="absolute left-1/2 -translate-x-1/2 -top-20 w-64 h-64 bg-[#7A00FF]/60 rounded-full blur-3xl -z-10"></div>
        </div>
        </div>

        <p className="mt-6 text-white md:text-xl text-center md:w-10/12 md:leading-[34px] mx-auto px-4 md:px-0 z-20" ref={paragraphRef}>
          At Orbytx we have a full suite of services; combining development,
          marketing, and strategic execution under one roof. Whether you&apos;re
          launching a new platform, scaling growth operations, or driving
          adoption for a cutting-edge product, we make sure your vision gets
          built, seen, and adopted.
          <br />
          You don&apos;t need an agency. You need an execution partner.
        </p>

       

        {/* Mobile marquee layout */}
        <div className="mt-16 overflow-hidden" ref={marqueeRef}>
          <Marquee loop={0} speed={50} autoFill className="flex justify-between items-center" gradient={false} pauseOnHover={false}>
            <Image
              className="md:h-36 h-24 object-contain mx-8"
              alt="200+ KOLs Network metric"
              src="/Images/TB_4.svg"
              width={252}
              height={150}
            />
            <Image
              className="md:h-36 h-24 object-contain mx-8"
              alt="Elite Engineers capability"
              src="/Images/TB_3.svg"
              width={235}
              height={150}
            />
            <Image
              className="md:h-36 h-24 object-contain mx-8"
              alt="Scalable Solutions feature"
              src="/Images/TB_2.svg"
              width={236}
              height={150}
            />
            <Image
              className="md:h-[143px] h-[95px] object-contain mx-8"
              alt="50+ Projects Web2 Web3 AI"
              src="/Images/TB_1.svg"
              width={322}
              height={150}
            />
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default TechSection;
