"use client";

import Image from "next/image";
import Link from "next/link";
import Marquee from "react-fast-marquee";

const Footer = () => {
  return (
    <footer className="flex flex-col items-center justify-center pt-12 overflow-hidden">
      <h2 className="uppercase md:text-8xl text-4xl leading-[1.3] mb-6 px-4 text-center">
        <span className="mont-reg">Built to</span>
     
        <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
          EXECUTE.
        </span>
        <br />
        <span className="mont-reg">Ready to</span>

        <span className="bg-gradient-to-r from-[#00F6FF] to-[#7A00FF] bg-clip-text text-transparent">
          Scale.
        </span>
      </h2>
      <div className="my-8 px-4 text-sm md:text-2xl md:w-1/2 mx-auto text-center">
        <p>
          If your team is building with urgency, structure and long-term vision,
          Orbytx is ready to power your execution layer.
        </p>
      </div>
      <div className="pl-4 md:flex justify-center">
        <Link href="">
          <Image
            src="/Img/telegram.svg"
            alt="Contact Orbytx on Telegram"
            width={50}
            height={50}
          />
        </Link>
      </div>
      <div className="mt-5">
        <Marquee speed={50} className="flex justify-between items-center text-9xl uppercase font-extrabold" gradient={false} pauseOnHover={false}>
          Orbytx Execution Across Web2 Web3 AI
        </Marquee>
      </div>
      <div className="flex flex-row justify-between w-full items-center mt-10 px-4">
     
          <p className="text-sm md:text-base text-[#AAAAAA]">
            © 2025 Orbytx.
       
            Terms and Conditions
       
            All Rights Reserved
          </p>
        
        <div
          className="bg-[#AAAAAA] py-6 px-10 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <Image
            src="/Img/Top_Icon.svg"
            alt="Top_Icon"
            width={22}
            height={22}
          />
   
      </div>
      </div>
    </footer>
  );
};

export default Footer;
