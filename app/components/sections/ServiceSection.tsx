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
    icon: "/Img/Card_Img_1.svg",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
  {
    title: "Influencer and KOL Management",
    description:
      "Full-service campaign design and execution across Web2 and Web3 creators.",
    icon: "/Img/Card_Img_2.svg",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
  {
    title: "Product and Engineering",
    description:
      "Frontend and backend platforms, blockchain integrations and AI product development.",
    icon: "/Img/Card_Img_3.svg",
    bgImage: "/artboard-1-copy-13-4x-2-1.png",
  },
  {
    title: "Design and Visual Identity",
    description:
      "Performance architecture, funnel systems, paid acquisition and narrative development.",
    icon: "/Img/Card_Img_4.svg",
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
    <section className="relative w-full py-16 md:pl-10 px-4" id="services">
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
          <div className="embla__container flex">
            {services.map((service, index) => (
              <div key={index} className="embla__slide md:pr-8 pr-4">
                <Card
                  className={`w-full md:h-[550px] h-[440px] rounded-2xl bg-[#42F8FF] overflow-hidden ${
                    index % 2 === 0 ? "bg-[#42F8FF]" : "bg-[#7A00FF] text-white"
                  }`}
                >
                  <CardContent className="p-0 h-full relative">
                    <Image
                      className="absolute w-[210px] h-[210px] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2"
                      alt={service.title}
                      src={service.icon}
                      width={250}
                      height={250}
                    />

                    <div className="absolute 2xl:bottom-28 sm:bottom-36 top-8 md:left-8 left-4 w-full">
                      <h3 className="md:text-3xl text-lg md:w-9/12 w-11/12">
                        {service.title}
                      </h3>
                    </div>

                    <div className="absolute bottom-8 md:left-8 left-4 text-sm">
                      <p className="md:leading-[25px]">{service.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* <div className="flex justify-center mt-10 lg:hidden">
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
      </div> */}
    </section>
  );
};

export default ServiceSection;
