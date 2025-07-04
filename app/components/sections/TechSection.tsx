"use client"

import Image from "next/image";
import Marquee from "react-fast-marquee";
import { useEffect, useState } from "react";

const TechSection = () => {
  // Typing animation for "Build Grow Scale"
  const words = ["Build", "Grow", "Scale"];
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentWord = words[currentWordIdx];

    if (typing) {
      if (displayed.length < currentWord.length) {
        timeout = setTimeout(() => {
          setDisplayed(currentWord.slice(0, displayed.length + 1));
        }, 120);
      } else {
        timeout = setTimeout(() => setTyping(false), 800); // Pause after typing
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(currentWord.slice(0, displayed.length - 1));
        }, 60);
      } else {
        timeout = setTimeout(() => {
          setCurrentWordIdx((prev) => (prev + 1) % words.length);
          setTyping(true);
        }, 200);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, currentWordIdx, words]);

  return (
    <section className="relative w-full h-[1900px" id="about-tech">
      <div className="h-[597px] bg-[linear-gradient(180deg,rgba(113,18,255,1)_0%,rgba(24,0,61,1)_100%)]" />
      <div className="2xl:h-[1100px] sm:h-[750px]  h-[650px] bg-[#18003d]" />

      <div className="absolute top-0 w-full h-full flex flex-col items-center overflow-hidden">
        {/* Partner Logos */}
        <div className="md:mt-[140px] mt-20">
          <Marquee speed={50} gradient={false} pauseOnHover={true}>
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Okx"
              src="/Images/TC_1.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_4.svg"
              width={230}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_5.svg"
              width={220}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_3.svg"
              width={160}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_2.svg"
              width={230}
              height={100}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Okx"
              src="/Images/TC_1.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_4.svg"
              width={230}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_5.svg"
              width={220}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_3.svg"
              width={160}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_2.svg"
              width={230}
              height={100}
            />
          </Marquee>
        </div>

        <Image
          className="md:w-6/12 w-11/12 md:mt-28 mt-2 object-cover"
          alt="Element shapes glowing"
          src="/Images/3D.png"
          width={800}
          height={600}
        />

        <div className="absolute 2xl:top-[585px] sm:top-[400px] top-52 w-full hidden sm:flex justify-between md:px-8 px-4">
          <h2 className="text-white 2xl:text-8xl sm:text-5xl text-4xl 2xl:w-[400px] sm:w-[230px] w-[200px]">
            Tech moves fast.
          </h2>

          <h2 className=" text-white 2xl:text-8xl sm:text-5xl text-4xl 2xl:w-[400px] sm:w-[230px] w-[160px] text-right">
            We move faster.
          </h2>
        </div>

        <h2 className="text-white text-4xl sm:w-[230px] md:hidden mt-16">
          Tech moves fast.
          <br />
          We move faster.
        </h2>

        <p className="mt-6 text-white md:text-xl text-center md:w-10/12 w-10/12 md:leading-[34px] mx-auto px-4 md:px-0">
          At Orbytx we have a full suite of services; combining development,
          marketing, and strategic execution under one roof. Whether you&apos;re
          launching a new platform, scaling growth operations, or driving
          adoption for a cutting-edge product, we make sure your vision gets
          built, seen, and adopted.
          <br />
          You don&apos;t need an agency. You need an execution partner.
        </p>

        {/* Desktop layout */}
        <div className="hidden 2xl:flex justify-center items-center space-x-16 md:mt-28 mt-14">
          <Image
            className="h-36 object-contain"
            alt="Page asset"
            src="/Images/TB_4.svg"
            width={252}
            height={150}
          />
          <Image
            className="h-36 object-contain"
            alt="Page asset"
            src="/Images/TB_3.svg"
            width={235}
            height={150}
          />
          <Image
            className="h-36 object-contain"
            alt="Page asset"
            src="/Images/TB_2.svg"
            width={236}
            height={150}
          />
          <Image
            className="h-[143px] object-contain"
            alt="Page asset"
            src="/Images/TB_1.svg"
            width={322}
            height={150}
          />
        </div>

        {/* Mobile marquee layout */}
        <div className="2xl:hidden mt-16 overflow-hidden">
          <Marquee speed={30} gradient={false} pauseOnHover={true}>
            <Image
              className="md:h-36 h-24 object-contain mx-8"
              alt="Page asset"
              src="/Images/TB_4.svg"
              width={252}
              height={150}
            />
            <Image
              className="md:h-36 h-24 object-contain mx-8"
              alt="Page asset"
              src="/Images/TB_3.svg"
              width={235}
              height={150}
            />
            <Image
              className="md:h-36 h-24 object-contain mx-8"
              alt="Page asset"
              src="/Images/TB_2.svg"
              width={236}
              height={150}
            />
            <Image
              className="md:h-[143px] h-[95px] object-contain mx-8"
              alt="Page asset"
              src="/Images/TB_1.svg"
              width={322}
              height={150}
            />
          </Marquee>
        </div>

        <div className="text-white text-lg text-center mt-16 italic mont">
          <p>
            At Orbytx we{" "}
            <span
              className="inline-block transition-all duration-300 ease-in-out text-[#14cfff] lowercase"
              style={{ minWidth: 60, fontWeight: 600, letterSpacing: 1 }}
            >
              {displayed}
              <span className="animate-pulse">|</span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default TechSection;
