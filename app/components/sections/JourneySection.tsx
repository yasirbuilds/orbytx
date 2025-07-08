import Image from "next/image";
import WheelModel from "../3d/WheelModel";

const JourneySection = () => {
  return (
    <section className="bg-[#18003D] text-white py-16 relative">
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
      
      <div className=" relative flex justify-between md:justify-center items-center px-4 text-xs md:text-lg md:gap-32 gap-10 md:-mb-8">
      <div className="absolute translate-y-2/3 blur-3xl rounded-full w-[400px] h-[400px] opacity-50 bg-gradient-to-r from-[#7A00FF] to-[#7A00FF] z-0"/>
      
        <p className="relative flex flex-col justify-center  text-right md:w-3/12">
          Producing visual systems and branded content for high-stakes launches.
          <div className="absolute translate-y-[60%] translate-x-[-100px]  top-0 right-0  w-[1px] h-[100px] bg-gradient-to-b from-[#00F6FF] to-[#7A00FF]"/>
        </p>
        <p className="relative flex flex-col justify-center  md:w-3/12">
          Launching a new product with complete design, development and
          go-to-market.
          <div className="absolute translate-y-[60%] translate-x-[100px]  top-0 left-0  w-[1px] h-[100px] bg-gradient-to-b from-[#00F6FF] to-[#7A00FF]"/>
       
        </p>
      </div>
      <div className="flex justify-center items-center">
       
       <WheelModel className="w-1/2" />
      </div>
      <div className="relative text-xs md:text-lg text-center w-5/12 mx-auto">
      <div className="absolute translate-x-[100px] translate-y-[-40%]   md:translate-x-[350px] md:translate-y-[-30%]  bottom-0 left-0  w-[1px] h-[100px] bg-gradient-to-b from-[#00F6FF] to-[#7A00FF]"/>
       
        <p>Developing internal tools, AI products or Web3 integrations.</p>
      </div>
    </section>
  );
};

export default JourneySection;
