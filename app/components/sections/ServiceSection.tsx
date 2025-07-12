"use client";

import Image from "next/image";
import { Card, CardContent } from "../card";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Marketing Strategy",
    description:
      "Performance architecture, funnel systems, paid acquisition and narrative development.",
    icon: "/services/0001.png",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
  {
    title: "Influencer and KOL Management",
    description:
      "Full-service campaign design and execution across Web2 and Web3 creators.",
    icon: "/services/0002.png",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
  {
    title: "Product and Engineering",
    description:
      "Frontend and backend platforms, blockchain integrations and AI product development.",
    icon: "/services/0003.png",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
  {
    title: "Design and Visual Identity",
    description:
      "Performance architecture, funnel systems, paid acquisition and narrative development.",
    icon: "/services/0005.png",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
];
const ServiceSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": {
        slidesToScroll: 1,
      },
    },
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Refs for GSAP animation
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // GSAP ScrollTrigger animation
  useGSAP(() => {
    if (!containerRef.current || !carouselRef.current) return;

    const cards = carouselRef.current.querySelectorAll('.service-card');
    const totalWidth = cards.length * 100; // Each card is 100% width on mobile, adjust as needed

    // Create horizontal scroll animation
    const scrollTween = gsap.to(cards, {
      x: () => `-${totalWidth - 100}%`,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        end: () => `+=${totalWidth * 5}`, // Adjust multiplier for scroll distance
        invalidateOnRefresh: true,
      }
    });

    // Animate individual cards on scroll
    cards.forEach((card) => {
      gsap.fromTo(card, 
        {
          opacity: 0.7,
          scale: 0.9,
        },
        {
          opacity: 1,
          scale: 1,
          scrollTrigger: {
            trigger: card,
            containerAnimation: scrollTween,
            start: "left center",
            end: "right center",
            scrub: true,
            toggleActions: "play none none reverse",
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section className="relative w-full py-16 md:pl-10 px-4" id="services" ref={containerRef}>
      <h2
        className="2xl:text-6xl sm:text-5xl text-xl 2xl:w-4/12"
        data-aos="fade-right"
      >
        We Handle It All. Right Here
      </h2>

      <div className="flex justify-between items-center md:mr-10 gap-8">
        <p
          className=" text-[#171717] md:text-xl mt-4 md:leading-[35px] lg:max-w-6/12"
          data-aos="fade-right"
        >
          One partner across every capability. No handoffs. No delays. Just
          focused, cross-functional execution from strategy through delivery.
        </p>
        <div className="lg:flex justify-end hidden">
          <button onClick={scrollPrev} className="mr-4 cursor-pointer">
            <Image
              alt="Previous Arrow"
              src="/Images/Arrow_R.svg"
              width={100}
              height={100}
              className="rotate-180"
            />
          </button>
          <button onClick={scrollNext} className="mr-4 cursor-pointer">
            <Image
              alt="Next Arrow"
              src="/Images/Arrow_R.svg"
              width={100}
              height={100}
            />
          </button>
        </div>
      </div>

      <div className="md:mt-16 mt-10">
        <div className="embla" ref={emblaRef}>
          <div className="embla__container flex" ref={carouselRef}>
            {services.map((service, index) => (
              <div key={index} className="embla__slide md:pr-8 pr-4">
                <Card className="service-card w-full md:h-[550px] h-[440px] rounded-[17px] bg-[#18003d] overflow-hidden border border-[#7a00ff] border-solid text-white">
                  <CardContent className="p-0 h-full relative">
                    {/* Glow effect behind the icon */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="relative w-[278px] h-[278px] rotate-[343.828deg] opacity-30">
                        <div className="absolute inset-0 bg-[#7A00FF] rounded-full blur-lg"></div>
                      </div>
                    </div>

                    {/* Main icon */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <Image
                        className="w-[300px] h-[300px] object-contain"
                        alt={service.title}
                        src={service.icon}
                        width={300}
                        height={300}
                      />
                    </div>

                    {/* Title */}
                    <div className="absolute top-8 left-5 right-5">
                      <h3 className=" font-bold text-[21px] leading-[35.2px] tracking-[-0.64px] text-white">
                        {service.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <div className="absolute bottom-8 left-5 right-5">
                      <p className=" font-normal md:text-[19px] leading-[25px] text-white">
                        {service.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
