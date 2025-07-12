import Image from "next/image";
import Marquee from "react-fast-marquee";

const TechSection = () => {
  return (
    <section className="relative py-10 w-full bg-[#18003D]" id="about-tech">
      <div className=" flex flex-col items-center overflow-hidden">
        {/* Partner Logos */}
        <div className="">
          <Marquee speed={50} gradient={false} pauseOnHover={true}>
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="OKX cryptocurrency exchange partner logo"
              src="/Images/TC_1.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Technology partner logo"
              src="/Images/TC_4.svg"
              width={230}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Technology partner logo"
              src="/Images/TC_5.svg"
              width={220}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Technology partner logo"
              src="/Images/TC_3.svg"
              width={160}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Technology partner logo"
              src="/Images/TC_2.svg"
              width={230}
              height={100}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="OKX cryptocurrency exchange partner logo"
              src="/Images/TC_1.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Technology partner logo"
              src="/Images/TC_4.svg"
              width={230}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Technology partner logo"
              src="/Images/TC_5.svg"
              width={220}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Technology partner logo"
              src="/Images/TC_3.svg"
              width={160}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Technology partner logo"
              src="/Images/TC_2.svg"
              width={230}
              height={100}
            />
          </Marquee>
        </div>
        <div className="container px-4 md:px-20 mx-auto grid grid-cols-1 md:grid-cols-4 items-center justify-center">
        <div className="mt-12">
          <h2 className="uppercase text-4xl text-center md:text-left md:text-6xl leading-[1.3] mb-6 text-white">
            <span className="mont-reg">Tech moves</span>
            <br />
            <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
              fast.
            </span>
          </h2>
        </div>
        <div className="flex md:col-span-2 justify-center">
        <Image
          className=" w-full md:col-span-2 mt-2 max-w-[400px] object-contain"
          alt="3D technology visualization showing innovation and speed"
          src="/tech-section.png"
          width={2000}
          height={2000}
        />
        </div>

        <div className="mt-10 relative">
          <h2 className="uppercase text-4xl text-center md:text-left md:text-6xl leading-[1.3] mb-6 text-white">
            <span className="mont-reg">WE 
            <br />Move</span>
            <br />
            <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
              FASTER.
            </span>
          </h2>
          <div className="absolute left-1/2 -translate-x-1/2 -top-20 w-64 h-64 bg-[#7A00FF]/60 rounded-full blur-3xl -z-10"></div>
        </div>
        </div>

        <p className="mt-6 text-white md:text-xl text-center md:w-10/12 md:leading-[34px] mx-auto px-4 md:px-0 z-20">
          At Orbytx we have a full suite of services; combining development,
          marketing, and strategic execution under one roof. Whether you&apos;re
          launching a new platform, scaling growth operations, or driving
          adoption for a cutting-edge product, we make sure your vision gets
          built, seen, and adopted.
          <br />
          You don&apos;t need an agency. You need an execution partner.
        </p>

       

        {/* Mobile marquee layout */}
        <div className="mt-16 overflow-hidden">
          <Marquee loop={0} speed={50} autoFill className="flex justify-between items-center" gradient={false} pauseOnHover={false}>
            <Image
              className="md:h-36 h-24 object-contain mx-8"
              alt="200+ KOLs Network metric"
              src="/Images/TB_4.svg"
              width={252}
              height={150}
            />
            <Image
              className="md:h-36 h-24 object-contain mx-8"
              alt="Elite Engineers capability"
              src="/Images/TB_3.svg"
              width={235}
              height={150}
            />
            <Image
              className="md:h-36 h-24 object-contain mx-8"
              alt="Scalable Solutions feature"
              src="/Images/TB_2.svg"
              width={236}
              height={150}
            />
            <Image
              className="md:h-[143px] h-[95px] object-contain mx-8"
              alt="50+ Projects Web2 Web3 AI"
              src="/Images/TB_1.svg"
              width={322}
              height={150}
            />
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default TechSection;
