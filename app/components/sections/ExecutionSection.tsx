import Image from "next/image";

const executionPoints = [
  {
    description:
      "Producing visual systems and branded content for high-stakes launches.",
    icon: "/Images/E_Arrow_L.svg",
    align: "right",
  },
  {
    description:
      "Launching a new product with complete design, development and go-to-market.",
    icon: "/Images/E_Arrow_R.svg",
    align: "left",
  },
  {
    description: "Developing internal tools, AI products or Web3 integrations.",
    icon: "/Images/E_Arrow_L.svg",
    align: "right",
  },
  {
    description:
      "Scaling platforms with structured marketing and influencer campaigns.",
    icon: "/Images/E_Arrow_R.svg",
    align: "left",
  },
  {
    description:
      "Managing creator partnerships and paid growth across multiple channels.",
    icon: "/Images/E_Arrow_L.svg",
    align: "right",
  },
  {
    description: "Rebranding or repositioning for investor-facing traction.",
    icon: "/Images/E_Arrow_R.svg",
    align: "left",
  },
];

const ExecutionSection = () => {
  return (
    <section className="relative w-full pt-20 bg-gradient-to-tr from-[#7A00FF] via-[#7A00FF] to-[#00F6FF] overflow-hidden" id="execution">
      <h2 className="text-white uppercase 2xl:text-6xl sm:text-5xl text-4xl text-center md:leading-[74px] leading-[50px] 2xl:w-7/12 sm:w-11/12 mx-auto px-4 md:px-0" data-aos="fade-up">
        Your execution journey starts here. Let&apos;s craft something extraordinary.
      </h2>

      {/* Mobile points list - visible only on mobile */}
      <div className="md:hidden mt-16 px-6 space-y-6">
        {executionPoints.map((point, index) => (
          <div key={index} className="flex items-start gap-4">
            <Image
              className="w-[24px] h-[24px] flex-shrink-0 mt-1"
              data-aos="fade-right"
              alt="Execution point indicator arrow"
              src="/Images/E_Arrow_R.svg"
              width={24}
              height={24}
              loading="lazy"
            />
            <p className="text-white leading-[25px]" data-aos="fade-right">{point.description}</p>
          </div>
        ))}
      </div>

      <div className="relative flex items-center justify-center md:mt-24 mt-12 px-10">
        <Image
          className="mx-auto md:w-[40%] w-full smooth-float drop-shadow-2xl"
          alt="Orbytx execution process visualization with strategic points"
          src="/Images/Exe_F.webp"
          width={800}
          height={600}
          loading="lazy"
        />

        {/* Desktop absolute positioned points - hidden on mobile */}
        <div className="hidden absolute -top-5 w-[78%] left-1/2 -translate-x-1/2 2xl:flex justify-between">
          <div className="flex items-start">
            <div className="text-right mr-4">
              <p className=" text-white  leading-[25px] md:w-[380px]">
                {executionPoints[0].description}
              </p>
            </div>
            <Image
              className="w-[24px] h-[24px]"
              alt="Execution point indicator arrow"
              src={executionPoints[0].icon}
              width={24}
              height={24}
              loading="lazy"
            />
          </div>

          <div className="flex items-start">
            <Image
              className="w-[24px] h-[24px]"
              alt="Execution point indicator arrow"
              src={executionPoints[1].icon}
              width={24}
              height={24}
              loading="lazy"
            />
            <div className="ml-4">
              <p className=" text-white  leading-[25px] md:w-[320px]">
                {executionPoints[1].description}
              </p>
            </div>
          </div>
        </div>

        <div className="hidden absolute top-[120px] w-[88%] left-1/2 -translate-x-1/2 2xl:flex justify-between">
          <div className="flex items-start">
            <div className="text-right mr-4">
              <p className=" text-white  leading-[25px] md:w-[300px]">
                {executionPoints[2].description}
              </p>
            </div>
            <Image
              className="w-[24px] h-[24px]"
              alt="Execution point indicator arrow"
              src={executionPoints[2].icon}
              width={24}
              height={24}
              loading="lazy"
            />
          </div>

          <div className="flex items-start">
            <Image
              className="w-[24px] h-[24px]"
              alt="Execution point indicator arrow"
              src={executionPoints[3].icon}
              width={24}
              height={24}
              loading="lazy"
            />
            <div className="ml-4">
              <p className=" text-white  leading-[25px] md:w-[350px]">
                {executionPoints[3].description}
              </p>
            </div>
          </div>
        </div>

        <div className="hidden absolute top-[230px] w-[90%] left-1/2 -translate-x-1/2 2xl:flex justify-between">
          <div className="flex items-start">
            <div className="text-right mr-4">
              <p className=" text-white  leading-[25px] md:w-[250px]">
                {executionPoints[4].description}
              </p>
            </div>
            <Image
              className="w-[24px] h-[24px]"
              alt="Execution point indicator arrow"
              src={executionPoints[4].icon}
              width={24}
              height={24}
              loading="lazy"
            />
          </div>

          <div className="flex items-start">
            <Image
              className="w-[24px] h-[24px]"
              alt="Execution point indicator arrow"
              src={executionPoints[5].icon}
              width={24}
              height={24}
              loading="lazy"
            />
            <div className="ml-4">
              <p className=" text-white  leading-[25px] md:w-[220px]">
                {executionPoints[5].description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExecutionSection;
