import Image from "next/image";

const stats = [
  {
    value: "200+ KOLs",
    description: "In Our Network",
  },
  {
    value: "Elite Engineers",
    description: "Scalable Solutions.",
  },
  {
    value: "50+ Projects",
    description: "Web2, Web3 & AI",
  },
];

const HeroSection = () => {
  return (
    <section className="relative w-full h-[2049px]">
      <div className="absolute w-full h-[2049px] bg-[linear-gradient(135deg,rgba(122,0,255,1)_0%,rgba(0,246,255,1)_100%)]">
        <div className="absolute top-0 left-0 w-full h-[1150px]">
          <Image
            src="/rectangle-2.png"
            alt="Rectangle"
            fill
            className="object-cover"
          />
        </div>

        <div className="absolute w-full h-[1150px] top-0 left-0 bg-[linear-gradient(180deg,rgba(0,0,0,1)_0%,rgba(0,0,0,0)_100%)] opacity-40" />

        <div className="absolute h-[619px] top-[520px] left-1/2 -translate-x-1/2 w-full">
          <Image
            src="/artboard-1-copy-7-4x-3.png"
            alt="Artboard copy"
            width={600}
            height={619}
            className="w-full"
          />
        </div>

        <div className="absolute w-full h-[777px] top-[855px] left-0 rounded-[1352px/388.5px] blur-[79.85px] bg-[linear-gradient(135deg,rgba(122,0,255,1)_0%,rgba(0,246,255,1)_100%)]" />
      </div>

      {/* Hero Content */}
      <div className="absolute top-[201px] left-0 w-full text-center">
        <p className="text-white md:text-6xl text-3xl">Built to Execute.</p>
        <h1 className="text-white md:text-8xl text-4xl">
          Structured to Scale.
        </h1>
        <p className="text-white text-xl md:w-7/12 mx-auto mt-8 leading-[35px]">
          Orbytx delivers integrated execution across marketing, development,
          influencer strategy, public relations, design and content production.
        </p>

        <button className="mt-12 bg-[#484ca480] rounded-full border border-solid border-white text-white text-xl px-12 py-3">
          Book Consultation
        </button>
      </div>

      {/* 3D Graphics and Images */}
      <div className="absolute w-5/12 h-[800px] bottom-[280px] left-1/2 -translate-x-1/2">
        <Image
          src="/Images/Hero_Orbit_.png"
          alt="Artboard copy"
          fill
          className="object-cover"
        />
      </div>

      <div className="absolute top-[1378px] left-0 w-full h-[671px]">
        <Image src="/ellipse-2.png" alt="Ellipse" fill className="w-full" />
      </div>

      <div className="absolute bottom-[684px] left-0 w-full flex justify-center">
        <div className="absolute left-[250px] w-[220px] h-[300px]">
          <Image src="/Images/Stat_1.png" alt="Image" fill className="" />
        </div>

        <div className="absolute right-[240px] w-[220px] h-[300px]">
          <Image src="/Images/Stat_3.png" alt="Image" fill className="object-" />
        </div>
      </div>

      <div className="absolute bottom-20 left-0 w-full flex justify-between px-10">
        <div className="relative w-[220px] h-[300px]">
          <Image src="/Images/Stat_2.png" alt="Image" fill className="object-" />
        </div>

        <div className="relative w-[220px] h-[300px]">
          <Image src="/Images/Stat_4.png" alt="Image" fill className="object-" />
        </div>
      </div>

      {/* Stats */}
      <div className="absolute bottom-[60px] left-0 w-full flex justify-center space-x-24">
        {stats.map((stat, index) => (
          <div key={index} className="text-white">
            <h3 className="md:text-4xl">{stat.value}</h3>
            <p className="font-medium md:text-xl mt-2">{stat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
