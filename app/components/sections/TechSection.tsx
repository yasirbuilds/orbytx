import Image from "next/image";
import Marquee from "react-fast-marquee";

const TechSection = () => {
  return (
    <section className="relative w-full h-[1900px" id="about-tech">
      <div className="h-[597px] bg-[linear-gradient(180deg,rgba(113,18,255,1)_0%,rgba(24,0,61,1)_100%)]" />
      <div className="h-[1100px] bg-[#18003d]" />

      <div className="absolute top-0 w-full h-full flex flex-col items-center">
        {/* Partner Logos */}
        <div className="mt-[140px]">
          <Marquee speed={50} gradient={false} pauseOnHover={true}>
            <Image
              className="h-[54px] object-cover mx-8"
              alt="Okx"
              src="/Images/TC_1.svg"
              width={120}
              height={54}
            />
            <Image
              className="h-[54px] object-cover mx-8"
              alt="Output"
              src="/Images/TC_4.svg"
              width={230}
              height={54}
            />
            <Image
              className="h-[54px] object-cover mx-8"
              alt="Output"
              src="/Images/TC_5.svg"
              width={220}
              height={54}
            />
            <Image
              className="h-[54px] object-cover mx-8"
              alt="Output"
              src="/Images/TC_3.svg"
              width={160}
              height={54}
            />
            <Image
              className="h-[54px] object-cover mx-8"
              alt="Output"
              src="/Images/TC_2.svg"
              width={230}
              height={100}
            />
            <Image
              className="h-[54px] object-cover mx-8"
              alt="Okx"
              src="/Images/TC_1.svg"
              width={120}
              height={54}
            />
            <Image
              className="h-[54px] object-cover mx-8"
              alt="Output"
              src="/Images/TC_4.svg"
              width={230}
              height={54}
            />
            <Image
              className="h-[54px] object-cover mx-8"
              alt="Output"
              src="/Images/TC_5.svg"
              width={220}
              height={54}
            />
            <Image
              className="h-[54px] object-cover mx-8"
              alt="Output"
              src="/Images/TC_3.svg"
              width={160}
              height={54}
            />
            <Image
              className="h-[54px] object-cover mx-8"
              alt="Output"
              src="/Images/TC_2.svg"
              width={230}
              height={100}
            />
          </Marquee>
        </div>

        <Image
          className="w-6/12 mt-28 object-cover"
          alt="Element shapes glowing"
          src="/Images/3D.png"
          width={800}
          height={600}
        />

        <div className="absolute top-[585px] w-full flex justify-between px-8">
          <h2 className=" text-white md:text-8xl text-4xl max-w-[400px]">
            Tech moves fast.
          </h2>

          <h2 className=" text-white md:text-8xl text-4xl max-w-[400px] text-right">
            We move faster.
          </h2>
        </div>

        <p className="mt-20 text-white md:text-xl text-center md:w-10/12 leading-[34px] mx-auto">
          At Orbytx, we build, grow, and scale projects with a full suite of
          services; combining development, marketing, and strategic execution
          under one roof. Whether you&apos;re launching a new platform, scaling
          growth operations, or driving adoption for a cutting-edge product, we
          make sure your vision gets built, seen, and adopted.
          <br />
          You don&apos;t need an agency. You need an execution partner.
        </p>

        <div className="flex justify-center space-x-16 mt-28">
          <Image
            className="h-36 object-cover"
            alt="Page asset"
            src="/Images/TB_4.svg"
            width={252}
            height={150}
          />
          <Image
            className="h-36 object-cover"
            alt="Page asset"
            src="/Images/TB_3.svg"
            width={235}
            height={150}
          />
          <Image
            className="h-36 object-cover"
            alt="Page asset"
            src="/Images/TB_2.svg"
            width={236}
            height={150}
          />
          <Image
            className="h-[143px] object-cover"
            alt="Page asset"
            src="/Images/TB_1.svg"
            width={322}
            height={150}
          />
        </div>
      </div>
    </section>
  );
};

export default TechSection;
