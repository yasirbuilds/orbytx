const features = [
  {
    title: "Cross-Stack Experts",
    description:
      "Producing visual systems and branded content for high-stakes launches.",
  },
  {
    title: "End-to-End Execution",
    description:
      "One partner for everything strategy, development, and marketing.",
  },
  {
    title: "Proven Track Record",
    description: "We've helped companies scale and succeed across industries.",
  },
  {
    title: "Strategic Network",
    description:
      "Connect with influencers, investors, and key industry players.",
  },
];
const FeatureSection = () => {
  return (
    <section className="py-16 2xl:px-[122px] px-4 bg-[#0B001B]" id="features">
      <div className="flex flex-col md: w-[300px]">
      <h2 className="text-white  pb-8 md:pb-5 md:text-6xl text-3xl uppercase w-fit">
        Scope
      </h2>
      <div className="h-1 bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] w-full" />
      </div>
      <div className="flex flex-col justify-between  gap-8 mt-10">
        {features.map((feature, index) => (
          <div key={index} className="text-white flex flex-col gap-2 pb-5">
            <h3 className="md:text-2xl text-2xl" data-aos="fade-right">
              {feature.title}
            </h3>
            <p
              className="mt-3 md:leading-[27px] text-sm w-10/12"
              data-aos="fade-right"
            >
              {feature.description}
            </p>
            <div className="relative w-full">
            <div className="h-[1px] bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] w-full" />
            <div className="h-[10px] w-[10px] aspect-square hidden md:block absolute bottom-[-5px] right-0  bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] " />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;
