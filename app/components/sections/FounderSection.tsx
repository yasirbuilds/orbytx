"use client";
import Image from "next/image";
import AnimatedBackground from "../animations/AnimatedBackground";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { colorBrandsLogo } from "@/app/lib/brandsData";
import Link from "next/link";
import Marquee from "react-fast-marquee";

const FounderSection = () => {
  // Register ScrollTrigger plugin
  if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const founderImageRef = useRef<HTMLImageElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !sectionRef.current) return;

    const paths = pathRefs.current.filter(Boolean);

    // Set initial state for SVG paths with GPU acceleration
    paths.forEach((path) => {
      if (path) {
        path.style.fill = "transparent";
        path.style.opacity = "1";
        path.style.stroke = "#303030";
        path.style.strokeWidth = "1";
        path.style.willChange = "transform, opacity, fill";
        path.style.transform = "translateZ(0)";
      }
    });

    // 1. SVG ORBYT Animation - outline to fill
    const svgTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: svgRef.current,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 1.5,
        toggleActions: "play none none reverse",
      },
    });

    paths.forEach((path, index) => {
      if (path) {
        svgTimeline.to(
          path,
          {
            fill: "#303030",
            duration: 0.8,
            ease: "power2.inOut",
          },
          index * 0.2
        );
      }
    });

    // // 2. FOUNDER IMAGE Parallax & Reveal with GPU acceleration
    // if (founderImageRef.current) {
    //   // Set GPU acceleration
    //   founderImageRef.current.style.willChange = "transform, opacity";
    //   founderImageRef.current.style.transform = "translateZ(0)";

    //   gsap.fromTo(founderImageRef.current,
    //     { y: 100, opacity: 0, scale: 0.8, rotation: -5, force3D: true },
    //     {
    //       y: 0,
    //       opacity: 1,
    //       scale: 1,
    //       rotation: 0,
    //       duration: 1.2,
    //       ease: "power2.out",
    //       force3D: true,
    //       scrollTrigger: {
    //         trigger: founderImageRef.current,
    //         start: "top 80%",
    //         end: "bottom 20%",
    //         scrub: 1
    //       }
    //     }
    //   );
    // }

    // 3. STAGGERED TEXT REVEALS with GPU acceleration
    // gsap.set(".bio-paragraph", { willChange: "transform, opacity", force3D: true });
    // gsap.from(".bio-paragraph", {
    //   y: 50,
    //   opacity: 0,
    //   duration: 0.8,
    //   stagger: 0.3,
    //   ease: "power2.out",
    //   force3D: true,
    //   scrollTrigger: {
    //     trigger: ".bio-section",
    //     start: "top 70%"
    //   }
    // });

    // 4. MENESES TITLE Animation with GPU acceleration
    // gsap.set(".founder-title", { willChange: "transform, opacity", force3D: true });
    // gsap.from(".founder-title", {
    //   x: -100,
    //   opacity: 0,
    //   duration: 1,
    //   ease: "power2.out",
    //   force3D: true,
    //   scrollTrigger: {
    //     trigger: ".founder-title",
    //     start: "top 80%"
    //   }
    // });

    // 5. SUBTITLE Animation with GPU acceleration
    // gsap.set(".founder-subtitle", { willChange: "transform, opacity", force3D: true });
    // gsap.from(".founder-subtitle", {
    //   x: 100,
    //   opacity: 0,
    //   duration: 1,
    //   delay: 0.3,
    //   ease: "power2.out",
    //   force3D: true,
    //   scrollTrigger: {
    //     trigger: ".founder-subtitle",
    //     start: "top 80%"
    //   }
    // });

    // 6. GRADIENT TEXT Animation with GPU acceleration
    gsap.set(".gradient-text", {
      willChange: "background-position",
      force3D: true,
    });
    gsap.to(".gradient-text", {
      backgroundPosition: "200% center",
      duration: 3,
      ease: "none",
      repeat: -1,
      force3D: true,
      scrollTrigger: {
        trigger: ".gradient-text",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    // 7. SUMMIT IMAGE Zoom & Rotate with GPU acceleration
    gsap.set(".summit-image", { willChange: "transform", force3D: true });
    gsap.fromTo(
      ".summit-image",
      { scale: 1.2, rotation: -5, force3D: true },
      {
        scale: 1,
        rotation: 0,
        duration: 1.5,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: ".summit-image",
          start: "top 80%",
          scrub: 1,
        },
      }
    );

    // 10. BUTTON MAGNETIC EFFECT with GPU acceleration
    if (buttonRef.current) {
      const button = buttonRef.current;

      // Set GPU acceleration for button
      button.style.willChange = "transform";
      button.style.transform = "translateZ(0)";

      const handleMouseMove = (e: MouseEvent) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(button, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.3,
          ease: "power2.out",
          force3D: true,
        });
      };

      const handleMouseLeave = () => {
        gsap.to(button, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.3)",
          force3D: true,
        });
      };

      button.addEventListener("mousemove", handleMouseMove);
      button.addEventListener("mouseleave", handleMouseLeave);

      // Cleanup function
      return () => {
        button.removeEventListener("mousemove", handleMouseMove);
        button.removeEventListener("mouseleave", handleMouseLeave);
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-16 overflow-hidden"
      id="founder"
    >
      <AnimatedBackground />
      <div className="container mx-auto px-4 md:px-20">
        <div className="flex flex-col md: w-fit relative z-10 mb-12">
          <span
            className="pb-8 md:pb-5 md:text-6xl text-3xl uppercase w-fit font-extrabold"
            ref={titleRef}
          >
            THE FOUNDER
          </span>
          <div
            className="h-1 bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] w-full"
            ref={progressBarRef}
          />
        </div>
        {/* <h2 className="2xl:text-6xl sm:text-5xl text-5xl mb-12">The Founder</h2> */}
        <div className="flex items-start flex-row gap-4 justify-between parallax-slow transform-gpu">
          <svg
            ref={svgRef}
            viewBox="0 0 91 437"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transform-gpu w-[100px] md:h-screen md:w-auto"
          >
            <path
              ref={(el) => {
                pathRefs.current[0] = el;
              }}
              d="M90.1079 19.1265V57.5005L0.892172 76.748L0.892173 54.9584L18.8628 51.3268L18.8628 25.4213L0.892174 21.7897L0.892175 0L90.1079 19.1265ZM39.8922 46.9688L80.549 38.6161V38.0109L39.8922 29.7792V46.9688Z"
              fill="#303030"
            />
            <path
              ref={(el) => {
                pathRefs.current[1] = el;
              }}
              d="M90.1079 81.9524V122.263L10.451 129.648V130.253L90.1079 130.253V151.437H0.892168L0.89217 111.126L80.549 103.742V103.137H0.892171L0.892172 81.9524L90.1079 81.9524Z"
              fill="#303030"
            />
            <path
              ref={(el) => {
                pathRefs.current[2] = el;
              }}
              d="M90.1079 157.847V187.142C90.1079 193.195 89.0883 198.642 87.049 203.485C85.0948 208.327 82.2059 212.443 78.3824 215.832C74.6438 219.222 70.0556 221.844 64.6177 223.701C59.2647 225.557 53.1471 226.485 46.2647 226.485C39.2124 226.485 32.8824 225.557 27.2745 223.701C21.6667 221.844 16.9085 219.181 13 215.711C9.09151 212.322 6.07517 208.206 3.95099 203.364C1.91177 198.521 0.892166 193.114 0.892167 187.142L0.892168 157.847H90.1079ZM21.9216 187.142C21.9216 192.711 24.0033 197.109 28.1667 200.337C32.3301 203.646 38.2353 205.3 45.8824 205.3C53.6144 205.3 59.3922 203.686 63.2157 200.458C67.1242 197.311 69.0784 192.872 69.0784 187.142V179.032L21.9216 179.032V187.142Z"
              fill="#303030"
            />
            <path
              ref={(el) => {
                pathRefs.current[3] = el;
              }}
              d="M28.549 252.917H0.892164L0.892165 231.733H90.1079V270.833C90.1079 279.468 87.7713 286.247 83.0981 291.17C78.5098 296.174 72.1797 298.675 64.1079 298.675C56.3758 298.675 50.3856 296.375 46.1373 291.775C41.8889 287.256 39.7647 280.84 39.7647 272.528H39.1275C39.1275 286.086 34.2418 293.833 24.4706 295.77L0.892162 300.37L0.892163 278.823L23.5784 274.223C26.8922 273.577 28.549 271.64 28.549 268.412V252.917ZM49.5784 271.801C49.5784 274.061 50.4706 275.837 52.2549 277.128C54.0392 278.5 56.4183 279.186 59.3922 279.186C62.366 279.186 64.7026 278.5 66.402 277.128C68.1863 275.837 69.0784 274.061 69.0784 271.801L69.0784 252.917L49.5784 252.917L49.5784 271.801Z"
              fill="#303030"
            />
            <path
              ref={(el) => {
                pathRefs.current[4] = el;
              }}
              d="M90.1079 305.382V364.335H69.0784V326.566H56.7157V361.914H35.6863L35.6863 326.566H21.9216L21.9216 364.335H0.892159L0.892161 305.382H90.1079Z"
              fill="#303030"
            />
            <path
              ref={(el) => {
                pathRefs.current[5] = el;
              }}
              d="M55.5686 405.647C53.5294 416.461 50.2157 424.37 45.6275 429.374C41.1242 434.458 35.0065 437 27.2745 437C18.183 437 11.3431 434.095 6.7549 428.284C2.25163 422.554 -5.71962e-07 413.475 0 401.047C1.15135e-07 398.545 0.0849676 395.842 0.254902 392.936C0.424837 390.112 0.679739 387.247 1.01961 384.342C1.35948 381.436 1.74183 378.612 2.16667 375.868C2.67647 373.124 3.18628 370.582 3.69608 368.242H26.6373C24.8529 373.729 23.451 379.378 22.4314 385.189C21.4967 391 21.0294 396.407 21.0294 401.41C21.0294 411.014 22.9412 415.816 26.7647 415.816C28.719 415.816 30.3758 414.484 31.7353 411.821C33.1797 409.158 34.4967 404.84 35.6863 398.868C37.7255 388.296 40.9967 380.549 45.5 375.626C50.0033 370.703 56.0784 368.242 63.7255 368.242C72.817 368.242 79.6144 371.026 84.1177 376.594C88.7059 382.243 91 391.161 91 403.347C91 408.27 90.6177 413.637 89.8529 419.447C89.1732 425.258 88.1961 430.705 86.9216 435.789H63.9804C65.8497 430.947 67.2941 425.621 68.3137 419.81C69.4183 414.081 69.9706 408.552 69.9706 403.226C69.9706 398.465 69.5033 394.954 68.5686 392.694C67.719 390.515 66.317 389.426 64.3628 389.426C62.4085 389.426 60.7092 390.677 59.2647 393.179C57.9052 395.761 56.6732 399.917 55.5686 405.647Z"
              fill="#303030"
            />
          </svg>
          <Image
            ref={founderImageRef}
            src="/Img/Founder.png"
            alt="Andres Meneses, Founder and CEO of Orbytx"
            width={2000}
            height={2000}
            className="w-full md:hidden object-contain max-w-2/3 founder-image transform-gpu md:h-screen md:flex-1"
            priority
            loading="eager"
          />
          <Image
            src="/founder/andres-desktop.webp"
            alt="Andres Meneses, Founder and CEO of Orbytx"
            width={2000}
            height={2000}
            className="w-full hidden md:block object-contain max-w-2/3 founder-image transform-gpu md:h-screen md:flex-1"
            priority
            loading="eager"
          />
        </div>
      </div>
      <div className="flex container mx-auto flex-col gap-4 mt-4 relative px-4 md:px-20 parallax-fast transform-gpu">
        <h2 className="uppercase font-extrabold founder-title md:text-4xl transform-gpu">
          Meneses
        </h2>
        <p className="mont-bold w-1/2 text-sm md:text-lg founder-subtitle transform-gpu">
          Colombian serial, Entrepreneur & Speaker
        </p>
      </div>
      <div className="text-[#171717] container mx-auto relative px-4 md:px-20 mt-10 bio-section transform-gpu">
        <p className="bio-paragraph transform-gpu">
          Andres Meneses is a Colombian serial entrepreneur and keynote speaker,
          honored as one of Arabian Business&apos;s Top 10 People in Crypto and
          recognized by Entrepreneur Magazine among the Top 100 Entrepreneurs in
          the Middle East.
        </p>
        <p className="my-6 bio-paragraph transform-gpu">
          He is the founder of @crypto0gs, the leading podcast on Binance Live,
          where he shares insights from top voices in the blockchain and crypto
          space.
        </p>
        <p className="bio-paragraph transform-gpu">
          Born in Colombia under challenging circumstances, Andres overcame
          significant adversity from sleeping in a mechanic&apos;s garage and
          relying on food banks, to taking on various jobs across Europe to
          support himself. His journey is a testament to resilience, grit, and
          the power of vision, making him a powerful example of what&apos;s
          possible through determination and innovation.
        </p>
        <div className="flex justify-center mt-10">
          <Link
            href="https://t.me/andresogs"
            target="_blank"
            ref={buttonRef}
            className="text-white cursor-pointer bg-[#171717] rounded-lg py-4 px-10 text-sm consultation-btn transform-gpu transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            Book Consultation
          </Link>
        </div>
      </div>{" "}
      <Marquee
        autoFill
        loop={0}
        speed={50}
        className="flex justify-center items-end gap-y-8 mt-12"
      >
        {[...Array(4)].map((_, loopIdx) =>
          colorBrandsLogo.map((src, idx) => (
            <Image
              key={`brand-logo-${loopIdx}-${idx}`}
              className="md:w-[180px] w-[220px] max-h-[70px] object-contain mx-8"
              alt={`Partner logo ${src}`}
              src={src}
              width={120}
              height={120}
              loading="lazy"
            />
          ))
        )}
      </Marquee>
      <div className="mt-12 flex flex-col transform-gp">
        <div className=" overflow-hidden transform-gp">
          <Image
            src="/founder/crypto-conference.gif"
            alt="Andres Meneses speaking at the largest Spanish crypto summit conference"
            width={2000}
            height={2000}
            className="w-full md:h-screen h-auto object-cover summit-imag transform-gp"
            loading="lazy"
            unoptimized
          />
        </div>
        <h2 className="uppercase md:text-8xl text-4xl text-center leading-[1.3] mt-6 transform-gpu">
          <span className="mont-reg">
            Taking the lead
            <br />
            at the largest
            <br />
            Spanish‑speaking
          </span>
          <br />
          <span
            className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent gradient-text transform-gpu"
            style={{ backgroundSize: "200%" }}
          >
            Web3 gathering
          </span>
          <br />
          <span
            className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent gradient-text transform-gpu"
            style={{ backgroundSize: "200%" }}
          >
            in history.
          </span>
        </h2>
      </div>
    </section>
  );
};

export default FounderSection;
