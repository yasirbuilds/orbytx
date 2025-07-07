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
    <div className="py-16 2xl:px-[122px] px-4 bg-[#0B001B]">
      <h2 className="text-white border-b border-gray-200 pb-8 md:pb-5 md:text-4xl text-3xl uppercase w-fit">
        Scope
      </h2>
      <div className="flex flex-col md:flex-row justify-between 2xl:gap-14 gap-8 mt-10">
        {features.map((feature, index) => (
          <div key={index} className="text-white md:border-none border-b border-gray-200 pb-5">
            <h3 className="md:text-2xl text-2xl" data-aos="fade-right">
              {feature.title}
            </h3>
            <p
              className="mt-3 md:leading-[27px] text-sm w-10/12"
              data-aos="fade-right"
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureSection;
