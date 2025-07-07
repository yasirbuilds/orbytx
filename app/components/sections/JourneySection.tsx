import Image from "next/image";

const JourneySection = () => {
  return (
    <section className="bg-[#18003D] text-white py-16">
      <h2 className="uppercase md:text-6xl text-4xl text-center leading-[1.3] mb-16">
        <span className="mont-reg">
          Start your journey.
          <br />
          Create the
        </span>
        <br />
        <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
          extraordinary.
        </span>
      </h2>
      <div className="flex justify-between md:justify-center items-center px-4 text-xs md:text-lg md:gap-32 gap-10 md:-mb-8">
        <p className="text-right md:w-3/12">
          Producing visual systems and branded content for high-stakes launches.
        </p>
        <p className="md:w-3/12">
          Launching a new product with complete design, development and
          go-to-market.
        </p>
      </div>
      <div>
        <Image
          src="/Img/Journey_Img_.png"
          alt="Journey_Image"
          width={400}
          height={450}
          className="w-full md:w-6/12 mx-auto h-full object-cover object-center"
        />
      </div>
      <div className="text-xs md:text-lg text-center w-5/12 mx-auto">
        <p>Developing internal tools, AI products or Web3 integrations.</p>
      </div>
    </section>
  );
};

export default JourneySection;
