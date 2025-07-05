import Image from "next/image";
import Link from "next/link";

const navItems = [
  { name: "Home", id: "home" },
  { name: "The Founder", id: "founder" },
  { name: "About Tech", id: "about-tech" },
  { name: "Services", id: "services" },
];

const Footer = () => {
  return (
    <div className="bg-gradient-to-br from-[#7A00FF] via-[#7A00FF] to-[#00F6FF] flex flex-col items-center pt-16">
      <Link href="/">
        <Image
          className="md:w-[700px] w-[400px]"
          alt="Orbytx Logo"
          src="/logo/logo.svg"
          width={800}
          height={200}
        />
      </Link>

      <div className="relative md:-top-12 md:-right-64 my-6 md:my-0">
        <p className=" text-white text-sm w-[200px] mx-auto text-center md:text-start">
          Orbytx Execution Across Web2, Web3 and AI
        </p>
      </div>
      <div className="text-center">
        <h4 className=" text-white md:text-4xl text-2xl mb-4">
          Built to Execute.
        </h4>

        <h2 className=" text-white md:text-6xl text-4xl">Ready to Scale.</h2>

        <p className=" text-white md:text-xl text-lg px-4 md:px-0 mt-6 leading-[37px] md:w-[700px]">
          If your team is building with urgency, structure and long-term vision,
          Orbytx is ready to power your execution layer.
        </p>
      </div>

      <Link href="">
        <div className="relative w-[236px] mt-12">
          <div className="absolute w-[200px] h-[50px] top-3 left-[5px] rounded-[100px] bg-[linear-gradient(135deg,rgba(122,0,255,1)_0%,rgba(0,246,255,1)_100%)]" />
          <div className="absolute top-6 left-[80px]  text-white text-lg">
            Telegram
          </div>
          <Image
            width={200}
            height={200}
            className="absolute w-[60px] h-[60px] top-1.5 left-0 object-cover"
            alt="Telegram"
            src="/Images/telegram.png"
          />
        </div>
      </Link>

      <nav className="flex flex-wrap px-4 md:px-0 md:gap-10 gap-6 justify-center mt-28">
        {navItems.map((item, index) => (
          <Link
            key={index}
            href={`#${item.id}`}
            className="font-normal text-white text-lg"
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="w-10/12 h-[1px] bg-white/20 mt-16" />

      <p className=" text-white my-10">© 2025 Orbytx. All Rights Reserved</p>
    </div>
  );
};

export default Footer;
