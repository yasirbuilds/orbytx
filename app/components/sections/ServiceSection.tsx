"use client";

import Image from "next/image";
import { Card, CardContent } from "../card";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";

const services = [
  {
    title: "Marketing Strategy",
    description:
      "Performance architecture, funnel systems, paid acquisition and narrative development.",
    icon: "/Images/Card_Icon_1.svg",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
  {
    title: "Influencer and KOL Management",
    description:
      "Full-service campaign design and execution across Web2 and Web3 creators.",
    icon: "/Images/Card_Icon_2.svg",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
  {
    title: "Product and Engineering",
    description:
      "Frontend and backend platforms, blockchain integrations and AI product development.",
    icon: "/Images/Card_Icon_3.svg",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
  {
    title: "Design and Visual Identity",
    description:
      "Performance architecture, funnel systems, paid acquisition and narrative development.",
    icon: "/Images/Card_Icon_1.svg",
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

  return (
    <section className="relative w-full py-20 md:pl-10 pl-4" id="services">
      <h2 className="text-[#303030] 2xl:text-7xl sm:text-5xl text-4xl 2xl:w-4/12 pr-4 md:pr-0" data-aos="fade-right">
        We do it all IN-HOUSE
      </h2>

      <div className="flex justify-between items-center md:mr-10 gap-8">
        <p className="roboto text-[#303030] md:text-xl text-lg mt-8 leading-[35px] lg:max-w-6/12" data-aos="fade-right">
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
          <div className="embla__container flex">
            {services.map((service, index) => (
              <div key={index} className="embla__slide md:pr-8 pr-4">
                <Card className="w-full md:h-[600px] h-[550px] rounded-[70px] bg-[linear-gradient(to_bottom_right,_#00F6FF_0%,_#7A00FF_96%)] overflow-hidden">
                  <CardContent className="p-0 h-full relative">
                    <Image
                      className="absolute w-[100px] h-[100px] top-10 md:left-6 left-4"
                      alt={service.title}
                      src={service.icon}
                      width={100}
                      height={100}
                    />

                    {service.bgImage && (
                      <Image
                        className={`absolute right-0 top-[30px] ${
                          index % 2 === 0
                            ? "h-[400px] w-[200px]"
                            : "h-[260px] w-[120px]"
                        }`}
                        alt="Background"
                        src={service.bgImage}
                        width={200}
                        height={index % 2 === 0 ? 400 : 300}
                      />
                    )}

                    <div className="absolute 2xl:bottom-28 sm:bottom-36 bottom-32 md:left-10 left-6 w-full">
                      <h3 className=" text-white text-3xl md:w-9/12 w-11/12">
                        {service.title}
                      </h3>
                    </div>

                    <div className="absolute bottom-12 md:left-10 left-6">
                      <p className=" text-white leading-[25px]">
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

      <div className="flex justify-center mt-10 lg:hidden">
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
    </section>
  );
};

export default ServiceSection;
