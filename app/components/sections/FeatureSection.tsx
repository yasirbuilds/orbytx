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
    <div className="py-16 px-[122px] bg-[#18003D]">
      <div className="flex flex-col md:flex-row justify-between gap-14">
        {features.map((feature, index) => (
          <div key={index} className="text-white">
            <h3 className="md:text-2xl">{feature.title}</h3>
            <p className="text-base mt-3 leading-[27px]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureSection;
