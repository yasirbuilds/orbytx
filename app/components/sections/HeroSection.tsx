"use client";

import Image from "next/image";
import AnimatedBackground from "../animations/AnimatedBackground";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useRef } from "react";
import Marquee from "react-fast-marquee";







const HeroSection = () => {

  const containerRef = useRef<HTMLDivElement>(null);
  const drawRef = useRef<SVGPathElement>(null);
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, useGSAP, DrawSVGPlugin);



  useGSAP(() => {
    if (drawRef.current) {
      gsap.from(drawRef.current, {
        drawSVG: "0%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current, 
          start: "10px",
          end: "200px",
          scrub: 1,
        }
      });
    }
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="overflow-hidden" id="home">

      <div className="heading  ">
        <div className="bg-[url('/hero/hero-bg.png')] md:h-screen h-auto bg-cover bg-center flex flex-col items-center justify-center py-10 px-4 text-white relative z-20 lg:order-1 lg:h-auto lg:min-h-[500px] pt-28 md:pt-24">
          <AnimatedBackground />
          <div className="container mx-auto flex flex-col items-center justify-center">
          <div className="absolute -top-8 -left-20 w-48 h-48 bg-[#01F6FF]/50 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-20 -right-16 w-48 h-48 bg-[#7A00FF]/60 rounded-full blur-3xl -z-10"></div>

          <Image
            src="/Img/Border_Line.svg"
            alt="Decorative border line element"
            width={300}
            height={50}
           className="w-full h-4"
          />
          <h1 className=" relative clamp uppercase text-4xl md:text-7xl text-center leading-[1.3] my-4">
            <span className="mont-reg">Built to</span>
            <br />
            <span className=" bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
              Execute.
            </span>
            <svg className="draw" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 842.14 500">
              <path ref={drawRef} d="M336.2,130.05C261.69,118,16.52,122,20.65,244.29c4.17,123,484.3,299.8,734.57,108.37,244-186.65-337.91-311-546.54-268.47" fill="none" stroke="#8486aa" strokeMiterlimit="10" strokeWidth="8" />
            </svg>
            <br />
            Structured
            <br />
            <span className="mont-reg">to</span> Scale.
          </h1>

          <Image
            src="/Img/Border_Line.svg"
            alt="Decorative border line element"
            width={300}
            height={50}
            className="w-full h-4"
          />
          <p className="text-center my-8 lg:text-lg">
            Orbytx delivers integrated execution across marketing, development,
            influencer strategy, public relations, design and content
            production.
          </p>
          <Image
            src="/Img/Logo_HS.svg"
            alt="Orbytx company logo"
            width={1000}
            height={1000}
            className="w-[100px] md:w-[200px]"
          />
        <div className="mt-4 overflow-hidden">
          <Marquee loop={0} speed={50} autoFill className="flex justify-between items-center" gradient={false} pauseOnHover={false}>
            <Image
              className=" h-24 object-contain mx-8"
              alt="200+ KOLs Network metric"
              src="/Images/TB_4.svg"
              width={252}
              height={150}
            />
            <Image
              className=" h-24 object-contain mx-8"
              alt="Elite Engineers capability"
              src="/Images/TB_3.svg"
              width={235}
              height={150}
            />
            <Image
              className=" h-24 object-contain mx-8"
              alt="Scalable Solutions feature"
              src="/Images/TB_2.svg"
              width={236}
              height={150}
            />
            <Image
              className=" h-[95px] object-contain mx-8"
              alt="50+ Projects Web2 Web3 AI"
              src="/Images/TB_1.svg"
              width={322}
              height={150}
            />
          </Marquee>
        </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
