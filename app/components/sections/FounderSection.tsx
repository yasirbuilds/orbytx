import Image from "next/image";

const FounderSection = () => {
  return (
    <section className="bg-white mt-8 mb-16 overflow-hidden" id="founder">
      <div className="flex justify-between md:justify-center md:gap-40 z-20 px-4 md:px-20">
        <div className="h-[400px] md:h-[500px]">
          <Image
            src="/Img/Founder_Name.png"
            alt="Hero_Image"
            width={400}
            height={450}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="h-[400px] md:h-[500px] z-20 relative">
          <Image
            src="/Img/Founder.png"
            alt="Hero_Image"
            width={400}
            height={450}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute top-28 -right-20 w-48 h-48 bg-[#01F6FF]/50 rounded-full blur-3xl -z-10 md:hidden"></div>
          <div className="absolute top-72 -left-44 w-64 h-64 bg-[#969FF5] rounded-full blur-3xl -z-10 md:hidden"></div>
        </div>
      </div>
      <div className="mt-4 mb-20 md:mb-10 z-20 relative px-4 md:px-20">
        <h2 className="uppercase mb-6 font-extrabold md:hidden">Meneses</h2>
        <p className="mont-bold w-1/2 text-sm md:text-lg">
          Colombian serial, Entrepreneur & Speaker
        </p>
      </div>
      <div className="text-[#171717] relative z-20 px-4 md:px-20">
        <div className="absolute top-24 -right-16 w-48 h-48 bg-[#7A00FF]/60 rounded-full blur-3xl -z-10 md:hidden"></div>
        <p>
          Andres Meneses is a Colombian serial entrepreneur and keynote speaker,
          honored as one of Arabian Business’s Top 10 People in Crypto and
          recognized by Entrepreneur Magazine among the Top 100 Entrepreneurs in
          the Middle East.
        </p>
        <p className="my-6">
          He is the founder of @crypto0gs, the leading podcast on Binance Live,
          where he shares insights from top voices in the blockchain and crypto
          space.
        </p>
        <p>
          Born in Colombia under challenging circumstances, Andres overcame
          significant adversity—from sleeping in a mechanic’s garage and relying
          on food banks, to taking on various jobs across Europe to support
          himself. His journey is a testament to resilience, grit, and the power
          of vision, making him a powerful example of what’s possible through
          determination and innovation.
        </p>
        <div className="flex justify-center mt-10">
          <button className="text-white bg-[#171717] rounded-lg py-4 px-10 text-sm">
            Book Consultation
          </button>
        </div>
      </div>
      <div className="mt-12 flex flex-col md:flex-row md:px-20 md:items-center md:justify-between">
        <div className="h-[270px] md:h-[500px] md:w-1/2">
          <Image
            src="/Img/Summit.png"
            alt="Summit_Image"
            width={400}
            height={270}
            className="w-full h-full object-cover"
          />
        </div>
        <h2 className="uppercase md:text-6xl text-4xl text-center leading-[1.3] mt-6 md:w-1/2">
          <span className="mont-reg">
            Leading the
            <br />
            Charge at the
            <br />
            Largest{" "}
          </span>
          <br />
          <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
            Spanish Crypto
          </span>
          <br />
          <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
            SUMMIT.
          </span>
        </h2>
      </div>
    </section>
  );
};

export default FounderSection;
