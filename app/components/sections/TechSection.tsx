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
              alt="Okx"
              src="/Images/TC_1.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_4.svg"
              width={230}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_5.svg"
              width={220}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_3.svg"
              width={160}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_2.svg"
              width={230}
              height={100}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Okx"
              src="/Images/TC_1.svg"
              width={120}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_4.svg"
              width={230}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_5.svg"
              width={220}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_3.svg"
              width={160}
              height={54}
            />
            <Image
              className="md:w-[120px] md:h-[54px] w-[90px] h-9 object-contain mx-8"
              alt="Output"
              src="/Images/TC_2.svg"
              width={230}
              height={100}
            />
          </Marquee>
        </div>

        <div className="mt-12 md:hidden">
          <h2 className="uppercase text-4xl text-center leading-[1.3] mb-6 text-white">
            <span className="mont-reg">Tech moves</span>
            <br />
            <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
              fast.
            </span>
          </h2>
        </div>

        <Image
          className="md:w-6/12 w-11/12 md:mt-28 mt-2 object-cover"
          alt="Element shapes glowing"
          src="/Img/3D_Glass.png"
          width={1000}
          height={1000}
        />

        <div className="mt-10 relative z-20 md:hidden">
          <h2 className="uppercase text-4xl text-center leading-[1.3] mb-6 text-white">
            <span className="mont-reg">WE Move</span>
            <br />
            <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
              FASTER.
            </span>
          </h2>
          <div className="absolute left-1/2 -translate-x-1/2 -top-20 w-64 h-64 bg-[#7A00FF]/60 rounded-full blur-3xl -z-10"></div>
        </div>

        <div className="absolute 2xl:top-[485px] sm:top-[400px] top-52 w-full hidden sm:flex justify-between md:px-8 px-4">
          <h2 className="text-white 2xl:text-8xl sm:text-5xl text-4xl 2xl:w-[400px] sm:w-[230px] w-[200px]">
            Tech moves fast.
          </h2>

          <h2 className=" text-white 2xl:text-8xl sm:text-5xl text-4xl 2xl:w-[400px] sm:w-[230px] w-[160px] text-right">
            We move faster.
          </h2>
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

        {/* Desktop layout */}
        <div className="hidden 2xl:flex justify-center items-center space-x-16 md:mt-28 mt-14">
          <Image
            className="h-36 object-contain"
            alt="Page asset"
            src="/Images/TB_4.svg"
            width={252}
            height={150}
          />
          <Image
            className="h-36 object-contain"
            alt="Page asset"
            src="/Images/TB_3.svg"
            width={235}
            height={150}
          />
          <Image
            className="h-36 object-contain"
            alt="Page asset"
            src="/Images/TB_2.svg"
            width={236}
            height={150}
          />
          <Image
            className="h-[143px] object-contain"
            alt="Page asset"
            src="/Images/TB_1.svg"
            width={322}
            height={150}
          />
        </div>

        {/* Mobile marquee layout */}
        <div className="2xl:hidden mt-16 overflow-hidden">
          <Marquee speed={30} gradient={false} pauseOnHover={true}>
            <Image
              className="md:h-36 h-24 object-contain mx-8"
              alt="Page asset"
              src="/Images/TB_4.svg"
              width={252}
              height={150}
            />
            <Image
              className="md:h-36 h-24 object-contain mx-8"
              alt="Page asset"
              src="/Images/TB_3.svg"
              width={235}
              height={150}
            />
            <Image
              className="md:h-36 h-24 object-contain mx-8"
              alt="Page asset"
              src="/Images/TB_2.svg"
              width={236}
              height={150}
            />
            <Image
              className="md:h-[143px] h-[95px] object-contain mx-8"
              alt="Page asset"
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
