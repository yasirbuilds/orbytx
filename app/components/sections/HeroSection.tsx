import Image from "next/image";
import AnimatedBackground from "../animations/AnimatedBackground";

const HeroSection = () => {
  return (
    <section className="overflow-hidden">
     
      <div className="">
        <div className="bg-[url('/Img/Line_BG.png')] bg-cover bg-center flex flex-col items-center justify-center py-10 px-4 text-white relative z-20 lg:order-1 lg:h-auto lg:min-h-[500px] pt-28 md:pt-48">
        <AnimatedBackground/>
          <div className="absolute -top-8 -left-20 w-48 h-48 bg-[#01F6FF]/50 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-20 -right-16 w-48 h-48 bg-[#7A00FF]/60 rounded-full blur-3xl -z-10"></div>
          
          <Image
            src="/Img/Border_Line.svg"
            alt="Border_Line"
            width={300}
            height={50}
            className="w-full"
          />
          <h1 className="uppercase text-4xl lg:text-6xl text-center leading-[1.3] my-8">
            <span className="mont-reg">Built to</span>
            <br />
            <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
              Execute.
            </span>
            <br />
            Structured
            <br />
            <span className="mont-reg">to</span> Scale.
          </h1>
          <Image
            src="/Img/Border_Line.svg"
            alt="Border_Line"
            width={300}
            height={50}
            className="w-full"
          />
          <p className="text-center my-8 lg:text-lg">
            Orbytx delivers integrated execution across marketing, development,
            influencer strategy, public relations, design and content
            production.
          </p>
          <Image
            src="/Img/Logo_HS.svg"
            alt="Border_Line"
            width={120}
            height={50}
            className="w-[120px] md:w-[300px]"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
