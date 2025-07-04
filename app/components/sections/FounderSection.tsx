import Image from "next/image";
import React from "react";

const FounderSection = () => {
  return (
    <section className="relative w-full md:h-[1050px] overflow-hidden" id="founder">
      <div className="md:px-10 px-4 h-full flex flex-col 2xl:flex-row">
        <div className="2xl:w-1/2 2xl:pt-28 pt-14">
          <h2 className=" text-[#6E6868] 2xl:text-7xl sm:text-5xl text-4xl" data-aos="fade-down">The Founder</h2>

          <p className="  text-[#6E6868] md:text-xl text-lg mt-7 roboto" data-aos="fade-right">
            <span className="font-bold ">Andres Meneses</span> is a Colombian serial entrepreneur and speaker,
            recognized as one of Arabian Business&apos;s Top 10 People in Crypto and
            one of Entrepreneur Magazine&apos;s Top 100 Entrepreneurs in the Middle
            East.;
          </p>

          <p className="text-[#6E6868] md:text-xl text-lg mt-7 roboto" data-aos="fade-right">
            He is also the founder of @crypto0gs, the #1 podcast on Binance
            Live. Born in Colombia under tough conditions, Andres faced extreme
            poverty, sleeping in a mechanic&apos;s garage, relying on food banks, and
            working odd jobs across Europe to survive.
          </p>

          <button className="roboto md:mt-12 mt-10 bg-[linear-gradient(135deg,rgba(122,0,255,1)_0%,rgba(0,246,255,1)_100%)] rounded-full text-white md:text-lg md:px-12 px-8 py-3" data-aos="fade-up">
            Book Consultation
          </button>
        </div>

        <div className="2xl:w-1/2 w-full relative sm:h-[600px] h-[400px] mt-12 md:mt-0 2xl:h-auto" data-aos="fade-left">
          <Image
            className="absolute object-contain"
            alt="Founder Image"
            src="/image-1-1.png"
            fill
          />
        </div>
      </div>

      <Image
        className="absolute w-[791px] h-[454px] bottom-0 left-0 hidden 2xl:block"
        alt="Artboard copy"
        src="/artboard-1-copy-11-4x-1.png"
        width={500}
        height={500}
      />
    </section>
  );
};

export default FounderSection;
