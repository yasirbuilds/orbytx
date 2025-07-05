const features = [
  {
    title: "Cross-Stack Experts",
    description: "We live and breathe Web2, Web3, and AI development.",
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
    <div className="py-16 md:mt-[-150px] z-[9999] 2xl:px-[122px] px-4 bg-[#7A00FF]">
      <div className="flex flex-col md:flex-row justify-between 2xl:gap-14 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="text-white">
            <h3 className="md:text-2xl text-2xl" data-aos="fade-right">{feature.title}</h3>
            <p className="mt-3 leading-[27px]" data-aos="fade-right">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureSection;
