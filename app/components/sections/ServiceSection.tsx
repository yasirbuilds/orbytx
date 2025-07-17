"use client";

import Image from "next/image";
import { Card, CardContent } from "../card";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useState, useEffect } from "react";

const services = [
  {
    title: "Marketing Strategy",
    description:
      "Performance architecture, funnel systems, paid acquisition and narrative development.",
    icon: "/services/001.png",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
  {
    title: "Influencer and KOL Management",
    description:
      "Full-service campaign design and execution across Web2 and Web3 creators.",
    icon: "/services/02.png",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
  {
    title: "Product and Engineering",
    description:
      "Frontend and backend platforms, blockchain integrations and AI product development.",
    icon: "/services/03.png",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
  {
    title: "Design and Visual Identity",
    description:
      "Performance architecture, funnel systems, paid acquisition and narrative development.",
    icon: "/services/04.webp",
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

  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="relative w-full py-16  md:px-0 px-4" id="services">
      <div className="md:pl-10">
        {" "}
        <h2
          className="2xl:text-6xl sm:text-5xl text-2xl 2xl:w-4/12"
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
                loading="lazy"
              />
            </button>
            <button onClick={scrollNext} className="mr-4 cursor-pointer">
              <Image
                alt="Next Arrow"
                src="/Images/Arrow_R.svg"
                width={100}
                height={100}
                loading="lazy"
              />
            </button>
          </div>
        </div>
      </div>

      <div className="md:mt-16 mt-10">
        <div className="embla" ref={emblaRef}>
          <div className="embla__container flex">
            {services.map((service, index) => (
              <div
                key={index}
                className={`embla__slide pr-2 pl-2 md:pr-8 ${index === 0 && selectedIndex === 0 ? 'ml-10' : 'md:ml-0'}`}
              >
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
                        loading="lazy"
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
