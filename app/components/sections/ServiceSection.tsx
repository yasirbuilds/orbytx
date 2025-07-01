"use client"

import Image from "next/image";
import { Card, CardContent } from "../card";
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback } from 'react';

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
    align: 'start',
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 768px)': { 
        slidesToScroll: 1,
      }
    }
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <section className="relative w-full py-20 pl-10" id="services">
      <h2 className="text-[#303030] md:text-7xl md:w-4/12">
        We do it all IN-HOUSE
      </h2>

      <div className="flex justify-between items-center md:mr-10">
        <p className="text-[#303030] text-xl mt-8 leading-[35px] max-w-6/12">
          One partner across every capability. No handoffs. No delays. Just
          focused, cross-functional execution from strategy through delivery.
        </p>
        <div className="flex justify-end">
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

      <div className="mt-16">
        <div className="embla" ref={emblaRef}>
          <div className="embla__container flex">
            {services.map((service, index) => (
              <div key={index} className="embla__slide pr-4 md:pr-8">
                <Card className="w-full h-[600px] rounded-[70px] bg-[linear-gradient(to_bottom_right,_#00F6FF_0%,_#7A00FF_96%)] overflow-hidden">
                  <CardContent className="p-0 h-full relative">
                    <Image
                      className="absolute w-[100px] h-[100px] top-10 left-6"
                      alt={service.title}
                      src={service.icon}
                      width={100}
                      height={100}
                    />

                    {service.bgImage && (
                      <Image
                        className={`absolute right-0 top-[30px] ${index % 2 === 0 ? 'h-[400px] w-[200px]' : 'h-[260px] w-[120px]'}`}
                        alt="Background"
                        src={service.bgImage}
                        width={200}
                        height={index % 2 === 0 ? 400 : 300}
                      />
                    )}

                    <div className="absolute bottom-28 left-10 w-full">
                      <h3 className=" text-white text-3xl md:w-9/12">
                        {service.title}
                      </h3>
                    </div>

                    <div className="absolute bottom-12 left-10">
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

    </section>
  );
};

export default ServiceSection;
